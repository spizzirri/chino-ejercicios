// Convierte herramientas/fuentes (data.js + ejemplos.js + illustrations.js)
// en SQL reejecutable para D1. Determinista: mismo fuente, mismo SQL.
// Uso: node herramientas/semilla-caracteres.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { prepararEscenas } from "./fuentes/escenas.mjs";
import { fileURLToPath } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.resolve(aqui, "..");
const fuentes = path.join(raiz, "herramientas", "fuentes");
const salida = path.join(raiz, "seed", "caracteres");
const TOPE = 350 * 1024;

export function sqlTexto(valor) {
  if (valor == null) return "NULL";
  return "'" + String(valor).replaceAll("'", "''") + "'";
}

export function cargarFuente(dir = fuentes) {
  const sandbox = {};
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.runInNewContext(
    fs.readFileSync(path.join(dir, "data.js"), "utf8"),
    sandbox,
  );
  vm.runInNewContext(
    fs.readFileSync(path.join(dir, "ejemplos.js"), "utf8"),
    sandbox,
  );
  vm.runInNewContext(
    fs.readFileSync(path.join(dir, "illustrations.js"), "utf8"),
    sandbox,
  );
  if (sandbox.CHAR_ILLUSTRATIONS) prepararEscenas(sandbox);
  return sandbox;
}

// Un render por carácter, en el orden de data.js, con el contador de ids desde cero.
export function renderizar(dir = fuentes) {
  const sandbox = cargarFuente(dir);
  const categorias = sandbox.HSK_CATEGORIAS;
  const ejemplos = sandbox.HSK_EJEMPLOS || {};
  const filas = sandbox.HSK_CARACTERES.map((c, i) => ({
    hanzi: c.h,
    pinyin: c.p,
    significado: c.es,
    categoria: c.cat,
    nivel: 1,
    orden: i,
    uso: c.uso || null,
    radicales: c.rad || [],
    mnemotecnia: c.mnemo || "",
    ejemplo: c.ej || [null, null, null],
    ejemplos: ejemplos[c.h] || [],
    ilustracion: sandbox.renderCharIllustration(c),
  }));
  return { categorias, filas };
}

export function grupoTrazos(svg) {
  const m = String(svg).match(/<g class="trazos">[\s\S]*?<\/g>/);
  return m ? m[0] : "";
}

export function nombreMp3(texto) {
  return (
    Array.from(texto)
      .map((ch) => ch.codePointAt(0).toString(16))
      .join("-") + ".mp3"
  );
}

export function textosHablables(dir = fuentes) {
  const sandbox = cargarFuente(dir);
  const textos = new Set();
  for (const c of sandbox.HSK_CARACTERES) {
    textos.add(c.h);
    if (c.ej && c.ej[0]) textos.add(c.ej[0]);
  }
  const ej = sandbox.HSK_EJEMPLOS || {};
  for (const lista of Object.values(ej))
    for (const e of lista) if (e[0]) textos.add(e[0]);
  return textos;
}

function insertCategoria(c, i) {
  return (
    "INSERT INTO caracteres_categorias (id, zh, nombre, icono, descripcion, orden) VALUES (" +
    [
      sqlTexto(c.id),
      sqlTexto(c.zh),
      sqlTexto(c.nombre),
      sqlTexto(c.icono),
      sqlTexto(c.desc),
      i,
    ].join(", ") +
    ") ON CONFLICT(id) DO UPDATE SET zh=excluded.zh, nombre=excluded.nombre, icono=excluded.icono, descripcion=excluded.descripcion, orden=excluded.orden;"
  );
}

function insertCaracter(f) {
  const ej = f.ejemplo;
  return (
    "INSERT INTO caracteres (hanzi, pinyin, significado, categoria, nivel, orden, uso, radicales, mnemotecnia, ejemplo_hanzi, ejemplo_pinyin, ejemplo_es, ilustracion) VALUES (" +
    [
      sqlTexto(f.hanzi),
      sqlTexto(f.pinyin),
      sqlTexto(f.significado),
      sqlTexto(f.categoria),
      f.nivel,
      f.orden,
      sqlTexto(f.uso),
      sqlTexto(JSON.stringify(f.radicales)),
      sqlTexto(f.mnemotecnia),
      sqlTexto(ej[0]),
      sqlTexto(ej[1]),
      sqlTexto(ej[2]),
      sqlTexto(f.ilustracion),
    ].join(", ") +
    ") ON CONFLICT(hanzi) DO UPDATE SET pinyin=excluded.pinyin, significado=excluded.significado, categoria=excluded.categoria, nivel=excluded.nivel, orden=excluded.orden, uso=excluded.uso, radicales=excluded.radicales, mnemotecnia=excluded.mnemotecnia, ejemplo_hanzi=excluded.ejemplo_hanzi, ejemplo_pinyin=excluded.ejemplo_pinyin, ejemplo_es=excluded.ejemplo_es, ilustracion=excluded.ilustracion, updated_at=datetime('now');"
  );
}

