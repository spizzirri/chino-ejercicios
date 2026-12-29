// Worker de Chinito HSK 1: API de ejercicios y caracteres (D1) + estáticos de la PWA.
import { autorizado } from "./auth.mjs";
import { responderCaracteres } from "./caracteres.mjs";
import { revisarVideosNuevos } from "./novedades.mjs";
import { responderPush } from "./push.mjs";
import { responderCuriosidades } from "./curiosidades.mjs";
import { responderVideos } from "./videos.mjs";
import { responderProgreso } from "./progreso.mjs";
const TIPOS = [
  "opcion_multiple",
  "unir_hanzi_pinyin",
  "ordenar_oracion",
  "escuchar_elegir",
  "comprension_lectora",
];
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, POST, PUT, OPTIONS",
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

const esTexto = (v) => typeof v === "string" && v.trim().length > 0;
const esFecha = (v) =>
  typeof v === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(v) &&
  !Number.isNaN(Date.parse(v + "T00:00:00Z"));

function validar(e) {
  const err = [];
  if (!e || typeof e !== "object" || Array.isArray(e))
    return ["el ejercicio debe ser un objeto"];
  if (e.id !== undefined && !(esTexto(e.id) && e.id.length <= 100))
    err.push("id debe ser un string no vacío (máx. 100)");
  if (!TIPOS.includes(e.tipo))
    err.push("tipo debe ser uno de: " + TIPOS.join(", "));
  if (!esTexto(e.consigna)) err.push("consigna es obligatoria");
  if (!esTexto(e.tema)) err.push("tema es obligatorio");
  if (!esFecha(e.fecha)) err.push("fecha debe ser YYYY-MM-DD");
  if (
    e.explicacion !== undefined &&
    e.explicacion !== null &&
    typeof e.explicacion !== "string"
  )
    err.push("explicacion debe ser string");
  if (e.audio !== undefined && e.audio !== null && typeof e.audio !== "string")
    err.push("audio debe ser string");
  if (
    e.pinyin !== undefined &&
    e.pinyin !== null &&
    !(typeof e.pinyin === "string" && e.pinyin.length <= 1000)
  )
    err.push("pinyin debe ser string (máx. 1000)");
  if (
    e.unidad !== undefined &&
    e.unidad !== null &&
    !(Number.isInteger(e.unidad) && e.unidad >= 1 && e.unidad <= 15)
  )
    err.push("unidad debe ser un entero de 1 a 15");
  if (
    e.leccion !== undefined &&
    e.leccion !== null &&
    !(Number.isInteger(e.leccion) && e.leccion >= 1 && e.leccion <= 10)
  )
    err.push("leccion debe ser un entero de 1 a 10");
  const o = e.opciones,
    r = e.respuesta;
  const listaStrings = (min, max) =>
    Array.isArray(o) && o.length >= min && o.length <= max && o.every(esTexto);
  switch (e.tipo) {
    case "opcion_multiple":
    case "escuchar_elegir":
      if (!listaStrings(2, 6))
        err.push("opciones debe ser un array de 2 a 6 strings");
      else if (new Set(o).size !== o.length)
        err.push("opciones no puede tener repetidos");
      if (!esTexto(r)) err.push("respuesta debe ser un string");
      else if (Array.isArray(o) && !o.includes(r))
        err.push("respuesta debe ser una de las opciones");
      if (e.tipo === "escuchar_elegir" && !esTexto(e.audio))
        err.push("audio es obligatorio en escuchar_elegir");
      break;
    case "unir_hanzi_pinyin": {
      const ok =
        Array.isArray(o) &&
        o.length >= 3 &&
        o.length <= 5 &&
        o.every((p) => p && esTexto(p.hanzi) && esTexto(p.pinyin));
      if (!ok) {
        err.push("opciones debe ser un array de 3 a 5 pares { hanzi, pinyin }");
        break;
      }
      if (new Set(o.map((p) => p.hanzi)).size !== o.length)
        err.push("hanzi repetidos en opciones");
      if (new Set(o.map((p) => p.pinyin)).size !== o.length)
        err.push("pinyin repetidos en opciones");
      if (!r || typeof r !== "object" || Array.isArray(r)) {
        err.push("respuesta debe ser un objeto { hanzi: pinyin }");
        break;
      }
      const claves = Object.keys(r);
      if (
        claves.length !== o.length ||
        !o.every((p) => r[p.hanzi] === p.pinyin)
      )
        err.push("respuesta debe mapear cada hanzi de opciones a su pinyin");
      break;
    }
    case "comprension_lectora": {
      // opciones = { texto, pinyin?, preguntas: [{ pregunta, opciones[] }] }; respuesta = una opción correcta por pregunta.
      if (
        !o ||
        typeof o !== "object" ||
        Array.isArray(o) ||
        !esTexto(o.texto)
      ) {
        err.push("opciones debe ser { texto, pinyin?, preguntas }");
        break;
      }
      if (o.pinyin !== undefined && typeof o.pinyin !== "string")
        err.push("opciones.pinyin debe ser string");
      // Opcional: un turno por línea para mostrar quién habla (la app usa un parser de respaldo si falta).
      if (o.lineas !== undefined) {
        const ls = o.lineas,
          opc = (v) => v === undefined || typeof v === "string";
        if (
          !Array.isArray(ls) ||
          ls.length < 1 ||
          ls.length > 40 ||
          !ls.every(
            (l) =>
              l &&
              typeof l === "object" &&
              !Array.isArray(l) &&
              esTexto(l.hanzi) &&
              opc(l.hablante) &&
              opc(l.pinyin) &&
              opc(l.es),
          )
        )
          err.push(
            "opciones.lineas debe ser un array de 1 a 40 { hablante?, hanzi, pinyin?, es? } (hablante vacío = narración)",
          );
        else if (
          ls
            .map((l) => l.hanzi)
            .join("")
            .replace(/\s+/g, "") !== o.texto.replace(/\s+/g, "")
        )
          err.push(
            "opciones.lineas concatenadas deben reconstruir opciones.texto",
          );
      }
      const ps = o.preguntas;
      if (!Array.isArray(ps) || ps.length < 3 || ps.length > 5) {
        err.push("opciones.preguntas debe tener de 3 a 5 preguntas");
        break;
      }
      ps.forEach((p, i) => {
        if (
          !p ||
          !esTexto(p.pregunta) ||
          !Array.isArray(p.opciones) ||
          p.opciones.length < 2 ||
          p.opciones.length > 6 ||
          !p.opciones.every(esTexto) ||
          new Set(p.opciones).size !== p.opciones.length
        )
          err.push(
            "pregunta " +
              (i + 1) +
              ": necesita pregunta y 2 a 6 opciones distintas",
          );
      });
      if (
        !Array.isArray(r) ||
        r.length !== ps.length ||
        !r.every(
          (x, i) =>
            ps[i] &&
            Array.isArray(ps[i].opciones) &&
            ps[i].opciones.includes(x),
        )
      )
        err.push(
          "respuesta debe ser un array con la opción correcta de cada pregunta",
        );
      if (!esTexto(e.audio))
        err.push(
          "audio es obligatorio en comprension_lectora (el párrafo para TTS)",
        );
      break;
    }
    case "ordenar_oracion": {
      // opciones = fichas a mostrar (máx. 16): todas las de la respuesta (con su multiplicidad) + distractores opcionales.
      if (!listaStrings(2, 16))
        err.push("opciones debe ser un array de 2 a 16 strings");
      if (
        !Array.isArray(r) ||
        r.length < 2 ||
        r.length > 14 ||
        !r.every(esTexto)
      ) {
        err.push("respuesta debe ser un array de 2 a 14 strings");
        break;
      }
      if (Array.isArray(o)) {
        const cuenta = new Map();
        for (const t of o) cuenta.set(t, (cuenta.get(t) || 0) + 1);
        for (const t of r) {
          const c = cuenta.get(t) || 0;
          if (c < 1) {
            err.push(
              "cada ficha de respuesta debe estar en opciones (falta «" +
                t +
                "»)",
            );
            break;
          }
          cuenta.set(t, c - 1);
        }
      }
      break;
    }
  }
  validarAlternativas(e, err);
  return err;
}

