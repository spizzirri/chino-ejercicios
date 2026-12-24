// Catálogo de Videos: se arma listando el prefijo videos/ en R2.
// No hay index.json. Un video entra solo si tiene json, mp4 y jpg.
import { generarEjercicios } from "./ejercicios-video.mjs";
import { json } from "./respuesta-videos.mjs";
import { esIdVideo, fechaValida } from "./video-id.mjs";

const PREFIJO = "videos/";
const INDEX = "videos/index.json";
const EXTENSIONES = new Set(["json", "mp4", "jpg"]);
export const CACHE_CATALOGO = "public, max-age=300";

export function fichaPublica(doc) {
  if (!doc || typeof doc !== "object" || Array.isArray(doc)) return null;
  if (!esIdVideo(doc.id)) return null;
  const unidades = Array.isArray(doc.unidades)
    ? doc.unidades.filter((n) => Number.isInteger(n))
    : [];
  const duracion = Number(doc.duracion_s);
  const ficha = {
    id: doc.id,
    titulo:
      typeof doc.titulo === "string" && doc.titulo.trim()
        ? doc.titulo.trim()
        : doc.id,
    unidades,
    duracion_s: Number.isFinite(duracion) ? duracion : null,
    poster: "/videos/" + doc.id + ".jpg",
    video: "/videos/" + doc.id + ".mp4",
  };
  if (fechaValida(doc.fecha)) ficha.fecha = doc.fecha;
  return ficha;
}

// Con fecha: la más nueva primero. Sin fecha: al final, en el orden en que
// aparecieron (el sort es estable porque el empate usa el índice original).
export function ordenarPorFecha(videos) {
  return videos
    .map((video, indice) => ({ video, indice }))
    .sort((a, b) => {
      const fa = a.video.fecha || "";
      const fb = b.video.fecha || "";
      if (fa && fb && fa !== fb) return fa < fb ? 1 : -1;
      if (fa !== fb) return fa ? -1 : 1;
      return a.indice - b.indice;
    })
    .map((item) => item.video);
}

export function idDeClave(clave) {
  if (typeof clave !== "string" || !clave.startsWith(PREFIJO)) return null;
  if (clave === INDEX) return null;
  const nombre = clave.slice(PREFIJO.length);
  if (!nombre || nombre.includes("/")) return null;
  const punto = nombre.lastIndexOf(".");
  if (punto <= 0) return null;
  const id = nombre.slice(0, punto);
  const ext = nombre.slice(punto + 1).toLowerCase();
  if (!esIdVideo(id) || !EXTENSIONES.has(ext)) return null;
  return { id, ext };
}

// Recorre todo el prefijo. R2 pagina con cursor mientras truncated sea true.
// uploaded queda para el cron: el catálogo público solo usa la clave.
export async function listarObjetos(bucket) {
  const objetos = [];
  let cursor;
  do {
    const pagina = await bucket.list(
      cursor ? { prefix: PREFIJO, cursor } : { prefix: PREFIJO },
    );
    for (const obj of pagina.objects || []) {
      objetos.push({ key: String(obj.key), uploaded: obj.uploaded });
    }
    cursor = pagina.truncated && pagina.cursor ? pagina.cursor : undefined;
  } while (cursor);
  return objetos;
}

export async function listarClaves(bucket) {
  const objetos = await listarObjetos(bucket);
  return objetos.map((obj) => obj.key);
}

// Ids que tienen las tres piezas, en el orden en que se vio la primera.
export function idsCompletos(claves) {
  const porId = new Map();
  for (const clave of claves) {
    const parte = idDeClave(clave);
    if (!parte) continue;
    let grupo = porId.get(parte.id);
    if (!grupo) {
      grupo = { id: parte.id, json: false, mp4: false, jpg: false };
      porId.set(parte.id, grupo);
    }
    grupo[parte.ext] = true;
  }
  const ids = [];
  for (const grupo of porId.values()) {
    if (grupo.json && grupo.mp4 && grupo.jpg) ids.push(grupo.id);
  }
  return ids;
}

async function cuentasDeEjercicios(env) {
  const cuentas = new Map();
  if (!env.DB) return cuentas;
  try {
    const { results } = await env.DB.prepare(
      "SELECT video, COUNT(*) AS n, json_group_array(id) AS ids FROM ejercicios_video GROUP BY video",
    ).all();
    for (const fila of results || [])
      cuentas.set(fila.video, {
        ejercicios: fila.n,
        idsEjercicios: fila.ids ? JSON.parse(fila.ids) : undefined,
      });
  } catch {
    // La tabla se aplica a mano; sin ella el catálogo igual se lista.
  }
  return cuentas;
}

function cacheEdge(env) {
  if (env && env.CACHE) return env.CACHE;
  try {
    if (typeof caches !== "undefined" && caches.default) return caches.default;
  } catch {
    // Node no tiene la Cache API del edge.
  }
  return null;
}

function pedidoCache(request) {
  const url = new URL(request.url);
  url.search = "";
  url.hash = "";
  url.pathname = "/videos";
  return new Request(url.toString(), { method: "GET" });
}

async function construirCatalogo(env) {
  if (!env.VIDEOS) return json({ error: "Falta el binding VIDEOS" }, 500);
  const claves = await listarClaves(env.VIDEOS);
  const ids = idsCompletos(claves);
  const cuentas = await cuentasDeEjercicios(env);
  const videos = [];
  for (const id of ids) {
    const obj = await env.VIDEOS.get(PREFIJO + id + ".json");
    if (!obj) continue;
    let doc;
    try {
      doc = await obj.json();
    } catch {
      continue;
    }
    if (!doc || doc.id !== id) continue;
    const ficha = fichaPublica(doc);
    if (!ficha) continue;
    const guardados = cuentas.get(id);
    if (guardados?.ejercicios) Object.assign(ficha, guardados);
    else {
      const generados = generarEjercicios(id, doc);
      ficha.ejercicios = generados.length;
      if (generados.length) ficha.idsEjercicios = generados.map((e) => e.id);
    }
    videos.push(ficha);
  }
  return json({ videos: ordenarPorFecha(videos) }, 200, {
    "Cache-Control": CACHE_CATALOGO,
  });
}

// CACHE del env es el mismo contrato que caches.default (match/put).
// En el edge se usa la Cache API para no listar R2 en cada request.
export async function responderCatalogo(request, env) {
  const cache = cacheEdge(env);
  const clave = request ? pedidoCache(request) : null;
  if (cache && clave) {
    try {
      const hit = await cache.match(clave);
      if (hit) return hit;
    } catch {
      // Si la caché falla, se lista R2 igual.
    }
  }
  const respuesta = await construirCatalogo(env);
  if (cache && clave && respuesta.status === 200) {
    try {
      await cache.put(clave, respuesta.clone());
    } catch {
      // Responder igual: la caché es una optimización.
    }
  }
  return respuesta;
}
