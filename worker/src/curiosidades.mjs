// Curiosidades: el texto vive en D1 y las imágenes en el bucket VIDEOS,
// bajo el prefijo curiosidades/, para no abrir otro bucket.
import { autorizado } from "./auth.mjs";
import { etagCoincide } from "./rango.mjs";
import {
  filaPublica,
  interpretarCuerpo,
  nombreDeImagen,
  tipoDeclarado,
  tipoDeImagen,
} from "./validar-curiosidad.mjs";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, POST, PUT, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, If-None-Match",
  "Access-Control-Expose-Headers": "ETag, Content-Length",
};
const CACHE_LISTA = "public, max-age=300";
const CACHE_IMAGEN = "public, max-age=86400";
export const MAX_IMAGEN = 5 * 1024 * 1024;
const SQL_LISTA =
  "SELECT id, fecha, categoria, titulo, emoji, cuerpo, imagen, fuentes, creado_en FROM curiosidades ORDER BY fecha DESC, id DESC";
const SQL_UPSERT =
  "INSERT INTO curiosidades (id, fecha, categoria, titulo, emoji, cuerpo, imagen, fuentes) VALUES (?, ?, ?, ?, ?, ?, ?, ?) " +
  "ON CONFLICT(id) DO UPDATE SET fecha=excluded.fecha, categoria=excluded.categoria, titulo=excluded.titulo, emoji=excluded.emoji, cuerpo=excluded.cuerpo, imagen=excluded.imagen, fuentes=excluded.fuentes";

const MENSAJES_IMAGEN = {
  vacio: "El archivo está vacío",
  grande: "La imagen supera 5 MB",
  invalido: "Content-Length inválido",
};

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

function faltaTabla(error) {
  return /no such table/i.test(String((error && error.message) || error));
}

function valores(item) {
  return [
    item.id,
    item.fecha,
    item.categoria,
    item.titulo,
    item.emoji,
    item.cuerpo,
    item.imagen,
    JSON.stringify(item.fuentes),
  ];
}

async function listar(env) {
  try {
    const { results } = await env.DB.prepare(SQL_LISTA).all();
    return json({ curiosidades: results.map(filaPublica) }, 200, {
      "Cache-Control": CACHE_LISTA,
    });
  } catch (error) {
    if (faltaTabla(error))
      return json({ curiosidades: [] }, 200, { "Cache-Control": CACHE_LISTA });
    throw error;
  }
}

async function publicar(request, env) {
  if (!autorizado(request, env)) return json({ error: "No autorizado" }, 401);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "JSON inválido" }, 400);
  }
  const lote = interpretarCuerpo(body);
  if (lote.error) {
    const data = { error: lote.error };
    if (lote.detalles) data.detalles = lote.detalles;
    return json(data, lote.status);
  }
  try {
    const marcas = lote.items.map(() => "?").join(", ");
    const { results } = await env.DB.prepare(
      "SELECT id FROM curiosidades WHERE id IN (" + marcas + ")",
    )
      .bind(...lote.items.map((item) => item.id))
      .all();
    const ya = new Set(results.map((fila) => fila.id));
    await env.DB.batch(
      lote.items.map((item) =>
        env.DB.prepare(SQL_UPSERT).bind(...valores(item)),
      ),
    );
    const status = lote.items.every((item) => !ya.has(item.id)) ? 201 : 200;
    return json(
      { guardadas: lote.items.length, ids: lote.items.map((item) => item.id) },
      status,
    );
  } catch (error) {
    if (faltaTabla(error))
      return json({ error: "Falta la tabla curiosidades" }, 500);
    throw error;
  }
}

function encabezados(meta, nombre) {
  const headers = {
    ...CORS,
    "Content-Type": meta.httpMetadata?.contentType || tipoDeImagen(nombre),
    "Cache-Control": CACHE_IMAGEN,
  };
  const etag = meta.httpEtag || (meta.etag ? '"' + meta.etag + '"' : "");
  if (etag) headers.ETag = etag;
  return headers;
}

async function servirImagen(request, env, nombre) {
  if (!env.VIDEOS) return json({ error: "Falta el binding VIDEOS" }, 500);
  const clave = "curiosidades/" + nombre;
  const meta = await env.VIDEOS.head(clave);
  if (!meta) return json({ error: "No encontrado" }, 404);
  const headers = encabezados(meta, nombre);
  if (etagCoincide(request.headers.get("If-None-Match"), headers.ETag))
    return new Response(null, { status: 304, headers });
  const tamanio = Number(meta.size) || 0;
  if (request.method === "HEAD") {
    headers["Content-Length"] = String(tamanio);
    return new Response(null, { status: 200, headers });
  }
  const obj = await env.VIDEOS.get(clave);
  if (!obj) return json({ error: "No encontrado" }, 404);
  headers["Content-Length"] = String(tamanio);
  if (obj.httpMetadata?.contentType)
    headers["Content-Type"] = obj.httpMetadata.contentType;
  return new Response(obj.body, { status: 200, headers });
}

export async function leerImagen(request, tope = MAX_IMAGEN) {
  const declarado = request.headers.get("Content-Length");
  if (declarado !== null && declarado !== "") {
    const texto = declarado.trim();
    if (!/^\d+$/.test(texto)) return { error: "invalido" };
    const n = Number(texto);
    if (n === 0) return { error: "vacio" };
    if (n > tope) return { error: "grande" };
  }
  if (!request.body) return { error: "vacio" };
  const lector = request.body.getReader();
  const partes = [];
  let total = 0;
  while (true) {
    const { done, value } = await lector.read();
    if (done) break;
    total += value.byteLength;
    if (total > tope) {
      await lector.cancel();
      return { error: "grande" };
    }
    partes.push(value);
  }
  if (total === 0) return { error: "vacio" };
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const parte of partes) {
    bytes.set(parte, offset);
    offset += parte.byteLength;
  }
  return { bytes };
}

async function guardarImagen(request, env, nombre) {
  if (!autorizado(request, env)) return json({ error: "No autorizado" }, 401);
  if (!env.VIDEOS) return json({ error: "Falta el binding VIDEOS" }, 500);
  const tipo = tipoDeclarado(request.headers.get("Content-Type"));
  if (!tipo) return json({ error: "Content-Type inválido" }, 400);
  if (tipoDeImagen(nombre) !== tipo)
    return json({ error: "La extensión no coincide con el Content-Type" }, 400);
  const leido = await leerImagen(request);
  if (leido.error) return json({ error: MENSAJES_IMAGEN[leido.error] }, 400);
  const clave = "curiosidades/" + nombre;
  const previa = await env.VIDEOS.head(clave);
  await env.VIDEOS.put(clave, leido.bytes, {
    httpMetadata: { contentType: tipo },
  });
  return json({ imagen: nombre, clave }, previa ? 200 : 201);
}

export async function responderCuriosidades(request, env, path) {
  if (request.method === "OPTIONS")
    return new Response(null, { status: 204, headers: CORS });
  if (path === "/curiosidades") {
    if (request.method === "GET") return listar(env);
    if (request.method === "POST") return publicar(request, env);
    return json({ error: "Método no permitido" }, 405);
  }
  const nombre = nombreDeImagen(path);
  if (!nombre) return json({ error: "No encontrado" }, 404);
  if (request.method === "GET" || request.method === "HEAD")
    return servirImagen(request, env, nombre);
  if (request.method === "PUT") return guardarImagen(request, env, nombre);
  return json({ error: "Método no permitido" }, 405);
}
