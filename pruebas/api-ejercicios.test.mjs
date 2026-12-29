import assert from "node:assert/strict";
import { describe, test } from "node:test";
import worker from "../worker/src/index.js";
import { autorizado } from "../worker/src/auth.mjs";

function crearBase(inicial = {}) {
  const db = {
    ejercicios: [...(inicial.ejercicios || [])],
    teoria: [...(inicial.teoria || [])],
    sinAlternativas: !!inicial.sinAlternativas,
  };
  function consultar(sql, args) {
    if (db.sinAlternativas && sql.includes("alternativas"))
      throw new Error("no such column: alternativas");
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
        alternativas,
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
        alternativas: alternativas ?? null,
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
    function aplicarFiltros(sqlFiltro, argsFiltro) {
      let lista = [...db.ejercicios];
      const params = [...argsFiltro];
      const tomar = (marca, queda) => {
        if (!sqlFiltro.includes(marca)) return;
        const valor = params.shift();
        lista = lista.filter((e) => queda(e, valor));
      };
      tomar("tipo = ?", (e, valor) => e.tipo === valor);
      tomar("tema = ?", (e, valor) => e.tema === valor);
      tomar("fecha >= ?", (e, valor) => e.fecha >= valor);
      tomar("fecha <= ?", (e, valor) => e.fecha <= valor);
      tomar("unidad = ?", (e, valor) => e.unidad === valor);
      tomar("leccion = ?", (e, valor) => e.leccion === valor);
      tomar("unidad <= ?", (e, valor) => e.unidad <= valor);
      return { lista, params };
    }
    if (sql.includes("COUNT(*) AS total")) {
      const { lista } = aplicarFiltros(sql, args);
      return [{ total: lista.length }];
    }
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
      const { lista, params } = aplicarFiltros(sql, args);
      const limit = params.shift();
      const offset = params.shift() || 0;
      return lista.slice(offset, offset + limit);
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
        { hanzi: "我", pinyin: "wǒ" },
      ],
      respuesta: { 你: "nǐ", 好: "hǎo", 我: "wǒ" },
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
        { hanzi: "我", pinyin: "wǒ" },
      ],
      respuesta: { 你: "nǐ", 我: "wǒ" },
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
        preguntas: [
          { pregunta: "¿Saluda?", opciones: ["sí", "no"] },
          { pregunta: "¿Es de día?", opciones: ["sí", "no"] },
          { pregunta: "¿Hay alguien?", opciones: ["sí", "no"] },
        ],
      },
      respuesta: ["sí", "sí", "sí"],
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
        preguntas: [
          { pregunta: "¿Qué?", opciones: ["a", "b"] },
          { pregunta: "¿Otra?", opciones: ["a", "b"] },
          { pregunta: "¿Más?", opciones: ["a", "b"] },
        ],
      },
      respuesta: ["a", "a", "a"],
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

function conEjercicio(cambios) {
  return { ...EJERCICIO, opciones: [...EJERCICIO.opciones], ...cambios };
}

