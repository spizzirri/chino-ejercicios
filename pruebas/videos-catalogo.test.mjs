import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { responderVideos } from "../worker/src/videos.mjs";

const GUION = {
  id: "unidades-01-07",
  titulo: "Clase",
  unidades: [1, 7],
  vocabulario: [
    { hanzi: "老师", pinyin: "lǎoshī", es: "profesor", unidad: 1 },
    { hanzi: "学生", pinyin: "xuésheng", es: "estudiante", unidad: 1 },
    { hanzi: "今天", pinyin: "jīntiān", es: "hoy", unidad: 2 },
  ],
  transcripcion: [
    {
      inicio_s: 1,
      fin_s: 3,
      personaje: "王老师",
      hanzi: "老师好",
      pinyin: "lǎoshī hǎo",
      es: "Hola, profe",
    },
    {
      inicio_s: 4,
      fin_s: 6,
      personaje: "小语",
      hanzi: "你好",
      pinyin: "nǐ hǎo",
      es: "Hola",
    },
  ],
};

const DESDE_GUION = [
  {
    id: "unidades-01-07-auto-001",
    video: "unidades-01-07",
    orden: 1,
    tipo: "unir_hanzi_pinyin",
    consigna: "Uní cada palabra del video con su pinyin.",
    opciones: [
      { hanzi: "老师", pinyin: "lǎoshī" },
      { hanzi: "学生", pinyin: "xuésheng" },
      { hanzi: "今天", pinyin: "jīntiān" },
    ],
    respuesta: { 老师: "lǎoshī", 学生: "xuésheng", 今天: "jīntiān" },
    tema: "Clase",
    explicacion: "Son palabras del video.",
  },
  {
    id: "unidades-01-07-auto-002",
    video: "unidades-01-07",
    orden: 2,
    tipo: "opcion_multiple",
    consigna: "¿Qué significa 老师?",
    opciones: ["profesor", "estudiante", "hoy"],
    respuesta: "profesor",
    tema: "Clase",
    explicacion: "En el video, 老师 es «profesor».",
  },
  {
    id: "unidades-01-07-auto-003",
    video: "unidades-01-07",
    orden: 3,
    tipo: "opcion_multiple",
    consigna: "¿Qué significa 学生?",
    opciones: ["estudiante", "profesor", "hoy"],
    respuesta: "estudiante",
    tema: "Clase",
    explicacion: "En el video, 学生 es «estudiante».",
  },
  {
    id: "unidades-01-07-auto-004",
    video: "unidades-01-07",
    orden: 4,
    tipo: "opcion_multiple",
    consigna: "¿Quién dice «老师好»?",
    opciones: ["王老师", "小语"],
    respuesta: "王老师",
    tema: "Clase",
    explicacion: "Lo dice 王老师.",
    marca_s: 1,
  },
  {
    id: "unidades-01-07-auto-005",
    video: "unidades-01-07",
    orden: 5,
    tipo: "opcion_multiple",
    consigna: "¿Quién dice «你好»?",
    opciones: ["小语", "王老师"],
    respuesta: "小语",
    tema: "Clase",
    explicacion: "Lo dice 小语.",
    marca_s: 4,
  },
  {
    id: "unidades-01-07-auto-006",
    video: "unidades-01-07",
    orden: 6,
    tipo: "ordenar_oracion",
    consigna: "Ordená las fichas para decir «Hola, profe».",
    opciones: ["老师", "好", "学生", "今天"],
    respuesta: ["老师", "好"],
    tema: "Clase",
    explicacion: "La frase del video es 老师好.",
    audio: "老师好",
    pinyin: "lǎoshī hǎo",
    marca_s: 1,
  },
  {
    id: "unidades-01-07-auto-007",
    video: "unidades-01-07",
    orden: 7,
    tipo: "comprension_lectora",
    consigna: "Leé el diálogo del video y respondé.",
    opciones: {
      texto: "王老师：“老师好”小语：“你好”",
      pinyin: "lǎoshī hǎonǐ hǎo",
      lineas: [
        {
          hablante: "王老师",
          hanzi: "王老师：“老师好”",
          pinyin: "lǎoshī hǎo",
          es: "Hola, profe",
        },
        {
          hablante: "小语",
          hanzi: "小语：“你好”",
          pinyin: "nǐ hǎo",
          es: "Hola",
        },
      ],
      preguntas: [
        {
          pregunta: "¿Quién habla primero?",
          opciones: ["王老师", "小语"],
        },
        {
          pregunta: "¿Cómo se traduce la primera frase?",
          opciones: ["Hola, profe", "Hola"],
        },
        {
          pregunta: "¿Cómo se traduce la frase 2?",
          opciones: ["Hola", "Hola, profe"],
        },
      ],
    },
    respuesta: ["王老师", "Hola, profe", "Hola"],
    tema: "Clase",
    explicacion: "Sale de la transcripción del video.",
    audio: "王老师：“老师好”小语：“你好”",
    marca_s: 1,
  },
];

