// La API de caracteres: la lista no trae el SVG, la ilustración sí, y el POST valida y pide token.
import assert from "node:assert/strict";
import test from "node:test";
import { responderCaracteres } from "../worker/src/caracteres.mjs";
import { renderizar, grupoTrazos } from "../herramientas/semilla-caracteres.mjs";

function baseFalsa(inicial = {}) {
  const db = {
    categorias: inicial.categorias || [{ id: "personas", zh: "人", nombre: "Personas", icono: "👪", descripcion: "Familia", orden: 0 }],
    caracteres: inicial.caracteres || [],
    ejemplos: inicial.ejemplos || [],
  };
  function correr(sql, args) {
    if (sql.includes("FROM caracteres_categorias")) return { results: db.categorias };
    if (sql.startsWith("SELECT") && sql.includes("FROM caracteres_ejemplos")) return { results: db.ejemplos.filter((e) => !args.length || true) };
    if (sql.includes("MAX(orden)")) return { n: db.caracteres.reduce((m, c) => Math.max(m, c.orden), -1) + 1 };
    if (sql.includes("hanzi IN")) {
      const set = new Set(args);
      return { results: db.caracteres.filter((c) => set.has(c.hanzi)).map(({ ilustracion, ...r }) => r) };
    }
    if (sql.includes("ilustracion FROM caracteres")) {
      const row = db.caracteres.find((c) => c.hanzi === args[0]);
      return row ? { ilustracion: row.ilustracion } : null;
    }
    if (sql.startsWith("SELECT") && sql.includes("FROM caracteres")) return { results: db.caracteres.map(({ ilustracion, ...r }) => r) };
    if (sql.startsWith("INSERT INTO caracteres ")) {
      const prev = db.caracteres.find((c) => c.hanzi === args[0]);
      const row = {
        hanzi: args[0], pinyin: args[1], significado: args[2], categoria: args[3], nivel: args[4], orden: args[5],
        uso: args[6], radicales: args[7], mnemotecnia: args[8],
        ejemplo_hanzi: args[9] ?? prev?.ejemplo_hanzi, ejemplo_pinyin: args[10] ?? prev?.ejemplo_pinyin, ejemplo_es: args[11] ?? prev?.ejemplo_es,
        ilustracion: args[12] ?? prev?.ilustracion ?? null,
      };
      if (prev) Object.assign(prev, row); else db.caracteres.push(row);
      return { results: [] };
    }
    if (sql.startsWith("DELETE FROM caracteres_ejemplos")) {
      db.ejemplos = db.ejemplos.filter((e) => e.hanzi !== args[0]);
      return { results: [] };
    }
    if (sql.startsWith("INSERT INTO caracteres_ejemplos")) {
      db.ejemplos.push({ hanzi: args[0], orden: args[1], oracion: args[2], pinyin: args[3], significado: args[4] });
      return { results: [] };
    }
    throw new Error("SQL no simulada: " + sql.slice(0, 80));
  }
  function preparar(sql) {
    const stmt = {
      args: [],
      bind(...a) { stmt.args = a; return stmt; },
      all() { const r = correr(sql, stmt.args); return Promise.resolve(r.results ? r : { results: [] }); },
      first() { return Promise.resolve(correr(sql, stmt.args)); },
      run() { return Promise.resolve(correr(sql, stmt.args)); },
    };
    return stmt;
  }
  return {
    db,
    prepare: preparar,
    batch(stmts) { return Promise.all(stmts.map((s) => s.all())); },
  };
}

const envBase = (db) => ({ DB: db, API_TOKEN: "secreto-de-prueba" });

test("GET /caracteres no incluye el SVG y la ilustración lo devuelve igual", async () => {
  const { filas } = renderizar();
  const muestra = filas[0];
  const db = baseFalsa({
    caracteres: [{
      hanzi: muestra.hanzi, pinyin: muestra.pinyin, significado: muestra.significado, categoria: muestra.categoria,
      nivel: 1, orden: 0, uso: muestra.uso, radicales: JSON.stringify(muestra.radicales), mnemotecnia: muestra.mnemotecnia,
      ejemplo_hanzi: muestra.ejemplo[0], ejemplo_pinyin: muestra.ejemplo[1], ejemplo_es: muestra.ejemplo[2],
      ilustracion: muestra.ilustracion,
    }],
    ejemplos: muestra.ejemplos.map((e, i) => ({ hanzi: muestra.hanzi, orden: i + 1, oracion: e[0], pinyin: e[1], significado: e[2] })),
  });
  const lista = await responderCaracteres(new Request("https://x/caracteres"), envBase(db), "/caracteres");
  assert.equal(lista.headers.get("content-type").includes("application/json"), true);
  const cuerpo = await lista.json();
  assert.equal(cuerpo.caracteres.length, 1);
  assert.equal("ilustracion" in cuerpo.caracteres[0], false);
  assert.equal(cuerpo.caracteres[0].hanzi, muestra.hanzi);
  assert.equal(cuerpo.caracteres[0].ejemplos.length, muestra.ejemplos.length);

  const img = await responderCaracteres(new Request("https://x/caracteres/" + encodeURIComponent(muestra.hanzi) + "/ilustracion"), envBase(db), "/caracteres/" + encodeURIComponent(muestra.hanzi) + "/ilustracion");
  assert.equal(img.headers.get("content-type"), "image/svg+xml; charset=utf-8");
  assert.match(img.headers.get("cache-control"), /max-age=/);
  assert.ok(img.headers.get("etag"));
  const svg = await img.text();
  assert.equal(svg, muestra.ilustracion);
  assert.equal(grupoTrazos(svg), grupoTrazos(muestra.ilustracion));

  const otra = await responderCaracteres(new Request("https://x/caracteres/" + encodeURIComponent(muestra.hanzi) + "/ilustracion", { headers: { "If-None-Match": img.headers.get("etag") } }), envBase(db), "/caracteres/" + encodeURIComponent(muestra.hanzi) + "/ilustracion");
  assert.equal(otra.status, 304);
});

test("POST /caracteres pide el token y valida", async () => {
  const db = baseFalsa();
  const env = envBase(db);
  const bueno = { hanzi: "你", pinyin: "nǐ", significado: "vos", categoria: "pronombres", orden: 3, ejemplos: [["你好。", "Nǐ hǎo.", "Hola."]] };
  const sinToken = await responderCaracteres(new Request("https://x/caracteres", { method: "POST", body: JSON.stringify(bueno) }), env, "/caracteres");
  assert.equal(sinToken.status, 401);
  const malo = await responderCaracteres(new Request("https://x/caracteres", { method: "POST", headers: { Authorization: "Bearer secreto-de-prueba" }, body: JSON.stringify({ hanzi: "你" }) }), env, "/caracteres");
  assert.equal(malo.status, 400);
  const ok = await responderCaracteres(new Request("https://x/caracteres", { method: "POST", headers: { Authorization: "Bearer secreto-de-prueba" }, body: JSON.stringify(bueno) }), env, "/caracteres");
  assert.equal(ok.status, 201);
  const guardado = await ok.json();
  assert.deepEqual(guardado.hanzi, ["你"]);
  assert.equal(db.db.caracteres[0].hanzi, "你");
  assert.equal(db.db.ejemplos.length, 1);
  const feo = await responderCaracteres(new Request("https://x/caracteres", {
    method: "POST",
    headers: { Authorization: "Bearer secreto-de-prueba" },
    body: JSON.stringify({ ...bueno, ilustracion: "<svg viewBox=\"0 0 400 400\"><script>alert(1)</script></svg>" }),
  }), env, "/caracteres");
  assert.equal(feo.status, 400);
});
