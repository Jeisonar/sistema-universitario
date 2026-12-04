import { DatabaseSync } from 'node:sqlite';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { insertarDatosIniciales } from './semilla.js';

export function conectarBaseDatos(rutaPersonalizada) {
  const ruta =
    rutaPersonalizada ||
    fileURLToPath(new URL('../../data/campus.sqlite', import.meta.url));

  if (ruta !== ':memory:') mkdirSync(dirname(ruta), { recursive: true });

  const db = new DatabaseSync(ruta);
  const esquema = readFileSync(
    new URL('../../database/esquema.sql', import.meta.url),
    'utf8',
  );

  db.exec(esquema);
  db.exec('PRAGMA journal_mode = WAL');
  insertarDatosIniciales(db);
  return db;
}
