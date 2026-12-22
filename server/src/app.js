import express from 'express';
import cors from 'cors';
import applications from './routes/applications.js';
import { notFound, errorHandler } from './middleware/errors.js';

const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/applications', applications);
app.use(notFound);
app.use(errorHandler);

export default app;
