const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, 'events.json');
function readDB() {
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8')) || [];
  } catch (e) {
    return [];
  }
}
function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

// Helpers
function nextId(items) {
  return items.length ? Math.max(...items.map(i => i.id)) + 1 : 1;
}

// API
app.get('/api/events', (req, res) => {
  const events = readDB();
  res.json(events);
});

app.post('/api/events', (req, res) => {
  const events = readDB();
  const { title, date, location, description } = req.body;
  const event = { id: nextId(events), title, date, location, description };
  events.push(event);
  writeDB(events);
  res.status(201).json(event);
});

app.put('/api/events/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const events = readDB();
  const idx = events.findIndex(e => e.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  events[idx] = { ...events[idx], ...req.body };
  writeDB(events);
  res.json(events[idx]);
});

app.delete('/api/events/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  let events = readDB();
  const before = events.length;
  events = events.filter(e => e.id !== id);
  if (events.length === before) return res.status(404).json({ error: 'Not found' });
  writeDB(events);
  res.status(204).end();
});

// Serve built frontend if present
const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
