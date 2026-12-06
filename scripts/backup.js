import { chmodSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { DatabaseSync, backup } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const source = resolve(process.env.SQLITE_PATH || fileURLToPath(new URL('../data/caderno.sqlite', import.meta.url)));
const date = new Date().toISOString().replace(/[:.]/g, '-');
const destination = fileURLToPath(new URL('../backups/caderno-' + date + '.sqlite', import.meta.url));
if (!existsSync(source)) throw new Error('Inicie o Caderno Aberto antes de gerar um backup.');
mkdirSync(fileURLToPath(new URL('../backups/', import.meta.url)), { recursive: true, mode: 0o700 });
const db = new DatabaseSync(source, { readOnly: true });
try {
  await backup(db, destination);
  chmodSync(destination, 0o600);
  console.log(destination);
} finally {
  db.close();
}
