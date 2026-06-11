import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'db.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Database read helper
const readDb = () => {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading db.json:', error);
    return { incidents: [], alerts: [], routes: {}, kb: [] };
  }
};

// Database write helper
const writeDb = (data) => {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing to db.json:', error);
  }
};

// 1. GET /api/incidents
app.get('/api/incidents', (req, res) => {
  const db = readDb();
  res.json(db.incidents || []);
});

// 2. POST /api/incidents
app.post('/api/incidents', (req, res) => {
  const db = readDb();
  const newIncident = req.body;
  
  // Create unique id
  newIncident.id = db.incidents.length > 0 
    ? Math.max(...db.incidents.map(i => i.id)) + 1 
    : 1;

  db.incidents.unshift(newIncident);
  writeDb(db);

  res.status(201).json(newIncident);
});

// 3. GET /api/alerts
app.get('/api/alerts', (req, res) => {
  const db = readDb();
  res.json(db.alerts || []);
});

// 4. GET /api/routes
app.get('/api/routes', (req, res) => {
  const db = readDb();
  res.json(db.routes || {});
});

// 5. POST /api/assistant (Simulated RAG)
app.post('/api/assistant', (req, res) => {
  const { query } = req.body;
  if (!query) {
    return res.status(400).json({ error: 'Query parameter is required' });
  }

  const db = readDb();
  const queryText = query.toLowerCase();

  // Search dynamically inside active incidents first
  const matchingIncidents = (db.incidents || []).filter(incident => 
    incident.title.toLowerCase().includes(queryText) ||
    incident.description.toLowerCase().includes(queryText) ||
    incident.district.toLowerCase().includes(queryText) ||
    incident.type.toLowerCase().includes(queryText)
  );

  // Search matching preloaded KB suggestions
  const matchedKB = (db.kb || []).find(kb => 
    queryText.includes(kb.query.toLowerCase()) ||
    kb.query.toLowerCase().includes(queryText)
  );

  if (matchingIncidents.length > 0 && queryText.length > 2) {
    const incidentDetails = matchingIncidents.slice(0, 3).map((inc, idx) => 
      `**${idx + 1}. [${inc.risk} Risk] ${inc.title}**\n   *Type*: ${inc.type} | *District*: ${inc.district}\n   *Details*: ${inc.description}`
    ).join('\n\n');

    return res.json({
      text: `RAG Retrieval Success: I found **${matchingIncidents.length} matching events** in active database vectors for your query: "${query}".\n\n${incidentDetails}\n\n*System Recommendation*: Check the interactive Crime Map to view the pin overlays and surrounding hazard density maps.`
    });
  } else if (matchedKB) {
    return res.json({
      text: matchedKB.reply,
      hasChart: matchedKB.hasChart,
      chartType: matchedKB.chartType,
      chartData: matchedKB.chartData
    });
  } else {
    // Fallback response parsing keywords
    const districtsList = Array.from(new Set((db.incidents || []).map(i => i.district)));
    return res.json({
      text: `I've analyzed your query: *" ${query} "*. I did not find an exact keyword match in our local RAG vectors.
          
Current vector space has **${db.incidents.length} total active incidents** mapped.
Try querying for districts like **${districtsList.slice(0, 4).join(', ')}** or types like **Theft, Assault, Harassment**.`
    });
  }
});

app.listen(PORT, () => {
  console.log(`SafeSphere Backend running on http://localhost:${PORT}`);
});
