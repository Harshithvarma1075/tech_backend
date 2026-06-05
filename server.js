import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import fs from 'fs';
import path from 'path';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Read db.json
const dbPath = path.join(__dirname, 'db.json');
const readDatabase = () => {
  const data = fs.readFileSync(dbPath, 'utf-8');
  return JSON.parse(data);
};

// Routes
app.get('/api/technologies', (req, res) => {
  try {
    const db = readDatabase();
    res.json(db.technologies);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch technologies' });
  }
});

app.get('/api/technologies/:id', (req, res) => {
  try {
    const db = readDatabase();
    const technology = db.technologies.find(tech => tech.id === parseInt(req.params.id));
    
    if (!technology) {
      return res.status(404).json({ error: 'Technology not found' });
    }
    
    res.json(technology);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch technology' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
