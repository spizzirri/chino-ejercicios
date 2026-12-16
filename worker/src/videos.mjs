// Videos: catálogo y archivos salen de R2 (binding VIDEOS, prefijo videos/).
// Los ejercicios de cada video salen de D1 (tabla ejercicios_video).
import { etagCoincide, parsearRango, tipoPorClave } from "./rango.mjs";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Expose-Headers":
    "Accept-Ranges, Content-Range, Content-Length, ETag",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Range, If-None-Match",
};

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const NOMBRE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,120}$/;
const EXTENSION = /\.(mp4|json|jpe?g|webp)$/i;

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS,
      ...extra,
    },
  });
}

// El path /videos/<nombre> solo puede nombrar un archivo dentro de videos/.
// Nada de barras, .. ni segmentos de más: la clave R2 siempre es videos/<nombre>.
export function claveDeArchivo(path) {
  if (!path.startsWith("/videos/")) return null;
  let resto = path.slice("/videos/".length);
  if (!resto || resto.includes("/")) return null;
  try {
    resto = decodeURIComponent(resto);
  } catch {
    return null;
  }
  if (
    resto.includes("/") ||
    resto.includes("\\") ||
    resto.includes("..") ||
    resto.includes("\0")
  )
    return null;
  if (!NOMBRE.test(resto) || !EXTENSION.test(resto)) return null;
  return "videos/" + resto;
}

