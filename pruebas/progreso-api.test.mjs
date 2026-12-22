import assert from "node:assert/strict";
import { describe, test } from "node:test";
import worker from "../worker/src/index.js";
import { MAX_CUERPO, responderProgreso } from "../worker/src/progreso.mjs";
import { documentoVacio } from "../worker/src/fusion-progreso.mjs";

function crearBase({ falta = false } = {}) {
  let fila = null;
  return {
    get fila() {
      return fila;
    },
    prepare(sql) {
      const stmt = {
        args: [],
        bind(...a) {
          stmt.args = a;
          return stmt;
        },
        first: async () => {
          if (falta) throw new Error("no such table: progreso");
          if (sql.startsWith("SELECT documento")) return fila;
          return null;
        },
        run: async () => {
          if (falta) throw new Error("no such table: progreso");
          fila = {
            documento: stmt.args[1],
            actualizado_en: stmt.args[2],
          };
          return { success: true };
        },
      };
      return stmt;
    },
  };
}

function pedir(path, init, env) {
  return worker.fetch(new Request("https://chinito.test" + path, init), env);
}

describe("Dado GET /progreso sin datos", () => {
  test("cuando la tabla está vacía, entonces devuelve el documento vacío y no-store", async () => {
    // Dado
    const env = { DB: crearBase() };

    // Cuando
    const res = await pedir("/progreso", {}, env);
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("Cache-Control"), "no-store");
    assert.deepEqual(cuerpo, {
      progreso: documentoVacio(),
      actualizado_en: null,
    });
  });

  test("cuando hay una fila con JSON roto, entonces devuelve el documento vacío", async () => {
    // Dado
    const db = crearBase();
    await db.prepare("INSERT").bind("unico", "{", "ayer").run();
    const env = { DB: db };

    // Cuando
    const res = await pedir("/progreso", {}, env);
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 200);
    assert.deepEqual(cuerpo.progreso, documentoVacio());
    assert.equal(cuerpo.actualizado_en, "ayer");
  });

  test("cuando D1 falla por otra causa, entonces el Worker responde 500", async () => {
    // Dado
    const env = {
      DB: {
        prepare() {
          return {
            bind() {
              return this;
            },
            first: async () => {
              throw new Error("d1 caido");
            },
          };
        },
      },
    };

    // Cuando
    const res = await pedir("/progreso", {}, env);
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 500);
    assert.equal(cuerpo.error, "Error interno");
  });

  test("cuando la tabla no existe, entonces igual responde vacío", async () => {
    // Dado
    const env = { DB: crearBase({ falta: true }) };

    // Cuando
    const res = await pedir("/progreso", {}, env);
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 200);
    assert.deepEqual(cuerpo.progreso, documentoVacio());
  });
});

