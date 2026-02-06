import express, { Request, Response, Router } from 'express';
import { Database } from './interfaces/database';
import { isValidUrl } from './utils/validation';

export default function createRouter(db: Database): Router {
  const router = express.Router();

  router.post('/shorten', (req: Request, res: Response) => {
    const { url } = req.body || {};

    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid "url" in request body' });
    }

    if (!isValidUrl(url)) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    try {
      const record = db.createShort(url);
      const base = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
      return res.status(201).json({
        id: record.id,
        shortUrl: `${base}/${record.id}`,
        url: record.url
      });
    } catch (e: any) {
      // If insertion failed for some reason
      return res.status(500).json({ error: e && e.message ? e.message : 'Failed to create short url' });
    }
  });

  router.get('/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Missing id parameter' });
    }

    const original = db.getUrl(id);
    if (!original) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    return res.redirect(302, original);
  });

  return router;
}
