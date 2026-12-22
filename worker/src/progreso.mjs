// GET/PUT /progreso: un solo perfil compartido. Sin token: la app es de uso personal y no tiene login.
import { documentoVacio, fusionar, normalizar } from "./fusion-progreso.mjs";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

export const MAX_CUERPO = 512 * 1024;
const ID_PERFIL = "unico";
const SQL_LEER = "SELECT documento, actualizado_en FROM progreso WHERE id = ?";
const SQL_GUARDAR =
  "INSERT INTO progreso (id, documento, actualizado_en) VALUES (?, ?, ?) " +
  "ON CONFLICT(id) DO UPDATE SET documento=excluded.documento, actualizado_en=excluded.actualizado_en";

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

function faltaTabla(error) {
  return /no such table/i.test(String((error && error.message) || error));
}

function ahoraIso() {
  return new Date().toISOString();
}

async function leerFila(env) {
  return env.DB.prepare(SQL_LEER).bind(ID_PERFIL).first();
}

function parsearDocumento(texto) {
  try {
    return normalizar(JSON.parse(texto));
  } catch {
    return documentoVacio();
  }
}

async function obtener(env) {
  try {
    const fila = await leerFila(env);
    if (!fila)
      return json({ progreso: documentoVacio(), actualizado_en: null });
    return json({
      progreso: parsearDocumento(fila.documento),
      actualizado_en: fila.actualizado_en || null,
    });
  } catch (error) {
    if (faltaTabla(error))
      return json({ progreso: documentoVacio(), actualizado_en: null });
    throw error;
  }
}

async function guardar(request, env) {
  const largo = Number(request.headers.get("Content-Length") || "0");
  if (largo > MAX_CUERPO)
    return json({ error: "El progreso supera el tamaño máximo" }, 400);
  let texto;
  try {
    texto = await request.text();
  } catch {
    return json({ error: "JSON inválido" }, 400);
  }
  if (texto.length > MAX_CUERPO)
    return json({ error: "El progreso supera el tamaño máximo" }, 400);
  let body;
  try {
    body = JSON.parse(texto);
  } catch {
    return json({ error: "JSON inválido" }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body))
    return json({ error: "El progreso tiene que ser un objeto JSON" }, 400);
  const entrante = normalizar(body.progreso != null ? body.progreso : body);
  try {
    let previo = documentoVacio();
    let existia = false;
    try {
      const fila = await leerFila(env);
      if (fila) {
        existia = true;
        previo = parsearDocumento(fila.documento);
      }
    } catch (error) {
      if (faltaTabla(error))
        return json({ error: "Falta la tabla progreso" }, 503);
      throw error;
    }
    const mezclado = fusionar(previo, entrante);
    const cuando = ahoraIso();
    await env.DB.prepare(SQL_GUARDAR)
      .bind(ID_PERFIL, JSON.stringify(mezclado), cuando)
      .run();
    return json(
      { progreso: mezclado, actualizado_en: cuando },
      existia ? 200 : 201,
    );
  } catch (error) {
    if (faltaTabla(error))
      return json({ error: "Falta la tabla progreso" }, 503);
    throw error;
  }
}

export async function responderProgreso(request, env) {
  if (request.method === "OPTIONS")
    return new Response(null, { status: 204, headers: CORS });
  if (request.method === "GET") return obtener(env);
  if (request.method === "PUT") return guardar(request, env);
  return json({ error: "Método no permitido" }, 405);
}