const RECHAZOS = [
  {
    detalle: "la explicación no es texto",
    cuerpo: conEjercicio({ explicacion: 1 }),
    errores: ["explicacion debe ser string"],
  },
  {
    detalle: "el audio no es texto",
    cuerpo: conEjercicio({ audio: 1 }),
    errores: ["audio debe ser string"],
  },
  {
    detalle: "el pinyin pasa de 1000 caracteres",
    cuerpo: conEjercicio({ pinyin: "a".repeat(1001) }),
    errores: ["pinyin debe ser string (máx. 1000)"],
  },
  {
    detalle: "la unidad es 0",
    cuerpo: conEjercicio({ unidad: 0 }),
    errores: ["unidad debe ser un entero de 1 a 15"],
  },
  {
    detalle: "la lección no es entera",
    cuerpo: conEjercicio({ leccion: 1.5 }),
    errores: ["leccion debe ser un entero de 1 a 10"],
  },
  {
    detalle: "las opciones se repiten",
    cuerpo: conEjercicio({ opciones: ["hola", "hola"], respuesta: "hola" }),
    errores: ["opciones no puede tener repetidos"],
  },
  {
    detalle: "la respuesta no está entre las opciones",
    cuerpo: conEjercicio({ respuesta: "otro" }),
    errores: ["respuesta debe ser una de las opciones"],
  },
  {
    detalle: "la respuesta no es texto",
    cuerpo: conEjercicio({ respuesta: 1 }),
    errores: ["respuesta debe ser un string"],
  },
  {
    detalle: "unir trae un solo par",
    cuerpo: conEjercicio({
      tipo: "unir_hanzi_pinyin",
      opciones: [{ hanzi: "你", pinyin: "nǐ" }],
      respuesta: { 你: "nǐ" },
    }),
    errores: ["opciones debe ser un array de 3 a 5 pares { hanzi, pinyin }"],
  },
  {
    detalle: "unir manda la respuesta como texto",
    cuerpo: conEjercicio({
      tipo: "unir_hanzi_pinyin",
      opciones: [
        { hanzi: "你", pinyin: "nǐ" },
        { hanzi: "好", pinyin: "hǎo" },
        { hanzi: "我", pinyin: "wǒ" },
      ],
      respuesta: "nǐ",
    }),
    errores: ["respuesta debe ser un objeto { hanzi: pinyin }"],
  },
  {
    detalle: "unir no mapea cada hanzi",
    cuerpo: conEjercicio({
      tipo: "unir_hanzi_pinyin",
      opciones: [
        { hanzi: "你", pinyin: "nǐ" },
        { hanzi: "好", pinyin: "hǎo" },
        { hanzi: "我", pinyin: "wǒ" },
      ],
      respuesta: { 你: "hǎo", 好: "nǐ", 我: "wǒ" },
    }),
    errores: ["respuesta debe mapear cada hanzi de opciones a su pinyin"],
  },
  {
    detalle: "la lectura no trae texto",
    cuerpo: conEjercicio({
      tipo: "comprension_lectora",
      opciones: {},
      respuesta: [],
      audio: "你好",
    }),
    errores: ["opciones debe ser { texto, pinyin?, preguntas }"],
  },
  {
    detalle: "el pinyin de la lectura no es texto",
    cuerpo: conEjercicio({
      tipo: "comprension_lectora",
      audio: "你好。",
      opciones: {
        texto: "你好。",
        pinyin: 1,
        preguntas: [
          { pregunta: "¿Saludo?", opciones: ["sí", "no"] },
          { pregunta: "¿Es de día?", opciones: ["sí", "no"] },
          { pregunta: "¿Hay alguien?", opciones: ["sí", "no"] },
        ],
      },
      respuesta: ["sí", "sí", "sí"],
    }),
    errores: ["opciones.pinyin debe ser string"],
  },
  {
    detalle: "una línea de la lectura no tiene hanzi",
    cuerpo: conEjercicio({
      tipo: "comprension_lectora",
      audio: "你好。",
      opciones: {
        texto: "你好。",
        lineas: [{ hanzi: "" }],
        preguntas: [
          { pregunta: "¿Saludo?", opciones: ["sí", "no"] },
          { pregunta: "¿Es de día?", opciones: ["sí", "no"] },
          { pregunta: "¿Hay alguien?", opciones: ["sí", "no"] },
        ],
      },
      respuesta: ["sí", "sí", "sí"],
    }),
    errores: [
      "opciones.lineas debe ser un array de 1 a 40 { hablante?, hanzi, pinyin?, es? } (hablante vacío = narración)",
    ],
  },
  {
    detalle: "la lectura no trae preguntas",
    cuerpo: conEjercicio({
      tipo: "comprension_lectora",
      audio: "你好。",
      opciones: { texto: "你好。", preguntas: [] },
      respuesta: [],
    }),
    errores: ["opciones.preguntas debe tener de 3 a 5 preguntas"],
  },
  {
    detalle: "una pregunta tiene una sola opción",
    cuerpo: conEjercicio({
      tipo: "comprension_lectora",
      audio: "你好。",
      opciones: {
        texto: "你好。",
        preguntas: [
          { pregunta: "¿Saludo?", opciones: ["sí"] },
          { pregunta: "¿Es de día?", opciones: ["sí", "no"] },
          { pregunta: "¿Hay alguien?", opciones: ["sí", "no"] },
        ],
      },
      respuesta: ["sí", "sí", "sí"],
    }),
    errores: ["pregunta 1: necesita pregunta y 2 a 6 opciones distintas"],
  },
  {
    detalle: "la respuesta de la lectura no está en las opciones",
    cuerpo: conEjercicio({
      tipo: "comprension_lectora",
      audio: "你好。",
      opciones: {
        texto: "你好。",
        preguntas: [
          { pregunta: "¿Saludo?", opciones: ["sí", "no"] },
          { pregunta: "¿Es de día?", opciones: ["sí", "no"] },
          { pregunta: "¿Hay alguien?", opciones: ["sí", "no"] },
        ],
      },
      respuesta: ["capaz", "sí", "sí"],
    }),
    errores: [
      "respuesta debe ser un array con la opción correcta de cada pregunta",
    ],
  },
  {
    detalle: "la lectura no trae audio",
    cuerpo: conEjercicio({
      tipo: "comprension_lectora",
      opciones: {
        texto: "你好。",
        preguntas: [
          { pregunta: "¿Saludo?", opciones: ["sí", "no"] },
          { pregunta: "¿Es de día?", opciones: ["sí", "no"] },
          { pregunta: "¿Hay alguien?", opciones: ["sí", "no"] },
        ],
      },
      respuesta: ["sí", "sí", "sí"],
    }),
    errores: [
      "audio es obligatorio en comprension_lectora (el párrafo para TTS)",
    ],
  },
  {
    detalle: "ordenar manda la respuesta como texto",
    cuerpo: conEjercicio({
      tipo: "ordenar_oracion",
      opciones: ["我", "是"],
      respuesta: "我是",
    }),
    errores: ["respuesta debe ser un array de 2 a 14 strings"],
  },
];

