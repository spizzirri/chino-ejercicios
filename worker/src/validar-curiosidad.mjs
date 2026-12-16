// Reglas puras de una píldora y del nombre de su imagen. El Worker las aplica
// antes de tocar D1 o R2.

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CATEGORIA = /^[\p{L}\p{N}][\p{L}\p{N} /-]{0,79}$/u;
const NOMBRE_IMAGEN = /^[a-z0-9][a-z0-9._-]{0,80}\.(jpe?g|png|webp)$/i;
const PREFIJO_IMAGEN = "/curiosidades/imagenes/";
const MAX_LOTE = 100;
const TIPOS_IMAGEN = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};
const TIPOS_DECLARADOS = new Set(Object.values(TIPOS_IMAGEN));

export function esFechaIso(valor) {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor))
    return false;
  const anio = Number(valor.slice(0, 4));
  const mes = Number(valor.slice(5, 7));
  const dia = Number(valor.slice(8, 10));
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  return (
    fecha.getUTCFullYear() === anio &&
    fecha.getUTCMonth() === mes - 1 &&
    fecha.getUTCDate() === dia
  );
}

export function esUrlHttp(valor) {
  if (typeof valor !== "string") return false;
  const texto = valor.trim();
  if (!texto || texto.length > 2000) return false;
  let url;
  try {
    url = new URL(texto);
  } catch {
    return false;
  }
  return url.protocol === "http:" || url.protocol === "https:";
}

export function esNombreDeImagen(nombre) {
  return (
    typeof nombre === "string" &&
    NOMBRE_IMAGEN.test(nombre) &&
    !nombre.includes("..") &&
    !nombre.includes("/") &&
    !nombre.includes("\\") &&
    !nombre.includes("\0")
  );
}

export function nombreDeImagen(path) {
  if (typeof path !== "string" || !path.startsWith(PREFIJO_IMAGEN)) return null;
  let resto = path.slice(PREFIJO_IMAGEN.length);
  if (!resto || resto.includes("/")) return null;
  try {
    resto = decodeURIComponent(resto);
  } catch {
    return null;
  }
  if (!esNombreDeImagen(resto)) return null;
  return resto;
}

export function tipoDeImagen(nombre) {
  const ext = String(nombre || "")
    .toLowerCase()
    .split(".")
    .pop();
  return TIPOS_IMAGEN[ext] || null;
}

export function tipoDeclarado(header) {
  if (typeof header !== "string") return null;
  const media = header.split(";")[0].trim().toLowerCase();
  return TIPOS_DECLARADOS.has(media) ? media : null;
}

export function urlDeImagen(imagen) {
  if (!esNombreDeImagen(imagen)) return null;
  return PREFIJO_IMAGEN + encodeURIComponent(imagen);
}

export function parsearFuentes(texto) {
  if (typeof texto !== "string") return [];
  try {
    const valor = JSON.parse(texto);
    return Array.isArray(valor) ? valor : [];
  } catch {
    return [];
  }
}

export function filaPublica(row) {
  const imagen = esNombreDeImagen(row.imagen) ? row.imagen : null;
  return {
    id: row.id,
    fecha: row.fecha,
    categoria: row.categoria,
    titulo: row.titulo,
    emoji: row.emoji || null,
    cuerpo: row.cuerpo,
    imagen,
    imagen_url: urlDeImagen(imagen),
    fuentes: parsearFuentes(row.fuentes),
    creado_en: row.creado_en,
  };
}

function erroresDeFuente(fuente, indice) {
  const donde = "fuentes[" + indice + "]";
  if (typeof fuente === "string") {
    const texto = fuente.trim();
    if (!texto || texto.length > 500)
      return [donde + " debe ser un texto de hasta 500"];
    return [];
  }
  if (!fuente || typeof fuente !== "object" || Array.isArray(fuente))
    return [donde + " debe ser un texto o { titulo, url }"];
  const err = [];
  if (
    typeof fuente.titulo !== "string" ||
    !fuente.titulo.trim() ||
    fuente.titulo.trim().length > 300
  )
    err.push(donde + ".titulo es obligatorio (máx. 300)");
  if (
    fuente.url !== undefined &&
    fuente.url !== null &&
    (typeof fuente.url !== "string" || !esUrlHttp(fuente.url))
  )
    err.push(donde + ".url debe ser http o https");
  return err;
}

