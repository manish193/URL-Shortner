import { randomBytes } from 'crypto';

export function generateId(length = 8): string {
  return randomBytes(length).toString('base64url').slice(0, length);
}