function validarAlternativas(e, err) {
  if (e.alternativas === undefined || e.alternativas === null) return;
  if (e.tipo !== "ordenar_oracion") {
    err.push("alternativas solo vale en ordenar_oracion");
    return;
  }
  const alts = e.alternativas;
  if (!Array.isArray(alts) || alts.length < 1 || alts.length > 8) {
    err.push("alternativas debe ser un array de 1 a 8 órdenes");
    return;
  }
  const r = e.respuesta;
  const vistas = new Set();
  alts.forEach((alt, i) => {
    if (
      !Array.isArray(alt) ||
      alt.length < 2 ||
      alt.length > 14 ||
      !alt.every(esTexto)
    ) {
      err.push("alternativas[" + i + "] debe ser un array de 2 a 14 strings");
      return;
    }
    const clave = alt.join("\u0000");
    if (vistas.has(clave)) {
      err.push("alternativas no puede repetir un orden");
      return;
    }
    vistas.add(clave);
    if (!Array.isArray(r) || !r.every(esTexto)) return;
    if (clave === r.join("\u0000")) {
      err.push("alternativas[" + i + "] no puede repetir respuesta");
      return;
    }
    if (alt.length !== r.length || !mismasFichasOrden(alt, r))
      err.push(
        "alternativas[" +
          i +
          "] tiene que usar las mismas fichas que respuesta",
      );
  });
}

