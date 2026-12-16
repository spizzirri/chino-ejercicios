import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { responderCaracteres } from "../worker/src/caracteres.mjs";
import {
  renderizar,
  grupoTrazos,
} from "../herramientas/semilla-caracteres.mjs";

function baseDePrueba(inicial = {}) {
  const db = {
    categorias: inicial.categorias || [
      {
        id: "personas",
        zh: "人",
        nombre: "Personas",
        icono: "👪",
        descripcion: "Familia",
        orden: 0,
      },
    ],
    caracteres: inicial.caracteres || [],
    ejemplos: inicial.ejemplos || [],
  };
  function correr(sql, args) {
    if (sql.includes("FROM caracteres_categorias"))
      return { results: db.categorias };
    if (sql.startsWith("SELECT") && sql.includes("FROM caracteres_ejemplos"))
      return { results: db.ejemplos };
    if (sql.includes("MAX(orden)"))
      return {
        n: db.caracteres.reduce((m, c) => Math.max(m, c.orden), -1) + 1,
      };
    if (sql.includes("hanzi IN")) {
      const set = new Set(args);
      return {
        results: db.caracteres
          .filter((c) => set.has(c.hanzi))
          .map(({ ilustracion, ...resto }) => resto),
      };
    }
    if (sql.includes("ilustracion FROM caracteres")) {
      const row = db.caracteres.find((c) => c.hanzi === args[0]);
      return row ? { ilustracion: row.ilustracion } : null;
    }
    if (sql.startsWith("SELECT") && sql.includes("FROM caracteres"))
      return {
        results: db.caracteres.map(({ ilustracion, ...resto }) => resto),
      };
    if (sql.startsWith("INSERT INTO caracteres ")) {
      const prev = db.caracteres.find((c) => c.hanzi === args[0]);
      const row = {
        hanzi: args[0],
        pinyin: args[1],
        significado: args[2],
        categoria: args[3],
        nivel: args[4],
        orden: args[5],
        uso: args[6],
        radicales: args[7],
        mnemotecnia: args[8],
        ejemplo_hanzi: args[9] ?? prev?.ejemplo_hanzi,
        ejemplo_pinyin: args[10] ?? prev?.ejemplo_pinyin,
        ejemplo_es: args[11] ?? prev?.ejemplo_es,
        ilustracion: args[12] ?? prev?.ilustracion ?? null,
      };
      if (prev) Object.assign(prev, row);
      else db.caracteres.push(row);
      return { results: [] };
    }
    if (sql.startsWith("DELETE FROM caracteres_ejemplos")) {
      db.ejemplos = db.ejemplos.filter((e) => e.hanzi !== args[0]);
      return { results: [] };
    }
    if (sql.startsWith("INSERT INTO caracteres_ejemplos")) {
      db.ejemplos.push({
        hanzi: args[0],
        orden: args[1],
        oracion: args[2],
        pinyin: args[3],
        significado: args[4],
      });
      return { results: [] };
    }
    throw new Error("SQL no simulada: " + sql.slice(0, 80));
  }
  function preparar(sql) {
    const stmt = {
      args: [],
      bind(...a) {
        stmt.args = a;
        return stmt;
      },
      all() {
        const r = correr(sql, stmt.args);
        return Promise.resolve(r.results ? r : { results: [] });
      },
      first() {
        return Promise.resolve(correr(sql, stmt.args));
      },
      run() {
        return Promise.resolve(correr(sql, stmt.args));
      },
    };
    return stmt;
  }
  return {
    db,
    prepare: preparar,
    batch(stmts) {
      return Promise.all(stmts.map((s) => s.all()));
    },
  };
}

function entornoCon(db) {
  return { DB: db, API_TOKEN: "secreto-de-prueba" };
}

const muestra = renderizar().filas[0];

function baseConMuestra() {
  return baseDePrueba({
    caracteres: [
      {
        hanzi: muestra.hanzi,
        pinyin: muestra.pinyin,
        significado: muestra.significado,
        categoria: muestra.categoria,
        nivel: 1,
        orden: 0,
        uso: muestra.uso,
        radicales: JSON.stringify(muestra.radicales),
        mnemotecnia: muestra.mnemotecnia,
        ejemplo_hanzi: muestra.ejemplo[0],
        ejemplo_pinyin: muestra.ejemplo[1],
        ejemplo_es: muestra.ejemplo[2],
        ilustracion: muestra.ilustracion,
      },
    ],
    ejemplos: muestra.ejemplos.map((e, i) => ({
      hanzi: muestra.hanzi,
      orden: i + 1,
      oracion: e[0],
      pinyin: e[1],
      significado: e[2],
    })),
  });
}

function rutaIlustracion() {
  return "/caracteres/" + encodeURIComponent(muestra.hanzi) + "/ilustracion";
}