describe("Dado un ejercicio que no cumple el contrato", () => {
  for (const caso of RECHAZOS) {
    test(`cuando ${caso.detalle}, entonces responde 400 con ese error y no guarda`, async () => {
      // Dado
      const db = crearBase();

      // Cuando
      const respuesta = await pedir(
        "/ejercicios",
        {
          method: "POST",
          headers: { Authorization: "Bearer " + TOKEN },
          body: JSON.stringify(caso.cuerpo),
        },
        entorno(db),
      );
      const cuerpo = await respuesta.json();

      // Entonces
      assert.equal(respuesta.status, 400);
      assert.deepEqual(cuerpo, {
        error: "Validación fallida",
        detalles: [{ index: 0, errores: caso.errores }],
      });
      assert.deepEqual(db.db.ejercicios, []);
    });
  }
});

describe("Dado un POST de ejercicios que no se puede guardar", () => {
  test("cuando el cuerpo no es JSON, entonces responde 400", async () => {
    // Dado
    const db = crearBase();

    // Cuando
    const respuesta = await pedir(
      "/ejercicios",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: "no-json",
      },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), { error: "JSON inválido" });
  });

  test("cuando la lista viene vacía, entonces responde 400", async () => {
    // Dado
    const db = crearBase();

    // Cuando
    const respuesta = await pedir(
      "/ejercicios",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: "[]",
      },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), { error: "No hay ejercicios" });
  });

  test("cuando vienen más de 500, entonces responde 400 y no valida uno por uno", async () => {
    // Dado
    const db = crearBase();
    const cuerpo = Array.from({ length: 501 }, () => ({}));

    // Cuando
    const respuesta = await pedir(
      "/ejercicios",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify(cuerpo),
      },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), {
      error: "Máximo 500 ejercicios por request",
    });
    assert.deepEqual(db.db.ejercicios, []);
  });
});