function mismasFichasOrden(a, b) {
  const cuenta = new Map();
  for (const t of a) cuenta.set(t, (cuenta.get(t) || 0) + 1);
  for (const t of b) {
    const c = cuenta.get(t) || 0;
    if (c < 1) return false;
    cuenta.set(t, c - 1);
  }
  return true;
}

function faltaColumnaAlternativas(error) {
  return /no such column: alternativas/i.test(
    String((error && error.message) || error),
  );
}

// Teoría de una unidad (tabla unidades_teoria).
function validarTeoria(t) {
  const err = [];
  if (!t || typeof t !== "object" || Array.isArray(t))
    return ["la teoría debe ser un objeto"];
  if (!(Number.isInteger(t.unidad) && t.unidad >= 1 && t.unidad <= 15))
    err.push("unidad debe ser un entero de 1 a 15");
  if (!esTexto(t.titulo)) err.push("titulo es obligatorio");
  if (!esTexto(t.titulo_es)) err.push("titulo_es es obligatorio");
  if (
    !Array.isArray(t.objetivos) ||
    !t.objetivos.length ||
    !t.objetivos.every(esTexto)
  )
    err.push("objetivos debe ser un array de strings");
  if (
    !Array.isArray(t.lecciones) ||
    !t.lecciones.length ||
    !t.lecciones.every(
      (l) =>
        l &&
        Number.isInteger(l.numero) &&
        esTexto(l.titulo) &&
        esTexto(l.descripcion),
    )
  )
    err.push("lecciones debe ser un array de { numero, titulo, descripcion }");
  if (
    !Array.isArray(t.vocabulario) ||
    !t.vocabulario.every(
      (v) =>
        v && esTexto(v.hanzi) && esTexto(v.pinyin) && esTexto(v.significado),
    )
  )
    err.push("vocabulario debe ser un array de { hanzi, pinyin, significado }");
  const ej = (x) => x && esTexto(x.hanzi) && esTexto(x.pinyin) && esTexto(x.es);
  if (
    !Array.isArray(t.gramatica) ||
    !t.gramatica.every(
      (g) =>
        g &&
        esTexto(g.titulo) &&
        esTexto(g.explicacion) &&
        Array.isArray(g.ejemplos) &&
        g.ejemplos.every(ej),
    )
  )
    err.push(
      "gramatica debe ser un array de { titulo, explicacion, estructura?, ejemplos: [{ hanzi, pinyin, es }] }",
    );
  if (
    !Array.isArray(t.dialogos) ||
    !t.dialogos.every(
      (d) =>
        d &&
        esTexto(d.titulo) &&
        Array.isArray(d.lineas) &&
        d.lineas.every((l) => ej(l) && esTexto(l.hablante)),
    )
  )
    err.push(
      "dialogos debe ser un array de { titulo, contexto, lineas: [{ hablante, hanzi, pinyin, es }] }",
    );
  return err;
}
const CAMPOS_TEORIA = [
  "objetivos",
  "lecciones",
  "vocabulario",
  "gramatica",
  "dialogos",
];
function filaTeoria(row) {
  const out = {
    unidad: row.unidad,
    titulo: row.titulo,
    titulo_es: row.titulo_es,
    updated_at: row.updated_at,
  };
  for (const k of CAMPOS_TEORIA) out[k] = JSON.parse(row[k]);
  return out;
}

