// API de caracteres. Mismo estilo que /ejercicios: GET público, POST con Bearer API_TOKEN.
import { autorizado } from "./auth.mjs";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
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

const esTexto = (v, max) =>
  typeof v === "string" && v.trim().length > 0 && v.length <= max;
const slug = (v) =>
  typeof v === "string" && /^[a-z0-9][a-z0-9_-]{0,39}$/.test(v);

function validarHanzi(v) {
  if (typeof v !== "string") return false;
  const n = [...v].length;
  return n >= 1 && n <= 8 && !/[\u0000-\u001f]/.test(v);
}

function validarPar(v) {
  return Array.isArray(v) && v.length === 3 && v.every((x) => esTexto(x, 500));
}

function validarIlustracion(v) {
  if (typeof v !== "string" || v.length > 100000)
    return "ilustracion supera el tamaño o no es texto";
  const t = v.trim();
  if (!t.startsWith("<svg") || !t.endsWith("</svg>"))
    return "ilustracion tiene que ser un SVG";
  if (!t.includes('viewBox="0 0 400 400"'))
    return 'ilustracion tiene que usar viewBox="0 0 400 400"';
  if (/<script|javascript:|on\w+=/i.test(t))
    return "ilustracion no puede traer script";
  if (t.includes('class="trazos"') && !t.includes('stroke="#171717"'))
    return "los trazos tienen que seguir en #171717";
  return "";
}

export function validarCaracter(c) {
  const err = [];
  if (!c || typeof c !== "object" || Array.isArray(c))
    return ["el carácter debe ser un objeto"];
  if (!validarHanzi(c.hanzi))
    err.push("hanzi es obligatorio (1 a 8 caracteres, sin controles)");
  if (!esTexto(c.pinyin, 200)) err.push("pinyin es obligatorio (máx. 200)");
  if (!esTexto(c.significado, 400))
    err.push("significado es obligatorio (máx. 400)");
  if (!slug(c.categoria))
    err.push("categoria es un id en minúsculas (letras, números, _ o -)");
  if (
    c.nivel !== undefined &&
    !(Number.isInteger(c.nivel) && c.nivel >= 1 && c.nivel <= 9)
  )
    err.push("nivel debe ser un entero de 1 a 9");
  if (
    c.orden !== undefined &&
    !(Number.isInteger(c.orden) && c.orden >= 0 && c.orden <= 100000)
  )
    err.push("orden debe ser un entero >= 0");
  if (
    c.uso !== undefined &&
    c.uso !== null &&
    !(typeof c.uso === "string" && c.uso.length <= 2000)
  )
    err.push("uso debe ser string (máx. 2000)");
  if (
    c.mnemotecnia !== undefined &&
    c.mnemotecnia !== null &&
    !(typeof c.mnemotecnia === "string" && c.mnemotecnia.length <= 2000)
  )
    err.push("mnemotecnia debe ser string (máx. 2000)");
  if (c.radicales !== undefined) {
    const ok =
      Array.isArray(c.radicales) &&
      c.radicales.length <= 12 &&
      c.radicales.every(
        (r) =>
          Array.isArray(r) &&
          r.length === 2 &&
          r.every(
            (x) => typeof x === "string" && x.length > 0 && x.length <= 80,
          ),
      );
    if (!ok)
      err.push("radicales debe ser una lista de pares [símbolo, nombre]");
  }
  if (c.ejemplo !== undefined && c.ejemplo !== null && !validarPar(c.ejemplo))
    err.push("ejemplo debe ser [hanzi, pinyin, español]");
  if (c.ejemplos !== undefined) {
    const ok =
      Array.isArray(c.ejemplos) &&
      c.ejemplos.length <= 12 &&
      c.ejemplos.every(validarPar);
    if (!ok)
      err.push(
        "ejemplos debe ser una lista de hasta 12 [hanzi, pinyin, español]",
      );
  }
  if (c.ilustracion !== undefined && c.ilustracion !== null) {
    const m = validarIlustracion(c.ilustracion);
    if (m) err.push(m);
  }
  return err;
}

