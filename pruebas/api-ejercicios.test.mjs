import assert from "node:assert/strict";
import { describe, test } from "node:test";
import worker from "../worker/src/index.js";
import { autorizado } from "../worker/src/auth.mjs";

function crearBase(inicial = {}) {
  const db = {
    ejercicios: [...(inicial.ejercicios || [])],
    teoria: [...(inicial.teoria || [])],
  };
  function consultar(sql, args) {
    if (sql.startsWith("INSERT INTO ejercicios")) {
      const [
        id,
        tipo,
        consigna,
        opciones,
        respuesta,
        tema,
        fecha,
        explicacion,
        audio,
        unidad,
        leccion,
        pinyin,
      ] = args;
      const row = {
        id,
        tipo,
        consigna,
        opciones,
        respuesta,
        tema,
        fecha,
        explicacion,
        audio,
        unidad,
        leccion,
        pinyin,
        created_at: "2026-01-01",
      };
      const i = db.ejercicios.findIndex((e) => e.id === id);
      if (i >= 0) db.ejercicios[i] = row;
      else db.ejercicios.push(row);
      return [];
    }
    if (sql.startsWith("INSERT INTO unidades_teoria")) {
      const [
        unidad,
        titulo,
        titulo_es,
        objetivos,
        lecciones,
        vocabulario,
        gramatica,
        dialogos,
      ] = args;
      const row = {
        unidad,
        titulo,
        titulo_es,
        objetivos,
        lecciones,
        vocabulario,
        gramatica,
        dialogos,
        updated_at: "2026-01-01",
      };
      const i = db.teoria.findIndex((t) => t.unidad === unidad);
      if (i >= 0) db.teoria[i] = row;
      else db.teoria.push(row);
      return [];
    }
    if (sql.startsWith("DELETE FROM ejercicios")) {
      const ids = new Set(args);
      db.ejercicios = db.ejercicios.filter((e) => !ids.has(e.id));
      return [];
    }
    if (sql.includes("COUNT(*) AS total"))
      return [{ total: db.ejercicios.length }];
    if (sql.includes("GROUP BY tema")) {
      const map = new Map();
      for (const e of db.ejercicios)
        map.set(e.tema, (map.get(e.tema) || 0) + 1);
      return [...map.entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([tema, cantidad]) => ({ tema, cantidad }));
    }
    if (sql.includes("WHERE id = ?"))
      return db.ejercicios.filter((e) => e.id === args[0]);
    if (
      sql.includes("WHERE unidad IS NOT NULL") &&
      sql.startsWith("SELECT id")
    ) {
      return db.ejercicios
        .filter((e) => e.unidad != null)
        .map((e) => ({ id: e.id }));
    }
    if (sql.includes("FROM unidades_teoria WHERE unidad"))
      return db.teoria.filter((t) => t.unidad === args[0]);
    if (sql.includes("FROM unidades_teoria ORDER BY"))
      return [...db.teoria].sort((a, b) => a.unidad - b.unidad);
    if (sql.includes("GROUP BY unidad, leccion")) {
      return db.ejercicios
        .filter((e) => e.unidad != null)
        .map((e) => ({
          unidad: e.unidad,
          leccion: e.leccion,
          cantidad: 1,
          tema: e.tema,
        }));
    }
    if (sql.includes("WHERE unidad = ?") && sql.includes("GROUP BY leccion")) {
      return db.ejercicios
        .filter((e) => e.unidad === args[0])
        .map((e) => ({ leccion: e.leccion, cantidad: 1 }));
    }
    if (sql.includes("FROM ejercicios") && sql.includes("ORDER BY")) {
      let lista = [...db.ejercicios];
      const params = [...args];
      if (sql.includes("tipo = ?"))
        lista = lista.filter((e) => e.tipo === params.shift());
      if (sql.includes("tema = ?"))
        lista = lista.filter((e) => e.tema === params.shift());
      return lista;
    }
    throw new Error("SQL no simulada: " + sql.slice(0, 90));
  }
  return {
    db,
    prepare(sql) {
      const stmt = {
        args: [],
        bind(...a) {
          stmt.args = a;
          return stmt;
        },
        all: async () => ({ results: consultar(sql, stmt.args) }),
        first: async () => consultar(sql, stmt.args)[0] || null,
        run: async () => {
          consultar(sql, stmt.args);
          return { success: true };
        },
      };
      return stmt;
    },
    batch(stmts) {
      return Promise.all(stmts.map((s) => s.all()));
    },
  };
}