function fila(row) {
  const out = { ...row };
  out.opciones = JSON.parse(row.opciones);
  out.respuesta = JSON.parse(row.respuesta);
  if (out.explicacion === null) delete out.explicacion;
  if (out.audio === null) delete out.audio;
  if (out.unidad === null) delete out.unidad;
  if (out.leccion === null) delete out.leccion;
  if (out.pinyin === null || out.pinyin === undefined) delete out.pinyin;
  if (out.alternativas === null || out.alternativas === undefined)
    delete out.alternativas;
  else if (typeof out.alternativas === "string") {
    try {
      out.alternativas = JSON.parse(out.alternativas);
    } catch {
      delete out.alternativas;
    }
  }
  if (!Array.isArray(out.alternativas) || !out.alternativas.length)
    delete out.alternativas;
  return out;
}

async function listar(url, env) {
  const p = url.searchParams,
    where = [],
    args = [];
  if (p.get("tipo")) {
    where.push("tipo = ?");
    args.push(p.get("tipo"));
  }
  if (p.get("tema")) {
    where.push("tema = ?");
    args.push(p.get("tema"));
  }
  if (p.get("desde")) {
    where.push("fecha >= ?");
    args.push(p.get("desde"));
  }
  if (p.get("hasta")) {
    where.push("fecha <= ?");
    args.push(p.get("hasta"));
  }
  const entero = (k) => {
    const v = parseInt(p.get(k) || "", 10);
    return Number.isInteger(v) ? v : null;
  };
  if (entero("unidad") !== null) {
    where.push("unidad = ?");
    args.push(entero("unidad"));
  }
  if (entero("leccion") !== null) {
    where.push("leccion = ?");
    args.push(entero("leccion"));
  }
  if (entero("unidad_hasta") !== null) {
    where.push("unidad <= ?");
    args.push(entero("unidad_hasta"));
  }
  const w = where.length ? " WHERE " + where.join(" AND ") : "";
  let limit = parseInt(p.get("limit") || "100", 10);
  if (!(limit > 0)) limit = 100;
  limit = Math.min(limit, 500);
  let offset = parseInt(p.get("offset") || "0", 10);
  if (!(offset >= 0)) offset = 0;
  const columnas = (conAlternativas) =>
    "SELECT id, tipo, consigna, opciones, respuesta, tema, fecha, explicacion, audio, unidad, leccion, pinyin, created_at" +
    (conAlternativas ? ", alternativas" : "") +
    " FROM ejercicios" +
    w +
    " ORDER BY (unidad IS NULL), unidad, leccion, fecha DESC, created_at DESC, id LIMIT ? OFFSET ?";
  const consultar = (conAlternativas) =>
    env.DB.batch([
      env.DB.prepare(columnas(conAlternativas)).bind(...args, limit, offset),
      env.DB.prepare("SELECT COUNT(*) AS total FROM ejercicios" + w).bind(
        ...args,
      ),
    ]);
  let rows, tot;
  try {
    [rows, tot] = await consultar(true);
  } catch (error) {
    if (!faltaColumnaAlternativas(error)) throw error;
    [rows, tot] = await consultar(false);
  }
  return json({
    ejercicios: rows.results.map(fila),
    total: tot.results[0].total,
  });
}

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
    : body && Array.isArray(body.ejercicios)
      ? body.ejercicios
      : [body];
  if (items.length === 0) return json({ error: "No hay ejercicios" }, 400);
  if (items.length > 500)
    return json({ error: "Máximo 500 ejercicios por request" }, 400);
  const detalles = [];
  items.forEach((e, index) => {
    const errores = validar(e);
    if (errores.length) detalles.push({ index, errores });
  });
  if (detalles.length)
    return json({ error: "Validación fallida", detalles }, 400);
  const ids = items.map((e) => e.id || crypto.randomUUID());
  const sqlSin =
    "INSERT INTO ejercicios (id, tipo, consigna, opciones, respuesta, tema, fecha, explicacion, audio, unidad, leccion, pinyin) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) " +
    "ON CONFLICT(id) DO UPDATE SET tipo=excluded.tipo, consigna=excluded.consigna, opciones=excluded.opciones, respuesta=excluded.respuesta, tema=excluded.tema, fecha=excluded.fecha, explicacion=excluded.explicacion, audio=excluded.audio, unidad=excluded.unidad, leccion=excluded.leccion, pinyin=excluded.pinyin";
  const sqlCon =
    "INSERT INTO ejercicios (id, tipo, consigna, opciones, respuesta, tema, fecha, explicacion, audio, unidad, leccion, pinyin, alternativas) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) " +
    "ON CONFLICT(id) DO UPDATE SET tipo=excluded.tipo, consigna=excluded.consigna, opciones=excluded.opciones, respuesta=excluded.respuesta, tema=excluded.tema, fecha=excluded.fecha, explicacion=excluded.explicacion, audio=excluded.audio, unidad=excluded.unidad, leccion=excluded.leccion, pinyin=excluded.pinyin, alternativas=excluded.alternativas";
  const binds = (e, i, conAlternativas) => {
    const args = [
      ids[i],
      e.tipo,
      e.consigna.trim(),
      JSON.stringify(e.opciones),
      JSON.stringify(e.respuesta),
      e.tema.trim(),
      e.fecha,
      e.explicacion ?? null,
      e.audio ?? null,
      e.unidad ?? null,
      e.leccion ?? null,
      e.pinyin ?? null,
    ];
    if (conAlternativas)
      args.push(
        Array.isArray(e.alternativas) ? JSON.stringify(e.alternativas) : null,
      );
    return args;
  };
  // batch() corre en una transacción: o se guardan todos o ninguno.
  try {
    await env.DB.batch(
      items.map((e, i) => env.DB.prepare(sqlCon).bind(...binds(e, i, true))),
    );
  } catch (error) {
    if (!faltaColumnaAlternativas(error)) throw error;
    if (
      items.some((e) => Array.isArray(e.alternativas) && e.alternativas.length)
    )
      return json({ error: "Falta la migración de alternativas" }, 503);
    await env.DB.batch(
      items.map((e, i) => env.DB.prepare(sqlSin).bind(...binds(e, i, false))),
    );
  }
  return json({ guardados: ids.length, ids }, 201);
}

