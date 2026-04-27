import 'dotenv/config';
import { Client } from '@elastic/elasticsearch';
import fs from 'fs';
import path from 'path';

const client = new Client({
  node: process.env.ES_LOCAL_URL,
  auth: {
    username: process.env.ES_LOCAL_USER,
    password: process.env.ES_LOCAL_PASSWORD
  },
  tls: {
    rejectUnauthorized: false
  }
});

async function waitForElasticsearch(maxAttempts = 10) {
  console.log('⏳ Waiting for Elasticsearch to be ready...');
  for (let i = 1; i <= maxAttempts; i++) {
    try {
      await client.ping();
      console.log('✅ Elasticsearch is reachable!');
      return true;
    } catch (error) {
      console.log(`  (Attempt ${i}/${maxAttempts}) Elasticsearch not ready yet...`);
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
  throw new Error('Elasticsearch was not reachable after multiple attempts.');
}

const INDEX_NAME = 'books_autocomplete';

async function setup() {
  try {
    await waitForElasticsearch();
    console.log(`🚀 Starting setup for index: ${INDEX_NAME}...`);

    // 1. Delete existing index
    try {
      await client.indices.delete({ index: INDEX_NAME });
      console.log(`✅ Deleted existing index: ${INDEX_NAME}`);
    } catch (e) {
      // Index doesn't exist
    }

    // 2. Read config
    const configPath = path.join(process.cwd(), 'autocomplete_config.json');
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

    // 3. Create index with config
    await client.indices.create({
      index: INDEX_NAME,
      body: config
    });
    console.log(`✅ Created index: ${INDEX_NAME} with edge_ngram configuration`);

    // 4. Seed data
    const mockBooks = [
      { title: "The Great Gatsby", author: "F. Scott Fitzgerald", description: "A classic novel about wealth and love in 1920s New York", year: 1925, genre: "Fiction" },
      { title: "To Kill a Mockingbird", author: "Harper Lee", description: "A gripping tale of racial injustice in the American South", year: 1960, genre: "Fiction" },
      { title: "1984", author: "George Orwell", description: "A dystopian novel about totalitarianism and surveillance", year: 1949, genre: "Dystopian" },
      { title: "Pride and Prejudice", author: "Jane Austen", description: "A romance novel exploring love and social class", year: 1813, genre: "Romance" },
      { title: "The Catcher in the Rye", author: "J.D. Salinger", description: "Coming-of-age story of Holden Caulfield in New York City", year: 1951, genre: "Fiction" },
      { title: "Brave New World", author: "Aldous Huxley", description: "A futuristic novel exploring a controlled utopian society", year: 1932, genre: "Sci-Fi" },
      { title: "The Hobbit", author: "J.R.R. Tolkien", description: "An adventure fantasy about a hobbit named Bilbo", year: 1937, genre: "Fantasy" },
      { title: "The Lord of the Rings", author: "J.R.R. Tolkien", description: "Epic fantasy trilogy with hobbits, elves, and dragons", year: 1954, genre: "Fantasy" },
      { title: "Dune", author: "Frank Herbert", description: "A complex sci-fi epic about politics and ecology on a desert planet", year: 1965, genre: "Sci-Fi" },
      { title: "Foundation", author: "Isaac Asimov", description: "A series about psychohistory and the fall of galactic empires", year: 1951, genre: "Sci-Fi" },
      { title: "The Odyssey", author: "Homer", description: "Ancient Greek epic poem about Odysseus's journey home", year: -800, genre: "Epic" },
      { title: "The Iliad", author: "Homer", description: "Ancient Greek epic about the Trojan War", year: -750, genre: "Epic" },
      { title: "Moby Dick", author: "Herman Melville", description: "Epic tale of Captain Ahab's obsession with the white whale", year: 1851, genre: "Adventure" },
      { title: "Jane Eyre", author: "Charlotte Brontë", description: "A Gothic romance about a governess and her mysterious employer", year: 1847, genre: "Romance" },
      { title: "Wuthering Heights", author: "Emily Brontë", description: "A dark romance story set on the Yorkshire moors", year: 1848, genre: "Romance" },
      { title: "Frankenstein", author: "Mary Shelley", description: "A gothic novel about a scientist and his creature", year: 1818, genre: "Horror" },
      { title: "Dracula", author: "Bram Stoker", description: "A horror novel about the famous vampire count", year: 1897, genre: "Horror" },
      { title: "The Picture of Dorian Gray", author: "Oscar Wilde", description: "A gothic tale about vanity and moral corruption", year: 1890, genre: "Gothic" },
      { title: "Crime and Punishment", author: "Fyodor Dostoevsky", description: "A psychological novel about guilt and redemption", year: 1866, genre: "Psychological" },
      { title: "War and Peace", author: "Leo Tolstoy", description: "An epic novel about Russian society during the Napoleonic wars", year: 1869, genre: "Historical" },
      { title: "Anna Karenina", author: "Leo Tolstoy", description: "A novel exploring love, family, and society in 19th century Russia", year: 1877, genre: "Literary" },
      { title: "The Brothers Karamazov", author: "Fyodor Dostoevsky", description: "A philosophical novel about faith, doubt, and family", year: 1879, genre: "Philosophical" },
      { title: "Don Quixote", author: "Miguel de Cervantes", description: "A satirical novel about an aging Spanish gentleman and his adventures", year: 1605, genre: "Satire" },
      { title: "Gulliver's Travels", author: "Jonathan Swift", description: "A satirical adventure novel about fantastic voyages", year: 1726, genre: "Satire" },
      { title: "The Count of Monte Cristo", author: "Alexandre Dumas", description: "An adventure novel about escape and revenge", year: 1844, genre: "Adventure" },
      { title: "Les Misérables", author: "Victor Hugo", description: "An epic novel about love, justice, and redemption in France", year: 1862, genre: "Historical" },
      { title: "The Three Musketeers", author: "Alexandre Dumas", description: "An adventure novel about friendship and adventure in France", year: 1844, genre: "Adventure" },
      { title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", description: "A young wizard discovers his magical heritage", year: 1997, genre: "Fantasy" },
      { title: "The Name of the Wind", author: "Patrick Rothfuss", description: "A fantasy novel about a legendary wizard telling his story", year: 2007, genre: "Fantasy" },
      { title: "A Game of Thrones", author: "George R.R. Martin", description: "An epic fantasy about political intrigue and dragons", year: 1996, genre: "Fantasy" }
    ];

    const operations = mockBooks.flatMap(doc => [{ index: { _index: INDEX_NAME } }, doc]);
    const bulkResponse = await client.bulk({ refresh: true, operations });

    if (bulkResponse.errors) {
      console.error("❌ Bulk indexing failed");
      process.exit(1);
    }

    console.log(`✅ Seeded ${mockBooks.length} books into ${INDEX_NAME}`);
    console.log(`🎉 Setup complete! Try searching for "Gat" to find "The Great Gatsby".`);

  } catch (error) {
    console.error("❌ Setup failed:", error);
    process.exit(1);
  }
}

setup();
