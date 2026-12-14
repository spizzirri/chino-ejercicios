-- Agrega el tipo comprension_lectora. SQLite no permite cambiar un CHECK con ALTER,
-- así que se recrea la tabla copiando los datos (incluye la columna unidad de 0002).
CREATE TABLE ejercicios_nueva (
  id TEXT PRIMARY KEY,
  tipo TEXT NOT NULL CHECK (tipo IN ('opcion_multiple', 'unir_hanzi_pinyin', 'ordenar_oracion', 'escuchar_elegir', 'comprension_lectora')),
  consigna TEXT NOT NULL,
  opciones TEXT NOT NULL,
  respuesta TEXT NOT NULL,
  tema TEXT NOT NULL,
  fecha TEXT NOT NULL,
  explicacion TEXT,
  audio TEXT,
  unidad INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
INSERT INTO ejercicios_nueva (id, tipo, consigna, opciones, respuesta, tema, fecha, explicacion, audio, unidad, created_at)
  SELECT id, tipo, consigna, opciones, respuesta, tema, fecha, explicacion, audio, unidad, created_at FROM ejercicios;
DROP TABLE ejercicios;
ALTER TABLE ejercicios_nueva RENAME TO ejercicios;
CREATE INDEX IF NOT EXISTS idx_ejercicios_tipo ON ejercicios(tipo);
CREATE INDEX IF NOT EXISTS idx_ejercicios_tema ON ejercicios(tema);
CREATE INDEX IF NOT EXISTS idx_ejercicios_fecha ON ejercicios(fecha);
CREATE INDEX IF NOT EXISTS idx_ejercicios_unidad ON ejercicios(unidad);