describe("Dado tres ejercicios de dos unidades", () => {
  const banco = [
    {
      id: "a",
      tipo: "opcion_multiple",
      consigna: "A",
      opciones: "[]",
      respuesta: '"a"',
      tema: "saludos",
      fecha: "2026-01-01",
      unidad: 1,
      leccion: 1,
    },
    {
      id: "b",
      tipo: "opcion_multiple",
      consigna: "B",
      opciones: "[]",
      respuesta: '"b"',
      tema: "despedidas",
      fecha: "2026-02-01",
      unidad: 2,
      leccion: 2,
    },
    {
      id: "c",
      tipo: "ordenar_oracion",
      consigna: "C",
      opciones: "[]",
      respuesta: "[]",
      tema: "saludos",
      fecha: "2026-03-01",
      unidad: 1,
      leccion: 2,
    },
  ];

  test("cuando se filtra por tema, fechas, unidad y lección, entonces queda solo el que entra en todos", async () => {
    // Dado
    const db = crearBase({ ejercicios: banco });

    // Cuando
    const respuesta = await pedir(
      "/ejercicios?tema=saludos&desde=2026-01-15&hasta=2026-06-01&unidad=1&leccion=2&unidad_hasta=2",
      undefined,
      entorno(db),
    );
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.deepEqual(
      cuerpo.ejercicios.map((e) => e.id),
      ["c"],
    );
    assert.equal(cuerpo.total, 1);
  });

  test("cuando el límite es 0 y el offset es negativo, entonces la página usa 100 y arranca en 0", async () => {
    // Dado
    const db = crearBase({ ejercicios: banco });

    // Cuando
    const respuesta = await pedir(
      "/ejercicios?limit=0&offset=-3",
      undefined,
      entorno(db),
    );
    const cuerpo = await respuesta.json();

    // Entonces
    assert.deepEqual(
      cuerpo.ejercicios.map((e) => e.id),
      ["a", "b", "c"],
    );
    assert.equal(cuerpo.total, 3);
  });

  test("cuando el límite es 1, entonces vuelve solo el primero", async () => {
    // Dado
    const db = crearBase({ ejercicios: banco });

    // Cuando
    const respuesta = await pedir(
      "/ejercicios?limit=1",
      undefined,
      entorno(db),
    );
    const cuerpo = await respuesta.json();

    // Entonces
    assert.deepEqual(
      cuerpo.ejercicios.map((e) => e.id),
      ["a"],
    );
    assert.equal(cuerpo.total, 3);
  });
});

describe("Dado la limpieza y las rutas que no son GET", () => {
  test("cuando limpiar no trae JSON, entonces responde 400", async () => {
    // Dado
    const db = crearBase();

    // Cuando
    const respuesta = await pedir(
      "/ejercicios/limpiar",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: "{",
      },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), { error: "JSON inválido" });
  });

  test("cuando limpiar no trae conservar, entonces responde 400", async () => {
    // Dado
    const db = crearBase();

    // Cuando
    const respuesta = await pedir(
      "/ejercicios/limpiar",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: "{}",
      },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), {
      error: "Falta conservar: [ids]",
    });
  });

  test("cuando se pide un ejercicio con POST, entonces responde 405", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/ejercicios/e1", { method: "POST" });

    // Entonces
    assert.equal(respuesta.status, 405);
    assert.deepEqual(await respuesta.json(), { error: "Método no permitido" });
  });

  test("cuando el preflight no es de la API, entonces responde 204", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/styles.css", { method: "OPTIONS" });

    // Entonces
    assert.equal(respuesta.status, 204);
    assert.equal(respuesta.headers.get("access-control-allow-origin"), "*");
  });

  test("cuando se borra una unidad con DELETE, entonces responde 405", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/unidades/1", { method: "DELETE" });

    // Entonces
    assert.equal(respuesta.status, 405);
    assert.deepEqual(await respuesta.json(), { error: "Método no permitido" });
  });
});