const TOKEN = "secreto-de-prueba";

function entorno(db = crearBase()) {
  return {
    DB: db,
    API_TOKEN: TOKEN,
    ASSETS: {
      fetch: (req) =>
        Promise.resolve(
          new Response("asset " + new URL(req.url).pathname, { status: 200 }),
        ),
    },
  };
}

function pedir(path, opciones, env = entorno()) {
  return worker.fetch(new Request("https://x" + path, opciones), env);
}

const EJERCICIO = {
  id: "e1",
  tipo: "opcion_multiple",
  consigna: "¿Hola?",
  tema: "saludos",
  fecha: "2026-01-01",
  opciones: ["hola", "chao"],
  respuesta: "hola",
  unidad: 1,
  leccion: 1,
};

const TEORIA = {
  unidad: 1,
  titulo: "你好",
  titulo_es: "Hola",
  objetivos: ["saludar"],
  lecciones: [{ numero: 1, titulo: "Saludos", descripcion: "Decir hola" }],
  vocabulario: [{ hanzi: "你好", pinyin: "nǐ hǎo", significado: "hola" }],
  gramatica: [
    {
      titulo: "你好",
      explicacion: "saludo",
      ejemplos: [{ hanzi: "你好", pinyin: "nǐ hǎo", es: "hola" }],
    },
  ],
  dialogos: [
    {
      titulo: "Encuentro",
      lineas: [
        { hablante: "李文", hanzi: "你好", pinyin: "nǐ hǎo", es: "hola" },
      ],
    },
  ],
};

describe("Dado el token de la API", () => {
  test("cuando el bearer coincide, entonces autoriza", () => {
    // Dado
    const request = new Request("https://x/ejercicios", {
      headers: { Authorization: "Bearer " + TOKEN },
    });

    // Cuando
    const ok = autorizado(request, { API_TOKEN: TOKEN });

    // Entonces
    assert.equal(ok, true);
  });

  test("cuando el bearer no coincide en largo, entonces no autoriza", () => {
    // Dado
    const request = new Request("https://x/ejercicios", {
      headers: { Authorization: "Bearer corto" },
    });

    // Cuando
    const ok = autorizado(request, { API_TOKEN: TOKEN });

    // Entonces
    assert.equal(ok, false);
  });
});

