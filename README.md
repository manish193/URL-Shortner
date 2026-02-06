# URL Shortener (TypeScript + SQLite)

A URL shortener service built with Express, TypeScript, and SQLite. Includes unit/integration tests, structured logging (Pino), and Prometheus metrics.

## Features
- Express-based HTTP API
- SQLite storage via `better-sqlite3`
- Short ID generation
- Input validation
- Pino HTTP logging
- Prometheus metrics at `/metrics`
- Unit + integration tests (Jest + Supertest)
- Dockerfile and .dockerignore

## API
- `POST /shorten`
  - body: `{ "url": "https://example.com" }`
  - response: `{ "id": "abc123", "shortUrl": "http://localhost:3000/abc123", "url": "https://example.com" }`
- `GET /:id`
  - redirects (302) to original URL or 404 if not found
- `GET /metrics`
  - Prometheus metrics

## Quick Start (Local)
```bash
npm install
npm test
npm start
```

## Docker
```bash
docker build -t url-shortner .
docker run --rm -p 3000:3000 url-shortner
```

## Testing Endpoints
### PowerShell
```powershell
Invoke-RestMethod -Method Post `
  -Uri "http://localhost:3000/shorten" `
  -ContentType "application/json" `
  -Body '{ "url": "https://example.com" }'
```

### WSL/Linux
```bash
curl -i -X POST "http://localhost:3000/shorten" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com"}'
```

### Metrics
```bash
curl http://localhost:3000/metrics
```

## Project Layout
```
src/
  constants.ts
  db.ts
  index.ts
  routes.ts
  interfaces/
    database.ts
  models/
    url-record.ts
  utils/
    id.ts
    logger.ts
    metrics.ts
    validation.ts
tests/
  unit/
  integration/
```

## Configuration
- `PORT` (default: 3000)
- `DB_FILE` (default: `data/urls.db`)
- `BASE_URL` (optional, used for short URL generation)
- `LOG_LEVEL` (default: `info`)
