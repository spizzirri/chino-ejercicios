// Ejercicios de un video: viven en D1. El POST reemplaza el conjunto.
// Si D1 no tiene filas, se arman desde el JSON de R2 (siempre igual).
import { autorizado } from "./auth.mjs";
import { json } from "./respuesta-videos.mjs";
import { esIdVideo } from "./video-id.mjs";

const TIPOS = [
  "opcion_multiple",
  "unir_hanzi_pinyin",
  "ordenar_oracion",
  "escuchar_elegir",
  "comprension_lectora",
];
const MAX_LOTE = 100;
const ID_EJ = /^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/;
const SEPARADORES = new Set([
  " ",
  "\n",
  "\t",
  "，",
  "。",
  "！",
  "？",
  "、",
  "；",
  "：",
  "“",
  "”",
  "「",
  "」",
  "『",
  "』",
  "…",
  ",",
  ".",
  "!",
  "?",
  ";",
  ":",
]);

const esTexto = (v) => typeof v === "string" && v.trim().length > 0;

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

export function erroresDeEjercicio(e) {
  const err = [];
  if (!e || typeof e !== "object" || Array.isArray(e))
    return ["el ejercicio debe ser un objeto"];
  if (e.id !== undefined && !(typeof e.id === "string" && ID_EJ.test(e.id)))
    err.push("id debe ser un string de hasta 100 (letras, números, _ y -)");
  if (
    e.orden !== undefined &&
    !(Number.isInteger(e.orden) && e.orden >= 1 && e.orden <= 500)
  )
    err.push("orden debe ser un entero de 1 a 500");
  if (!TIPOS.includes(e.tipo))
    err.push("tipo debe ser uno de: " + TIPOS.join(", "));
  if (!esTexto(e.consigna) || e.consigna.trim().length > 1000)
    err.push("consigna es obligatoria (máx. 1000)");
  if (!esTexto(e.tema) || e.tema.trim().length > 200)
    err.push("tema es obligatorio (máx. 200)");
  if (
    e.explicacion !== undefined &&
    e.explicacion !== null &&
    !(typeof e.explicacion === "string" && e.explicacion.length <= 2000)
  )
    err.push("explicacion debe ser string (máx. 2000)");
  if (
    e.audio !== undefined &&
    e.audio !== null &&
    !(typeof e.audio === "string" && e.audio.length <= 2000)
  )
    err.push("audio debe ser string (máx. 2000)");
  if (
    e.pinyin !== undefined &&
    e.pinyin !== null &&
    !(typeof e.pinyin === "string" && e.pinyin.length <= 1000)
  )
    err.push("pinyin debe ser string (máx. 1000)");
  if (
    e.marca_s !== undefined &&
    e.marca_s !== null &&
    !(
      typeof e.marca_s === "number" &&
      Number.isFinite(e.marca_s) &&
      e.marca_s >= 0 &&
      e.marca_s <= 86400
    )
  )
    err.push("marca_s debe ser un número de segundos entre 0 y 86400");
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
            "opciones.lineas debe ser un array de 1 a 40 { hablante?, hanzi, pinyin?, es? }",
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
        err.push("audio es obligatorio en comprension_lectora");
      break;
    }
    case "ordenar_oracion": {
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
  return err;
}

function normalizarLote(body) {
  if (Array.isArray(body)) return body;
  if (body && typeof body === "object" && Array.isArray(body.ejercicios))
    return body.ejercicios;
  if (body && typeof body === "object" && !Array.isArray(body) && body.tipo)
    return [body];
  return null;
}

function indicesRepetidos(valores) {
  const vistos = new Set();
  const mal = [];
  valores.forEach((valor, index) => {
    if (vistos.has(valor)) mal.push(index);
    vistos.add(valor);
  });
  return mal;
}

function preparar(videoId, items) {
  return items.map((e, i) => {
    const orden = e.orden ?? i + 1;
    return {
      ...e,
      orden,
      id: e.id || videoId + "-" + String(orden).padStart(3, "0"),
    };
  });
}

