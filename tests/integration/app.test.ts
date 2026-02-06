import request from 'supertest';
import express from 'express';
import createRouter from '../../src/routes';
import { initDb } from '../../src/db';
import { Database } from '../../src/interfaces/database';
import { registry } from '../../src/utils/metrics';

describe('API integration', () => {
  let db: Database;
  let app: express.Express;

  beforeEach(() => {
    db = initDb(':memory:');
    app = express();
    app.use(express.json());
    app.use('/', createRouter(db));
    app.get('/metrics', async (req, res) => {
      res.set('Content-Type', registry.contentType);
      res.end(await registry.metrics());
    });
  });

  afterEach(() => {
    db.close();
  });

  test('POST /shorten creates a short id and GET /:id redirects', async () => {
    const post = await request(app)
      .post('/shorten')
      .send({ url: 'https://example.com' })
      .expect(201);

    expect(post.body).toHaveProperty('id');
    expect(post.body).toHaveProperty('shortUrl');
    expect(post.body.url).toBe('https://example.com');

    const id = post.body.id as string;

    const get = await request(app).get(`/${id}`).expect(302);
    expect(get.header.location).toBe('https://example.com');
  });

  test('POST /shorten with invalid URL returns 400', async () => {
    await request(app).post('/shorten').send({ url: 'not-a-url' }).expect(400);
  });

  test('GET /metrics returns Prometheus metrics', async () => {
    const res = await request(app).get('/metrics').expect(200);
    expect(res.text).toContain('http_request_duration_ms');
  });
});
