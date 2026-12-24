import { mezclar } from "/js/ui.js";

export const PREGUNTAS_EXAMEN_UNIDAD = 14;
export function examenCompleto(ronda, cantidad, unidades) {
  const ids = new Set(ronda.map((e) => e.id).filter(Boolean));
  const incluidas = new Set(ronda.map((e) => e.unidad));
  return (
    ronda.length === cantidad &&
    ids.size === cantidad &&
    unidades.every((u) => incluidas.has(u))
  );
}

const TIPOS = [
  "comprension_lectora",
  "opcion_multiple",
  "unir_hanzi_pinyin",
  "ordenar_oracion",
  "escuchar_elegir",
];
const MAX_LECTURAS = 2; // los párrafos son largos: 2 alcanzan para que el examen no se haga eterno

// Examen de la Unidad N: n preguntas (12–14) repartidas entre los 5 tipos, sin repetir ejercicios.
// Primero 1 de cada tipo, después se reparte por rondas; la lectura se limita a MAX_LECTURAS.
export function armarExamenUnidad(lista, u, n = PREGUNTAS_EXAMEN_UNIDAD) {
  const porTipo = {};
  const vistos = new Set();
  for (const e of mezclar(lista.filter((x) => x.unidad === u))) {
    if (vistos.has(e.id)) continue;
    vistos.add(e.id);
    (porTipo[e.tipo] ||= []).push(e);
  }
  const elegidos = [];
  const cupoLectura = () => (porTipo.comprension_lectora ? MAX_LECTURAS : 0);
  let progreso = true;
  while (elegidos.length < n && progreso) {
    progreso = false;
    for (const tipo of TIPOS) {
      if (elegidos.length >= n) break;
      const tomados = elegidos.filter((e) => e.tipo === tipo).length;
      if (tipo === "comprension_lectora" && tomados >= cupoLectura()) continue;
      const cola = porTipo[tipo];
      if (cola && cola.length) {
        elegidos.push(cola.pop());
        progreso = true;
      }
    }
  }
  return mezclar(elegidos);
}
