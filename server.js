import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import apiRouter from './server/api.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api', apiRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Serve Vite production build static assets if exists
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

// For any other route, send index.html (SPA client-side routing)
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🦷 Aesthetic Dental Clinic Server running on port ${PORT}`);
  console.log(`📡 API Endpoints available at:`);
  console.log(`   - POST http://localhost:${PORT}/api/contact`);
  console.log(`   - POST http://localhost:${PORT}/api/send-appointment`);
});