describe("Dado un carácter de la semilla guardado en la base", () => {
  test("cuando se pide la lista, entonces el JSON trae el carácter y los ejemplos, sin el SVG", async () => {
    // Dado
    const db = baseConMuestra();

    // Cuando
    const respuesta = await responderCaracteres(
      new Request("https://x/caracteres"),
      entornoCon(db),
      "/caracteres",
    );
    const cuerpo = await respuesta.json();
    const caracter = cuerpo.caracteres[0];

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(
      respuesta.headers.get("content-type"),
      "application/json; charset=utf-8",
    );
    assert.deepEqual(
      {
        total: cuerpo.total,
        cantidad: cuerpo.caracteres.length,
        hanzi: caracter.hanzi,
        ejemplos: caracter.ejemplos,
        traeIlustracion: Object.hasOwn(caracter, "ilustracion"),
      },
      {
        total: 1,
        cantidad: 1,
        hanzi: muestra.hanzi,
        // El fuente arma los ejemplos en otro contexto: se copian a arrays de este.
        ejemplos: Array.from(muestra.ejemplos, (e) => [e[0], e[1], e[2]]),
        traeIlustracion: false,
      },
    );
  });

  test("cuando se pide la ilustración, entonces el SVG es el de la semilla, trazos incluidos", async () => {
    // Dado
    const db = baseConMuestra();
    const ruta = rutaIlustracion();

    // Cuando
    const respuesta = await responderCaracteres(
      new Request("https://x" + ruta),
      entornoCon(db),
      ruta,
    );
    const svg = await respuesta.text();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(
      respuesta.headers.get("content-type"),
      "image/svg+xml; charset=utf-8",
    );
    assert.equal(
      respuesta.headers.get("cache-control"),
      "public, max-age=86400",
    );
    assert.equal(typeof respuesta.headers.get("etag"), "string");
    assert.equal(svg, muestra.ilustracion);
    assert.equal(grupoTrazos(svg), grupoTrazos(muestra.ilustracion));
  });

  test("cuando el cliente repite el etag, entonces responde 304 sin cuerpo", async () => {
    // Dado
    const db = baseConMuestra();
    const ruta = rutaIlustracion();
    const primera = await responderCaracteres(
      new Request("https://x" + ruta),
      entornoCon(db),
      ruta,
    );
    const etag = primera.headers.get("etag");

    // Cuando
    const respuesta = await responderCaracteres(
      new Request("https://x" + ruta, { headers: { "If-None-Match": etag } }),
      entornoCon(db),
      ruta,
    );

    // Entonces
    assert.equal(respuesta.status, 304);
    assert.equal(await respuesta.text(), "");
  });
});

const CARACTER_VALIDO = {
  hanzi: "你",
  pinyin: "nǐ",
  significado: "vos",
  categoria: "pronombres",
  orden: 3,
  ejemplos: [["你好。", "Nǐ hǎo.", "Hola."]],
};

describe("Dado un POST a /caracteres", () => {
  test("cuando no trae el token, entonces responde 401", async () => {
    // Dado
    const db = baseDePrueba();

    // Cuando
    const respuesta = await responderCaracteres(
      new Request("https://x/caracteres", {
        method: "POST",
        body: JSON.stringify(CARACTER_VALIDO),
      }),
      entornoCon(db),
      "/caracteres",
    );

    // Entonces
    assert.equal(respuesta.status, 401);
    assert.deepEqual(await respuesta.json(), { error: "No autorizado" });
  });

  test("cuando el cuerpo solo trae el hanzi, entonces responde 400 con los campos que faltan", async () => {
    // Dado
    const db = baseDePrueba();

    // Cuando
    const respuesta = await responderCaracteres(
      new Request("https://x/caracteres", {
        method: "POST",
        headers: { Authorization: "Bearer secreto-de-prueba" },
        body: JSON.stringify({ hanzi: "你" }),
      }),
      entornoCon(db),
      "/caracteres",
    );

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), {
      error: "Validación fallida",
      detalles: [
        {
          index: 0,
          errores: [
            "pinyin es obligatorio (máx. 200)",
            "significado es obligatorio (máx. 400)",
            "categoria es un id en minúsculas (letras, números, _ o -)",
          ],
        },
      ],
    });
  });

  test("cuando el carácter es válido, entonces responde 201 y guarda el carácter con su ejemplo", async () => {
    // Dado
    const db = baseDePrueba();

    // Cuando
    const respuesta = await responderCaracteres(
      new Request("https://x/caracteres", {
        method: "POST",
        headers: { Authorization: "Bearer secreto-de-prueba" },
        body: JSON.stringify(CARACTER_VALIDO),
      }),
      entornoCon(db),
      "/caracteres",
    );

    // Entonces
    assert.equal(respuesta.status, 201);
    assert.deepEqual(await respuesta.json(), { guardados: 1, hanzi: ["你"] });
    const guardado = db.db.caracteres[0];
    assert.deepEqual(
      {
        hanzi: guardado.hanzi,
        pinyin: guardado.pinyin,
        significado: guardado.significado,
        categoria: guardado.categoria,
        nivel: guardado.nivel,
        orden: guardado.orden,
        uso: guardado.uso,
        radicales: guardado.radicales,
        mnemotecnia: guardado.mnemotecnia,
        ilustracion: guardado.ilustracion,
      },
      {
        hanzi: "你",
        pinyin: "nǐ",
        significado: "vos",
        categoria: "pronombres",
        nivel: 1,
        orden: 3,
        uso: null,
        radicales: "[]",
        mnemotecnia: "",
        ilustracion: null,
      },
    );
    assert.deepEqual(db.db.ejemplos, [
      {
        hanzi: "你",
        orden: 1,
        oracion: "你好。",
        pinyin: "Nǐ hǎo.",
        significado: "Hola.",
      },
    ]);
  });

  test("cuando la ilustración trae un script, entonces responde 400 y no lo guarda", async () => {
    // Dado
    const db = baseDePrueba();

    // Cuando
    const respuesta = await responderCaracteres(
      new Request("https://x/caracteres", {
        method: "POST",
        headers: { Authorization: "Bearer secreto-de-prueba" },
        body: JSON.stringify({
          ...CARACTER_VALIDO,
          ilustracion:
            '<svg viewBox="0 0 400 400"><script>alert(1)</script></svg>',
        }),
      }),
      entornoCon(db),
      "/caracteres",
    );

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), {
      error: "Validación fallida",
      detalles: [{ index: 0, errores: ["ilustracion no puede traer script"] }],
    });
    assert.deepEqual(db.db.caracteres, []);
  });
});
