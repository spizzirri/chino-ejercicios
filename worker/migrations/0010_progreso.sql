-- Progreso compartido del jugador (un solo perfil, sin login).
-- No se aplica en el deploy. Correr a mano, después del merge:
--   npx wrangler d1 execute chino-ejercicios-db --remote --file=worker/migrations/0010_progreso.sql

CREATE TABLE IF NOT EXISTS progreso (
  id TEXT PRIMARY KEY,
  documento TEXT NOT NULL,
  actualizado_en TEXT NOT NULL
);