function trio(id, titulo, fecha) {
  const doc = { id, titulo, unidades: [1, 2], duracion_s: 10 };
  if (fecha) doc.fecha = fecha;
  const base = "videos/" + id;
  return {
    [base + ".json"]: { doc },
    [base + ".mp4"]: {},
    [base + ".jpg"]: {},
  };
}

function ficha(id, titulo, fecha) {
  const out = {
    id,
    titulo,
    unidades: [1, 2],
    duracion_s: 10,
    poster: "/videos/" + id + ".jpg",
    video: "/videos/" + id + ".mp4",
    ejercicios: 0,
  };
  if (fecha) out.fecha = fecha;
  return out;
}

function bucketDe(objetos, tamano = 1000) {
  const claves = Object.keys(objetos);
  let listas = 0;
  return {
    listas: () => listas,
    async list(opciones = {}) {
      listas += 1;
      const prefijo = opciones.prefix || "";
      const todas = claves.filter((clave) => clave.startsWith(prefijo));
      const inicio = opciones.cursor ? Number(opciones.cursor) : 0;
      const corte = inicio + tamano;
      const truncated = corte < todas.length;
      return {
        objects: todas.slice(inicio, corte).map((key) => ({ key })),
        truncated,
        cursor: truncated ? String(corte) : undefined,
      };
    },
    async get(clave) {
      const obj = objetos[clave];
      if (!obj) return null;
      return {
        async json() {
          if (obj.roto) throw new Error("json inválido");
          return obj.doc;
        },
      };
    },
  };
}

function baseVacia() {
  return {
    prepare() {
      const stmt = {
        bind() {
          return stmt;
        },
        async all() {
          return { results: [] };
        },
      };
      return stmt;
    },
  };
}

function cacheMemoria() {
  const mapa = new Map();
  return {
    async match(req) {
      const hit = mapa.get(req.url);
      return hit ? hit.clone() : undefined;
    },
    async put(req, res) {
      mapa.set(req.url, res.clone());
    },
  };
}

function pedir(urlPath, env) {
  const path = urlPath.split("?")[0];
  return responderVideos(new Request("https://x" + urlPath), env, path);
}

describe("Dado el prefijo videos/ paginado en R2", () => {
  test("cuando se lista, entonces solo entran los videos con json, mp4 y jpg", async () => {
    // Dado
    const objetos = {
      "videos/index.json": { doc: { id: "index", titulo: "Indice" } },
      ...trio("2026-03-01_unidades-03-04", "Marzo", "2026-03-01"),
      "videos/unidades-08-15.json": {
        doc: { id: "unidades-08-15", titulo: "A medias" },
      },
      "videos/unidades-08-15.mp4": {},
      "videos/roto.json": { roto: true },
      "videos/roto.mp4": {},
      "videos/roto.jpg": {},
      "videos/falso.json": { doc: { id: "otro", titulo: "No" } },
      "videos/falso.mp4": {},
      "videos/falso.jpg": {},
      "videos/solo.json": { doc: { id: "solo", titulo: "Solo" } },
    };
    const bucket = bucketDe(objetos, 2);
    const env = { VIDEOS: bucket, DB: baseVacia() };

    // Cuando
    const respuesta = await pedir("/videos", env);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(bucket.listas(), 7);
    assert.deepEqual(cuerpo, {
      videos: [ficha("2026-03-01_unidades-03-04", "Marzo", "2026-03-01")],
    });
  });
});

describe("Dado videos con fecha y sin fecha", () => {
  test("cuando se lista, entonces la fecha nueva va primero y los sin fecha quedan al final", async () => {
    // Dado
    const objetos = {
      ...trio("sin-b", "Sin B"),
      ...trio("empate", "Empate", "2026-06-01"),
      ...trio("reciente", "Reciente", "2026-06-01"),
      ...trio("antiguo", "Antiguo", "2026-01-01"),
      ...trio("sin-a", "Sin A"),
    };
    const env = { VIDEOS: bucketDe(objetos), DB: baseVacia() };

    // Cuando
    const respuesta = await pedir("/videos", env);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.deepEqual(cuerpo, {
      videos: [
        ficha("empate", "Empate", "2026-06-01"),
        ficha("reciente", "Reciente", "2026-06-01"),
        ficha("antiguo", "Antiguo", "2026-01-01"),
        ficha("sin-b", "Sin B"),
        ficha("sin-a", "Sin A"),
      ],
    });
  });
});

