-- Órdenes extra válidos de ordenar_oracion (JSON: array de arrays de fichas).
-- No se aplica en el deploy. Correr a mano, después del merge:
--   npx wrangler d1 execute chino-ejercicios-db --remote --file=worker/migrations/0011_alternativas.sql

ALTER TABLE ejercicios ADD COLUMN alternativas TEXT;
