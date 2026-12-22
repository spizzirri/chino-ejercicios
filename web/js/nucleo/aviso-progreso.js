// Aviso de que el progreso local cambió. Quien guarda no conoce la sincronización.
import {
  estaAplicando,
  marcarEscritura,
  marcarReset,
} from "/js/nucleo/instantanea-progreso.js";

const oyentes = new Set();

export function alCambiarProgreso(fn) {
  oyentes.add(fn);
  return () => oyentes.delete(fn);
}

export function avisarCambioProgreso(seccion, { reset = false } = {}) {
  if (estaAplicando()) return;
  if (reset) marcarReset(seccion);
  else marcarEscritura(seccion);
  for (const fn of oyentes) fn(seccion, { reset });
}
