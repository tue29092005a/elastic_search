import 'dotenv/config';
import express from 'express';
import { Client } from '@elastic/elasticsearch';

const app = express();
const PORT = process.env.PORT || 3000;

// Elasticsearch Client Configuration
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

// Middleware
app.use(express.json());
app.use(express.static('public'));

// ==================== SEED DATA ENDPOINT ====================
app.post('/api/data/seed', async (req, res) => {
  try {
    const INDEX = 'my-index';
    
    // Delete existing index if it exists
    try {
      await client.indices.delete({ index: INDEX });
      console.log(`✅ Deleted existing index: ${INDEX}`);
    } catch (error) {
      // Index doesn't exist, continue
    }

    // Create index with mappings
    await client.indices.create({
      index: INDEX,
      mappings: {
        properties: {
          title: { type: 'text' },
          author: { type: 'text' },
          description: { type: 'text' },
          year: { type: 'integer' },
          genre: { type: 'keyword' }
        }
      }
    });
    console.log(`✅ Created index: ${INDEX}`);

    // Seed mock data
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

    // Bulk insert
    const bulkOps = [];
    mockBooks.forEach((book, index) => {
      bulkOps.push({ index: { _index: INDEX, _id: index + 1 } });
      bulkOps.push(book);
    });

    const bulkResponse = await client.bulk({ operations: bulkOps });
    
    if (bulkResponse.errors) {
      console.error("❌ Some documents failed to index");
      return res.status(400).json({ success: false, message: "Some documents failed to index" });
    }

    console.log(`✅ Seeded ${mockBooks.length} books into ${INDEX}`);
    res.json({ success: true, message: `Seeded ${mockBooks.length} books`, count: mockBooks.length });
  } catch (error) {
    console.error("❌ Seed error:", error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== CACHE CLEAR ENDPOINT ====================
app.post('/api/cache/clear', async (req, res) => {
  try {
    // Xóa cache một cách an toàn, không quan tâm index có tồn tại hay không
    await client.indices.clearCache({ 
      index: ['my-index', 'books_autocomplete'],
      ignore_unavailable: true 
    });
    res.json({ success: true, message: "Elasticsearch cache cleared" });
  } catch (error) {
    console.error("❌ Cache clear error:", error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== AUTOCOMPLETE ENDPOINT ====================
app.get('/api/autocomplete', async (req, res) => {
  try {
    const query = req.query.query || '';
    const nocache = req.query.nocache === 'true';
    if (!query.trim()) {
      return res.json({ success: true, results: [] });
    }

    const result = await client.search({
      index: 'books_autocomplete',
      size: 5,
      request_cache: !nocache,
      query: {
        multi_match: {
          query: query,
          fields: ['title', 'author'],
          type: 'bool_prefix'
        }
      }
    });

    const suggestions = result.hits.hits.map(hit => ({
      title: hit._source.title,
      author: hit._source.author
    }));

    res.json({ success: true, results: suggestions, took: result.took });
  } catch (error) {
    console.error("❌ Autocomplete error:", error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== SEARCH ENDPOINT ====================
app.get('/api/search', async (req, res) => {
  try {
    const query = req.query.query || '';
    const page = parseInt(req.query.page) || 1;
    const nocache = req.query.nocache === 'true';
    const size = 10;
    const from = (page - 1) * size;

    if (!query.trim()) {
      return res.json({ success: true, results: [], total: 0, page, pages: 0 });
    }

    const result = await client.search({
      index: 'my-index',
      from,
      size,
      request_cache: !nocache,
      query: {
        multi_match: {
          query: query,
          fields: ['title^2', 'author^1.5', 'description', 'genre']
        }
      }
    });

    const books = result.hits.hits.map(hit => ({
      id: hit._id,
      ...hit._source,
      score: hit._score
    }));

    const total = result.hits.total.value;
    const pages = Math.ceil(total / size);

    res.json({ success: true, results: books, total, page, pages, took: result.took });
  } catch (error) {
    console.error("❌ Search error:", error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== HEALTH CHECK ====================
app.get('/api/health', async (req, res) => {
  try {
    await client.ping();
    res.json({ success: true, message: "Server and Elasticsearch are healthy" });
  } catch (error) {
    res.status(500).json({ success: false, error: "Elasticsearch connection failed" });
  }
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📚 Seed data: POST http://localhost:${PORT}/api/data/seed`);
  console.log(`🔍 Search: GET http://localhost:${PORT}/api/search?query=<term>`);
});