function erroresDeFuentes(fuentes) {
  if (!Array.isArray(fuentes))
    return ["fuentes debe ser un array de hasta 20 textos o { titulo, url }"];
  if (fuentes.length > 20) return ["fuentes admite hasta 20 elementos"];
  const err = [];
  fuentes.forEach((fuente, indice) => {
    err.push(...erroresDeFuente(fuente, indice));
  });
  return err;
}

export function erroresDeCuriosidad(item) {
  if (!item || typeof item !== "object" || Array.isArray(item))
    return ["la curiosidad debe ser un objeto"];
  const err = [];
  if (typeof item.id !== "string" || item.id.length > 80 || !ID.test(item.id))
    err.push(
      "id debe ser un string de hasta 80 (minúsculas, números y guiones)",
    );
  if (!esFechaIso(item.fecha)) err.push("fecha debe ser AAAA-MM-DD");
  if (
    typeof item.categoria !== "string" ||
    !CATEGORIA.test(item.categoria.trim())
  )
    err.push("categoria es obligatoria (máx. 80)");
  if (
    typeof item.titulo !== "string" ||
    !item.titulo.trim() ||
    item.titulo.trim().length > 200
  )
    err.push("titulo es obligatorio (máx. 200)");
  if (item.emoji !== undefined && item.emoji !== null && item.emoji !== "") {
    if (typeof item.emoji !== "string")
      err.push("emoji debe ser un texto de hasta 16 caracteres");
    else if ([...item.emoji.trim()].length > 16)
      err.push("emoji debe ser un texto de hasta 16 caracteres");
  }
  if (
    typeof item.cuerpo !== "string" ||
    !item.cuerpo.trim() ||
    item.cuerpo.trim().length > 8000
  )
    err.push("cuerpo es obligatorio (máx. 8000)");
  if (item.imagen !== undefined && item.imagen !== null && item.imagen !== "") {
    const imagen = typeof item.imagen === "string" ? item.imagen.trim() : "";
    if (!esNombreDeImagen(imagen))
      err.push(
        "imagen debe ser un archivo jpg, jpeg, png o webp (sin carpetas)",
      );
  }
  if (item.fuentes !== undefined && item.fuentes !== null)
    err.push(...erroresDeFuentes(item.fuentes));
  return err;
}

function fuenteLimpia(fuente) {
  if (typeof fuente === "string") return fuente.trim();
  const limpia = { titulo: fuente.titulo.trim() };
  if (typeof fuente.url === "string" && fuente.url.trim())
    limpia.url = fuente.url.trim();
  return limpia;
}

function normalizar(item) {
  const emoji = typeof item.emoji === "string" ? item.emoji.trim() : "";
  const imagen = typeof item.imagen === "string" ? item.imagen.trim() : "";
  return {
    id: item.id,
    fecha: item.fecha,
    categoria: item.categoria.trim(),
    titulo: item.titulo.trim(),
    emoji: emoji || null,
    cuerpo: item.cuerpo.trim(),
    imagen: imagen || null,
    fuentes: Array.isArray(item.fuentes) ? item.fuentes.map(fuenteLimpia) : [],
  };
}

function lote(items) {
  if (items.length === 0) return { error: "No hay curiosidades", status: 400 };
  if (items.length > MAX_LOTE)
    return { error: "Máximo 100 curiosidades por request", status: 400 };
  const detalles = [];
  items.forEach((item, index) => {
    const errores = erroresDeCuriosidad(item);
    if (errores.length) detalles.push({ index, errores });
  });
  if (detalles.length)
    return { error: "Validación fallida", status: 400, detalles };
  const vistos = new Set();
  items.forEach((item, index) => {
    if (vistos.has(item.id))
      detalles.push({ index, errores: ["id repetido en el lote"] });
    vistos.add(item.id);
  });
  if (detalles.length)
    return { error: "Validación fallida", status: 400, detalles };
  return { items: items.map(normalizar) };
}

// Acepta una píldora, un array o { curiosidades: [...] }.
export function interpretarCuerpo(body) {
  if (Array.isArray(body)) return lote(body);
  if (body && typeof body === "object" && Array.isArray(body.curiosidades))
    return lote(body.curiosidades);
  if (body && typeof body === "object" && Object.hasOwn(body, "curiosidades"))
    return { error: "curiosidades debe ser un array", status: 400 };
  return lote([body]);
}
