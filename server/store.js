import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export function openStore(path) {
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS records (
      id TEXT PRIMARY KEY, type TEXT NOT NULL, data TEXT NOT NULL,
      version TEXT, created INTEGER NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS media (
      id TEXT PRIMARY KEY, body BLOB NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS team (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      password TEXT NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      expires INTEGER NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS activity (
      id TEXT PRIMARY KEY, kind TEXT NOT NULL, category TEXT NOT NULL, result TEXT NOT NULL
    ) STRICT;
    CREATE INDEX IF NOT EXISTS activity_totals ON activity(kind, category, result);
  `);

  const listRecords = db.prepare('SELECT * FROM records ORDER BY created, rowid');
  const newRecord = db.prepare('INSERT OR IGNORE INTO records VALUES (?, ?, ?, ?, ?)');
  const updateRecord = db.prepare(`
    UPDATE records SET type = ?, data = ?, version = ?, created = ?
    WHERE id = ? AND version = ?
  `);
  const addMetric = db.prepare('INSERT OR IGNORE INTO activity VALUES (?, ?, ?, ?)');
  const metrics = db.prepare(`
    SELECT kind, category, result, COUNT(*) AS count
    FROM activity GROUP BY kind, category, result ORDER BY kind, category
  `);
  const getMedia = db.prepare('SELECT body FROM media WHERE id = ?');
  const putMedia = db.prepare('INSERT INTO media VALUES (?, ?)');

  return {
    db,
    listRecords: () => listRecords.all().map(row => ({ ...row, data: JSON.parse(row.data) })),
    saveRecord(record) {
      const { id, type, data, version, base } = record;
      const json = JSON.stringify(data);
      const now = Date.now();
      if (base) return updateRecord.run(type, json, version, now, id, base).changes === 1;
      return newRecord.run(id, type, json, version ?? null, now).changes === 1;
    },
    addMetric: ({ id, kind, group, result }) => addMetric.run(id, kind, group, result),
    totals() {
      const groups = new Map();
      for (const { kind, category, result, count } of metrics.iterate()) {
        const key = kind + '\0' + category;
        if (!groups.has(key)) groups.set(key, { kind, group: category, counts: {} });
        groups.get(key).counts[result] = count;
      }
      return [...groups.values()];
    },
    getMedia: id => getMedia.get(id)?.body,
    putMedia: (id, bytes) => putMedia.run(id, bytes)
  };
}