describe("Dado la API de ejercicios", () => {
  test("cuando se hace GET, entonces devuelve los ejercicios guardados", async () => {
    // Dado
    const db = crearBase({
      ejercicios: [
        {
          id: "e1",
          tipo: "opcion_multiple",
          consigna: "¿Hola?",
          opciones: '["hola","chao"]',
          respuesta: '"hola"',
          tema: "saludos",
          fecha: "2026-01-01",
          explicacion: null,
          audio: null,
          unidad: 1,
          leccion: 1,
          pinyin: null,
        },
      ],
    });

    // Cuando
    const respuesta = await pedir("/ejercicios", undefined, entorno(db));
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(cuerpo.total, 1);
    assert.deepEqual(cuerpo.ejercicios[0].opciones, ["hola", "chao"]);
    assert.equal(cuerpo.ejercicios[0].respuesta, "hola");
    assert.equal("explicacion" in cuerpo.ejercicios[0], false);
  });

  test("cuando se filtra por tipo, entonces solo vuelve ese tipo", async () => {
    // Dado
    const db = crearBase({
      ejercicios: [
        {
          id: "a",
          tipo: "opcion_multiple",
          consigna: "A",
          opciones: "[]",
          respuesta: '"a"',
          tema: "t",
          fecha: "2026-01-01",
        },
        {
          id: "b",
          tipo: "ordenar_oracion",
          consigna: "B",
          opciones: "[]",
          respuesta: "[]",
          tema: "t",
          fecha: "2026-01-01",
        },
      ],
    });

    // Cuando
    const respuesta = await pedir(
      "/ejercicios?tipo=opcion_multiple",
      undefined,
      entorno(db),
    );
    const cuerpo = await respuesta.json();

    // Entonces
    assert.deepEqual(
      cuerpo.ejercicios.map((e) => e.id),
      ["a"],
    );
  });

  test("cuando el POST no trae token, entonces responde 401", async () => {
    // Dado
    const db = crearBase();

    // Cuando
    const respuesta = await pedir(
      "/ejercicios",
      { method: "POST", body: JSON.stringify(EJERCICIO) },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 401);
    assert.deepEqual(await respuesta.json(), { error: "No autorizado" });
    assert.deepEqual(db.db.ejercicios, []);
  });

  test("cuando el ejercicio es válido, entonces responde 201 y queda guardado", async () => {
    // Dado
    const db = crearBase();

    // Cuando
    const respuesta = await pedir(
      "/ejercicios",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify(EJERCICIO),
      },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 201);
    assert.deepEqual(await respuesta.json(), { guardados: 1, ids: ["e1"] });
    assert.equal(db.db.ejercicios[0].consigna, "¿Hola?");
    assert.equal(db.db.ejercicios[0].unidad, 1);
  });

  test("cuando falta la consigna, entonces responde 400 y no guarda", async () => {
    // Dado
    const db = crearBase();

    // Cuando
    const respuesta = await pedir(
      "/ejercicios",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify({ ...EJERCICIO, consigna: "  " }),
      },
      entorno(db),
    );
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.equal(cuerpo.error, "Validación fallida");
    assert.equal(
      cuerpo.detalles[0].errores.includes("consigna es obligatoria"),
      true,
    );
    assert.deepEqual(db.db.ejercicios, []);
  });

  test("cuando escuchar_elegir no trae audio, entonces la validación lo rechaza", async () => {
    // Dado
    const db = crearBase();
    const malo = { ...EJERCICIO, tipo: "escuchar_elegir", audio: "" };

    // Cuando
    const respuesta = await pedir(
      "/ejercicios",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify(malo),
      },
      entorno(db),
    );
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.equal(
      cuerpo.detalles[0].errores.includes(
        "audio es obligatorio en escuchar_elegir",
      ),
      true,
    );
  });

  test("cuando se pide un id que no está, entonces responde 404", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/ejercicios/no-esta");

    // Entonces
    assert.equal(respuesta.status, 404);
    assert.deepEqual(await respuesta.json(), { error: "No encontrado" });
  });

  test("cuando se piden los temas, entonces agrupa por tema", async () => {
    // Dado
    const db = crearBase({
      ejercicios: [
        {
          id: "a",
          tema: "saludos",
          tipo: "opcion_multiple",
          consigna: "A",
          opciones: "[]",
          respuesta: '"a"',
          fecha: "2026-01-01",
        },
        {
          id: "b",
          tema: "saludos",
          tipo: "opcion_multiple",
          consigna: "B",
          opciones: "[]",
          respuesta: '"b"',
          fecha: "2026-01-01",
        },
      ],
    });

    // Cuando
    const respuesta = await pedir("/temas", undefined, entorno(db));

    // Entonces
    assert.deepEqual(await respuesta.json(), {
      temas: [{ tema: "saludos", cantidad: 2 }],
    });
  });

  test("cuando se limpian los que no se conservan, entonces solo borra los de unidad", async () => {
    // Dado
    const db = crearBase({
      ejercicios: [
        { id: "queda", unidad: 1 },
        { id: "se-va", unidad: 2 },
        { id: "suelto", unidad: null },
      ],
    });

    // Cuando
    const respuesta = await pedir(
      "/ejercicios/limpiar",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify({ conservar: ["queda"] }),
      },
      entorno(db),
    );

    // Entonces
    assert.deepEqual(await respuesta.json(), { borrados: 1 });
    assert.deepEqual(
      db.db.ejercicios.map((e) => e.id),
      ["queda", "suelto"],
    );
  });

  test("cuando el tipo es unir, entonces guarda el mapa de hanzi a pinyin", async () => {
    // Dado
    const db = crearBase();
    const ejercicio = {
      ...EJERCICIO,
      id: "u1",
      tipo: "unir_hanzi_pinyin",
      opciones: [
        { hanzi: "你", pinyin: "nǐ" },
        { hanzi: "好", pinyin: "hǎo" },
      ],
      respuesta: { 你: "nǐ", 好: "hǎo" },
    };

    // Cuando
    const respuesta = await pedir(
      "/ejercicios",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify(ejercicio),
      },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 201);
    assert.equal(db.db.ejercicios[0].tipo, "unir_hanzi_pinyin");
  });

  test("cuando unir repite un hanzi, entonces la validación lo rechaza", async () => {
    // Dado
    const ejercicio = {
      ...EJERCICIO,
      tipo: "unir_hanzi_pinyin",
      opciones: [
        { hanzi: "你", pinyin: "nǐ" },
        { hanzi: "你", pinyin: "nín" },
      ],
      respuesta: { 你: "nǐ" },
    };

    // Cuando
    const respuesta = await pedir("/ejercicios", {
      method: "POST",
      headers: { Authorization: "Bearer " + TOKEN },
      body: JSON.stringify(ejercicio),
    });
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.equal(
      cuerpo.detalles[0].errores.includes("hanzi repetidos en opciones"),
      true,
    );
  });

  test("cuando la lectura reconstruye el texto, entonces se guarda", async () => {
    // Dado
    const db = crearBase();
    const ejercicio = {
      ...EJERCICIO,
      id: "l1",
      tipo: "comprension_lectora",
      audio: "你好。",
      opciones: {
        texto: "你好。",
        pinyin: "nǐ hǎo",
        lineas: [
          { hablante: "李文", hanzi: "你好。", pinyin: "nǐ hǎo", es: "hola" },
        ],
        preguntas: [{ pregunta: "¿Saluda?", opciones: ["sí", "no"] }],
      },
      respuesta: ["sí"],
    };

    // Cuando
    const respuesta = await pedir(
      "/ejercicios",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify(ejercicio),
      },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 201);
    assert.equal(db.db.ejercicios.length, 1);
  });

  test("cuando las líneas no reconstruyen el texto, entonces no se guarda", async () => {
    // Dado
    const ejercicio = {
      ...EJERCICIO,
      tipo: "comprension_lectora",
      audio: "hola",
      opciones: {
        texto: "hola",
        lineas: [{ hanzi: "otro" }],
        preguntas: [{ pregunta: "¿Qué?", opciones: ["a", "b"] }],
      },
      respuesta: ["a"],
    };

    // Cuando
    const respuesta = await pedir("/ejercicios", {
      method: "POST",
      headers: { Authorization: "Bearer " + TOKEN },
      body: JSON.stringify(ejercicio),
    });
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.equal(
      cuerpo.detalles[0].errores.some((e) => e.includes("reconstruir")),
      true,
    );
  });

  test("cuando ordenar trae las fichas de la respuesta, entonces se guarda", async () => {
    // Dado
    const db = crearBase();
    const ejercicio = {
      ...EJERCICIO,
      id: "o1",
      tipo: "ordenar_oracion",
      opciones: ["你", "好", "吗"],
      respuesta: ["你", "好"],
    };

    // Cuando
    const respuesta = await pedir(
      "/ejercicios",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify(ejercicio),
      },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 201);
  });

  test("cuando falta una ficha de la respuesta, entonces ordenar se rechaza", async () => {
    // Dado
    const ejercicio = {
      ...EJERCICIO,
      tipo: "ordenar_oracion",
      opciones: ["你", "吗"],
      respuesta: ["你", "好"],
    };

    // Cuando
    const respuesta = await pedir("/ejercicios", {
      method: "POST",
      headers: { Authorization: "Bearer " + TOKEN },
      body: JSON.stringify(ejercicio),
    });
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.equal(
      cuerpo.detalles[0].errores.some((e) => e.includes("falta")),
      true,
    );
  });

  test("cuando el método no es GET ni POST, entonces responde 405", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/ejercicios", { method: "PUT" });

    // Entonces
    assert.equal(respuesta.status, 405);
  });

  test("cuando llega un preflight, entonces responde 204", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/ejercicios", { method: "OPTIONS" });

    // Entonces
    assert.equal(respuesta.status, 204);
  });

  test("cuando la ruta no es de la API, entonces la sirve el asset", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/styles.css");

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(await respuesta.text(), "asset /styles.css");
  });
});

