# URL Shortener (Node.js)

This repository implements a simple URL shortener in Node.js with full test coverage.

Features:
- Express-based HTTP API
- Short ID generation (nanoid)
- In-memory JSON-backed store (simple persistence to file)
- Input validation
- Unit and integration tests (Jest + Supertest)
- .gitignore and npm scripts

API
- POST /shorten
  - body: { "url": "https://example.com" }
  - response: { "id": "abc123", "shortUrl": "http://localhost:3000/abc123", "url": "https://example.com" }
- GET /:id
  - redirects (302) to original URL or 404 if not found

Quick start
1. npm install
2. npm test
3. npm start
4. POST /shorten to create a short URL, GET /:id to follow it.

Project layout (will be created):
- package.json
- .gitignore
- src/
  - index.js
  - store.js
  - routes.js
  - validators.js
- tests/
  - unit/
  - integration/
- data/
  - urls.json

Todo checklist
- [x] Analyze requirements
- [ ] Set up project structure and files
- [ ] Initialize package.json and install dependencies
- [ ] Implement Express server and routes
- [ ] Implement storage layer (file-backed JSON)
- [ ] Add input validation and error handling
- [ ] Add unit tests (Jest) for utilities
- [ ] Add integration tests (Supertest) for API
- [ ] Add .gitignore
- [ ] Verify tests pass and document run instructions

Notes
- I will create files step-by-step. Confirm this README and checklist, then I will create the project files (package.json, source files, tests, .gitignore) in subsequent steps.
