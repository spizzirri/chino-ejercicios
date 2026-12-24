// Fusión del progreso entre dispositivos. Puro: no toca red ni localStorage.
// Unión para conjuntos, máximo para puntajes y contadores (así sincronizar dos veces no duplica).

export const SECCIONES = ["unidades", "caracteres", "videos"];

const vacioUnidades = () => ({
  progreso: { ejercicios: {}, racha: 0, mejorRacha: 0, temas: {} },
  lecciones: {},
  examenes: {},
  validadas: [],
  examenes_unidad: {},
});

const vacioCaracteres = () => ({
  niveles: {},
  racha: { actual: 0, record: 0 },
  dominados: {},
});

const vacioVideos = () => ({ progreso: {} });

export function documentoVacio() {
  return {
    unidades: vacioUnidades(),
    caracteres: vacioCaracteres(),
    videos: vacioVideos(),
    resets: { unidades: 0, caracteres: 0, videos: 0 },
    marcas: { unidades: 0, caracteres: 0, videos: 0 },
  };
}

function objeto(v) {
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
}

function numero(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function texto(v) {
  return typeof v === "string" ? v : null;
}

function clavesDe(...mapas) {
  const set = new Set();
  for (const m of mapas) for (const k of Object.keys(objeto(m))) set.add(k);
  return [...set];
}

function maxFecha(a, b) {
  return Math.max(numero(a), numero(b));
}

function fusionarContador(a, b) {
  const x = objeto(a);
  const y = objeto(b);
  return {
    intentos: Math.max(numero(x.intentos), numero(y.intentos)),
    aciertos: Math.max(numero(x.aciertos), numero(y.aciertos)),
  };
}

function ultimoDe(a, b, fechaA, fechaB) {
  if (fechaA > fechaB) return texto(a) || texto(b);
  if (fechaB > fechaA) return texto(b) || texto(a);
  if (a === "ok" || b === "ok") return "ok";
  return texto(a) || texto(b);
}

function fusionarEjercicioUnidad(a, b) {
  if (!a) return { ...objeto(b) };
  if (!b) return { ...objeto(a) };
  const fecha = maxFecha(a.fecha, b.fecha);
  return {
    intentos: Math.max(numero(a.intentos), numero(b.intentos)),
    aciertos: Math.max(numero(a.aciertos), numero(b.aciertos)),
    ultimo: ultimoDe(a.ultimo, b.ultimo, numero(a.fecha), numero(b.fecha)),
    fecha,
  };
}

function fusionarMapaEjercicios(a, b, fusionarUno) {
  const out = {};
  for (const id of clavesDe(a, b)) out[id] = fusionarUno(a?.[id], b?.[id]);
  return out;
}

function actividadUnidades(u) {
  let max = 0;
  for (const e of Object.values(objeto(u?.progreso?.ejercicios)))
    max = Math.max(max, numero(e?.fecha));
  for (const e of Object.values(objeto(u?.lecciones)))
    max = Math.max(max, numero(e?.ultimo));
  for (const e of Object.values(objeto(u?.examenes)))
    max = Math.max(max, numero(e?.ultimo));
  for (const e of Object.values(objeto(u?.examenes_unidad)))
    max = Math.max(max, numero(e?.ultimo));
  return max;
}

function fusionarExamen(a, b) {
  if (!a) return { ...objeto(b) };
  if (!b) return { ...objeto(a) };
  return {
    mejor: Math.max(numero(a.mejor), numero(b.mejor)),
    mejorPct: Math.max(numero(a.mejorPct), numero(b.mejorPct)),
    total: Math.max(numero(a.total), numero(b.total)),
    aprobado: a.aprobado === true || b.aprobado === true,
    intentos: Math.max(numero(a.intentos), numero(b.intentos)),
    ultimo: maxFecha(a.ultimo, b.ultimo),
  };
}

function fusionarLeccion(a, b) {
  if (!a) return { ...objeto(b) };
  if (!b) return { ...objeto(a) };
  return {
    veces: Math.max(numero(a.veces), numero(b.veces)),
    ultimo: maxFecha(a.ultimo, b.ultimo),
  };
}

function fusionarUnidades(a, b) {
  const ua = { ...vacioUnidades(), ...objeto(a) };
  const ub = { ...vacioUnidades(), ...objeto(b) };
  const pa = { ...vacioUnidades().progreso, ...objeto(ua.progreso) };
  const pb = { ...vacioUnidades().progreso, ...objeto(ub.progreso) };
  const actA = actividadUnidades(ua);
  const actB = actividadUnidades(ub);
  let racha = numero(pa.racha);
  if (actB > actA) racha = numero(pb.racha);
  else if (actA === actB) racha = Math.max(numero(pa.racha), numero(pb.racha));
  const temas = {};
  for (const t of clavesDe(pa.temas, pb.temas))
    temas[t] = fusionarContador(pa.temas?.[t], pb.temas?.[t]);
  const examenes = {};
  for (const k of clavesDe(ua.examenes, ub.examenes))
    examenes[k] = fusionarExamen(ua.examenes?.[k], ub.examenes?.[k]);
  const examenesUnidad = {};
  for (const k of clavesDe(ua.examenes_unidad, ub.examenes_unidad))
    examenesUnidad[k] = fusionarExamen(
      ua.examenes_unidad?.[k],
      ub.examenes_unidad?.[k],
    );
  const lecciones = {};
  for (const k of clavesDe(ua.lecciones, ub.lecciones))
    lecciones[k] = fusionarLeccion(ua.lecciones?.[k], ub.lecciones?.[k]);
  const validadas = [
    ...new Set(
      [...(ua.validadas || []), ...(ub.validadas || [])]
        .map(Number)
        .filter((n) => Number.isInteger(n) && n >= 1),
    ),
  ].sort((x, y) => x - y);
  return {
    progreso: {
      ejercicios: fusionarMapaEjercicios(
        pa.ejercicios,
        pb.ejercicios,
        fusionarEjercicioUnidad,
      ),
      racha,
      mejorRacha: Math.max(numero(pa.mejorRacha), numero(pb.mejorRacha)),
      temas,
    },
    lecciones,
    examenes,
    validadas,
    examenes_unidad: examenesUnidad,
  };
}

function fusionarNivel(a, b) {
  if (!a) return { ...objeto(b) };
  if (!b) return { ...objeto(a) };
  // El nivel puede bajar. Su base y su fecha pertenecen a la misma respuesta.
  const fa = numero(a.cuando);
  const fb = numero(b.cuando);
  const nivel =
    fa > fb || (fa === fb && numero(a.base) >= numero(b.base)) ? a : b;
  const dominioEn = maxFecha(a.dominioEn, b.dominioEn);
  return dominioEn ? { ...nivel, dominioEn } : { ...nivel };
}

function actividadCaracteres(c) {
  let max = 0;
  for (const n of Object.values(objeto(c?.niveles)))
    max = Math.max(max, numero(n?.cuando));
  return max;
}

function fusionarCaracteres(a, b) {
  const ca = { ...vacioCaracteres(), ...objeto(a) };
  const cb = { ...vacioCaracteres(), ...objeto(b) };
  const ra = { actual: 0, record: 0, ...objeto(ca.racha) };
  const rb = { actual: 0, record: 0, ...objeto(cb.racha) };
  const actA = actividadCaracteres(ca);
  const actB = actividadCaracteres(cb);
  let actual = numero(ra.actual);
  if (actB > actA) actual = numero(rb.actual);
  else if (actA === actB)
    actual = Math.max(numero(ra.actual), numero(rb.actual));
  const niveles = {};
  for (const h of clavesDe(ca.niveles, cb.niveles))
    niveles[h] = fusionarNivel(ca.niveles?.[h], cb.niveles?.[h]);
  const dominados = {};
  for (const h of clavesDe(ca.dominados, cb.dominados)) {
    // Una práctica normal no cambia la estrella. Las copias antiguas sin
    // una decisión explícita conservan la unión de los mazos.
    const fa = numero(ca.niveles?.[h]?.dominioEn);
    const fb = numero(cb.niveles?.[h]?.dominioEn);
    const da = ca.dominados?.[h];
    const db = cb.dominados?.[h];
    if (fa === fb ? (fa ? da && db : da || db) : fa > fb ? da : db)
      dominados[h] = 1;
  }
  return {
    niveles,
    racha: {
      actual,
      record: Math.max(numero(ra.record), numero(rb.record)),
    },
    dominados,
  };
}

function fusionarEjercicioVideo(a, b) {
  if (!a) return { ...objeto(b) };
  if (!b) return { ...objeto(a) };
  const ia = numero(a.intentos);
  const ib = numero(b.intentos);
  return {
    intentos: Math.max(ia, ib),
    aciertos: Math.max(numero(a.aciertos), numero(b.aciertos)),
    ultimo: ultimoDe(a.ultimo, b.ultimo, ia, ib),
  };
}

function fusionarVideo(a, b) {
  const va = objeto(a);
  const vb = objeto(b);
  return {
    visto: va.visto === true || vb.visto === true,
    ejercicios: fusionarMapaEjercicios(
      va.ejercicios,
      vb.ejercicios,
      fusionarEjercicioVideo,
    ),
  };
}

function fusionarVideos(a, b) {
  const pa = objeto(objeto(a).progreso);
  const pb = objeto(objeto(b).progreso);
  const progreso = {};
  for (const id of clavesDe(pa, pb))
    progreso[id] = fusionarVideo(pa[id], pb[id]);
  return { progreso };
}

export function seccionVacia(doc, seccion) {
  const d = objeto(doc);
  if (seccion === "unidades") {
    const u = { ...vacioUnidades(), ...objeto(d.unidades) };
    const p = objeto(u.progreso);
    return (
      Object.keys(objeto(p.ejercicios)).length === 0 &&
      Object.keys(objeto(p.temas)).length === 0 &&
      numero(p.racha) === 0 &&
      numero(p.mejorRacha) === 0 &&
      Object.keys(objeto(u.lecciones)).length === 0 &&
      Object.keys(objeto(u.examenes)).length === 0 &&
      Object.keys(objeto(u.examenes_unidad)).length === 0 &&
      (!Array.isArray(u.validadas) || u.validadas.length === 0)
    );
  }
  if (seccion === "caracteres") {
    const c = { ...vacioCaracteres(), ...objeto(d.caracteres) };
    return (
      Object.keys(objeto(c.niveles)).length === 0 &&
      Object.keys(objeto(c.dominados)).length === 0 &&
      numero(c.racha?.actual) === 0 &&
      numero(c.racha?.record) === 0
    );
  }
  return Object.keys(objeto(objeto(d.videos).progreso)).length === 0;
}

export function documentoEsVacio(doc) {
  return SECCIONES.every((s) => seccionVacia(doc, s));
}

function marcaEfectiva(doc, seccion) {
  const m = numero(objeto(doc.marcas)[seccion]);
  if (m > 0) return m;
  return seccionVacia(doc, seccion) ? 0 : 1;
}

function datosDe(doc, seccion) {
  if (seccion === "unidades")
    return { ...vacioUnidades(), ...objeto(doc.unidades) };
  if (seccion === "caracteres")
    return { ...vacioCaracteres(), ...objeto(doc.caracteres) };
  return { ...vacioVideos(), ...objeto(doc.videos) };
}

function vacioDe(seccion) {
  if (seccion === "unidades") return vacioUnidades();
  if (seccion === "caracteres") return vacioCaracteres();
  return vacioVideos();
}

function fusionarSeccion(seccion, a, b) {
  if (seccion === "unidades") return fusionarUnidades(a, b);
  if (seccion === "caracteres") return fusionarCaracteres(a, b);
  return fusionarVideos(a, b);
}

export function normalizar(doc) {
  const base = documentoVacio();
  const d = objeto(doc);
  const unidades = { ...base.unidades, ...objeto(d.unidades) };
  unidades.progreso = {
    ...base.unidades.progreso,
    ...objeto(unidades.progreso),
    ejercicios: objeto(unidades.progreso?.ejercicios),
    temas: objeto(unidades.progreso?.temas),
  };
  unidades.lecciones = objeto(unidades.lecciones);
  unidades.examenes = objeto(unidades.examenes);
  unidades.examenes_unidad = objeto(unidades.examenes_unidad);
  unidades.validadas = Array.isArray(unidades.validadas)
    ? unidades.validadas
    : [];
  const caracteres = { ...base.caracteres, ...objeto(d.caracteres) };
  caracteres.niveles = objeto(caracteres.niveles);
  caracteres.dominados = objeto(caracteres.dominados);
  caracteres.racha = { ...base.caracteres.racha, ...objeto(caracteres.racha) };
  const videos = { progreso: objeto(objeto(d.videos).progreso) };
  return {
    unidades,
    caracteres,
    videos,
    resets: { ...base.resets, ...objeto(d.resets) },
    marcas: { ...base.marcas, ...objeto(d.marcas) },
  };
}

// Nunca pisa un progreso con uno vacío, salvo que un reset más nuevo lo pida.
export function fusionar(local, remoto) {
  const a = normalizar(local);
  const b = normalizar(remoto);
  const out = documentoVacio();
  for (const seccion of SECCIONES) {
    const reset = Math.max(
      numero(a.resets[seccion]),
      numero(b.resets[seccion]),
    );
    out.resets[seccion] = reset;
    const marcaA = marcaEfectiva(a, seccion);
    const marcaB = marcaEfectiva(b, seccion);
    const valeA = marcaA > reset;
    const valeB = marcaB > reset;
    let datos;
    if (valeA && valeB)
      datos = fusionarSeccion(
        seccion,
        datosDe(a, seccion),
        datosDe(b, seccion),
      );
    else if (valeA) datos = datosDe(a, seccion);
    else if (valeB) datos = datosDe(b, seccion);
    else datos = vacioDe(seccion);
    out[seccion] = datos;
    out.marcas[seccion] = Math.max(valeA ? marcaA : 0, valeB ? marcaB : 0);
  }
  return out;
}
