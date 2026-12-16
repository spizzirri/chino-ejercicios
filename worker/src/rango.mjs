// Un solo rango HTTP (el que pide el <video>): bytes=inicio-fin, bytes=inicio- o bytes=-sufijo.
// Varios rangos en el mismo header no se arman como multipart: se rechazan.

const UNIDAD = /^bytes\s*=\s*(.*)$/i;

export function parsearRango(header, tamanio) {
  const total = Number(tamanio);
  if (!Number.isInteger(total) || total < 0) return { tipo: "invalido" };
  if (header == null || String(header).trim() === "")
    return { tipo: "completo" };
  const pedido = String(header).trim();
  const unidad = pedido.match(UNIDAD);
  if (!unidad) return { tipo: "completo" };
  const spec = unidad[1].trim();
  if (spec.includes(",")) return { tipo: "multiple" };
  const partes = spec.match(/^(\d*)-(\d*)$/);
  if (!partes || (partes[1] === "" && partes[2] === ""))
    return { tipo: "invalido" };
  if (partes[1] === "") {
    const n = Number(partes[2]);
    if (n <= 0 || total === 0) return { tipo: "invalido" };
    const longitud = Math.min(n, total);
    return { tipo: "parcial", inicio: total - longitud, fin: total - 1 };
  }
  const inicio = Number(partes[1]);
  if (inicio >= total) return { tipo: "invalido" };
  let fin = partes[2] === "" ? total - 1 : Number(partes[2]);
  if (fin < inicio) return { tipo: "invalido" };
  if (fin >= total) fin = total - 1;
  return { tipo: "parcial", inicio, fin };
}

// If-None-Match usa comparación débil: ignora el prefijo W/.
export function etagCoincide(ifNoneMatch, etag) {
  if (!ifNoneMatch || !etag) return false;
  const pedido = String(ifNoneMatch).trim();
  if (pedido === "*") return true;
  const normal = (s) => s.trim().replace(/^W\//i, "");
  const esperado = normal(etag);
  return pedido.split(",").some((parte) => normal(parte) === esperado);
}

export function tipoPorClave(clave) {
  const nombre = String(clave || "").toLowerCase();
  if (nombre.endsWith(".mp4")) return "video/mp4";
  if (nombre.endsWith(".json")) return "application/json; charset=utf-8";
  if (nombre.endsWith(".jpg") || nombre.endsWith(".jpeg")) return "image/jpeg";
  if (nombre.endsWith(".webp")) return "image/webp";
  return "application/octet-stream";
}
