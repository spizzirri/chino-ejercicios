-- Píldoras de Curiosidades. No se aplica en el deploy.
-- Correr a mano, después del merge, y recién ahí cargar las píldoras:
--   npx wrangler d1 execute chino-ejercicios-db --remote --file=worker/migrations/0009_curiosidades.sql

CREATE TABLE IF NOT EXISTS curiosidades (
  id TEXT PRIMARY KEY,
  fecha TEXT NOT NULL,
  categoria TEXT NOT NULL,
  titulo TEXT NOT NULL,
  emoji TEXT,
  cuerpo TEXT NOT NULL,
  imagen TEXT,
  fuentes TEXT NOT NULL DEFAULT '[]',
  creado_en TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_curiosidades_fecha ON curiosidades (fecha, id);
