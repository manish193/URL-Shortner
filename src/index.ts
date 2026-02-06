import express, { ErrorRequestHandler } from 'express';
import pinoHttp from 'pino-http';
import dotenv from 'dotenv';
import createRouter from './routes';
import { initDb } from './db';
import { Database } from './interfaces/database';
import { DEFAULT_DB_FILE, DEFAULT_PORT } from './constants';
import logger from './utils/logger';
import { metricsMiddleware, registry } from './utils/metrics';

dotenv.config();

const app = express();
app.use(express.json());
app.use(pinoHttp());

app.use(metricsMiddleware);

const dbFile = process.env.DB_FILE || DEFAULT_DB_FILE;
const db: Database = initDb(dbFile);

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', registry.contentType);
  res.end(await registry.metrics());
});

app.use('/', createRouter(db));

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  // eslint-disable-next-line no-console
  logger.error(err);
  res.status((err && (err as any).status) || 500).json({ error: (err && (err as any).message) || 'Internal Server Error' });
};

app.use(errorHandler);

if (require.main === module) {
  const port = Number(process.env.PORT) || DEFAULT_PORT;
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`URL shortener running on http://localhost:${port}`);
  });
}

export default app;
