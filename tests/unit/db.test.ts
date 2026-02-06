import { initDb } from '../../src/db';

describe('initDb', () => {
  test('throws when inserting a provided id that already exists', () => {
    const db = initDb(':memory:');
    db.createShort('https://example.com', 'custom-id');

    expect(() => db.createShort('https://example.com/other', 'custom-id')).toThrow(
      'Short id already exists'
    );

    db.close();
  });
});