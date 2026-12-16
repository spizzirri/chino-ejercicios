// Niveles de frescura, racha y priorización. Puro: no toca el DOM ni localStorage.
export const DIA = 24 * 60 * 60 * 1000;
export const SEMANA = 7 * DIA;
export const ETIQUETAS = [
  "",
  "Nuevo",
  "En práctica",
  "Familiar",
  "Sólido",
  "Fresco",
];
export const PESO = { 1: 12, 2: 7, 3: 3, 4: 1.5, 5: 1 };

export function acotar(n) {
  return Math.max(1, Math.min(5, n | 0));
}

// El nivel guardado baja 1 por cada semana completa sin practicar, con piso 1.
export function nivelEfectivo(reg, ahora) {
  if (!reg || !reg.base) return 1;
  let semanas = Math.floor((ahora - reg.cuando) / SEMANA);
  if (!(semanas > 0)) semanas = 0;
  return acotar(reg.base - semanas);
}

// Parte del nivel efectivo (no penaliza dos veces) y reinicia el reloj.
export function aplicarRespuesta(reg, acierto, ahora) {
  return {
    base: acotar(nivelEfectivo(reg, ahora) + (acierto ? 1 : -1)),
    cuando: ahora,
  };
}

export function elegirPonderado(items, nivelDe, excluir, azar) {
  let candidatos = items.filter((x) => x !== excluir);
  if (!candidatos.length) candidatos = items.slice();
  if (!candidatos.length) return null;
  const pesos = candidatos.map((x) => PESO[nivelDe(x)] || 1);
  let total = 0;
  for (const p of pesos) total += p;
  let r = azar() * total;
  for (let i = 0; i < candidatos.length; i++) {
    r -= pesos[i];
    if (r < 0) return candidatos[i];
  }
  return candidatos[candidatos.length - 1];
}

// La racha es compartida entre múltiple opción y flashcards. El récord no baja.
export function pasoRacha(racha, acierto) {
  const actual = acierto ? (racha.actual || 0) + 1 : 0;
  const previo = racha.record || 0;
  const record = Math.max(previo, actual);
  return {
    actual,
    record,
    nuevoRecord: !!(acierto && actual > previo && actual >= 2),
  };
}