describe("Dado la teoría de una unidad", () => {
  test("cuando se guarda y después se lee, entonces vuelven las lecciones con la cantidad de ejercicios", async () => {
    // Dado
    const db = crearBase({
      ejercicios: [
        {
          id: "e1",
          unidad: 1,
          leccion: 1,
          tema: "saludos",
          tipo: "opcion_multiple",
          consigna: "A",
          opciones: "[]",
          respuesta: '"a"',
          fecha: "2026-01-01",
        },
      ],
    });
    const env = entorno(db);

    // Cuando
    const alta = await pedir(
      "/unidades/teoria",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify(TEORIA),
      },
      env,
    );
    const lectura = await pedir("/unidades/1", undefined, env);
    const lista = await pedir("/unidades", undefined, env);

    // Entonces
    assert.equal(alta.status, 201);
    assert.deepEqual(await alta.json(), { guardadas: 1, unidades: [1] });
    const una = await lectura.json();
    assert.equal(una.titulo_es, "Hola");
    assert.equal(una.lecciones[0].cantidad, 1);
    assert.equal(una.cantidad, 1);
    const todas = await lista.json();
    assert.equal(todas.unidades[0].titulo_es, "Hola");
    assert.equal(todas.unidades[0].cantidad, 1);
  });

  test("cuando la unidad está fuera de 1 a 15, entonces responde 400", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/unidades/16");

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), {
      error: "Unidad inválida (1 a 15)",
    });
  });

  test("cuando no hay teoría para esa unidad, entonces responde 404", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/unidades/3");

    // Entonces
    assert.equal(respuesta.status, 404);
    assert.deepEqual(await respuesta.json(), {
      error: "No hay teoría para esa unidad",
    });
  });

  test("cuando la teoría no trae título, entonces no se guarda", async () => {
    // Dado
    const db = crearBase();

    // Cuando
    const respuesta = await pedir(
      "/unidades/1",
      {
        method: "PUT",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify({ ...TEORIA, titulo: "" }),
      },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.equal((await respuesta.json()).error, "Validación fallida");
    assert.deepEqual(db.db.teoria, []);
  });
});

describe("Dado un error de la base", () => {
  test("cuando prepare tira, entonces la API responde 500 sin filtrar el stack", async () => {
    // Dado
    const env = entorno();
    env.DB.prepare = () => {
      throw new Error("disco lleno");
    };

    // Cuando
    const respuesta = await pedir("/temas", undefined, env);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 500);
    assert.deepEqual(cuerpo, {
      error: "Error interno",
      mensaje: "disco lleno",
    });
  });
});