function fila(row, ejemplos) {
  const out = {
    hanzi: row.hanzi,
    pinyin: row.pinyin,
    significado: row.significado,
    categoria: row.categoria,
    nivel: row.nivel,
    orden: row.orden,
    radicales: JSON.parse(row.radicales || "[]"),
    mnemotecnia: row.mnemotecnia || "",
    ejemplos: ejemplos || [],
  };
  if (row.uso) out.uso = row.uso;
  if (row.ejemplo_hanzi && row.ejemplo_pinyin && row.ejemplo_es)
    out.ejemplo = [row.ejemplo_hanzi, row.ejemplo_pinyin, row.ejemplo_es];
  return out;
}

const SQL_CATS =
  "SELECT id, zh, nombre, icono, descripcion, orden FROM caracteres_categorias ORDER BY orden";
const SQL_CARS =
  "SELECT hanzi, pinyin, significado, categoria, nivel, orden, uso, radicales, mnemotecnia, ejemplo_hanzi, ejemplo_pinyin, ejemplo_es FROM caracteres ORDER BY orden, hanzi";
const SQL_EJS =
  "SELECT hanzi, orden, oracion, pinyin, significado FROM caracteres_ejemplos ORDER BY hanzi, orden";

async function listar(env) {
  const [cats, cars, ejs] = await env.DB.batch([
    env.DB.prepare(SQL_CATS),
    env.DB.prepare(SQL_CARS),
    env.DB.prepare(SQL_EJS),
  ]);
  const porHanzi = new Map();
  for (const e of ejs.results) {
    const lista = porHanzi.get(e.hanzi) || [];
    lista.push([e.oracion, e.pinyin, e.significado]);
    porHanzi.set(e.hanzi, lista);
  }
  return json(
    {
      categorias: cats.results,
      caracteres: cars.results.map((c) => fila(c, porHanzi.get(c.hanzi) || [])),
      total: cars.results.length,
    },
    200,
    { "Cache-Control": "public, max-age=60" },
  );
}

async function etagDe(svg) {
  const buf = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(svg),
  );
  const hex = [...new Uint8Array(buf)]
    .slice(0, 16)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return '"' + hex + '"';
}

async function ilustracion(request, env, hanzi) {
  const row = await env.DB.prepare(
    "SELECT ilustracion FROM caracteres WHERE hanzi = ?",
  )
    .bind(hanzi)
    .first();
  if (!row || !row.ilustracion) return json({ error: "No encontrado" }, 404);
  const svg = row.ilustracion;
  const etag = await etagDe(svg);
  const headers = {
    "Content-Type": "image/svg+xml; charset=utf-8",
    "Cache-Control": "public, max-age=86400",
    ETag: etag,
    "X-Content-Type-Options": "nosniff",
    ...CORS,
  };
  if (request.headers.get("If-None-Match") === etag)
    return new Response(null, { status: 304, headers });
  return new Response(svg, { status: 200, headers });
}

const SQL_UPSERT =
  "INSERT INTO caracteres (hanzi, pinyin, significado, categoria, nivel, orden, uso, radicales, mnemotecnia, ejemplo_hanzi, ejemplo_pinyin, ejemplo_es, ilustracion) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) " +
  "ON CONFLICT(hanzi) DO UPDATE SET pinyin=excluded.pinyin, significado=excluded.significado, categoria=excluded.categoria, nivel=excluded.nivel, orden=excluded.orden, uso=excluded.uso, radicales=excluded.radicales, mnemotecnia=excluded.mnemotecnia, ejemplo_hanzi=COALESCE(excluded.ejemplo_hanzi, caracteres.ejemplo_hanzi), ejemplo_pinyin=COALESCE(excluded.ejemplo_pinyin, caracteres.ejemplo_pinyin), ejemplo_es=COALESCE(excluded.ejemplo_es, caracteres.ejemplo_es), ilustracion=COALESCE(excluded.ilustracion, caracteres.ilustracion), updated_at=datetime('now')";