export async function publicarEjercicios(request, env, videoId) {
  if (!autorizado(request, env)) return json({ error: "No autorizado" }, 401);
  if (!env.DB) return json({ error: "Falta la base" }, 500);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "JSON inválido" }, 400);
  }
  const items = normalizarLote(body);
  if (!items) return json({ error: "Mandá { ejercicios: [...] }" }, 400);
  if (items.length === 0) return json({ error: "No hay ejercicios" }, 400);
  if (items.length > MAX_LOTE)
    return json({ error: "Máximo 100 ejercicios por request" }, 400);
  const detalles = [];
  items.forEach((e, index) => {
    const errores = erroresDeEjercicio(e);
    if (errores.length) detalles.push({ index, errores });
  });
  if (detalles.length)
    return json({ error: "Validación fallida", detalles }, 400);
  const listos = preparar(videoId, items);
  const ids = listos.map((e) => e.id);
  const ordenes = listos.map((e) => e.orden);
  for (const index of indicesRepetidos(ids))
    detalles.push({ index, errores: ["id repetido en el lote"] });
  for (const index of indicesRepetidos(ordenes))
    detalles.push({ index, errores: ["orden repetido en el lote"] });
  if (detalles.length)
    return json({ error: "Validación fallida", detalles }, 400);
  const marcas = "?, ".repeat(ids.length).slice(0, -2);
  const [duenos, previos] = await Promise.all([
    env.DB.prepare(
      "SELECT id, video FROM ejercicios_video WHERE id IN (" + marcas + ")",
    )
      .bind(...ids)
      .all(),
    env.DB.prepare("SELECT id FROM ejercicios_video WHERE video = ?")
      .bind(videoId)
      .all(),
  ]);
  const ajenos = (duenos.results || [])
    .filter((fila) => fila.video !== videoId)
    .map((fila) => fila.id);
  if (ajenos.length)
    return json(
      { error: "Esos ids pertenecen a otro video", ids: ajenos },
      409,
    );
  const habia = (previos.results || []).length > 0;
  const sql =
    "INSERT INTO ejercicios_video (id, video, orden, tipo, consigna, opciones, respuesta, tema, explicacion, audio, pinyin, marca_s) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
  // batch() es una transacción: o se reemplaza el conjunto entero o no cambia nada.
  await env.DB.batch([
    env.DB.prepare("DELETE FROM ejercicios_video WHERE video = ?").bind(
      videoId,
    ),
    ...listos.map((e) =>
      env.DB.prepare(sql).bind(
        e.id,
        videoId,
        e.orden,
        e.tipo,
        e.consigna.trim(),
        JSON.stringify(e.opciones),
        JSON.stringify(e.respuesta),
        e.tema.trim(),
        e.explicacion ?? null,
        e.audio ?? null,
        e.pinyin ?? null,
        e.marca_s ?? null,
      ),
    ),
  ]);
  return json(
    { video: videoId, guardados: listos.length, ids },
    habia ? 200 : 201,
  );
}

function temaDe(doc) {
  if (doc && typeof doc.titulo === "string" && doc.titulo.trim())
    return doc.titulo.trim().slice(0, 120);
  return "Video";
}

function vocabularioDe(doc) {
  const vistos = new Set();
  const out = [];
  const lista = Array.isArray(doc && doc.vocabulario) ? doc.vocabulario : [];
  for (const item of lista) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    if (!esTexto(item.hanzi) || !esTexto(item.pinyin) || !esTexto(item.es))
      continue;
    const hanzi = item.hanzi.trim();
    if (vistos.has(hanzi)) continue;
    vistos.add(hanzi);
    out.push({
      hanzi,
      pinyin: item.pinyin.trim(),
      es: item.es.trim(),
    });
  }
  return out;
}

function replicar(doc) {
  const out = [];
  const lista = Array.isArray(doc && doc.transcripcion)
    ? doc.transcripcion
    : [];
  for (const linea of lista) {
    if (!linea || typeof linea !== "object" || !esTexto(linea.hanzi)) continue;
    const inicio = Number(linea.inicio_s);
    out.push({
      inicio_s: Number.isFinite(inicio) && inicio >= 0 ? inicio : null,
      personaje: esTexto(linea.personaje) ? linea.personaje.trim() : "",
      hanzi: linea.hanzi.trim(),
      pinyin: esTexto(linea.pinyin) ? linea.pinyin.trim() : "",
      es: esTexto(linea.es) ? linea.es.trim() : "",
    });
  }
  return out;
}

function paresUnir(vocab) {
  const pinyin = new Set();
  const pares = [];
  for (const item of vocab) {
    if (pinyin.has(item.pinyin)) continue;
    pinyin.add(item.pinyin);
    pares.push({ hanzi: item.hanzi, pinyin: item.pinyin });
    if (pares.length === 5) break;
  }
  return pares.length >= 3 ? pares : [];
}

function segmentar(hanzi, vocab) {
  const dict = [...vocab].sort(
    (a, b) => b.hanzi.length - a.hanzi.length || a.hanzi.localeCompare(b.hanzi),
  );
  const tokens = [];
  let i = 0;
  while (i < hanzi.length) {
    if (SEPARADORES.has(hanzi[i])) {
      i += 1;
      continue;
    }
    let match = "";
    for (const palabra of dict) {
      if (hanzi.startsWith(palabra.hanzi, i)) {
        match = palabra.hanzi;
        break;
      }
    }
    if (match) {
      tokens.push(match);
      i += match.length;
    } else {
      tokens.push(hanzi[i]);
      i += 1;
    }
  }
  return tokens;
}

