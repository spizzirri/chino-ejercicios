// Progreso del jugador en localStorage (sin login).
import { avisarCambioProgreso } from "/js/nucleo/aviso-progreso.js";

const KEY = "chinito.progreso.v1";

function vacio() {
  return { ejercicios: {}, racha: 0, mejorRacha: 0, temas: {} };
}

export function cargar() {
  try {
    return { ...vacio(), ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return vacio();
  }
}
function guardar(p) {
  localStorage.setItem(KEY, JSON.stringify(p));
  avisarCambioProgreso("unidades");
}

export function registrar(ej, correcto) {
  const p = cargar();
  const e = p.ejercicios[ej.id] || { intentos: 0, aciertos: 0, ultimo: null };
  e.intentos++;
  if (correcto) e.aciertos++;
  e.ultimo = correcto ? "ok" : "mal";
  e.fecha = Date.now();
  p.ejercicios[ej.id] = e;
  const t = p.temas[ej.tema] || { intentos: 0, aciertos: 0 };
  t.intentos++;
  if (correcto) t.aciertos++;
  p.temas[ej.tema] = t;
  p.racha = correcto ? p.racha + 1 : 0;
  p.mejorRacha = Math.max(p.mejorRacha, p.racha);
  guardar(p);
  return p;
}

export function resetear() {
  localStorage.removeItem(KEY);
  localStorage.removeItem("chinito.examenes.v1");
  localStorage.removeItem("chinito.validadas.v1");
  localStorage.removeItem("chinito.examenes_unidad.v1");
  localStorage.removeItem(KEY_LEC);
  avisarCambioProgreso("unidades", { reset: true });
}

// Prioridad: primero los nunca respondidos, después los que fallaste, al final los acertados.
export function priorizar(lista) {
  const p = cargar();
  const peso = (ej) => {
    const e = p.ejercicios[ej.id];
    if (!e) return 0;
    if (e.ultimo === "mal") return 1;
    return 2;
  };
  return lista
    .map((ej) => ({ ej, w: peso(ej), r: Math.random() }))
    .sort((a, b) => a.w - b.w || a.r - b.r)
    .map((x) => x.ej);
}

// Muestra aleatoria ponderada sin repetir: los que fallaste pesan 4, los nunca vistos 3 y los acertados 1.
// Sirve para que cada partida de una lección sea distinta (8 al azar de 24+).
export const PESOS = { mal: 4, nuevo: 3, ok: 1 };
export function muestrear(lista, n, rnd = Math.random) {
  const p = cargar();
  const peso = (ej) => {
    const e = p.ejercicios[ej.id];
    return !e ? PESOS.nuevo : e.ultimo === "mal" ? PESOS.mal : PESOS.ok;
  };
  const pool = lista.map((ej) => ({ ej, w: peso(ej) })),
    out = [];
  while (out.length < n && pool.length) {
    let r = rnd() * pool.reduce((a, x) => a + x.w, 0),
      k = 0;
    for (; k < pool.length - 1; k++) {
      r -= pool[k].w;
      if (r < 0) break;
    }
    out.push(pool.splice(k, 1)[0].ej);
  }
  return out;
}

// ---------- Vidas ----------
// Lecciones: 3 vidas. Exámenes (de unidad e integradores): 2 vidas = 1 solo fallo permitido.
export const VIDAS_LECCION = 3,
  VIDAS_EXAMEN = 2;
export function crearVidas(tipo) {
  const max = tipo === "examen" ? VIDAS_EXAMEN : VIDAS_LECCION;
  return {
    max,
    vidas: max,
    fallos: 0,
    fallar() {
      if (this.vidas > 0) this.vidas--;
      this.fallos++;
      return this.vidas;
    },
    get sinVidas() {
      return this.vidas <= 0;
    },
  };
}
export const corazones = (v) =>
  "❤️".repeat(Math.max(0, v.vidas)) + "🤍".repeat(Math.max(0, v.max - v.vidas));
// Un examen se aprueba solo si se respondió todo con a lo sumo 1 fallo.
export const examenAprobado = (respondidas, total, fallos) =>
  respondidas === total && fallos <= 1;

// Lecciones completadas (para el "% realizado" del inicio). Se cuentan lecciones, no ejercicios: el banco es x4 a propósito.
// Una lección (1–3) está completada si terminaste una partida sin quedarte sin vidas. Retrocompatible: también cuenta
// si ya tenías acertados (última respuesta) al menos tantos ejercicios distintos de esa lección como trae una partida.
const KEY_LEC = "chinito.lecciones.v1";
export function leccionesCompletadas() {
  return leer(KEY_LEC, {});
}
export function registrarLeccionCompletada(u, l) {
  const m = leccionesCompletadas(),
    k = u + "-" + l;
  m[k] = { veces: (m[k]?.veces || 0) + 1, ultimo: Date.now() };
  localStorage.setItem(KEY_LEC, JSON.stringify(m));
  avisarCambioProgreso("unidades");
}
export function leccionCompletada(u, l, lista = [], minimo = 8) {
  if (leccionesCompletadas()[u + "-" + l]) return true;
  const p = cargar();
  return (
    lista.filter((e) => p.ejercicios[e.id]?.ultimo === "ok").length >= minimo
  );
}
// La lectura se completa al acertar todos sus ejercicios, como en el mapa.
export function lecturaCompletada(lista) {
  const progreso = cargar();
  return (
    lista.length > 0 &&
    lista.every((e) => progreso.ejercicios[e.id]?.ultimo === "ok")
  );
}

export function porcentajeRealizado(todos, minimo = 8) {
  const grupos = new Map();
  for (const e of todos)
    if (e.unidad && e.leccion >= 1 && e.leccion <= 4) {
      const k = e.unidad + "-" + e.leccion;
      if (!grupos.has(k))
        grupos.set(k, { u: e.unidad, l: e.leccion, lista: [] });
      grupos.get(k).lista.push(e);
    }
  let hechas = 0;
  for (const g of grupos.values())
    if (
      g.l === 4
        ? lecturaCompletada(g.lista)
        : leccionCompletada(g.u, g.l, g.lista, minimo)
    )
      hechas++;
  const total = grupos.size;
  return { hechas, total, pct: total ? Math.round((hechas / total) * 100) : 0 };
}

// Exámenes integradores: mejor puntaje y si se aprobó, por K (unidades 1..K).
const KEY_EX = "chinito.examenes.v1";
const KEY_VAL = "chinito.validadas.v1";
const leer = (k, def) => {
  try {
    return JSON.parse(localStorage.getItem(k) || "null") ?? def;
  } catch {
    return def;
  }
};
export function examenes() {
  return leer(KEY_EX, {});
}
export function registrarExamen(k, buenos, total, opts = {}) {
  const ex = examenes();
  const pct = Math.round((buenos / total) * 100),
    aprobado = opts.aprobado ?? pct >= 80;
  const prev = ex[k] || { mejor: 0, mejorPct: 0, aprobado: false, intentos: 0 };
  ex[k] = {
    mejor: Math.max(prev.mejor, buenos),
    mejorPct: Math.max(prev.mejorPct, pct),
    total,
    aprobado: prev.aprobado || aprobado,
    intentos: prev.intentos + 1,
    ultimo: Date.now(),
  };
  localStorage.setItem(KEY_EX, JSON.stringify(ex));
  if (aprobado) {
    const v = new Set(validadas());
    for (let u = 1; u <= k; u++) v.add(u);
    localStorage.setItem(KEY_VAL, JSON.stringify([...v].sort((a, b) => a - b)));
  }
  avisarCambioProgreso("unidades");
  return { pct, aprobado };
}
// Unidades "validadas por examen" (salteadas): siguen abiertas para practicar.
export function validadas() {
  return leer(KEY_VAL, []);
}
// Tras un integrador 1–K, las lecciones de 1..K se pueden jugar aunque no estén hechas.
// El examen de una sola unidad no entra acá: adentro sigue el orden de a una.
export function leccionesLibres(u) {
  return validadas().includes(u);
}
export function resetearExamenes() {
  localStorage.removeItem(KEY_EX);
  localStorage.removeItem(KEY_VAL);
  avisarCambioProgreso("unidades");
}

// ---------- Examen de cada unidad + bloqueo progresivo ----------
const KEY_EXU = "chinito.examenes_unidad.v1";
const APRUEBA = 80;
// { [unidad]: { mejor, mejorPct, total, aprobado, intentos, ultimo } }
export function examenesUnidad() {
  return leer(KEY_EXU, {});
}
export function registrarExamenUnidad(u, buenos, total, opts = {}) {
  const ex = examenesUnidad();
  const pct = total ? Math.round((buenos / total) * 100) : 0,
    aprobado = opts.aprobado ?? pct >= APRUEBA;
  const prev = ex[u] || { mejor: 0, mejorPct: 0, aprobado: false, intentos: 0 };
  ex[u] = {
    mejor: Math.max(prev.mejor, buenos),
    mejorPct: Math.max(prev.mejorPct, pct),
    total,
    aprobado: prev.aprobado || aprobado,
    intentos: prev.intentos + 1,
    ultimo: Date.now(),
  };
  localStorage.setItem(KEY_EXU, JSON.stringify(ex));
  avisarCambioProgreso("unidades");
  return { pct, aprobado };
}
// Una unidad está aprobada si aprobaste su examen (>= 80 %) o algún examen integrador 1–K con K >= u.
export function unidadAprobada(u) {
  if (examenesUnidad()[u]?.aprobado === true) return true;
  if (validadas().includes(u)) return true;
  return Object.entries(examenes()).some(
    ([k, r]) => r?.aprobado === true && Number(k) >= u,
  );
}
// La unidad 1 siempre está abierta; la N (N >= 2) exige tener aprobadas TODAS las anteriores (1..N-1).
export function unidadDesbloqueada(u) {
  for (let i = 1; i < u; i++) if (!unidadAprobada(i)) return false;
  return true;
}
// Primera unidad anterior a `u` que falta aprobar (null si u está abierta).
export function primeraPendiente(u) {
  for (let i = 1; i < u; i++) if (!unidadAprobada(i)) return i;
  return null;
}