describe("Dado una teoría que todavía no tiene ejercicios", () => {
  test("cuando se lista el mapa, entonces la unidad aparece con cantidad 0", async () => {
    // Dado
    const db = crearBase();
    const env = entorno(db);
    await pedir(
      "/unidades/teoria",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify({ ...TEORIA, unidad: 4 }),
      },
      env,
    );

    // Cuando
    const respuesta = await pedir("/unidades", undefined, env);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.deepEqual(cuerpo.unidades, [
      {
        unidad: 4,
        cantidad: 0,
        tema: null,
        titulo: "你好",
        titulo_es: "Hola",
        lecciones: [{ numero: 1, titulo: "Saludos", cantidad: 0 }],
      },
    ]);
  });
});

const TEORIAS_ROTAS = [
  {
    detalle: "no trae objetivos",
    cambios: { objetivos: [] },
    error: "objetivos debe ser un array de strings",
  },
  {
    detalle: "una lección no tiene descripción",
    cambios: { lecciones: [{ numero: 1, titulo: "Saludos" }] },
    error: "lecciones debe ser un array de { numero, titulo, descripcion }",
  },
  {
    detalle: "el vocabulario no tiene pinyin",
    cambios: { vocabulario: [{ hanzi: "你", significado: "vos" }] },
    error: "vocabulario debe ser un array de { hanzi, pinyin, significado }",
  },
  {
    detalle: "la gramática no trae ejemplos",
    cambios: { gramatica: [{ titulo: "你好", explicacion: "saludo" }] },
    error:
      "gramatica debe ser un array de { titulo, explicacion, estructura?, ejemplos: [{ hanzi, pinyin, es }] }",
  },
  {
    detalle: "un diálogo no tiene líneas",
    cambios: { dialogos: [{ titulo: "Encuentro" }] },
    error:
      "dialogos debe ser un array de { titulo, contexto, lineas: [{ hablante, hanzi, pinyin, es }] }",
  },
];

describe("Dado una teoría incompleta", () => {
  for (const caso of TEORIAS_ROTAS) {
    test(`cuando ${caso.detalle}, entonces no se guarda`, async () => {
      // Dado
      const db = crearBase();

      // Cuando
      const respuesta = await pedir(
        "/unidades/teoria",
        {
          method: "POST",
          headers: { Authorization: "Bearer " + TOKEN },
          body: JSON.stringify({ ...TEORIA, ...caso.cambios }),
        },
        entorno(db),
      );
      const cuerpo = await respuesta.json();

      // Entonces
      assert.equal(respuesta.status, 400);
      assert.deepEqual(cuerpo.detalles[0].errores, [caso.error]);
      assert.deepEqual(db.db.teoria, []);
    });
  }

  test("cuando el cuerpo no es JSON, entonces responde 400", async () => {
    // Dado
    const db = crearBase();

    // Cuando
    const respuesta = await pedir(
      "/unidades/1",
      {
        method: "PUT",
        headers: { Authorization: "Bearer " + TOKEN },
        body: "{",
      },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), { error: "JSON inválido" });
  });

  test("cuando la lista de unidades viene vacía, entonces responde 400", async () => {
    // Dado
    const db = crearBase();

    // Cuando
    const respuesta = await pedir(
      "/unidades/teoria",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: "[]",
      },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), {
      error: "Mandá de 1 a 50 unidades",
    });
  });

  test("cuando no trae el token, entonces responde 401", async () => {
    // Dado
    const db = crearBase();

    // Cuando
    const respuesta = await pedir(
      "/unidades/teoria",
      { method: "POST", body: JSON.stringify(TEORIA) },
      entorno(db),
    );

    // Entonces
    assert.equal(respuesta.status, 401);
    assert.deepEqual(await respuesta.json(), { error: "No autorizado" });
    assert.deepEqual(db.db.teoria, []);
  });
});

function paresUnir(n) {
  const base = [
    { hanzi: "你", pinyin: "nǐ" },
    { hanzi: "好", pinyin: "hǎo" },
    { hanzi: "我", pinyin: "wǒ" },
    { hanzi: "他", pinyin: "tā" },
    { hanzi: "她", pinyin: "nǐmen" },
    { hanzi: "您", pinyin: "nín" },
  ].slice(0, n);
  return {
    opciones: base,
    respuesta: Object.fromEntries(base.map((p) => [p.hanzi, p.pinyin])),
  };
}

