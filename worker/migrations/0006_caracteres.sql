-- Caracteres (apunte HSK 1 y los que se publiquen después).
-- NO se aplica en el deploy. Correr a mano, antes de las semillas de seed/caracteres/:
--   npx wrangler d1 execute chino-ejercicios-db --remote --file=worker/migrations/0006_caracteres.sql

CREATE TABLE IF NOT EXISTS caracteres (
  hanzi TEXT PRIMARY KEY,
  pinyin TEXT NOT NULL,
  significado TEXT NOT NULL,
  categoria TEXT NOT NULL,
  nivel INTEGER NOT NULL DEFAULT 1,
  orden INTEGER NOT NULL DEFAULT 0,
  uso TEXT,
  radicales TEXT NOT NULL DEFAULT '[]',
  mnemotecnia TEXT NOT NULL DEFAULT '',
  ejemplo_hanzi TEXT,
  ejemplo_pinyin TEXT,
  ejemplo_es TEXT,
  ilustracion TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS caracteres_categorias (
  id TEXT PRIMARY KEY,
  zh TEXT NOT NULL,
  nombre TEXT NOT NULL,
  icono TEXT NOT NULL,
  descripcion TEXT NOT NULL,
  orden INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS caracteres_ejemplos (
  hanzi TEXT NOT NULL,
  orden INTEGER NOT NULL,
  oracion TEXT NOT NULL,
  pinyin TEXT NOT NULL,
  significado TEXT NOT NULL,
  PRIMARY KEY (hanzi, orden)
);

CREATE INDEX IF NOT EXISTS idx_caracteres_categoria ON caracteres (categoria, orden);
CREATE INDEX IF NOT EXISTS idx_caracteres_nivel ON caracteres (nivel, orden);
CREATE INDEX IF NOT EXISTS idx_caracteres_ejemplos_hanzi ON caracteres_ejemplos (hanzi, orden);
