import { UrlRecord } from '../models/url-record';

export type Database = {
  createShort: (url: string, id?: string) => UrlRecord;
  getUrl: (id: string) => string | null;
  close: () => void;
};