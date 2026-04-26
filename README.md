# 📚 Book Search Website - Elasticsearch Backend

A full-stack search application featuring a Node.js Express backend connected to Elasticsearch with a modern web UI for searching a collection of books.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- Elasticsearch running locally on `http://localhost:9200`
- npm or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup & Start Server
```bash
# Run full setup (Creates public directory, HTML interface, and Autocomplete index)
npm run setup

# Start the server
npm start
```

The server will start on **http://localhost:3000**

### 3. Seed Sample Data
Open your browser and go to **http://localhost:3000**, then click the **🌱 Seed Sample Data** button.

### 4. Performance Measurement (No Cache)
The system includes features to measure real-world performance:
- **Disable Cache Checkbox**: Bypasses Elasticsearch's internal request cache.
- **Clear ES Cache Button**: Manually flushes all caches for the indices.
- **Execution Time Display**: Shows exactly how many milliseconds Elasticsearch took to process the query.

Use these tools to compare speeds with and without caching enabled.

### 4. Start Searching!
Use the search bar to find books by:
- **Title** (weighted heavily)
- **Author** 
- **Description**
- **Genre**

## 📋 API Endpoints

### Health Check
```
GET /api/health
```
Check if server and Elasticsearch are running.

### Autocomplete (Search-as-you-type)
```
GET /api/autocomplete?query=<prefix>
```
Returns top 5 book suggestions matching the prefix using Edge n-gram.

### Seed Sample Data
```
GET /api/health
```
Check if server and Elasticsearch are running.

**Response:**
```json
{
  "success": true,
  "message": "Server and Elasticsearch are healthy"
}
```

### Seed Sample Data
```
POST /api/data/seed
```
Populate Elasticsearch index with 30 sample books.

**Response:**
```json
{
  "success": true,
  "message": "Seeded 30 books",
  "count": 30
}
```

### Search Books
```
GET /api/search?query=<search_term>&page=<page_number>
```

**Query Parameters:**
- `query` (required): Search term
- `page` (optional): Page number for pagination (default: 1)

**Example:**
```bash
curl "http://localhost:3000/api/search?query=gatsby&page=1"
```

**Response:**
```json
{
  "success": true,
  "results": [
    {
      "id": "1",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "description": "A classic novel about wealth and love in 1920s New York",
      "year": 1925,
      "genre": "Fiction",
      "score": 8.45
    }
  ],
  "total": 1,
  "page": 1,
  "pages": 1
}
```

## 📚 Sample Data

The database includes 30 classic and modern books with:
- **Title** - Book name (fully searchable)
- **Author** - Author name (searchable)
- **Description** - Book synopsis (searchable)
- **Year** - Publication year
- **Genre** - Book category (e.g., Fiction, Fantasy, Sci-Fi)

### Available Genres
- Fiction
- Fantasy
- Sci-Fi
- Romance
- Horror
- Gothic
- Adventure
- Psychological
- Historical
- Philosophical
- Satire
- Literary
- Dystopian
- Epic

## 🔍 Search Features

- **Autocomplete (Type-ahead)**: Real-time suggestions as you type using `edge_ngram` tokenizer.
- **Multi-field Search**: Searches across title, author, description, and genre.
- **Relevance Scoring**: Results ranked by relevance (title matches weighted higher).
- **Pagination**: 10 results per page with navigation.
- **Real-time Results**: Instant feedback for full searches.

## 🛠️ Architecture

### Backend
- **Framework**: Express.js
- **Search Engine**: Elasticsearch
- **Data Format**: JSON
- **Port**: 3000

### Frontend
- **HTML5/CSS3/Vanilla JavaScript**
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Search**: Instant results as you type
- **Modern UI**: Gradient background, smooth animations

## 📁 File Structure

```
elastic_search/
├── app.js                 # Main Express server with API endpoints
├── setup_autocomplete.js  # Script to initialize Edge n-gram index
├── autocomplete_config.json # ES analysis settings & mappings
├── public/
│   └── index.html        # Frontend UI with Autocomplete dropdown
├── package.json          # Dependencies (v8.12.0 client)
├── .env                  # Environment variables
├── docker-compose.yml    # Elasticsearch 8.12.0 Docker setup
└── README.md            # This file
```

## 🔧 Environment Variables

The `.env` file contains:
```
ES_LOCAL_URL=http://localhost:9200
ES_LOCAL_USER=elastic
ES_LOCAL_PASSWORD=<password>
PORT=3000
```

## ⚙️ Configuration

### Elasticsearch Indices
- **Index Name**: `my-index` (Standard search)
- **Index Name**: `books_autocomplete` (Autocomplete search)
- **Mappings**:
  - `title`: text (edge_ngram for autocomplete, standard for search)
  - `author`: text (edge_ngram for autocomplete)
  - `description`: text
  - `year`: integer
  - `genre`: keyword

### Search Query
Uses Elasticsearch's `multi_match` query with field weighting:
- `title^2`: 2x weight
- `author^1.5`: 1.5x weight
- `description`: 1x weight
- `genre`: 1x weight

## 🚨 Troubleshooting

### "Cannot connect to Elasticsearch"
- Ensure Elasticsearch is running on http://localhost:9200
- Check credentials in `.env` file
- Verify network connectivity

### "404 on /api/search"
- Ensure `create-dirs.js` was run: `node create-dirs.js`
- Restart the server

### "No results found"
- Make sure you clicked "🌱 Seed Sample Data" first
- Check the "❤️ Health Check" button to verify server status

### Port already in use
- Change PORT in `.env` or environment:
  ```bash
  set PORT=3001
  npm start
  ```

## 📝 Example Searches

- "gatsby" - Find books with Gatsby in title
- "Tolkien" - Find all books by Tolkien
- "adventure" - Find adventure books
- "dragon" - Find books mentioning dragons
- "love" - Find books about love
- "1984" - Find books from 1984
- "sci-fi" - Find science fiction books

## 🎨 UI Features

- **Beautiful gradient background** - Purple and blue theme
- **Responsive search bar** - Easy-to-use input field
- **Real-time feedback** - Status messages for every action
- **Detailed results** - Title, author, description, year, genre, and relevance score
- **Pagination controls** - Easy navigation through results
- **Interactive buttons** - Seed and health check functionality
- **Loading states** - Visual feedback during searches

## 📦 Dependencies

- **express** (v4.18.2): Web framework
- **@elastic/elasticsearch** (v9.3.4): Elasticsearch client
- **dotenv** (v17.4.2): Environment variable management

## 🔐 Security Notes

- This is a demo application without authentication
- The `.env` file contains credentials - keep it private
- For production, implement proper authentication and authorization
- Validate and sanitize all user inputs
- Consider adding CORS restrictions

## 🚀 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Create public folder: `node create-dirs.js`
3. ✅ Start server: `node app.js` or `npm start`
4. ✅ Open http://localhost:3000 in your browser
5. ✅ Click "🌱 Seed Sample Data"
6. ✅ Start searching!

## 📞 Support

For issues or questions:
- Check the troubleshooting section above
- Review Elasticsearch documentation: https://www.elastic.co/guide/index.html
- Check Express.js documentation: https://expressjs.com/

---

**Happy searching!** 📚🔍
