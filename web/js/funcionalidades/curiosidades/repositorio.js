// Lectura de GET /curiosidades. Las imágenes las pide el <img>, no esta función.
import { API_BASE } from "/config.js";

export async function traerCuriosidades() {
  const res = await fetch(API_BASE + "/curiosidades", {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
  return Array.isArray(data.curiosidades) ? data.curiosidades : [];
}
