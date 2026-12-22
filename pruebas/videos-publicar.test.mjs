import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { erroresDeEjercicio } from "../worker/src/ejercicios-video.mjs";
import { responderVideos } from "../worker/src/videos.mjs";

const TIPOS =
  "opcion_multiple, unir_hanzi_pinyin, ordenar_oracion, escuchar_elegir, comprension_lectora";

function opcion(extra = {}) {
  return {
    tipo: "opcion_multiple",
    consigna: "¿Hola?",
    opciones: ["hola", "chao"],
    respuesta: "hola",
    tema: "saludos",
    ...extra,
  };
}

const UNIR = {
  tipo: "unir_hanzi_pinyin",
  consigna: "Uní",
  tema: "t",
  opciones: [
    { hanzi: "你", pinyin: "nǐ" },
    { hanzi: "好", pinyin: "hǎo" },
    { hanzi: "我", pinyin: "wǒ" },
  ],
  respuesta: { 你: "nǐ", 好: "hǎo", 我: "wǒ" },
};

const ORDENAR = {
  tipo: "ordenar_oracion",
  consigna: "Ordená",
  tema: "t",
  opciones: ["你", "好", "吗"],
  respuesta: ["你", "好"],
};

const ESCUCHAR = {
  tipo: "escuchar_elegir",
  consigna: "Escuchá",
  tema: "t",
  audio: "你好",
  opciones: ["hola", "chao"],
  respuesta: "hola",
};

const LECTURA = {
  tipo: "comprension_lectora",
  consigna: "Leé",
  tema: "t",
  audio: "你好",
  opciones: {
    texto: "你好",
    preguntas: [
      { pregunta: "¿Qué?", opciones: ["hola", "chao"] },
      { pregunta: "¿Saluda?", opciones: ["sí", "no"] },
      { pregunta: "¿Hay alguien?", opciones: ["sí", "no"] },
    ],
  },
  respuesta: ["hola", "sí", "sí"],
};

