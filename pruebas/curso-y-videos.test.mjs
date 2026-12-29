import { register } from "node:module";
import { describe, test, beforeEach } from "node:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { responderCatalogo } from "../worker/src/catalogo-videos.mjs";
import { leerEjercicios } from "../worker/src/ejercicios-video.mjs";

register("./cargar-web.mjs", import.meta.url);
const dom = new JSDOM("<main></main>", { url: "https://chinito.test/" });
globalThis.window = dom.window;
globalThis.localStorage = window.localStorage;
globalThis.fetch = async () => Response.json({});
const { traerEjercicios } = await import("/js/api.js");
const { corregirOrden } = await import("/js/tipos/ordenar_oracion.js");
const { examenCompleto } = await import("/js/examen.js");
const { porcentajeRealizado, registrar, registrarLeccionCompletada } =
  await import("/js/storage.js");
const { resumen } = await import("/js/funcionalidades/videos/progreso.js");
beforeEach(() => localStorage.clear());

describe("Dado el ejercicio Hoy descanso", () => {
  for (const [fichas, ok, oracion, pinyin, porAlternativa] of [
    [["今天", "我", "休息"], true, "今天我休息", "Jīntiān wǒ xiūxi", false],
    [["我", "今天", "休息"], true, "我今天休息", null, true],
    [["我", "休息", "今天"], false, "今天我休息", "Jīntiān wǒ xiūxi", false],
    [["今天", "我", "菜"], false, "今天我休息", "Jīntiān wǒ xiūxi", false],
  ]) {
    test(
      "cuando ordeno " +
        fichas.join(" ") +
        ", entonces se devuelve la frase con su lectura y resultado " +
        ok,
      () => {
        // Dado
        const ej = {
          respuesta: ["今天", "我", "休息"],
          pinyin: "Jīntiān wǒ xiūxi",
        };
        // Cuando
        const resultado = corregirOrden(ej, fichas);
        // Entonces
        assert.deepEqual(resultado, { ok, oracion, pinyin, porAlternativa });
      },
    );
  }
});

describe("Dado el ejercicio Este año cumple doce", () => {
  const ej = {
    respuesta: ["她", "今年", "十", "二", "岁"],
    pinyin: "Tā jīnnián shí'èr suì.",
  };

  test("cuando ordeno 今年 她 十 二 岁, entonces se acepta y no usa el pinyin original", () => {
    // Dado
    const fichas = ["今年", "她", "十", "二", "岁"];

    // Cuando
    const resultado = corregirOrden(ej, fichas);

    // Entonces
    assert.deepEqual(resultado, {
      ok: true,
      oracion: "今年她十二岁",
      pinyin: null,
      porAlternativa: true,
    });
  });

  test("cuando 今年 queda después de 岁, entonces se marca incorrecto", () => {
    // Dado
    const fichas = ["她", "十", "二", "岁", "今年"];

    // Cuando
    const resultado = corregirOrden(ej, fichas);

    // Entonces
    assert.deepEqual(resultado, {
      ok: false,
      oracion: "她今年十二岁",
      pinyin: "Tā jīnnián shí'èr suì.",
      porAlternativa: false,
    });
  });
});

describe("Dado un ordenar con alternativas guardadas", () => {
  test("cuando el alumno usa un orden de alternativas, entonces corregirOrden lo acepta", () => {
    // Dado
    const ej = {
      respuesta: ["我", "是", "学生"],
      alternativas: [["学生", "我", "是"]],
      pinyin: "Wǒ shì xuéshēng",
    };

    // Cuando
    const resultado = corregirOrden(ej, ["学生", "我", "是"]);

    // Entonces
    assert.deepEqual(resultado, {
      ok: true,
      oracion: "学生我是",
      pinyin: null,
      porAlternativa: true,
    });
  });
});

describe("Dado un curso con una lección y una lectura de dos preguntas", () => {
  for (const [n, hechas, pct] of [
    [0, 1, 50],
    [1, 1, 50],
    [2, 2, 100],
  ]) {
    test(
      "cuando hay " +
        n +
        " aciertos de lectura, entonces el avance es " +
        pct +
        " %",
      () => {
        // Dado
        const banco = [1, 4, 4].map((leccion, i) => ({
          id: "ej" + i,
          unidad: 1,
          leccion,
          tema: "día",
        }));
        registrarLeccionCompletada(1, 1);
        // Cuando
        for (let i = 1; i <= n; i++) registrar(banco[i], true);
        const avance = porcentajeRealizado(banco);
        // Entonces
        assert.deepEqual(avance, { hechas, total: 2, pct });
      },
    );
  }
});

describe("Dado un banco paginado", () => {
  const primera = Array.from({ length: 500 }, (_, i) => ({ id: "ej" + i }));
  for (const [motivo, ultima, mensaje] of [
    [
      "la caché está vacía",
      { offline: true, total: 0, ejercicios: [] },
      /no disponible/,
    ],
    ["la última página es corta", { total: 501, ejercicios: [] }, /incompleto/],
    ["el total cambia", { total: 500, ejercicios: [] }, /cambió/],
  ]) {
    test(
      "cuando " + motivo + ", entonces se descarta el banco parcial",
      async (t) => {
        // Dado
        t.mock.method(globalThis, "fetch", async (url) =>
          Response.json(
            url.includes("offset=0")
              ? { total: 501, ejercicios: primera }
              : ultima,
          ),
        );
        // Cuando
        const carga = traerEjercicios({ unidad_hasta: 15 });
        // Entonces
        await assert.rejects(carga, mensaje);
      },
    );
  }
  test("cuando están las dos páginas, entonces se recupera el banco completo", async (t) => {
    // Dado
    const fin = [{ id: "fin" }];
    t.mock.method(globalThis, "fetch", async (url) =>
      Response.json({
        total: 501,
        ejercicios: url.includes("offset=0") ? primera : fin,
      }),
    );
    // Cuando
    const banco = await traerEjercicios({ unidad_hasta: 15 });
    // Entonces
    assert.deepEqual(banco, [...primera, ...fin]);
  });
});

