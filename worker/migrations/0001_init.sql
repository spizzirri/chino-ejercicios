CREATE TABLE IF NOT EXISTS ejercicios (
  id TEXT PRIMARY KEY,
  tipo TEXT NOT NULL CHECK (tipo IN ('opcion_multiple', 'unir_hanzi_pinyin', 'ordenar_oracion', 'escuchar_elegir')),
  consigna TEXT NOT NULL,
  opciones TEXT NOT NULL,
  respuesta TEXT NOT NULL,
  tema TEXT NOT NULL,
  fecha TEXT NOT NULL,
  explicacion TEXT,
  audio TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_ejercicios_tipo ON ejercicios(tipo);
CREATE INDEX IF NOT EXISTS idx_ejercicios_tema ON ejercicios(tema);
CREATE INDEX IF NOT EXISTS idx_ejercicios_fecha ON ejercicios(fecha);
