const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'wishes.json');
const VISITORS_FILE = path.join(__dirname, 'data', 'visitors.json');

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Helper: read JSON file
function readJSON(filePath, defaultVal) {
    try {
        if (!fs.existsSync(filePath)) return defaultVal;
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch {
        return defaultVal;
    }
}

// Helper: write JSON file
function writeJSON(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// ── VISITORS ──────────────────────────────────────────────
// GET /api/visitors  → returns { count }
app.get('/api/visitors', (req, res) => {
    const data = readJSON(VISITORS_FILE, { count: 0 });
    data.count += 1;
    writeJSON(VISITORS_FILE, data);
    res.json({ count: data.count });
});

// ── WISHES / GUESTBOOK ────────────────────────────────────
// GET /api/wishes  → returns array of wish objects
app.get('/api/wishes', (req, res) => {
    const wishes = readJSON(DATA_FILE, []);
    res.json(wishes);
});

// POST /api/wishes  → { name, message }  → saves & returns new wish
app.post('/api/wishes', (req, res) => {
    const { name, message } = req.body;
    if (!name || !message) {
        return res.status(400).json({ error: 'Name and message are required.' });
    }
    const wishes = readJSON(DATA_FILE, []);
    const wish = {
        id: Date.now(),
        name: name.trim().substring(0, 60),
        message: message.trim().substring(0, 300),
        date: new Date().toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
        })
    };
    wishes.unshift(wish); // newest first
    writeJSON(DATA_FILE, wishes);
    res.status(201).json(wish);
});

// DELETE /api/wishes/:id  → removes a wish by id
app.delete('/api/wishes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    let wishes = readJSON(DATA_FILE, []);
    const before = wishes.length;
    wishes = wishes.filter(w => w.id !== id);
    if (wishes.length === before) return res.status(404).json({ error: 'Not found.' });
    writeJSON(DATA_FILE, wishes);
    res.json({ success: true });
});

// ── FALLBACK ──────────────────────────────────────────────
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🎂 Birthday server running at http://localhost:${PORT}`);
});
