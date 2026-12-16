-- Ejercicios de la sección Videos. No se aplica en el deploy.
-- Correr a mano, antes de la semilla:
--   npx wrangler d1 execute chino-ejercicios-db --remote --file=worker/migrations/0007_videos.sql
--   npx wrangler d1 execute chino-ejercicios-db --remote --file=seed/videos/ejercicios.sql

CREATE TABLE IF NOT EXISTS ejercicios_video (
  id TEXT PRIMARY KEY,
  video TEXT NOT NULL,
  orden INTEGER NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('opcion_multiple', 'unir_hanzi_pinyin', 'ordenar_oracion', 'escuchar_elegir', 'comprension_lectora')),
  consigna TEXT NOT NULL,
  opciones TEXT NOT NULL,
  respuesta TEXT NOT NULL,
  tema TEXT NOT NULL,
  explicacion TEXT,
  audio TEXT,
  pinyin TEXT,
  marca_s REAL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_ejercicios_video_video ON ejercicios_video (video, orden);