export function fichaPublica(doc) {
  if (!doc || typeof doc !== "object" || Array.isArray(doc)) return null;
  if (typeof doc.id !== "string" || !ID.test(doc.id)) return null;
  const unidades = Array.isArray(doc.unidades)
    ? doc.unidades.filter((n) => Number.isInteger(n))
    : [];
  const duracion = Number(doc.duracion_s);
  return {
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
}

function cacheDe(clave) {
  return clave.endsWith(".mp4")
    ? "public, max-age=3600"
    : "public, max-age=86400";
}

function encabezados(meta, clave) {
  const tipo = meta.httpMetadata?.contentType || tipoPorClave(clave);
  const etag = meta.httpEtag || (meta.etag ? '"' + meta.etag + '"' : "");
  const headers = {
    ...CORS,
    "Accept-Ranges": "bytes",
    "Content-Type": tipo,
    "Cache-Control": cacheDe(clave),
  };
  if (etag) headers.ETag = etag;
  return headers;
}

function filaVideo(row) {
  const out = {
    id: row.id,
    video: row.video,
    orden: row.orden,
    tipo: row.tipo,
    consigna: row.consigna,
    opciones: JSON.parse(row.opciones),
    respuesta: JSON.parse(row.respuesta),
    tema: row.tema,
  };
  if (row.explicacion) out.explicacion = row.explicacion;
  if (row.audio) out.audio = row.audio;
  if (row.pinyin) out.pinyin = row.pinyin;
  if (row.marca_s !== null && row.marca_s !== undefined)
    out.marca_s = row.marca_s;
  return out;
}

const ARCHIVO = /^(?<id>[a-z0-9]+(?:-[a-z0-9]+)*)\.(?<ext>json|mp4|jpg)$/;

function fechaIso(valor) {
  if (valor instanceof Date && !Number.isNaN(valor.getTime()))
    return valor.toISOString();
  if (typeof valor === "number" && Number.isFinite(valor)) {
    const fecha = new Date(valor);
    if (!Number.isNaN(fecha.getTime())) return fecha.toISOString();
  }
  if (typeof valor === "string" && valor && !Number.isNaN(Date.parse(valor)))
    return new Date(valor).toISOString();
  return null;
}

// Misma recorrida que el catálogo: todas las claves bajo videos/, de a páginas.
async function listarObjetos(bucket) {
  const objetos = [];
  let cursor;
  do {
    const pagina = await bucket.list(
      cursor ? { prefix: "videos/", cursor } : { prefix: "videos/" },
    );
    for (const obj of pagina.objects || []) {
      if (String(obj.key).startsWith("videos/")) objetos.push(obj);
    }
    cursor = pagina.truncated ? pagina.cursor : undefined;
  } while (cursor);
  return objetos;
}

async function listarClavesJson(bucket) {
  const objetos = await listarObjetos(bucket);
  return objetos
    .map((obj) => String(obj.key))
    .filter((clave) => clave.endsWith(".json"));
}

// Un video está listo para avisar cuando tiene json, mp4 y jpg.
// La fecha es la subida más nueva de los tres: el momento en que quedó completo.
export async function listarVideosCompletos(bucket) {
  const grupos = new Map();
  for (const obj of await listarObjetos(bucket)) {
    const nombre = String(obj.key).slice("videos/".length);
    const partes = nombre.match(ARCHIVO);
    if (!partes) continue;
    const grupo = grupos.get(partes.groups.id) || {};
    grupo[partes.groups.ext] = obj;
    grupos.set(partes.groups.id, grupo);
  }
  const videos = [];
  for (const [id, grupo] of grupos) {
    if (!grupo.json || !grupo.mp4 || !grupo.jpg) continue;
    const fechas = [grupo.json, grupo.mp4, grupo.jpg]
      .map((obj) => fechaIso(obj.uploaded))
      .filter(Boolean)
      .sort();
    if (fechas.length !== 3) continue;
    const obj = await bucket.get(String(grupo.json.key));
    if (!obj) continue;
    let doc;
    try {
      doc = await obj.json();
    } catch {
      continue;
    }
    const ficha = fichaPublica(doc);
    if (!ficha || ficha.id !== id) continue;
    videos.push({ ...ficha, fecha: fechas[fechas.length - 1] });
  }
  return videos;
}

async function cuentasDeEjercicios(env) {
  const cuentas = new Map();
  if (!env.DB) return cuentas;
  try {
    const { results } = await env.DB.prepare(
      "SELECT video, COUNT(*) AS n FROM ejercicios_video GROUP BY video",
    ).all();
    for (const fila of results || []) cuentas.set(fila.video, fila.n);
  } catch {
    /* la tabla se aplica a mano; sin ella el catálogo igual se lista */
  }
  return cuentas;
}

async function catalogo(env) {
  if (!env.VIDEOS) return json({ error: "Falta el binding VIDEOS" }, 500);
  const claves = await listarClavesJson(env.VIDEOS);
  const cuentas = await cuentasDeEjercicios(env);
  const videos = [];
  for (const clave of claves) {
    const obj = await env.VIDEOS.get(clave);
    if (!obj) continue;
    let doc;
    try {
      doc = await obj.json();
    } catch {
      continue;
    }
    const ficha = fichaPublica(doc);
    if (!ficha) continue;
    ficha.ejercicios = cuentas.get(ficha.id) || 0;
    videos.push(ficha);
  }
  videos.sort(
    (a, b) =>
      (a.unidades[0] || 0) - (b.unidades[0] || 0) || a.id.localeCompare(b.id),
  );
  return json({ videos }, 200, { "Cache-Control": "public, max-age=60" });
}

async function ejerciciosDe(env, id) {
  if (!env.DB) return json({ error: "Falta la base" }, 500);
  const { results } = await env.DB.prepare(
    "SELECT id, video, orden, tipo, consigna, opciones, respuesta, tema, explicacion, audio, pinyin, marca_s FROM ejercicios_video WHERE video = ? ORDER BY orden, id",
  )
    .bind(id)
    .all();
  return json({ video: id, ejercicios: (results || []).map(filaVideo) });
}

async function servirObjeto(request, env, clave) {
  if (!env.VIDEOS) return json({ error: "Falta el binding VIDEOS" }, 500);
  const metodo = request.method;
  if (metodo !== "GET" && metodo !== "HEAD")
    return json({ error: "Método no permitido" }, 405);
  const meta = await env.VIDEOS.head(clave);
  if (!meta) return json({ error: "No encontrado" }, 404);
  const headers = encabezados(meta, clave);
  if (etagCoincide(request.headers.get("If-None-Match"), headers.ETag)) {
    return new Response(null, { status: 304, headers });
  }
  const tamanio = Number(meta.size) || 0;
  if (metodo === "HEAD") {
    headers["Content-Length"] = String(tamanio);
    return new Response(null, { status: 200, headers });
  }
  const rango = parsearRango(request.headers.get("Range"), tamanio);
  if (rango.tipo === "invalido" || rango.tipo === "multiple") {
    return new Response(null, {
      status: 416,
      headers: { ...headers, "Content-Range": "bytes */" + tamanio },
    });
  }
  if (rango.tipo === "parcial") {
    const length = rango.fin - rango.inicio + 1;
    const obj = await env.VIDEOS.get(clave, {
      range: { offset: rango.inicio, length },
    });
    if (!obj) return json({ error: "No encontrado" }, 404);
    const tipo = obj.httpMetadata?.contentType || headers["Content-Type"];
    return new Response(obj.body, {
      status: 206,
      headers: {
        ...headers,
        "Content-Type": tipo,
        "Content-Length": String(length),
        "Content-Range":
          "bytes " + rango.inicio + "-" + rango.fin + "/" + tamanio,
      },
    });
  }
  const obj = await env.VIDEOS.get(clave);
  if (!obj) return json({ error: "No encontrado" }, 404);
  headers["Content-Length"] = String(tamanio);
  if (obj.httpMetadata?.contentType)
    headers["Content-Type"] = obj.httpMetadata.contentType;
  return new Response(obj.body, { status: 200, headers });
}

export async function responderVideos(request, env, path) {
  if (request.method === "OPTIONS")
    return new Response(null, { status: 204, headers: CORS });
  if (path === "/videos") {
    if (request.method !== "GET")
      return json({ error: "Método no permitido" }, 405);
    return catalogo(env);
  }
  const ejercicios = path.match(
    /^\/videos\/([a-z0-9]+(?:-[a-z0-9]+)*)\/ejercicios$/,
  );
  if (ejercicios) {
    if (request.method !== "GET")
      return json({ error: "Método no permitido" }, 405);
    return ejerciciosDe(env, ejercicios[1]);
  }
  const clave = claveDeArchivo(path);
  if (!clave) return json({ error: "No encontrado" }, 404);
  return servirObjeto(request, env, clave);
}