// POST /ejercicios/limpiar { conservar: [ids] }: borra los ejercicios con unidad cuyo id no está en la lista (con token).
async function limpiar(request, env) {
  if (!autorizado(request, env)) return json({ error: "No autorizado" }, 401);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "JSON inválido" }, 400);
  }
  const keep =
    body && Array.isArray(body.conservar)
      ? body.conservar.filter(esTexto)
      : null;
  if (!keep || keep.length < 1)
    return json({ error: "Falta conservar: [ids]" }, 400);
  const { results } = await env.DB.prepare(
    "SELECT id FROM ejercicios WHERE unidad IS NOT NULL",
  ).all();
  const set = new Set(keep),
    borrar = results.map((r) => r.id).filter((id) => !set.has(id));
  for (let i = 0; i < borrar.length; i += 50) {
    const lote = borrar.slice(i, i + 50);
    await env.DB.prepare(
      "DELETE FROM ejercicios WHERE id IN (" +
        lote.map(() => "?").join(",") +
        ")",
    )
      .bind(...lote)
      .run();
  }
  return json({ borrados: borrar.length });
}

// GET /unidades: las 15 unidades con título, cantidad y resumen por lección.
async function listarUnidades(env) {
  const [teo, cnt] = await env.DB.batch([
    env.DB.prepare(
      "SELECT unidad, titulo, titulo_es, lecciones FROM unidades_teoria ORDER BY unidad",
    ),
    env.DB.prepare(
      "SELECT unidad, leccion, COUNT(*) AS cantidad, MIN(tema) AS tema FROM ejercicios WHERE unidad IS NOT NULL GROUP BY unidad, leccion ORDER BY unidad, leccion",
    ),
  ]);
  const map = new Map();
  for (const r of cnt.results) {
    const u = map.get(r.unidad) || {
      unidad: r.unidad,
      cantidad: 0,
      tema: r.tema,
      porLeccion: {},
    };
    u.cantidad += r.cantidad;
    u.porLeccion[r.leccion ?? 0] = r.cantidad;
    map.set(r.unidad, u);
  }
  for (const t of teo.results) {
    const u = map.get(t.unidad) || {
      unidad: t.unidad,
      cantidad: 0,
      tema: null,
      porLeccion: {},
    };
    u.titulo = t.titulo;
    u.titulo_es = t.titulo_es;
    u.lecciones = JSON.parse(t.lecciones).map((l) => ({
      numero: l.numero,
      titulo: l.titulo,
      cantidad: u.porLeccion[l.numero] || 0,
    }));
    map.set(t.unidad, u);
  }
  const unidades = [...map.values()]
    .sort((a, b) => a.unidad - b.unidad)
    .map(({ porLeccion, ...u }) => u);
  return json({ unidades });
}
async function verUnidad(n, env) {
  const [teo, cnt] = await env.DB.batch([
    env.DB.prepare("SELECT * FROM unidades_teoria WHERE unidad = ?").bind(n),
    env.DB.prepare(
      "SELECT leccion, COUNT(*) AS cantidad FROM ejercicios WHERE unidad = ? GROUP BY leccion",
    ).bind(n),
  ]);
  const row = teo.results[0];
  if (!row) return json({ error: "No hay teoría para esa unidad" }, 404);
  const t = filaTeoria(row),
    c = {};
  let total = 0;
  for (const r of cnt.results) {
    c[r.leccion ?? 0] = r.cantidad;
    total += r.cantidad;
  }
  t.lecciones = t.lecciones.map((l) => ({ ...l, cantidad: c[l.numero] || 0 }));
  t.cantidad = total;
  return json(t);
}
async function guardarTeoria(request, env, unidadUrl) {
  if (!autorizado(request, env)) return json({ error: "No autorizado" }, 401);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "JSON inválido" }, 400);
  }
  let items = unidadUrl
    ? [{ ...body, unidad: unidadUrl }]
    : Array.isArray(body)
      ? body
      : body && Array.isArray(body.unidades)
        ? body.unidades
        : [body];
  if (!items.length || items.length > 50)
    return json({ error: "Mandá de 1 a 50 unidades" }, 400);
  const detalles = [];
  items.forEach((t, index) => {
    const errores = validarTeoria(t);
    if (errores.length) detalles.push({ index, errores });
  });
  if (detalles.length)
    return json({ error: "Validación fallida", detalles }, 400);
  const sql =
    "INSERT INTO unidades_teoria (unidad, titulo, titulo_es, objetivos, lecciones, vocabulario, gramatica, dialogos, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now')) " +
    "ON CONFLICT(unidad) DO UPDATE SET titulo=excluded.titulo, titulo_es=excluded.titulo_es, objetivos=excluded.objetivos, lecciones=excluded.lecciones, vocabulario=excluded.vocabulario, gramatica=excluded.gramatica, dialogos=excluded.dialogos, updated_at=excluded.updated_at";
  await env.DB.batch(
    items.map((t) =>
      env.DB.prepare(sql).bind(
        t.unidad,
        t.titulo.trim(),
        t.titulo_es.trim(),
        ...CAMPOS_TEORIA.map((k) => JSON.stringify(t[k])),
      ),
    ),
  );
  return json(
    { guardadas: items.length, unidades: items.map((t) => t.unidad) },
    unidadUrl ? 200 : 201,
  );
}

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const esApi =
      path === "/ejercicios" ||
      path.startsWith("/ejercicios/") ||
      path === "/temas" ||
      path === "/unidades" ||
      path.startsWith("/unidades/") ||
      path === "/caracteres" ||
      path.startsWith("/caracteres/") ||
      path === "/videos" ||
      path.startsWith("/videos/") ||
      path === "/curiosidades" ||
      path.startsWith("/curiosidades/") ||
      path === "/push" ||
      path.startsWith("/push/") ||
      path === "/progreso";
    if (esApi && request.method === "OPTIONS")
      return new Response(null, { status: 204, headers: CORS });
    try {
      if (path === "/caracteres" || path.startsWith("/caracteres/"))
        return await responderCaracteres(request, env, path);
      if (path === "/videos" || path.startsWith("/videos/"))
        return await responderVideos(request, env, path);
      if (path === "/curiosidades" || path.startsWith("/curiosidades/"))
        return await responderCuriosidades(request, env, path);
      if (path === "/push" || path.startsWith("/push/"))
        return await responderPush(request, env, path);
      if (path === "/progreso") return await responderProgreso(request, env);
      if (path === "/ejercicios") {
        if (request.method === "GET") return await listar(url, env);
        if (request.method === "POST") return await guardar(request, env);
        return json({ error: "Método no permitido" }, 405);
      }
      if (path === "/ejercicios/limpiar") {
        if (request.method !== "POST")
          return json({ error: "Método no permitido" }, 405);
        return await limpiar(request, env);
      }
      if (path.startsWith("/ejercicios/")) {
        if (request.method !== "GET")
          return json({ error: "Método no permitido" }, 405);
        const id = decodeURIComponent(path.slice("/ejercicios/".length));
        const row = await env.DB.prepare(
          "SELECT * FROM ejercicios WHERE id = ?",
        )
          .bind(id)
          .first();
        return row ? json(fila(row)) : json({ error: "No encontrado" }, 404);
      }
      if (path === "/temas") {
        if (request.method !== "GET")
          return json({ error: "Método no permitido" }, 405);
        const { results } = await env.DB.prepare(
          "SELECT tema, COUNT(*) AS cantidad FROM ejercicios GROUP BY tema ORDER BY tema",
        ).all();
        return json({ temas: results });
      }
      if (path === "/unidades") {
        if (request.method !== "GET")
          return json({ error: "Método no permitido" }, 405);
        return await listarUnidades(env);
      }
      if (path === "/unidades/teoria") {
        if (request.method !== "POST")
          return json({ error: "Método no permitido" }, 405);
        return await guardarTeoria(request, env, null); // carga masiva
      }
      if (path.startsWith("/unidades/")) {
        const n = Number(path.slice("/unidades/".length));
        if (!(Number.isInteger(n) && n >= 1 && n <= 15))
          return json({ error: "Unidad inválida (1 a 15)" }, 400);
        if (request.method === "GET") return await verUnidad(n, env);
        if (request.method === "PUT")
          return await guardarTeoria(request, env, n);
        return json({ error: "Método no permitido" }, 405);
      }
    } catch (err) {
      return json(
        {
          error: "Error interno",
          mensaje: String((err && err.message) || err),
        },
        500,
      );
    }
    if (request.method === "OPTIONS")
      return new Response(null, { status: 204, headers: CORS });
    return env.ASSETS.fetch(request);
  },

  async scheduled(_evento, env, ctx) {
    const tarea = revisarVideosNuevos(env);
    ctx.waitUntil(tarea);
    try {
      await tarea;
    } catch (error) {
      console.error(
        JSON.stringify({
          evento: "push-cron",
          error: String((error && error.message) || error),
        }),
      );
      throw error;
    }
  },
};

export default worker;