async function guardar(request, env) {
  if (!autorizado(request, env)) return json({ error: "No autorizado" }, 401);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "JSON inválido" }, 400);
  }
  const items = Array.isArray(body)
    ? body
    : body && Array.isArray(body.caracteres)
      ? body.caracteres
      : [body];
  if (!items.length) return json({ error: "No hay caracteres" }, 400);
  if (items.length > 100)
    return json({ error: "Máximo 100 caracteres por request" }, 400);
  const detalles = [];
  items.forEach((c, index) => {
    const errores = validarCaracter(c);
    if (errores.length) detalles.push({ index, errores });
  });
  if (detalles.length)
    return json({ error: "Validación fallida", detalles }, 400);

  const hanzi = items.map((c) => c.hanzi);
  const previos = await env.DB.prepare(
    "SELECT hanzi, orden, nivel, uso, radicales, mnemotecnia FROM caracteres WHERE hanzi IN (" +
      hanzi.map(() => "?").join(",") +
      ")",
  )
    .bind(...hanzi)
    .all();
  const porHanzi = new Map(previos.results.map((r) => [r.hanzi, r]));
  let proximo = null;
  async function ordenDe(c, prev) {
    if (Number.isInteger(c.orden)) return c.orden;
    if (prev) return prev.orden;
    if (proximo == null) {
      const row = await env.DB.prepare(
        "SELECT COALESCE(MAX(orden), -1) + 1 AS n FROM caracteres",
      ).first();
      proximo = row?.n || 0;
    }
    return proximo++;
  }

  const stmts = [];
  const ids = [];
  for (const c of items) {
    const prev = porHanzi.get(c.hanzi);
    const orden = await ordenDe(c, prev);
    const nivel = Number.isInteger(c.nivel) ? c.nivel : prev ? prev.nivel : 1;
    const uso = c.uso === undefined ? (prev ? prev.uso : null) : c.uso;
    const radicales =
      c.radicales === undefined
        ? prev
          ? prev.radicales
          : "[]"
        : JSON.stringify(c.radicales);
    const mnemotecnia =
      c.mnemotecnia === undefined
        ? prev
          ? prev.mnemotecnia
          : ""
        : c.mnemotecnia || "";
    const ejemplo = Array.isArray(c.ejemplo) ? c.ejemplo : [null, null, null];
    stmts.push(
      env.DB.prepare(SQL_UPSERT).bind(
        c.hanzi,
        c.pinyin.trim(),
        c.significado.trim(),
        c.categoria,
        nivel,
        orden,
        uso,
        radicales,
        mnemotecnia,
        ejemplo[0],
        ejemplo[1],
        ejemplo[2],
        c.ilustracion == null ? null : c.ilustracion.trim(),
      ),
    );
    if (Object.prototype.hasOwnProperty.call(c, "ejemplos")) {
      stmts.push(
        env.DB.prepare("DELETE FROM caracteres_ejemplos WHERE hanzi = ?").bind(
          c.hanzi,
        ),
      );
      c.ejemplos.forEach((e, i) =>
        stmts.push(
          env.DB.prepare(
            "INSERT INTO caracteres_ejemplos (hanzi, orden, oracion, pinyin, significado) VALUES (?, ?, ?, ?, ?)",
          ).bind(c.hanzi, i + 1, e[0].trim(), e[1].trim(), e[2].trim()),
        ),
      );
    }
    ids.push(c.hanzi);
  }
  await env.DB.batch(stmts);
  return json({ guardados: ids.length, hanzi: ids }, 201);
}

export async function responderCaracteres(request, env, path) {
  if (path === "/caracteres") {
    if (request.method === "GET") return listar(env);
    if (request.method === "POST") return guardar(request, env);
    return json({ error: "Método no permitido" }, 405);
  }
  const m = path.match(/^\/caracteres\/([^/]+)\/ilustracion$/);
  if (m) {
    if (request.method !== "GET")
      return json({ error: "Método no permitido" }, 405);
    let hanzi;
    try {
      hanzi = decodeURIComponent(m[1]);
    } catch {
      return json({ error: "hanzi inválido" }, 400);
    }
    return ilustracion(request, env, hanzi);
  }
  return json({ error: "No encontrado" }, 404);
}
