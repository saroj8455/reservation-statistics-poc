import express from 'express';
import cors from 'cors';
import { sequelize } from './models/index.js';
import statsRoutes from './routes/stats.routes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/stats', statsRoutes);

app.get('/health', (_req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('SQLite connected');
    app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
  } catch (e) {
    console.error('DB connection failed:', e);
    process.exit(1);
  }
})();
