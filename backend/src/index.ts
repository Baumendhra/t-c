import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import rateLimit from 'express-rate-limit';
import analyzeRouter from './routes/analyze.js';
import { errorHandler } from './middleware/errorHandler.js';

// Load environment variables from root or local .env
dotenv.config({ path: path.resolve(process.cwd(), '../.env') });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Basic security rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: true,
    message: "Too many requests from this IP, please try again after 15 minutes."
  }
});

app.use(limiter);
app.use(cors());
app.use(express.json({ limit: '15mb' }));

// API Routes
app.use('/api', analyzeRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'TC-AI Backend API',
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here'),
    model: process.env.GEMINI_MODEL || 'gemini-flash-latest',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 TC-AI Backend Server running on http://localhost:${PORT}`);
});

export default app;