describe("Dado un catálogo ya guardado en la caché", () => {
  test("cuando se pide de nuevo, entonces no se vuelve a listar R2", async () => {
    // Dado
    const bucket = bucketDe(trio("unidades-01-07", "Clase", "2026-12-01"));
    const env = { VIDEOS: bucket, DB: baseVacia(), CACHE: cacheMemoria() };
    const primera = await pedir("/videos?a=1", env);
    const cuerpo1 = await primera.json();

    // Cuando
    const segunda = await pedir("/videos?b=2", env);
    const cuerpo2 = await segunda.json();

    // Entonces
    assert.equal(bucket.listas(), 1);
    assert.equal(primera.headers.get("cache-control"), "public, max-age=300");
    assert.deepEqual(cuerpo2, cuerpo1);
    assert.deepEqual(cuerpo1, {
      videos: [ficha("unidades-01-07", "Clase", "2026-12-01")],
    });
  });
});

function bucketGuion() {
  return {
    async get(clave) {
      if (clave !== "videos/unidades-01-07.json") return null;
      return {
        async json() {
          return GUION;
        },
      };
    },
  };
}

function baseConFila() {
  const fila = {
    id: "vid-1",
    video: "unidades-01-07",
    orden: 1,
    tipo: "opcion_multiple",
    consigna: "¿Hola?",
    opciones: JSON.stringify(["hola", "chao"]),
    respuesta: JSON.stringify("hola"),
    tema: "saludos",
    explicacion: null,
    audio: null,
    pinyin: null,
    marca_s: 12,
  };
  return {
    prepare(sql) {
      const stmt = {
        args: [],
        bind(...a) {
          stmt.args = a;
          return stmt;
        },
        async all() {
          if (
            sql.includes("FROM ejercicios_video") &&
            stmt.args[0] === "unidades-01-07"
          )
            return { results: [fila] };
          return { results: [] };
        },
      };
      return stmt;
    },
  };
}

describe("Dado un video cuyo D1 no tiene ejercicios", () => {
  test("cuando se piden, entonces salen del guion y no cambian entre pedidos", async () => {
    // Dado
    const env = { VIDEOS: bucketGuion(), DB: baseVacia() };

    // Cuando
    const primera = await pedir("/videos/unidades-01-07/ejercicios", env);
    const segunda = await pedir("/videos/unidades-01-07/ejercicios", env);
    const cuerpo1 = await primera.json();
    const cuerpo2 = await segunda.json();

    // Entonces
    assert.equal(primera.status, 200);
    assert.deepEqual(cuerpo1, {
      video: "unidades-01-07",
      origen: "guion",
      ejercicios: DESDE_GUION,
    });
    assert.deepEqual(cuerpo2, cuerpo1);
  });

  test("cuando la tabla todavía no existe, entonces también salen del guion", async () => {
    // Dado
    const env = {
      VIDEOS: bucketGuion(),
      DB: {
        prepare() {
          const stmt = {
            bind() {
              return stmt;
            },
            async all() {
              throw new Error("no such table: ejercicios_video");
            },
          };
          return stmt;
        },
      },
    };

    // Cuando
    const respuesta = await pedir("/videos/unidades-01-07/ejercicios", env);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.deepEqual(
      cuerpo.ejercicios.map((e) => e.id),
      [
        "unidades-01-07-auto-001",
        "unidades-01-07-auto-002",
        "unidades-01-07-auto-003",
        "unidades-01-07-auto-004",
        "unidades-01-07-auto-005",
        "unidades-01-07-auto-006",
        "unidades-01-07-auto-007",
      ],
    );
    assert.equal(cuerpo.origen, "guion");
  });

  test("cuando el guion no alcanza 3 pares ni 3 preguntas, entonces no arma esos tipos", async () => {
    // Dado
    const env = {
      VIDEOS: {
        async get(clave) {
          if (clave !== "videos/corto.json") return null;
          return {
            async json() {
              return {
                id: "corto",
                titulo: "Corto",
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
                ],
              };
            },
          };
        },
      },
      DB: baseVacia(),
    };

    // Cuando
    const respuesta = await pedir("/videos/corto/ejercicios", env);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(
      cuerpo.ejercicios.some((e) => e.tipo === "unir_hanzi_pinyin"),
      false,
    );
    assert.equal(
      cuerpo.ejercicios.some((e) => e.tipo === "comprension_lectora"),
      false,
    );
  });
});

describe("Dado un video que ya tiene ejercicios en D1", () => {
  test("cuando se piden, entonces se devuelven esos y no los del guion", async () => {
    // Dado
    const env = { VIDEOS: bucketGuion(), DB: baseConFila() };

    // Cuando
    const respuesta = await pedir("/videos/unidades-01-07/ejercicios", env);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.deepEqual(cuerpo, {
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
});

describe("Dado un id sin guion ni base", () => {
  test("cuando se piden los ejercicios, entonces responde 500", async () => {
    // Dado
    const env = {
      VIDEOS: {
        async get() {
          return null;
        },
      },
    };

    // Cuando
    const respuesta = await pedir("/videos/sin-guion/ejercicios", env);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 500);
    assert.deepEqual(cuerpo, { error: "Falta la base" });
  });
});
