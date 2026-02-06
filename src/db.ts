import { dirname } from 'path';
import { mkdirSync } from 'fs';
import { generateId } from './utils/id';
import { UrlRecord } from './models/url-record';
import { Database } from './interfaces/database';

const CREATE_URLS_TABLE = `
  CREATE TABLE IF NOT EXISTS urls (
    id TEXT PRIMARY KEY,
    url TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );
`;

const INSERT_URL_SQL = 'INSERT INTO urls (id, url, created_at) VALUES (?, ?, ?)';
const SELECT_URL_SQL = 'SELECT url FROM urls WHERE id = ?';
const CHECK_URL_SQL = 'SELECT 1 FROM urls WHERE id = ?';

type DbStatements = {
  insertUrl: any;
  getUrl: any;
  hasUrl: any;
};

function ensureSchema(db: any): void {
  db.exec(CREATE_URLS_TABLE);
}

function prepareStatements(db: any): DbStatements {
  return {
    insertUrl: db.prepare(INSERT_URL_SQL),
    getUrl: db.prepare(SELECT_URL_SQL),
    hasUrl: db.prepare(CHECK_URL_SQL)
  };
}

export function initDb(dbFile: string): Database {
  // Use require to avoid depending on types at runtime in this assignment scaffold.
  // The package.json includes better-sqlite3 as a dependency.
  // At runtime this will load the native sqlite binding.
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const BetterSqlite3: any = require('better-sqlite3');
  mkdirSync(dirname(dbFile), { recursive: true });
  const db = new BetterSqlite3(dbFile);

  ensureSchema(db);
  const statements = prepareStatements(db);

  function hasId(id: string): boolean {
    return Boolean(statements.hasUrl.get(id));
  }

  function createShort(url: string, id?: string): UrlRecord {
    let generated = id || generateId(8);
    if (id && hasId(generated)) {
      throw new Error('Short id already exists');
    }
    while (!id && hasId(generated)) {
      generated = generateId(8);
    }
    const now = Date.now();
    statements.insertUrl.run(generated, url, now);
    return { id: generated, url, createdAt: now };
  }

  function getUrl(id: string): string | null {
    const row = statements.getUrl.get(id);
    return row ? row.url : null;
  }

  function close(): void {
    try {
      db.close();
    } catch (e) {
      // ignore
    }
  }

  return { createShort, getUrl, close };
}
