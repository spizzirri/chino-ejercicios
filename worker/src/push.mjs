// Suscripciones Web Push y el envío de un aviso. La criptografía vive en push-cripto.
import { autorizado } from "./auth.mjs";
import {
  base64urlABytes,
  cifrarAes128gcm,
  claveEfimera,
  firmarJwt,
} from "./push-cripto.mjs";

const UTF8 = new TextEncoder();

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
};

const MAX_CUERPO = 4096;
const MAX_ENDPOINT = 2000;
// Una semana: el celu puede estar apagado cuando corre el cron.
const TTL_SEGUNDOS = 604800;
const VIDA_JWT_S = 12 * 60 * 60;

const SQL_LISTAR = "SELECT endpoint, p256dh, auth FROM push_suscripciones";
const SQL_GUARDAR =
  "INSERT INTO push_suscripciones (endpoint, p256dh, auth) VALUES (?, ?, ?) ON CONFLICT(endpoint) DO UPDATE SET p256dh = excluded.p256dh, auth = excluded.auth";
const SQL_BORRAR = "DELETE FROM push_suscripciones WHERE endpoint = ?";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...CORS,
    },
  });
}

function esEndpoint(valor) {
  if (typeof valor !== "string") return false;
  const texto = valor.trim();
  if (!texto || texto.length > MAX_ENDPOINT) return false;
  try {
    const url = new URL(texto);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

function decodificarClave(texto, largo) {
  if (typeof texto !== "string") return null;
  const limpio = texto.trim();
  if (!limpio || limpio.length > 200) return null;
  if (!/^[A-Za-z0-9_-]+={0,2}$/.test(limpio)) return null;
  try {
    const bytes = base64urlABytes(limpio);
    return bytes.length === largo ? bytes : null;
  } catch {
    return null;
  }
}

export function validarSuscripcion(dato) {
  if (!dato || typeof dato !== "object" || Array.isArray(dato))
    return ["la suscripción debe ser un objeto"];
  const detalles = [];
  if (!esEndpoint(dato.endpoint))
    detalles.push("endpoint debe ser una URL https de hasta 2000 caracteres");
  const keys = dato.keys;
  const p256dh = keys && typeof keys === "object" ? keys.p256dh : "";
  const auth = keys && typeof keys === "object" ? keys.auth : "";
  const publica = decodificarClave(p256dh, 65);
  if (!publica || publica[0] !== 4)
    detalles.push("keys.p256dh debe ser la clave pública P-256 sin comprimir");
  if (!decodificarClave(auth, 16))
    detalles.push("keys.auth debe ser el secreto de 16 bytes");
  return detalles;
}

export function validarBaja(dato) {
  if (!dato || typeof dato !== "object" || Array.isArray(dato))
    return ["la baja debe ser un objeto"];
  if (!esEndpoint(dato.endpoint))
    return ["endpoint debe ser una URL https de hasta 2000 caracteres"];
  return [];
}

export function clavePublicaDe(env) {
  const valor =
    env && typeof env.VAPID_PUBLIC_KEY === "string"
      ? env.VAPID_PUBLIC_KEY.trim()
      : "";
  if (!valor) return null;
  const bytes = decodificarClave(valor, 65);
  if (!bytes || bytes[0] !== 4) return null;
  return valor;
}

async function leerCuerpo(request) {
  const declarado = Number(request.headers.get("content-length"));
  if (Number.isFinite(declarado) && declarado > MAX_CUERPO)
    return { error: json({ error: "El cuerpo supera el límite" }, 413) };
  const buf = await request.arrayBuffer();
  if (buf.byteLength > MAX_CUERPO)
    return { error: json({ error: "El cuerpo supera el límite" }, 413) };
  if (buf.byteLength === 0)
    return { error: json({ error: "JSON inválido" }, 400) };
  try {
    return { cuerpo: JSON.parse(new TextDecoder().decode(buf)) };
  } catch {
    return { error: json({ error: "JSON inválido" }, 400) };
  }
}

async function asegurarClaves(env) {
  const publica = clavePublicaDe(env);
  const privada =
    env && typeof env.VAPID_PRIVATE_KEY === "string"
      ? decodificarClave(env.VAPID_PRIVATE_KEY.trim(), 32)
      : null;
  const subject =
    env && typeof env.VAPID_SUBJECT === "string"
      ? env.VAPID_SUBJECT.trim()
      : "";
  if (!publica || !privada || !subject)
    throw new Error("Faltan las claves VAPID");
  // Si la pública y la privada no son el mismo par, el push service rechaza todo.
  // Fallar acá deja el video sin marcar, y el cron lo reintenta.
  const jwt = await firmarJwt({
    privada: env.VAPID_PRIVATE_KEY.trim(),
    publica,
    aud: subject,
    exp: Math.floor(Date.now() / 1000) + 60,
    sub: subject,
  });
  const [header, payload, firma] = jwt.split(".");
  const clave = await crypto.subtle.importKey(
    "raw",
    base64urlABytes(publica),
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["verify"],
  );
  const ok = await crypto.subtle.verify(
    { name: "ECDSA", hash: "SHA-256" },
    clave,
    base64urlABytes(firma),
    UTF8.encode(`${header}.${payload}`),
  );
  if (!ok) throw new Error("Faltan las claves VAPID");
}

function normalizarMensaje(mensaje) {
  const id =
    mensaje && typeof mensaje.id === "string" && mensaje.id.trim()
      ? mensaje.id.trim()
      : "video";
  const titulo =
    mensaje && typeof mensaje.titulo === "string" && mensaje.titulo.trim()
      ? mensaje.titulo.trim()
      : "Video nuevo";
  const url =
    mensaje && typeof mensaje.url === "string" && mensaje.url.startsWith("/")
      ? mensaje.url
      : "/#/videos/" + id;
  return { id, titulo, url };
}

async function enviarUno(env, fila, mensaje, fetchImpl) {
  const efimera = await claveEfimera();
  const sal = crypto.getRandomValues(new Uint8Array(16));
  const cuerpo = await cifrarAes128gcm(JSON.stringify(mensaje), {
    uaPublic: fila.p256dh,
    auth: fila.auth,
    asPublic: efimera.asPublic,
    asPrivate: efimera.asPrivate,
    salt: sal,
  });
  const aud = new URL(fila.endpoint).origin;
  const exp = Math.floor(Date.now() / 1000) + VIDA_JWT_S;
  const jwt = await firmarJwt({
    privada: env.VAPID_PRIVATE_KEY.trim(),
    publica: env.VAPID_PUBLIC_KEY.trim(),
    aud,
    exp,
    sub: env.VAPID_SUBJECT.trim(),
  });
  const headers = {
    TTL: String(TTL_SEGUNDOS),
    "Content-Encoding": "aes128gcm",
    "Content-Type": "application/octet-stream",
    Authorization: `vapid t=${jwt}, k=${env.VAPID_PUBLIC_KEY.trim()}`,
  };
  if (/^[A-Za-z0-9_-]{1,32}$/.test(mensaje.id)) headers.Topic = mensaje.id;
  return fetchImpl(fila.endpoint, { method: "POST", headers, body: cuerpo });
}

async function cerrar(respuesta) {
  try {
    if (respuesta.body) await respuesta.body.cancel();
  } catch {
    /* el cuerpo ya estaba cerrado */
  }
}

export async function enviarATodos(env, mensaje, fetchImpl = globalThis.fetch) {
  const { results } = await env.DB.prepare(SQL_LISTAR).all();
  const filas = results || [];
  if (!filas.length) return { enviados: 0, fallidas: 0, borradas: 0 };
  await asegurarClaves(env);
  const aviso = normalizarMensaje(mensaje);
  let enviados = 0;
  let fallidas = 0;
  let borradas = 0;
  for (const fila of filas) {
    let respuesta;
    try {
      respuesta = await enviarUno(env, fila, aviso, fetchImpl);
    } catch {
      fallidas++;
      continue;
    }
    const status = respuesta.status;
    await cerrar(respuesta);
    if (status === 404 || status === 410) {
      await env.DB.prepare(SQL_BORRAR).bind(fila.endpoint).run();
      borradas++;
      continue;
    }
    if (respuesta.ok) {
      enviados++;
      continue;
    }
    fallidas++;
  }
  return { enviados, fallidas, borradas };
}

async function suscribir(request, env) {
  if (request.method !== "POST")
    return json({ error: "Método no permitido" }, 405);
  const leido = await leerCuerpo(request);
  if (leido.error) return leido.error;
  const detalles = validarSuscripcion(leido.cuerpo);
  if (detalles.length)
    return json({ error: "Validación fallida", detalles }, 400);
  const endpoint = leido.cuerpo.endpoint.trim();
  await env.DB.prepare(SQL_GUARDAR)
    .bind(
      endpoint,
      leido.cuerpo.keys.p256dh.trim(),
      leido.cuerpo.keys.auth.trim(),
    )
    .run();
  return json({ ok: true });
}

async function desuscribir(request, env) {
  if (request.method !== "POST")
    return json({ error: "Método no permitido" }, 405);
  const leido = await leerCuerpo(request);
  if (leido.error) return leido.error;
  const detalles = validarBaja(leido.cuerpo);
  if (detalles.length)
    return json({ error: "Validación fallida", detalles }, 400);
  await env.DB.prepare(SQL_BORRAR).bind(leido.cuerpo.endpoint.trim()).run();
  return json({ ok: true });
}

async function probar(request, env) {
  if (request.method !== "POST")
    return json({ error: "Método no permitido" }, 405);
  if (!autorizado(request, env)) return json({ error: "No autorizado" }, 401);
  const declarado = Number(request.headers.get("content-length"));
  if (Number.isFinite(declarado) && declarado > MAX_CUERPO)
    return json({ error: "El cuerpo supera el límite" }, 413);
  try {
    const resumen = await enviarATodos(env, {
      titulo: "Prueba de Chinito",
      id: "prueba",
      url: "/#/videos",
    });
    return json(resumen);
  } catch (error) {
    return json({ error: String((error && error.message) || error) }, 500);
  }
}

function verClave(env) {
  const clave = clavePublicaDe(env);
  if (!clave) return json({ error: "Falta VAPID_PUBLIC_KEY" }, 500);
  return json({ clave });
}

export async function responderPush(request, env, path) {
  if (request.method === "OPTIONS")
    return new Response(null, { status: 204, headers: CORS });
  if (path === "/push/clave") {
    if (request.method !== "GET")
      return json({ error: "Método no permitido" }, 405);
    return verClave(env);
  }
  if (path === "/push/suscribir") return suscribir(request, env);
  if (path === "/push/desuscribir") return desuscribir(request, env);
  if (path === "/push/probar") return probar(request, env);
  return json({ error: "No encontrado" }, 404);
}
