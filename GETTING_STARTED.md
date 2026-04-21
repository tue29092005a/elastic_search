# 🚀 Getting Started - Book Search Website

## Quick Setup (3 Steps)

### Step 1: Setup & Install
```bash
cd D:\CNTT\2025-2026\hk2\TKPM\elastic_search
node setup.js
npm install
```

### Step 2: Start Server
```bash
npm start
```

Expected output:
```
🚀 Server running on http://localhost:3000
📚 Seed data: POST http://localhost:3000/api/data/seed
🔍 Search: GET http://localhost:3000/api/search?query=<term>
```

### Step 3: Open Website
1. Open **http://localhost:3000** in your browser
2. Click the **🌱 Seed Sample Data** button to load 30 sample books
3. Search using the search bar!

---

## 📚 What's Inside

### Files Created/Modified
- ✅ **app.js** - Express server with API endpoints
- ✅ **public/index.html** - Beautiful search UI
- ✅ **setup.js** - One-click setup script
- ✅ **package.json** - Updated with Express & npm scripts
- ✅ **README.md** - Full documentation

### API Endpoints
- `POST /api/data/seed` - Load 30 sample books
- `GET /api/search?query=term&page=1` - Search books
- `GET /api/health` - Check server status

### Sample Data
30 classic and modern books including:
- The Great Gatsby
- 1984
- Pride and Prejudice
- The Lord of the Rings
- Dune
- Harry Potter
- And many more!

---

## 🔍 How to Search

Type in the search box and press Enter or click 🔍 Search

**Searchable fields:**
- Book title
- Author name
- Description/synopsis
- Genre

**Examples:**
- "gatsby" → Find The Great Gatsby
- "Tolkien" → Find all Tolkien books
- "dragon" → Find fantasy books with dragons
- "love" → Find romance books
- "sci-fi" → Find science fiction books

---

## 🛠️ Prerequisites

Before running, ensure:
1. **Node.js** is installed (check: `node --version`)
2. **npm** is installed (check: `npm --version`)
3. **Elasticsearch** is running on http://localhost:9200
   - Username: elastic
   - Password: (check in .env file)

---

## 📋 Project Structure

```
elastic_search/
├── app.js              ← Main Express server
├── package.json        ← Dependencies & scripts
├── .env               ← Elasticsearch config
├── setup.js           ← Setup automation
├── create-dirs.js     ← Directory creation
├── README.md          ← Full documentation
├── GETTING_STARTED.md ← This file
└── public/
    └── index.html     ← Frontend UI
```

---

## 🐛 Troubleshooting

### "Cannot connect to Elasticsearch"
```
❌ Error: Elasticsearch connection failed
```
**Fix:** Make sure Elasticsearch is running on http://localhost:9200

Check .env file for correct credentials:
```
ES_LOCAL_URL=http://localhost:9200
ES_LOCAL_USER=elastic
ES_LOCAL_PASSWORD=IClaIhBW
```

### "Port 3000 already in use"
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Fix:** Either:
- Kill the process using port 3000, or
- Change the port in .env:
  ```
  PORT=3001
  ```
- Then restart: `npm start`

### "No books found after seeding"
**Fix:**
1. Check the status: Click "❤️ Health Check"
2. Reseed: Click "🌱 Seed Sample Data" again
3. Check browser console for errors (F12)

### "404 on index.html"
**Fix:** Run setup: `node setup.js`

---

## 🎮 Testing

### Health Check
Click the **❤️ Health Check** button to verify:
- Server is running
- Elasticsearch is reachable

### Manual API Test (Windows cmd/PowerShell)

**Check health:**
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/api/health"
```

**Seed data:**
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/api/data/seed" -Method POST
```

**Search:**
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/api/search?query=gatsby"
```

---

## 📊 UI Features

### Main Interface
- 🎨 Beautiful gradient background
- 📝 Search bar with placeholder text
- 🌱 Seed data button
- ❤️ Health check button
- 📊 Status messages

### Search Results
- 📚 Book title with relevance score
- ✍️ Author information
- 📖 Book description
- 🏷️ Publication year
- 📂 Genre classification
- ⬅️➡️ Pagination for multiple results

---

## 💡 Tips & Tricks

1. **Partial Matches**: Search works with partial words
   - "gat" → finds "Gatsby"
   - "orw" → finds "Orwell"

2. **Multiple Words**: Searches all words together
   - "great gatsby" → more specific results
   - "scott fitzgerald" → find author + book

3. **Case Insensitive**: Doesn't matter if you use caps
   - "GATSBY", "gatsby", "Gatsby" → all work

4. **Keyboard Shortcut**: Press Enter in search box to search

5. **Pagination**: Use First/Previous/Next/Last buttons for more results

---

## 📚 Sample Search Queries

| Query | Results |
|-------|---------|
| "Gatsby" | The Great Gatsby |
| "Tolkien" | The Hobbit, LOTR series |
| "1984" | 1984 by Orwell, or books from 1984 |
| "love" | Pride and Prejudice, Jane Eyre, etc. |
| "dragon" | The Hobbit, A Game of Thrones, Dune |
| "fantasy" | All fantasy genre books |
| "Austen" | Pride and Prejudice, Emma |
| "war" | War and Peace, etc. |

---

## ✅ Verification Checklist

- [ ] Elasticsearch running on port 9200
- [ ] Node.js installed (v14+)
- [ ] npm installed
- [ ] `node setup.js` ran successfully
- [ ] `npm install` completed
- [ ] `npm start` shows server running
- [ ] Browser opens http://localhost:3000
- [ ] "Ready to search! 🚀" message appears
- [ ] "❤️ Health Check" shows all green
- [ ] "🌱 Seed Sample Data" creates books
- [ ] Can search and get results
- [ ] Pagination works with multiple results

---

## 🎉 Success!

If you see:
- ✅ Server running on http://localhost:3000
- ✅ Beautiful search interface
- ✅ Books displaying after seeding
- ✅ Search results appearing
- ✅ All buttons working

**You're all set!** 🚀📚🔍

---

## 🆘 Still Having Issues?

1. Check browser console for errors (F12)
2. Check server logs for stack traces
3. Verify all environment variables in .env
4. Try restarting the server
5. Try clearing browser cache (Ctrl+Shift+Delete)

---

**Happy searching!** 📚✨