const CASOS = [
  { rotulo: "opción múltiple válida", ejercicio: opcion(), errores: [] },
  { rotulo: "unir válido", ejercicio: UNIR, errores: [] },
  { rotulo: "ordenar válido", ejercicio: ORDENAR, errores: [] },
  { rotulo: "escuchar válido", ejercicio: ESCUCHAR, errores: [] },
  { rotulo: "lectura válida", ejercicio: LECTURA, errores: [] },
  {
    rotulo: "no es un objeto",
    ejercicio: null,
    errores: ["el ejercicio debe ser un objeto"],
  },
  {
    rotulo: "id inválido",
    ejercicio: opcion({ id: "../x" }),
    errores: ["id debe ser un string de hasta 100 (letras, números, _ y -)"],
  },
  {
    rotulo: "orden inválido",
    ejercicio: opcion({ orden: 0 }),
    errores: ["orden debe ser un entero de 1 a 500"],
  },
  {
    rotulo: "tipo inválido",
    ejercicio: opcion({ tipo: "trivia" }),
    errores: ["tipo debe ser uno de: " + TIPOS],
  },
  {
    rotulo: "sin consigna",
    ejercicio: opcion({ consigna: " " }),
    errores: ["consigna es obligatoria (máx. 1000)"],
  },
  {
    rotulo: "sin tema",
    ejercicio: opcion({ tema: "" }),
    errores: ["tema es obligatorio (máx. 200)"],
  },
  {
    rotulo: "explicación que no es texto",
    ejercicio: opcion({ explicacion: 1 }),
    errores: ["explicacion debe ser string (máx. 2000)"],
  },
  {
    rotulo: "audio que no es texto",
    ejercicio: opcion({ audio: 1 }),
    errores: ["audio debe ser string (máx. 2000)"],
  },
  {
    rotulo: "pinyin demasiado largo",
    ejercicio: opcion({ pinyin: "a".repeat(1001) }),
    errores: ["pinyin debe ser string (máx. 1000)"],
  },
  {
    rotulo: "marca negativa",
    ejercicio: opcion({ marca_s: -1 }),
    errores: ["marca_s debe ser un número de segundos entre 0 y 86400"],
  },
  {
    rotulo: "pocas opciones",
    ejercicio: opcion({ opciones: ["hola"] }),
    errores: ["opciones debe ser un array de 2 a 6 strings"],
  },
  {
    rotulo: "opciones repetidas",
    ejercicio: opcion({ opciones: ["hola", "hola"], respuesta: "hola" }),
    errores: ["opciones no puede tener repetidos"],
  },
  {
    rotulo: "respuesta que no es texto",
    ejercicio: opcion({ respuesta: 1 }),
    errores: ["respuesta debe ser un string"],
  },
  {
    rotulo: "respuesta fuera de las opciones",
    ejercicio: opcion({ respuesta: "otro" }),
    errores: ["respuesta debe ser una de las opciones"],
  },
  {
    rotulo: "escuchar sin audio",
    ejercicio: { ...ESCUCHAR, audio: undefined },
    errores: ["audio es obligatorio en escuchar_elegir"],
  },
  {
    rotulo: "unir sin pares",
    ejercicio: { ...UNIR, opciones: ["你", "好"] },
    errores: ["opciones debe ser un array de 3 a 5 pares { hanzi, pinyin }"],
  },
  {
    rotulo: "pinyin repetido",
    ejercicio: {
      ...UNIR,
      opciones: [
        { hanzi: "你", pinyin: "nǐ" },
        { hanzi: "好", pinyin: "nǐ" },
        { hanzi: "我", pinyin: "wǒ" },
      ],
      respuesta: { 你: "nǐ", 好: "nǐ", 我: "wǒ" },
    },
    errores: ["pinyin repetidos en opciones"],
  },
  {
    rotulo: "respuesta de unir que no es objeto",
    ejercicio: { ...UNIR, respuesta: ["nǐ"] },
    errores: ["respuesta debe ser un objeto { hanzi: pinyin }"],
  },
  {
    rotulo: "ordenar sin la ficha de la respuesta",
    ejercicio: { ...ORDENAR, opciones: ["你", "好"], respuesta: ["你", "吗"] },
    errores: ["cada ficha de respuesta debe estar en opciones (falta «吗»)"],
  },
  {
    rotulo: "ordenar con respuesta que no es lista",
    ejercicio: { ...ORDENAR, respuesta: "你好" },
    errores: ["respuesta debe ser un array de 2 a 14 strings"],
  },
  {
    rotulo: "lectura sin texto",
    ejercicio: { ...LECTURA, opciones: { preguntas: [] } },
    errores: ["opciones debe ser { texto, pinyin?, preguntas }"],
  },
  {
    rotulo: "lectura sin audio",
    ejercicio: { ...LECTURA, audio: "" },
    errores: ["audio es obligatorio en comprension_lectora"],
  },
  {
    rotulo: "pregunta con opciones repetidas",
    ejercicio: {
      ...LECTURA,
      opciones: {
        texto: "你好",
        preguntas: [
          { pregunta: "¿Qué?", opciones: ["a", "a"] },
          { pregunta: "¿Saluda?", opciones: ["sí", "no"] },
          { pregunta: "¿Hay alguien?", opciones: ["sí", "no"] },
        ],
      },
      respuesta: ["a", "sí", "sí"],
    },
    errores: ["pregunta 1: necesita pregunta y 2 a 6 opciones distintas"],
  },
  {
    rotulo: "líneas que no reconstruyen el texto",
    ejercicio: {
      ...LECTURA,
      opciones: {
        texto: "hola",
        lineas: [{ hablante: "Ana", hanzi: "otro" }],
        preguntas: [
          { pregunta: "¿Qué?", opciones: ["a", "b"] },
          { pregunta: "¿Saluda?", opciones: ["sí", "no"] },
          { pregunta: "¿Hay alguien?", opciones: ["sí", "no"] },
        ],
      },
      respuesta: ["a", "sí", "sí"],
    },
    errores: ["opciones.lineas concatenadas deben reconstruir opciones.texto"],
  },
];

describe("Dado un ejercicio de video", () => {
  for (const caso of CASOS) {
    test(`cuando el caso es ${caso.rotulo}, entonces los errores son los de esa fila`, () => {
      // Dado
      const { ejercicio } = caso;

      // Cuando
      const errores = erroresDeEjercicio(ejercicio);

      // Entonces
      assert.deepEqual(errores, caso.errores);
    });
  }
});

function crearTabla(inicial = []) {
  const filas = inicial.map((fila) => ({ ...fila }));
  function aplicar(sql, args) {
    if (sql.startsWith("DELETE FROM ejercicios_video WHERE video = ?")) {
      const video = args[0];
      for (let i = filas.length - 1; i >= 0; i--) {
        if (filas[i].video === video) filas.splice(i, 1);
      }
      return [];
    }
    if (sql.startsWith("INSERT INTO ejercicios_video")) {
      const [
        id,
        video,
        orden,
        tipo,
        consigna,
        opciones,
        respuesta,
        tema,
        explicacion,
        audio,
        pinyin,
        marca_s,
      ] = args;
      filas.push({
        id,
        video,
        orden,
        tipo,
        consigna,
        opciones,
        respuesta,
        tema,
        explicacion,
        audio,
        pinyin,
        marca_s,
      });
      return [];
    }
    if (sql.startsWith("SELECT id, video FROM ejercicios_video WHERE id IN")) {
      const ids = new Set(args);
      return filas
        .filter((fila) => ids.has(fila.id))
        .map((fila) => ({ id: fila.id, video: fila.video }));
    }
    if (sql.startsWith("SELECT id FROM ejercicios_video WHERE video = ?")) {
      return filas
        .filter((fila) => fila.video === args[0])
        .map((fila) => ({ id: fila.id }));
    }
    if (sql.includes("FROM ejercicios_video WHERE video = ?")) {
      return filas
        .filter((fila) => fila.video === args[0])
        .sort(
          (a, b) =>
            a.orden - b.orden || String(a.id).localeCompare(String(b.id)),
        );
    }
    throw new Error("SQL no simulada: " + sql);
  }
  return {
    filas,
    prepare(sql) {
      const stmt = {
        args: [],
        bind(...a) {
          stmt.args = a;
          return stmt;
        },
        async all() {
          return { results: aplicar(sql, stmt.args) };
        },
        async run() {
          aplicar(sql, stmt.args);
          return { success: true };
        },
      };
      return stmt;
    },
    async batch(stmts) {
      const salida = [];
      for (const stmt of stmts) salida.push(await stmt.run());
      return salida;
    },
  };
}

