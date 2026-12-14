-- Lecciones dentro de cada unidad + teoría (vocabulario, gramática, diálogos) por unidad.
ALTER TABLE ejercicios ADD COLUMN leccion INTEGER;
CREATE INDEX IF NOT EXISTS idx_ejercicios_unidad_leccion ON ejercicios(unidad, leccion);
CREATE TABLE IF NOT EXISTS unidades_teoria (
  unidad INTEGER PRIMARY KEY,
  titulo TEXT NOT NULL,
  titulo_es TEXT NOT NULL,
  objetivos TEXT NOT NULL,
  lecciones TEXT NOT NULL,
  vocabulario TEXT NOT NULL,
  gramatica TEXT NOT NULL,
  dialogos TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
