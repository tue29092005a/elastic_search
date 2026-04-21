import fs from 'fs';
import path from 'path';

async function bootstrap() {
  console.log('🔧 Setting up Book Search application...\n');

  // Step 1: Create public directory
  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
    console.log('✅ Created public directory');
  } else {
    console.log('✅ Public directory already exists');
  }

  // Step 2: Create HTML file if it doesn't exist
  const indexHtmlPath = path.join(publicDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>📚 Book Search - Elasticsearch</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; padding: 20px; }
        .container { max-width: 900px; margin: 0 auto; }
        header { text-align: center; color: white; margin-bottom: 40px; padding-top: 20px; }
        header h1 { font-size: 2.5em; margin-bottom: 10px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); }
        header p { font-size: 1.1em; opacity: 0.9; }
        .search-box { display: flex; gap: 10px; margin-bottom: 30px; }
        .search-box input { flex: 1; padding: 15px 20px; font-size: 1em; border: none; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.2); transition: all 0.3s ease; }
        .search-box input:focus { outline: none; box-shadow: 0 4px 20px rgba(0,0,0,0.3); transform: translateY(-2px); }
        .search-box button { padding: 15px 30px; background: #ff6b6b; color: white; border: none; border-radius: 8px; font-size: 1em; font-weight: 600; cursor: pointer; transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(0,0,0,0.2); }
        .search-box button:hover { background: #ff5252; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,0,0,0.3); }
        .controls { display: flex; gap: 10px; margin-bottom: 20px; justify-content: center; }
        .seed-btn { padding: 10px 20px; background: #4ecdc4; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; transition: all 0.3s ease; box-shadow: 0 2px 10px rgba(0,0,0,0.2); }
        .seed-btn:hover { background: #45b8ae; transform: translateY(-2px); }
        .status { text-align: center; color: white; margin-bottom: 20px; min-height: 20px; font-size: 0.95em; }
        .results-container { background: white; border-radius: 12px; padding: 30px; box-shadow: 0 8px 30px rgba(0,0,0,0.2); }
        .results-header { margin-bottom: 20px; padding-bottom: 15px; border-bottom: 2px solid #eee; }
        .results-header h2 { color: #333; font-size: 1.3em; }
        .results-header p { color: #666; font-size: 0.95em; margin-top: 5px; }
        .book-item { padding: 20px; margin-bottom: 15px; background: #f8f9fa; border-left: 4px solid #667eea; border-radius: 6px; transition: all 0.3s ease; }
        .book-item:hover { background: #f0f1ff; box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2); transform: translateX(5px); }
        .book-title { font-size: 1.2em; font-weight: 700; color: #333; margin-bottom: 5px; }
        .book-author { color: #667eea; font-weight: 600; margin-bottom: 8px; }
        .book-description { color: #666; font-size: 0.95em; margin-bottom: 8px; line-height: 1.5; }
        .book-meta { display: flex; gap: 20px; font-size: 0.9em; color: #999; }
        .book-score { background: #667eea; color: white; padding: 2px 8px; border-radius: 4px; font-size: 0.85em; font-weight: 600; }
        .no-results { text-align: center; padding: 40px; color: #999; }
        .no-results-icon { font-size: 3em; margin-bottom: 10px; }
        .pagination { display: flex; justify-content: center; gap: 10px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; }
        .pagination button { padding: 8px 12px; border: 1px solid #ddd; background: white; color: #667eea; border-radius: 4px; cursor: pointer; font-weight: 600; transition: all 0.2s ease; }
        .pagination button:hover { background: #667eea; color: white; }
        .pagination .page-info { padding: 8px 12px; color: #666; }
        .loading { text-align: center; padding: 40px; color: #667eea; font-weight: 600; }
        @keyframes dots { 0%, 20% { content: ''; } 40% { content: '.'; } 60% { content: '..'; } 80%, 100% { content: '...'; } }
        .loading::after { content: ''; animation: dots 1.5s steps(4, end) infinite; }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>📚 Book Search</h1>
            <p>Search our collection of classic and modern literature</p>
        </header>
        <div class="controls">
            <button class="seed-btn" onclick="seedData()">🌱 Seed Sample Data</button>
            <button class="seed-btn" onclick="checkHealth()">❤️ Health Check</button>
        </div>
        <div class="status" id="status"></div>
        <div class="search-box">
            <input type="text" id="searchInput" placeholder="Search by title, author, description, or genre..." onkeypress="handleKeyPress(event)">
            <button onclick="search()">🔍 Search</button>
        </div>
        <div class="results-container">
            <div id="resultsContent">
                <div class="no-results">
                    <div class="no-results-icon">🔍</div>
                    <p>Start searching to discover amazing books</p>
                </div>
            </div>
        </div>
    </div>
    <script>
        let currentPage = 1;
        let currentQuery = '';
        function setStatus(message, type = 'info') {
            const statusEl = document.getElementById('status');
            statusEl.textContent = message;
            statusEl.style.color = type === 'error' ? '#ff6b6b' : '#fff';
        }
        async function seedData() {
            try {
                setStatus('🌱 Seeding data...');
                const response = await fetch('/api/data/seed', { method: 'POST' });
                const data = await response.json();
                if (data.success) {
                    setStatus(\`✅ Successfully seeded \${data.count} books!\`);
                    setTimeout(() => setStatus(''), 3000);
                } else {
                    setStatus('❌ ' + (data.error || 'Seeding failed'), 'error');
                }
            } catch (error) {
                setStatus('❌ Error: ' + error.message, 'error');
            }
        }
        async function checkHealth() {
            try {
                setStatus('❤️ Checking health...');
                const response = await fetch('/api/health');
                const data = await response.json();
                if (data.success) {
                    setStatus('✅ Server and Elasticsearch are healthy!');
                    setTimeout(() => setStatus(''), 3000);
                } else {
                    setStatus('❌ Health check failed', 'error');
                }
            } catch (error) {
                setStatus('❌ Error: ' + error.message, 'error');
            }
        }
        async function search(page = 1) {
            const query = document.getElementById('searchInput').value.trim();
            if (!query) {
                setStatus('⚠️ Please enter a search term', 'error');
                return;
            }
            currentQuery = query;
            currentPage = page;
            try {
                const resultsContent = document.getElementById('resultsContent');
                resultsContent.innerHTML = '<div class="loading">Searching</div>';
                const response = await fetch(\`/api/search?query=\${encodeURIComponent(query)}&page=\${page}\`);
                const data = await response.json();
                if (!data.success) {
                    resultsContent.innerHTML = \`<div class="no-results"><div class="no-results-icon">❌</div><p>Error: \${data.error}</p></div>\`;
                    return;
                }
                if (data.results.length === 0) {
                    resultsContent.innerHTML = \`<div class="no-results"><div class="no-results-icon">📭</div><p>No books found for "\${query}"</p></div>\`;
                    return;
                }
                let html = \`
                    <div class="results-header">
                        <h2>Search Results</h2>
                        <p>Found \${data.total} book\${data.total !== 1 ? 's' : ''}</p>
                    </div>
                \`;
                data.results.forEach(book => {
                    html += \`
                        <div class="book-item">
                            <div class="book-title">\${escapeHtml(book.title)}</div>
                            <div class="book-author">by \${escapeHtml(book.author)}</div>
                            <div class="book-description">\${escapeHtml(book.description)}</div>
                            <div class="book-meta">
                                <span>📅 \${book.year}</span>
                                <span>📂 \${escapeHtml(book.genre)}</span>
                                <span class="book-score">Score: \${book.score.toFixed(2)}</span>
                            </div>
                        </div>
                    \`;
                });
                if (data.pages > 1) {
                    html += '<div class="pagination">';
                    if (page > 1) {
                        html += \`<button onclick="search(1)">« First</button>\`;
                        html += \`<button onclick="search(\${page - 1})">‹ Previous</button>\`;
                    }
                    html += \`<span class="page-info">Page \${page} of \${data.pages}</span>\`;
                    if (page < data.pages) {
                        html += \`<button onclick="search(\${page + 1})">Next ›</button>\`;
                        html += \`<button onclick="search(\${data.pages})">Last »</button>\`;
                    }
                    html += '</div>';
                }
                resultsContent.innerHTML = html;
                setStatus(\`✅ Found \${data.total} result\${data.total !== 1 ? 's' : ''}\`);
            } catch (error) {
                resultsContent.innerHTML = \`<div class="no-results"><div class="no-results-icon">❌</div><p>Error: \${error.message}</p></div>\`;
                setStatus('❌ Search failed: ' + error.message, 'error');
            }
        }
        function handleKeyPress(event) {
            if (event.key === 'Enter') { search(); }
        }
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }
        window.addEventListener('load', () => {
            setStatus('Ready to search! 🚀');
            setTimeout(() => setStatus(''), 3000);
        });
    </script>
</body>
</html>`;
    fs.writeFileSync(indexHtmlPath, htmlContent);
    console.log('✅ Created index.html');
  } else {
    console.log('✅ index.html already exists');
  }

  console.log('\n🎉 Setup complete!\n');
  console.log('Next steps:');
  console.log('  1. npm install (if not done already)');
  console.log('  2. npm start (or node app.js)');
  console.log('  3. Open http://localhost:3000 in your browser');
  console.log('  4. Click "🌱 Seed Sample Data"');
  console.log('  5. Start searching!\n');
}

bootstrap().catch(error => {
  console.error('❌ Setup failed:', error);
  process.exit(1);
});