function insertEjemplo(hanzi, i, e) {
  return (
    "INSERT INTO caracteres_ejemplos (hanzi, orden, oracion, pinyin, significado) VALUES (" +
    [
      sqlTexto(hanzi),
      i + 1,
      sqlTexto(e[0]),
      sqlTexto(e[1]),
      sqlTexto(e[2]),
    ].join(", ") +
    ") ON CONFLICT(hanzi, orden) DO UPDATE SET oracion=excluded.oracion, pinyin=excluded.pinyin, significado=excluded.significado;"
  );
}

export function sentencias(sql) {
  const out = [];
  let cur = "";
  let enTexto = false;
  for (let i = 0; i < sql.length; i++) {
    const c = sql[i];
    if (enTexto) {
      cur += c;
      if (c === "'" && sql[i + 1] === "'") {
        cur += "'";
        i++;
        continue;
      }
      if (c === "'") enTexto = false;
      continue;
    }
    if (c === "'") {
      enTexto = true;
      cur += c;
      continue;
    }
    if (c === "-" && sql[i + 1] === "-") {
      while (i < sql.length && sql[i] !== "\n") i++;
      continue;
    }
    if (c === ";") {
      if (cur.trim()) out.push(cur.trim());
      cur = "";
      continue;
    }
    cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

export function valoresDe(sentencia) {
  const i = sentencia.indexOf("VALUES");
  const s = sentencia.slice(i);
  const vals = [];
  let j = 0;
  while (j < s.length) {
    const c = s[j];
    if (c === "'") {
      let v = "";
      j++;
      while (j < s.length) {
        if (s[j] === "'" && s[j + 1] === "'") {
          v += "'";
          j += 2;
          continue;
        }
        if (s[j] === "'") {
          j++;
          break;
        }
        v += s[j++];
      }
      vals.push(v);
    } else if (s.startsWith("NULL", j)) {
      vals.push(null);
      j += 4;
    } else if (/[0-9-]/.test(c)) {
      const m = /^[0-9-]+/.exec(s.slice(j));
      vals.push(Number(m[0]));
      j += m[0].length;
    } else j++;
  }
  return vals;
}

function bytes(s) {
  return Buffer.byteLength(s);
}

export function escribir(dir = salida) {
  const { categorias, filas } = renderizar();
  fs.mkdirSync(dir, { recursive: true });
  for (const viejo of fs.readdirSync(dir))
    if (viejo.endsWith(".sql")) fs.unlinkSync(path.join(dir, viejo));
  const archivos = [];
  const cat =
    "-- Categorías de caracteres. Aplicar después de worker/migrations/0006_caracteres.sql.\n" +
    categorias.map(insertCategoria).join("\n") +
    "\n";
  const catNombre = "00-categorias.sql";
  fs.writeFileSync(path.join(dir, catNombre), cat);
  archivos.push(catNombre);
  let n = 1;
  let buf = "";
  const abrir = () =>
    "-- Caracteres, parte " +
    String(n).padStart(2, "0") +
    ". Reejecutable. Después de 00-categorias.sql.\n";
  const cerrar = () => {
    if (!buf.trim()) return;
    const nombre = String(n).padStart(2, "0") + "-caracteres.sql";
    fs.writeFileSync(
      path.join(dir, nombre),
      buf.endsWith("\n") ? buf : buf + "\n",
    );
    archivos.push(nombre);
    n++;
    buf = "";
  };
  buf = abrir();
  for (const f of filas) {
    const bloque =
      insertCaracter(f) +
      "\n" +
      f.ejemplos.map((e, i) => insertEjemplo(f.hanzi, i, e)).join("\n") +
      "\n";
    if (bytes(buf) + bytes(bloque) > TOPE && buf.length > abrir().length) {
      cerrar();
      buf = abrir();
    }
    buf += bloque;
  }
  cerrar();
  return { archivos, filas: filas.length, dir };
}

const esMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (esMain) {
  const r = escribir();
  console.log("semilla", r.filas, "caracteres en", r.dir);
  for (const a of r.archivos) {
    const p = path.join(r.dir, a);
    console.log(a, fs.statSync(p).size);
  }
}