describe("Dado PUT /progreso", () => {
  test("cuando se guarda un documento válido, entonces GET lo devuelve", async () => {
    // Dado
    const env = { DB: crearBase() };
    const progreso = documentoVacio();
    progreso.marcas.unidades = 9;
    progreso.unidades.validadas = [1, 2];

    // Cuando
    const alta = await pedir(
      "/progreso",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(progreso),
      },
      env,
    );
    const creado = await alta.json();
    const leido = await (await pedir("/progreso", {}, env)).json();

    // Entonces
    assert.equal(alta.status, 201);
    assert.equal(alta.headers.get("Cache-Control"), "no-store");
    assert.deepEqual(creado.progreso.unidades.validadas, [1, 2]);
    assert.deepEqual(leido.progreso.unidades.validadas, [1, 2]);
  });

  test("cuando se manda de nuevo con otro avance, entonces fusiona y no pisa", async () => {
    // Dado
    const env = { DB: crearBase() };
    const primero = documentoVacio();
    primero.marcas.unidades = 3;
    primero.unidades.validadas = [1];
    await pedir(
      "/progreso",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(primero),
      },
      env,
    );
    const segundo = documentoVacio();
    segundo.marcas.unidades = 4;
    segundo.unidades.lecciones = { "1-1": { veces: 1, ultimo: 4 } };

    // Cuando
    const res = await pedir(
      "/progreso",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(segundo),
      },
      env,
    );
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 200);
    assert.deepEqual(cuerpo.progreso.unidades.validadas, [1]);
    assert.deepEqual(cuerpo.progreso.unidades.lecciones, {
      "1-1": { veces: 1, ultimo: 4 },
    });
  });

  test("cuando el JSON es inválido, entonces responde 400", async () => {
    // Dado
    const env = { DB: crearBase() };

    // Cuando
    const res = await pedir(
      "/progreso",
      {
        method: "PUT",
        body: "{",
        headers: { "Content-Type": "application/json" },
      },
      env,
    );
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 400);
    assert.deepEqual(cuerpo, { error: "JSON inválido" });
  });

  test("cuando el cuerpo es un array, entonces responde 400", async () => {
    // Dado
    const env = { DB: crearBase() };

    // Cuando
    const res = await pedir(
      "/progreso",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: "[]",
      },
      env,
    );
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 400);
    assert.deepEqual(cuerpo, {
      error: "El progreso tiene que ser un objeto JSON",
    });
  });

  test("cuando el cuerpo supera el máximo, entonces responde 400", async () => {
    // Dado
    const env = { DB: crearBase() };
    const grande = "x".repeat(MAX_CUERPO + 1);

    // Cuando
    const res = await pedir(
      "/progreso",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": String(grande.length),
        },
        body: grande,
      },
      env,
    );
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 400);
    assert.deepEqual(cuerpo, { error: "El progreso supera el tamaño máximo" });
  });

  test("cuando el cuerpo viene envuelto en progreso, entonces lo acepta", async () => {
    // Dado
    const env = { DB: crearBase() };
    const progreso = documentoVacio();
    progreso.marcas.videos = 2;
    progreso.videos.progreso = { v1: { visto: true, ejercicios: {} } };

    // Cuando
    const res = await pedir(
      "/progreso",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ progreso }),
      },
      env,
    );
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 201);
    assert.equal(cuerpo.progreso.videos.progreso.v1.visto, true);
  });

  test("cuando PUT encuentra la fila con JSON roto, entonces fusiona contra vacío", async () => {
    // Dado
    const db = crearBase();
    await db.prepare("INSERT").bind("unico", "{", "ayer").run();
    const env = { DB: db };
    const progreso = documentoVacio();
    progreso.marcas.unidades = 3;
    progreso.unidades.validadas = [4];

    // Cuando
    const res = await pedir(
      "/progreso",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(progreso),
      },
      env,
    );
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 200);
    assert.deepEqual(cuerpo.progreso.unidades.validadas, [4]);
  });

  test("cuando PUT falla D1 por otra causa, entonces el Worker responde 500", async () => {
    // Dado
    const env = {
      DB: {
        prepare() {
          return {
            bind() {
              return this;
            },
            first: async () => {
              throw new Error("d1 caido");
            },
            run: async () => {
              throw new Error("d1 caido");
            },
          };
        },
      },
    };

    // Cuando
    const res = await pedir(
      "/progreso",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(documentoVacio()),
      },
      env,
    );
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 500);
    assert.equal(cuerpo.error, "Error interno");
  });

  test("cuando falta la tabla, entonces PUT responde 503", async () => {
    // Dado
    const env = { DB: crearBase({ falta: true }) };

    // Cuando
    const res = await pedir(
      "/progreso",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(documentoVacio()),
      },
      env,
    );
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 503);
    assert.deepEqual(cuerpo, { error: "Falta la tabla progreso" });
  });
});

describe("Dado otros métodos en /progreso", () => {
  test("cuando llega OPTIONS, entonces responde 204", async () => {
    // Dado
    const env = { DB: crearBase() };

    // Cuando
    const res = await pedir("/progreso", { method: "OPTIONS" }, env);

    // Entonces
    assert.equal(res.status, 204);
  });

  test("cuando llega POST, entonces responde 405", async () => {
    // Dado
    const env = { DB: crearBase() };

    // Cuando
    const res = await responderProgreso(
      new Request("https://chinito.test/progreso", { method: "POST" }),
      env,
    );
    const cuerpo = await res.json();

    // Entonces
    assert.equal(res.status, 405);
    assert.deepEqual(cuerpo, { error: "Método no permitido" });
  });
});
