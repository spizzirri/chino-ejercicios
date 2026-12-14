-- Unidad del libro 《新HSK教程 1》 (1..15). Opcional para no romper ejercicios viejos.
ALTER TABLE ejercicios ADD COLUMN unidad INTEGER;
CREATE INDEX IF NOT EXISTS idx_ejercicios_unidad ON ejercicios(unidad);