function conDistractores(tokens, vocab) {
  const usados = new Set(tokens);
  const opciones = [...tokens];
  for (const palabra of vocab) {
    if (opciones.length >= 16 || opciones.length - tokens.length >= 2) break;
    if (usados.has(palabra.hanzi)) continue;
    opciones.push(palabra.hanzi);
    usados.add(palabra.hanzi);
  }
  return opciones;
}

function ejercicioOrdenar(linea, vocab) {
  const tokens = segmentar(linea.hanzi, vocab);
  if (tokens.length < 2 || tokens.length > 14) return null;
  const base = {
    tipo: "ordenar_oracion",
    consigna:
      linea.es && linea.es.length <= 950 && !/\p{Script=Han}/u.test(linea.es)
        ? "Ordená las fichas para decir «" + linea.es + "»."
        : "Ordená las fichas para formar una oración en chino.",
    opciones: conDistractores(tokens, vocab),
    respuesta: tokens,
    explicacion: "La frase del video es " + linea.hanzi + ".",
    audio: linea.hanzi,
  };
  if (linea.pinyin) base.pinyin = linea.pinyin;
  if (linea.inicio_s !== null) base.marca_s = linea.inicio_s;
  return base;
}

function agregarPregunta(preguntas, respuesta, pregunta, correcta, otras) {
  const opciones = [correcta];
  for (const otra of otras) {
    if (opciones.length >= 4) break;
    if (otra && !opciones.includes(otra)) opciones.push(otra);
  }
  if (opciones.length < 2) return;
  preguntas.push({ pregunta, opciones });
  respuesta.push(correcta);
}

function ejercicioLectura(lineas) {
  if (lineas.length < 2) return null;
  const elegidas = lineas.slice(0, 5);
  const armadas = elegidas.map((linea) => {
    const fila = {
      hablante: linea.personaje,
      hanzi: linea.personaje
        ? linea.personaje + "：“" + linea.hanzi + "”"
        : linea.hanzi,
    };
    if (linea.pinyin) fila.pinyin = linea.pinyin;
    if (linea.es) fila.es = linea.es;
    return fila;
  });
  const hablantes = [];
  for (const linea of elegidas) {
    if (linea.personaje && !hablantes.includes(linea.personaje))
      hablantes.push(linea.personaje);
  }
  const preguntas = [];
  const respuesta = [];
  if (hablantes.length >= 2)
    agregarPregunta(
      preguntas,
      respuesta,
      "¿Quién habla primero?",
      hablantes[0],
      hablantes.slice(1),
    );
  const traducciones = [];
  for (const linea of elegidas) {
    if (linea.es && !traducciones.includes(linea.es))
      traducciones.push(linea.es);
  }
  for (let i = 0; i < elegidas.length && preguntas.length < 5; i++) {
    if (!elegidas[i].es || traducciones.length < 2) continue;
    agregarPregunta(
      preguntas,
      respuesta,
      i === 0
        ? "¿Cómo se traduce la primera frase?"
        : "¿Cómo se traduce la frase " + (i + 1) + "?",
      elegidas[i].es,
      traducciones.filter((t) => t !== elegidas[i].es),
    );
  }
  if (preguntas.length < 3 && hablantes.length >= 2) {
    const ultima = [...elegidas].reverse().find((linea) => linea.personaje);
    if (ultima)
      agregarPregunta(
        preguntas,
        respuesta,
        "¿Quién habla al final?",
        ultima.personaje,
        hablantes.filter((h) => h !== ultima.personaje),
      );
  }
  if (preguntas.length < 3 || preguntas.length > 5) return null;
  const texto = armadas.map((l) => l.hanzi).join("");
  const lectura = {
    tipo: "comprension_lectora",
    consigna: "Leé el diálogo del video y respondé.",
    opciones: {
      texto,
      pinyin: armadas.map((l) => l.pinyin || "").join(""),
      lineas: armadas,
      preguntas,
    },
    respuesta,
    audio: texto,
    explicacion: "Sale de la transcripción del video.",
  };
  if (elegidas[0].inicio_s !== null) lectura.marca_s = elegidas[0].inicio_s;
  return lectura;
}