function lecturaCon(n) {
  const preguntas = [];
  const respuesta = [];
  for (let i = 0; i < n; i++) {
    preguntas.push({ pregunta: "Pregunta " + (i + 1), opciones: ["sí", "no"] });
    respuesta.push("sí");
  }
  return {
    audio: "你好。",
    opciones: { texto: "你好。", preguntas },
    respuesta,
  };
}

const RANGOS_POST = [
  { tipo: "unir", n: 2, status: 400 },
  { tipo: "unir", n: 3, status: 201 },
  { tipo: "unir", n: 5, status: 201 },
  { tipo: "unir", n: 6, status: 400 },
  { tipo: "lectura", n: 2, status: 400 },
  { tipo: "lectura", n: 3, status: 201 },
  { tipo: "lectura", n: 5, status: 201 },
  { tipo: "lectura", n: 6, status: 400 },
];

describe("Dado el rango de 3 a 5 ítems en POST /ejercicios", () => {
  for (const fila of RANGOS_POST) {
    test(`cuando ${fila.tipo} trae ${fila.n} ítems, entonces responde ${fila.status}`, async () => {
      // Dado
      const db = crearBase();
      const extra =
        fila.tipo === "unir"
          ? { tipo: "unir_hanzi_pinyin", ...paresUnir(fila.n) }
          : { tipo: "comprension_lectora", ...lecturaCon(fila.n) };
      const cuerpo = { ...EJERCICIO, id: fila.tipo + "-" + fila.n, ...extra };

      // Cuando
      const respuesta = await pedir(
        "/ejercicios",
        {
          method: "POST",
          headers: { Authorization: "Bearer " + TOKEN },
          body: JSON.stringify(cuerpo),
        },
        entorno(db),
      );

      // Entonces
      assert.equal(respuesta.status, fila.status);
    });
  }
});

const ORDENAR_ALT = {
  id: "ord-alt",
  tipo: "ordenar_oracion",
  consigna: "Ordená: este año cumple doce.",
  tema: "edad",
  fecha: "2026-01-01",
  opciones: ["她", "今年", "十", "二", "岁", "他"],
  respuesta: ["她", "今年", "十", "二", "岁"],
  alternativas: [["今年", "她", "十", "二", "岁"]],
};

describe("Dado un ordenar_oracion con alternativas", () => {
  test("cuando el POST trae alternativas válidas, entonces las guarda y el GET las devuelve", async () => {
    // Dado
    const db = crearBase();

    // Cuando
    const alta = await pedir(
      "/ejercicios",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify(ORDENAR_ALT),
      },
      entorno(db),
    );
    const lista = await pedir(
      "/ejercicios?tipo=ordenar_oracion",
      undefined,
      entorno(db),
    );
    const uno = await pedir("/ejercicios/ord-alt", undefined, entorno(db));
    const cuerpoLista = await lista.json();
    const cuerpoUno = await uno.json();

    // Entonces
    assert.equal(alta.status, 201);
    assert.deepEqual(JSON.parse(db.db.ejercicios[0].alternativas), [
      ["今年", "她", "十", "二", "岁"],
    ]);
    assert.deepEqual(cuerpoLista.ejercicios[0].alternativas, [
      ["今年", "她", "十", "二", "岁"],
    ]);
    assert.deepEqual(cuerpoUno.alternativas, [
      ["今年", "她", "十", "二", "岁"],
    ]);
  });

  test("cuando un GET trae alternativas rotas, entonces las omite", async () => {
    // Dado
    const db = crearBase({
      ejercicios: [
        {
          id: "roto",
          tipo: "ordenar_oracion",
          consigna: "Ordená",
          opciones: '["我","好"]',
          respuesta: '["我","好"]',
          tema: "t",
          fecha: "2026-01-01",
          explicacion: null,
          audio: null,
          unidad: 1,
          leccion: 1,
          pinyin: null,
          alternativas: "{no json",
        },
      ],
    });

    // Cuando
    const respuesta = await pedir("/ejercicios/roto", undefined, entorno(db));
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal("alternativas" in cuerpo, false);
  });

  test("cuando alternativas usa otras fichas, entonces responde 400 y no guarda", async () => {
    // Dado
    const db = crearBase();
    const cuerpo = {
      ...ORDENAR_ALT,
      alternativas: [["她", "今年", "十", "二", "他"]],
    };

    // Cuando
    const respuesta = await pedir(
      "/ejercicios",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify(cuerpo),
      },
      entorno(db),
    );
    const json = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(json, {
      error: "Validación fallida",
      detalles: [
        {
          index: 0,
          errores: [
            "alternativas[0] tiene que usar las mismas fichas que respuesta",
          ],
        },
      ],
    });
    assert.equal(db.db.ejercicios.length, 0);
  });
});

