// Instantánea del progreso en localStorage. Las claves de juego no se renombran.
// Las de sync (`chinito.sync.*`) son metadatos: resets y marcas de tiempo.
import {
  documentoVacio,
  fusionar,
  normalizar,
  SECCIONES,
} from "/js/nucleo/fusion-progreso.js";

export const CLAVE_RESETS = "chinito.sync.resets.v1";
export const CLAVE_MARCAS = "chinito.sync.marcas.v1";
export const CLAVE_PENDIENTE = "chinito.sync.pendiente.v1";

export const CLAVES_UNIDADES = {
  progreso: "chinito.progreso.v1",
  lecciones: "chinito.lecciones.v1",
  examenes: "chinito.examenes.v1",
  validadas: "chinito.validadas.v1",
  examenes_unidad: "chinito.examenes_unidad.v1",
};

export const CLAVES_CARACTERES = {
  niveles: "chinito.caracteres.niveles.v1",
  racha: "chinito.caracteres.racha.v1",
  dominados: "chinito.caracteres.dominados.v1",
};

export const CLAVE_VIDEOS = "chinito.videos.progreso.v1";

let aplicando = false;

export function estaAplicando() {
  return aplicando;
}

function leerJson(clave, defecto) {
  try {
    const crudo = localStorage.getItem(clave);
    if (crudo == null) return defecto;
    return JSON.parse(crudo);
  } catch {
    return defecto;
  }
}

function guardarJson(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    /* modo privado */
  }
}

function borrar(clave) {
  try {
    localStorage.removeItem(clave);
  } catch {
    /* modo privado */
  }
}

function mapaNumeros(clave) {
  const v = leerJson(clave, {});
  const out = { unidades: 0, caracteres: 0, videos: 0 };
  if (!v || typeof v !== "object") return out;
  for (const s of SECCIONES) out[s] = Number(v[s]) || 0;
  return out;
}

export function leerResets() {
  return mapaNumeros(CLAVE_RESETS);
}

export function leerMarcas() {
  return mapaNumeros(CLAVE_MARCAS);
}

export function marcarEscritura(seccion, ahora = Date.now()) {
  if (!SECCIONES.includes(seccion)) return;
  const marcas = leerMarcas();
  marcas[seccion] = ahora;
  guardarJson(CLAVE_MARCAS, marcas);
}

export function marcarReset(seccion, ahora = Date.now()) {
  if (!SECCIONES.includes(seccion)) return;
  const resets = leerResets();
  resets[seccion] = ahora;
  guardarJson(CLAVE_RESETS, resets);
  const marcas = leerMarcas();
  marcas[seccion] = 0;
  guardarJson(CLAVE_MARCAS, marcas);
}

export function hayPendiente() {
  return leerJson(CLAVE_PENDIENTE, false) === true;
}

export function marcarPendiente(si) {
  if (si) guardarJson(CLAVE_PENDIENTE, true);
  else borrar(CLAVE_PENDIENTE);
}

export function leerInstantanea() {
  const vacio = documentoVacio();
  return normalizar({
    unidades: {
      progreso: leerJson(CLAVES_UNIDADES.progreso, vacio.unidades.progreso),
      lecciones: leerJson(CLAVES_UNIDADES.lecciones, {}),
      examenes: leerJson(CLAVES_UNIDADES.examenes, {}),
      validadas: leerJson(CLAVES_UNIDADES.validadas, []),
      examenes_unidad: leerJson(CLAVES_UNIDADES.examenes_unidad, {}),
    },
    caracteres: {
      niveles: leerJson(CLAVES_CARACTERES.niveles, {}),
      racha: leerJson(CLAVES_CARACTERES.racha, vacio.caracteres.racha),
      dominados: leerJson(CLAVES_CARACTERES.dominados, {}),
    },
    videos: { progreso: leerJson(CLAVE_VIDEOS, {}) },
    resets: leerResets(),
    marcas: leerMarcas(),
  });
}

function escribirOBorrar(clave, valor, vacio) {
  if (vacio) borrar(clave);
  else guardarJson(clave, valor);
}

export function aplicarInstantanea(doc) {
  const d = normalizar(doc);
  aplicando = true;
  try {
    const u = d.unidades;
    const p = u.progreso || {};
    const progresoVacio =
      Object.keys(p.ejercicios || {}).length === 0 &&
      Object.keys(p.temas || {}).length === 0 &&
      !p.racha &&
      !p.mejorRacha;
    escribirOBorrar(CLAVES_UNIDADES.progreso, p, progresoVacio);
    escribirOBorrar(
      CLAVES_UNIDADES.lecciones,
      u.lecciones,
      Object.keys(u.lecciones || {}).length === 0,
    );
    escribirOBorrar(
      CLAVES_UNIDADES.examenes,
      u.examenes,
      Object.keys(u.examenes || {}).length === 0,
    );
    escribirOBorrar(
      CLAVES_UNIDADES.validadas,
      u.validadas,
      !u.validadas || u.validadas.length === 0,
    );
    escribirOBorrar(
      CLAVES_UNIDADES.examenes_unidad,
      u.examenes_unidad,
      Object.keys(u.examenes_unidad || {}).length === 0,
    );
    const c = d.caracteres;
    escribirOBorrar(
      CLAVES_CARACTERES.niveles,
      c.niveles,
      Object.keys(c.niveles || {}).length === 0,
    );
    escribirOBorrar(
      CLAVES_CARACTERES.racha,
      c.racha,
      !(c.racha?.actual || c.racha?.record),
    );
    escribirOBorrar(
      CLAVES_CARACTERES.dominados,
      c.dominados,
      Object.keys(c.dominados || {}).length === 0,
    );
    escribirOBorrar(
      CLAVE_VIDEOS,
      d.videos.progreso,
      Object.keys(d.videos.progreso || {}).length === 0,
    );
    guardarJson(CLAVE_RESETS, d.resets);
    guardarJson(CLAVE_MARCAS, d.marcas);
  } finally {
    aplicando = false;
  }
  return d;
}

export function fusionarConLocal(remoto) {
  const local = leerInstantanea();
  const mezclado = fusionar(local, remoto);
  aplicarInstantanea(mezclado);
  return { local, mezclado };
}
