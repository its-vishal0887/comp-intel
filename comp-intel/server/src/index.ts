import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import ingestSalaryRouter from './routes/ingestSalary';
import salariesRouter from './routes/salaries';
import companyRouter from './routes/company';
import compareRouter from './routes/compare';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/ingest-salary', ingestSalaryRouter);
app.use('/api/salaries', salariesRouter);
app.use('/api/company', companyRouter);
app.use('/api/compare', compareRouter);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'not_found', message: 'Route not found' });
});

// Global error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[Global Error]', err);
  res.status(500).json({ error: 'internal_error', message: 'An unexpected error occurred' });
});

if (process.env.NODE_ENV !== 'production' || process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`\n🚀 Comp Intel API running at http://localhost:${PORT}`);
    console.log(`   Health: http://localhost:${PORT}/api/health`);
    console.log(`   Salaries: http://localhost:${PORT}/api/salaries\n`);
  });
}

export default app;