function entorno(db, token = "secreto") {
  return {
    API_TOKEN: token,
    DB: db,
    VIDEOS: {
      async get() {
        return {
          async json() {
            return {
              id: "unidades-01-07",
              titulo: "Clase",
              vocabulario: [
                { hanzi: "你", pinyin: "nǐ", es: "vos" },
                { hanzi: "好", pinyin: "hǎo", es: "bien" },
              ],
              transcripcion: [
                {
                  inicio_s: 1,
                  personaje: "Ana",
                  hanzi: "你好",
                  pinyin: "nǐ hǎo",
                  es: "hola",
                },
                {
                  inicio_s: 2,
                  personaje: "Bo",
                  hanzi: "好",
                  pinyin: "hǎo",
                  es: "bien",
                },
              ],
            };
          },
        };
      },
    },
  };
}

function postear(env, body, headers = { Authorization: "Bearer secreto" }) {
  return responderVideos(
    new Request("https://x/videos/unidades-01-07/ejercicios", {
      method: "POST",
      headers,
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
    env,
    "/videos/unidades-01-07/ejercicios",
  );
}

const LOTE = {
  ejercicios: [
    {
      id: "vid-1",
      orden: 1,
      tipo: "opcion_multiple",
      consigna: "¿Hola?",
      opciones: ["hola", "chao"],
      respuesta: "hola",
      tema: "saludos",
      marca_s: 12,
    },
  ],
};

const AUTH = [
  { rotulo: "sin encabezado", headers: {}, token: "secreto" },
  {
    rotulo: "token inválido",
    headers: { Authorization: "Bearer otro" },
    token: "secreto",
  },
  {
    rotulo: "sin secreto en el Worker",
    headers: { Authorization: "Bearer secreto" },
    token: "",
  },
];

describe("Dado el POST de ejercicios de un video", () => {
  for (const caso of AUTH) {
    test(`cuando llega ${caso.rotulo}, entonces responde 401 y no escribe`, async () => {
      // Dado
      const db = crearTabla();
      const env = entorno(db, caso.token);

      // Cuando
      const respuesta = await postear(env, LOTE, caso.headers);
      const cuerpo = await respuesta.json();

      // Entonces
      assert.equal(respuesta.status, 401);
      assert.deepEqual(cuerpo, { error: "No autorizado" });
      assert.deepEqual(db.filas, []);
    });
  }

  test("cuando el JSON no parsea, entonces responde 400", async () => {
    // Dado
    const env = entorno(crearTabla());

    // Cuando
    const respuesta = await postear(env, "{");
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(cuerpo, { error: "JSON inválido" });
  });

  test("cuando el lote está vacío, entonces responde 400", async () => {
    // Dado
    const env = entorno(crearTabla());

    // Cuando
    const respuesta = await postear(env, { ejercicios: [] });
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(cuerpo, { error: "No hay ejercicios" });
  });

  test("cuando el tipo no existe, entonces responde 400 con el detalle", async () => {
    // Dado
    const env = entorno(crearTabla());

    // Cuando
    const respuesta = await postear(env, {
      ejercicios: [opcion({ tipo: "trivia" })],
    });
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(cuerpo, {
      error: "Validación fallida",
      detalles: [{ index: 0, errores: ["tipo debe ser uno de: " + TIPOS] }],
    });
  });

  test("cuando el video no tenía ejercicios, entonces responde 201 y los guarda", async () => {
    // Dado
    const db = crearTabla();
    const env = entorno(db);

    // Cuando
    const respuesta = await postear(env, LOTE);
    const cuerpo = await respuesta.json();
    const lectura = await responderVideos(
      new Request("https://x/videos/unidades-01-07/ejercicios"),
      env,
      "/videos/unidades-01-07/ejercicios",
    );
    const guardado = await lectura.json();

    // Entonces
    assert.equal(respuesta.status, 201);
    assert.deepEqual(cuerpo, {
      video: "unidades-01-07",
      guardados: 1,
      ids: ["vid-1"],
    });
    assert.deepEqual(guardado, {
      video: "unidades-01-07",
      ejercicios: [
        {
          id: "vid-1",
          video: "unidades-01-07",
          orden: 1,
          tipo: "opcion_multiple",
          consigna: "¿Hola?",
          opciones: ["hola", "chao"],
          respuesta: "hola",
          tema: "saludos",
          marca_s: 12,
        },
      ],
    });
  });

  test("cuando se manda el mismo lote otra vez, entonces responde 200 y no duplica", async () => {
    // Dado
    const db = crearTabla();
    const env = entorno(db);
    const primera = await postear(env, LOTE);

    // Cuando
    const segunda = await postear(env, LOTE);
    const cuerpo = await segunda.json();

    // Entonces
    assert.equal(primera.status, 201);
    assert.equal(segunda.status, 200);
    assert.deepEqual(cuerpo, {
      video: "unidades-01-07",
      guardados: 1,
      ids: ["vid-1"],
    });
    assert.deepEqual(
      db.filas.map((fila) => fila.id),
      ["vid-1"],
    );
  });

  test("cuando el lote nuevo es otro, entonces reemplaza y no deja los viejos", async () => {
    // Dado
    const db = crearTabla();
    const env = entorno(db);
    await postear(env, LOTE);
    const nuevo = {
      ejercicios: [
        { ...opcion(), id: "vid-9", orden: 1 },
        { ...opcion(), id: "vid-8", orden: 2, consigna: "¿Chao?" },
      ],
    };

    // Cuando
    const respuesta = await postear(env, nuevo);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.deepEqual(cuerpo, {
      video: "unidades-01-07",
      guardados: 2,
      ids: ["vid-9", "vid-8"],
    });
    assert.deepEqual(
      db.filas.map((fila) => fila.id),
      ["vid-9", "vid-8"],
    );
  });

  test("cuando falta el id, entonces lo arma con el video y el orden", async () => {
    // Dado
    const db = crearTabla();
    const env = entorno(db);

    // Cuando
    const respuesta = await postear(env, [opcion({ orden: 4 })]);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 201);
    assert.deepEqual(cuerpo, {
      video: "unidades-01-07",
      guardados: 1,
      ids: ["unidades-01-07-004"],
    });
    assert.deepEqual(
      db.filas.map((fila) => fila.id),
      ["unidades-01-07-004"],
    );
  });

  test("cuando un id es de otro video, entonces responde 409 y no pisa nada", async () => {
    // Dado
    const db = crearTabla([
      {
        id: "vid-1",
        video: "unidades-08-15",
        orden: 1,
        tipo: "opcion_multiple",
        consigna: "¿Hola?",
        opciones: JSON.stringify(["hola", "chao"]),
        respuesta: JSON.stringify("hola"),
        tema: "saludos",
        explicacion: null,
        audio: null,
        pinyin: null,
        marca_s: null,
      },
    ]);
    const env = entorno(db);

    // Cuando
    const respuesta = await postear(env, LOTE);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 409);
    assert.deepEqual(cuerpo, {
      error: "Esos ids pertenecen a otro video",
      ids: ["vid-1"],
    });
    assert.deepEqual(
      db.filas.map((fila) => ({ id: fila.id, video: fila.video })),
      [{ id: "vid-1", video: "unidades-08-15" }],
    );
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
    ...UNIR,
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
    ...LECTURA,
    opciones: { texto: "你好", preguntas },
    respuesta,
  };
}

const RANGOS_VIDEO = [
  { tipo: "unir", n: 2, status: 400 },
  { tipo: "unir", n: 3, status: 201 },
  { tipo: "unir", n: 5, status: 201 },
  { tipo: "unir", n: 6, status: 400 },
  { tipo: "lectura", n: 2, status: 400 },
  { tipo: "lectura", n: 3, status: 201 },
  { tipo: "lectura", n: 5, status: 201 },
  { tipo: "lectura", n: 6, status: 400 },
];

describe("Dado el rango de 3 a 5 ítems en POST /videos/:id/ejercicios", () => {
  for (const fila of RANGOS_VIDEO) {
    test(`cuando ${fila.tipo} trae ${fila.n} ítems, entonces responde ${fila.status}`, async () => {
      // Dado
      const env = entorno(crearTabla());
      const ejercicio =
        fila.tipo === "unir" ? paresUnir(fila.n) : lecturaCon(fila.n);

      // Cuando
      const respuesta = await postear(env, { ejercicios: [ejercicio] });

      // Entonces
      assert.equal(respuesta.status, fila.status);
    });
  }
});
