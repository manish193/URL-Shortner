import client from 'prom-client';
import { NextFunction, Request, Response } from 'express';

const registry = new client.Registry();
client.collectDefaultMetrics({ register: registry });

const httpRequestDurationMs = new client.Histogram({
  name: 'http_request_duration_ms',
  help: 'Duration of HTTP requests in ms',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [25, 50, 100, 200, 400, 800, 1600]
});

registry.registerMetric(httpRequestDurationMs);

function metricsMiddleware(req: Request, res: Response, next: NextFunction): void {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const end = process.hrtime.bigint();
    const durationMs = Number(end - start) / 1_000_000;
    const route = req.route?.path || req.path || 'unknown';
    httpRequestDurationMs
      .labels(req.method, route, res.statusCode.toString())
      .observe(durationMs);
  });
  next();
}

export { registry, httpRequestDurationMs, metricsMiddleware };