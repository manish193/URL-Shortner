import { isValidUrl } from '../../src/utils/validation';

describe('isValidUrl', () => {
  test('accepts valid http and https URLs', () => {
    expect(isValidUrl('http://example.com')).toBe(true);
    expect(isValidUrl('https://example.com/path?x=1')).toBe(true);
  });

  test('rejects non-http(s) protocols', () => {
    expect(isValidUrl('ftp://example.com')).toBe(false);
    expect(isValidUrl('mailto:someone@example.com')).toBe(false);
  });

  test('rejects malformed URLs', () => {
    expect(isValidUrl('not-a-url')).toBe(false);
    expect(isValidUrl('')).toBe(false);
  });
});
