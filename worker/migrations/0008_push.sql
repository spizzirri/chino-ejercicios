-- Suscripciones Web Push y el último video ya avisado. No se aplica en el deploy.
-- Correr a mano, después del merge:
--   npx wrangler d1 execute chino-ejercicios-db --remote --file=worker/migrations/0008_push.sql

CREATE TABLE IF NOT EXISTS push_suscripciones (
  endpoint TEXT PRIMARY KEY,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  creado TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS push_estado (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  video_id TEXT NOT NULL,
  fecha TEXT NOT NULL
);