function armarDesdeGuion(doc) {
  const vocab = vocabularioDe(doc);
  const lineas = replicar(doc);
  const lista = [];
  const pares = paresUnir(vocab);
  if (pares.length) {
    const respuesta = {};
    for (const par of pares) respuesta[par.hanzi] = par.pinyin;
    lista.push({
      tipo: "unir_hanzi_pinyin",
      consigna: "Uní cada palabra del video con su pinyin.",
      opciones: pares,
      respuesta,
      explicacion: "Son palabras del video.",
    });
  }
  let significados = 0;
  for (const palabra of vocab) {
    if (significados >= 2) break;
    const opciones = [palabra.es];
    for (const otra of vocab) {
      if (opciones.length >= 4) break;
      if (!opciones.includes(otra.es)) opciones.push(otra.es);
    }
    if (opciones.length < 2) continue;
    lista.push({
      tipo: "opcion_multiple",
      consigna: "¿Qué significa " + palabra.hanzi + "?",
      opciones,
      respuesta: palabra.es,
      explicacion:
        "En el video, " + palabra.hanzi + " es «" + palabra.es + "».",
    });
    significados += 1;
  }
  const hablantes = [];
  for (const linea of lineas) {
    if (linea.personaje && !hablantes.includes(linea.personaje))
      hablantes.push(linea.personaje);
  }
  let quienes = 0;
  if (hablantes.length >= 2) {
    for (const linea of lineas) {
      if (quienes >= 2) break;
      if (!linea.personaje || linea.hanzi.length > 80) continue;
      const opciones = [
        linea.personaje,
        ...hablantes.filter((h) => h !== linea.personaje),
      ].slice(0, 4);
      const quien = {
        tipo: "opcion_multiple",
        consigna: "¿Quién dice «" + linea.hanzi + "»?",
        opciones,
        respuesta: linea.personaje,
        explicacion: "Lo dice " + linea.personaje + ".",
      };
      if (linea.inicio_s !== null) quien.marca_s = linea.inicio_s;
      lista.push(quien);
      quienes += 1;
    }
  }
  for (const linea of lineas) {
    const ordenar = ejercicioOrdenar(linea, vocab);
    if (!ordenar) continue;
    lista.push(ordenar);
    break;
  }
  const lectura = ejercicioLectura(lineas);
  if (lectura) lista.push(lectura);
  return lista;
}

function numerar(videoId, tema, lista) {
  return lista.map((ejercicio, i) => {
    const out = {
      id: videoId + "-auto-" + String(i + 1).padStart(3, "0"),
      video: videoId,
      orden: i + 1,
      tipo: ejercicio.tipo,
      consigna: ejercicio.consigna,
      opciones: ejercicio.opciones,
      respuesta: ejercicio.respuesta,
      tema,
    };
    if (ejercicio.explicacion) out.explicacion = ejercicio.explicacion;
    if (ejercicio.audio) out.audio = ejercicio.audio;
    if (ejercicio.pinyin) out.pinyin = ejercicio.pinyin;
    if (ejercicio.marca_s !== undefined && ejercicio.marca_s !== null)
      out.marca_s = ejercicio.marca_s;
    return out;
  });
}

// Mismo JSON → mismos ids, orden y opciones. No usa azar.
export function generarEjercicios(videoId, doc) {
  if (
    !esIdVideo(videoId) ||
    !doc ||
    typeof doc !== "object" ||
    Array.isArray(doc)
  )
    return [];
  return numerar(videoId, temaDe(doc), armarDesdeGuion(doc)).filter(
    (ejercicio) => erroresDeEjercicio(ejercicio).length === 0,
  );
}

async function generarDesdeBucket(env, videoId) {
  if (!env.VIDEOS || !esIdVideo(videoId)) return [];
  const obj = await env.VIDEOS.get("videos/" + videoId + ".json");
  if (!obj) return [];
  let doc;
  try {
    doc = await obj.json();
  } catch {
    return [];
  }
  return generarEjercicios(videoId, doc);
}

async function leerGuardados(env, videoId) {
  if (!env.DB) return null;
  try {
    const { results } = await env.DB.prepare(
      "SELECT id, video, orden, tipo, consigna, opciones, respuesta, tema, explicacion, audio, pinyin, marca_s FROM ejercicios_video WHERE video = ? ORDER BY orden, id",
    )
      .bind(videoId)
      .all();
    return results || [];
  } catch (err) {
    const msg = String((err && err.message) || err);
    if (/no such table/i.test(msg)) return [];
    throw err;
  }
}

export async function leerEjercicios(env, videoId) {
  const guardados = await leerGuardados(env, videoId);
  if (guardados && guardados.length)
    return json({ video: videoId, ejercicios: guardados.map(filaVideo) });
  const generados = await generarDesdeBucket(env, videoId);
  if (generados.length)
    return json({ video: videoId, origen: "guion", ejercicios: generados });
  if (!env.DB) return json({ error: "Falta la base" }, 500);
  return json({ video: videoId, ejercicios: [] });
}