const RECHAZOS_ALTERNATIVAS = [
  {
    detalle: "alternativas viene en un tipo que no es ordenar",
    cuerpo: { ...EJERCICIO, alternativas: [["hola"]] },
    errores: ["alternativas solo vale en ordenar_oracion"],
  },
  {
    detalle: "alternativas no es un array",
    cuerpo: { ...ORDENAR_ALT, alternativas: "今年她" },
    errores: ["alternativas debe ser un array de 1 a 8 órdenes"],
  },
  {
    detalle: "un orden de alternativas no es lista de fichas",
    cuerpo: { ...ORDENAR_ALT, alternativas: ["今年她十二岁"] },
    errores: ["alternativas[0] debe ser un array de 2 a 14 strings"],
  },
  {
    detalle: "alternativas repite el mismo orden",
    cuerpo: {
      ...ORDENAR_ALT,
      alternativas: [
        ["今年", "她", "十", "二", "岁"],
        ["今年", "她", "十", "二", "岁"],
      ],
    },
    errores: ["alternativas no puede repetir un orden"],
  },
  {
    detalle: "alternativas copia la respuesta",
    cuerpo: {
      ...ORDENAR_ALT,
      alternativas: [["她", "今年", "十", "二", "岁"]],
    },
    errores: ["alternativas[0] no puede repetir respuesta"],
  },
];

describe("Dado alternativas que no cumplen el contrato", () => {
  for (const caso of RECHAZOS_ALTERNATIVAS) {
    test(`cuando ${caso.detalle}, entonces responde 400 con ese error y no guarda`, async () => {
      // Dado
      const db = crearBase();

      // Cuando
      const respuesta = await pedir(
        "/ejercicios",
        {
          method: "POST",
          headers: { Authorization: "Bearer " + TOKEN },
          body: JSON.stringify(caso.cuerpo),
        },
        entorno(db),
      );
      const cuerpo = await respuesta.json();

      // Entonces
      assert.equal(respuesta.status, 400);
      assert.deepEqual(cuerpo, {
        error: "Validación fallida",
        detalles: [{ index: 0, errores: caso.errores }],
      });
      assert.deepEqual(db.db.ejercicios, []);
    });
  }
});

describe("Dado una base todavía sin la columna alternativas", () => {
  test("cuando se lista, entonces responde igual sin romper", async () => {
    // Dado
    const db = crearBase({
      sinAlternativas: true,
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
    assert.equal("alternativas" in cuerpo.ejercicios[0], false);
  });

  test("cuando el POST no trae alternativas, entonces guarda sin esa columna", async () => {
    // Dado
    const db = crearBase({ sinAlternativas: true });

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
    assert.equal(db.db.ejercicios.length, 1);
  });

  test("cuando el POST trae alternativas, entonces responde 503", async () => {
    // Dado
    const db = crearBase({ sinAlternativas: true });

    // Cuando
    const respuesta = await pedir(
      "/ejercicios",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + TOKEN },
        body: JSON.stringify(ORDENAR_ALT),
      },
      entorno(db),
    );
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 503);
    assert.deepEqual(cuerpo, { error: "Falta la migración de alternativas" });
    assert.equal(db.db.ejercicios.length, 0);
  });
});
