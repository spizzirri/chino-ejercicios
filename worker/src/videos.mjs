// Videos: el catálogo sale de R2 (binding VIDEOS, prefijo videos/).
// Los ejercicios viven en D1; si no hay, se arman desde el JSON del video.
import { etagCoincide, parsearRango, tipoPorClave } from "./rango.mjs";
import { CORS, json } from "./respuesta-videos.mjs";
import { PATRON_ID } from "./video-id.mjs";
import { responderCatalogo } from "./catalogo-videos.mjs";
import { leerEjercicios, publicarEjercicios } from "./ejercicios-video.mjs";

export { fichaPublica } from "./catalogo-videos.mjs";

const NOMBRE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,120}$/;
const EXTENSION = /\.(mp4|json|jpe?g|webp)$/i;
const RUTA_EJERCICIOS = new RegExp("^/videos/(" + PATRON_ID + ")/ejercicios$");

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
    return responderCatalogo(request, env);
  }
  const ejercicios = path.match(RUTA_EJERCICIOS);
  if (ejercicios) {
    if (request.method === "GET") return leerEjercicios(env, ejercicios[1]);
    if (request.method === "POST")
      return publicarEjercicios(request, env, ejercicios[1]);
    return json({ error: "Método no permitido" }, 405);
  }
  const clave = claveDeArchivo(path);
  if (!clave) return json({ error: "No encontrado" }, 404);
  return servirObjeto(request, env, clave);
}