describe("Dado un examen", () => {
  const a = { id: "a", unidad: 1 },
    b = { id: "b", unidad: 2 },
    c = { id: "c", unidad: 1 };
  for (const [caso, ronda, n, unidades, ok] of [
    ["faltan unidades", [a, c], 2, [1, 2], false],
    ["se repite un id", [a, b, a], 3, [1, 2], false],
    ["faltan preguntas", [a, b], 3, [1, 2], false],
    ["la unidad no tiene catorce preguntas", [a, c], 14, [1], false],
    ["se cubre todo el temario", [a, c, b], 3, [1, 2], true],
  ]) {
    test("cuando " + caso + ", entonces la validez es " + ok, () => {
      // Dado
      const preguntas = [...ronda];
      // Cuando
      const valido = examenCompleto(preguntas, n, unidades);
      // Entonces
      assert.equal(valido, ok);
    });
  }
});

describe("Dado el service worker sin red ni caché", () => {
  test("cuando falta una ilustración, entonces devuelve un error recuperable", async () => {
    // Dado
    const origen = "https://chinito.test",
      eventos = {};
    runInNewContext(
      readFileSync(new URL("../web/sw.js", import.meta.url), "utf8"),
      {
        self: {
          addEventListener: (k, fn) => {
            eventos[k] = fn;
          },
        },
        location: { origin: origen },
        caches: { match: async () => undefined },
        fetch: async () => {
          throw Error("sin red");
        },
        URL,
        Response,
        Request,
      },
    );
    let respuesta;
    // Cuando
    eventos.fetch({
      request: new Request(origen + "/caracteres/山/ilustracion"),
      respondWith: (r) => {
        respuesta = r;
      },
    });
    // Entonces
    assert.equal((await respuesta).status, 503);
  });
});

function entorno(filas = []) {
  const id = "clase";
  const guion = {
    id,
    titulo: "Clase",
    unidades: [1, 2],
    vocabulario: [
      ["老师", "lǎoshī", "profesor"],
      ["学生", "xuésheng", "estudiante"],
      ["今天", "jīntiān", "hoy"],
    ].map(([hanzi, pinyin, es]) => ({ hanzi, pinyin, es, unidad: 1 })),
    transcripcion: [
      {
        inicio_s: 1,
        fin_s: 3,
        personaje: "王老师",
        hanzi: "老师好",
        pinyin: "Lǎoshī hǎo",
        es: "Hola, profe",
      },
    ],
  };
  return {
    VIDEOS: {
      list: async () => ({
        objects: ["json", "mp4", "jpg"].map((ext) => ({
          key: "videos/" + id + "." + ext,
        })),
      }),
      get: async () => ({ json: async () => guion }),
    },
    DB: {
      prepare: () => ({
        all: async () => ({
          results: filas.length
            ? [{ video: id, n: filas.length, ids: JSON.stringify(filas) }]
            : [],
        }),
        bind: () => ({ all: async () => ({ results: [] }) }),
      }),
    },
  };
}

describe("Dado un catálogo con ejercicios reemplazables", () => {
  test("cuando no hay filas guardadas, entonces los ids y el total coinciden con la práctica generada", async () => {
    // Dado
    const env = entorno();
    // Cuando
    const { videos } = await (await responderCatalogo(null, env)).json();
    const { ejercicios } = await (await leerEjercicios(env, "clase")).json();
    // Entonces
    assert.ok(ejercicios.length > 0);
    assert.equal(videos[0].ejercicios, ejercicios.length);
    assert.deepEqual(
      videos[0].idsEjercicios,
      ejercicios.map((e) => e.id),
    );
  });
  test("cuando hay ejercicios en D1, entonces los retirados no suman aciertos ni estrellas", async () => {
    // Dado
    const env = entorno(["actual", "pendiente"]);
    const acierto = { intentos: 1, aciertos: 1, ultimo: "ok" };
    const historial = { ejercicios: { viejo: acierto, actual: acierto } };
    // Cuando
    const {
      videos: [video],
    } = await (await responderCatalogo(null, env)).json();
    const estado = resumen(historial, video.ejercicios, video.idsEjercicios);
    // Entonces
    assert.deepEqual(video.idsEjercicios, ["actual", "pendiente"]);
    assert.deepEqual(estado, {
      total: 2,
      respondidos: 1,
      aciertos: 1,
      intentos: 1,
      estrellas: 0,
      visto: false,
    });
  });
  test("cuando se abre una copia antigua del catálogo, entonces no muestra más respuestas que preguntas", () => {
    // Dado
    const acierto = { intentos: 1, aciertos: 1, ultimo: "ok" };
    // Cuando
    const estado = resumen(
      { ejercicios: { viejo: acierto, actual: acierto } },
      1,
    );
    // Entonces
    assert.equal(estado.respondidos, 1);
    assert.equal(estado.estrellas, 0);
  });
});
