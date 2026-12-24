import { register } from "node:module";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { generarEjercicios } from "../worker/src/ejercicios-video.mjs";
register("./cargar-web.mjs", import.meta.url);

const leer = (ruta) =>
  JSON.parse(readFileSync(new URL(ruta, import.meta.url), "utf8"));
const banco = leer("../seed/ejercicios-libro.json");
const teoria = leer("../seed/teoria-unidades.json");
const practica = banco.filter((e) => e.tipo !== "comprension_lectora");

describe("Dado el banco publicado de las quince unidades", () => {
  test("cuando se practica fuera de la lectura, entonces ninguna consigna exige recordar un diálogo ausente", () => {
    // Dado
    const sinContexto =
      /¿Qué le contesta|¿Qué responden los alumnos|frase del libro|en el diálogo|según el texto|en la historia/i;
    // Cuando
    const ids = practica
      .filter((e) => sinContexto.test(e.consigna))
      .map((e) => e.id);
    // Entonces
    assert.deepEqual(ids, []);
  });
  test("cuando la respuesta proviene de una conversación, entonces se incluyen la pregunta y la intención de la respuesta", () => {
    // Dado
    const dialogos = practica.filter((e) =>
      e.consigna.includes("Elegí la respuesta que significa"),
    );
    // Cuando
    const incompletos = dialogos
      .filter((e) => {
        const unidad = teoria.find((t) => t.unidad === e.unidad);
        return !unidad.dialogos.some((d) =>
          d.lineas.some((l, i) => {
            const replica = d.lineas[i + 1];
            return (
              replica?.hanzi === e.respuesta &&
              e.consigna.includes("«" + l.hanzi + "»") &&
              e.consigna.includes(
                "«" + replica.es.trim().replace(/\.$/, "") + "»",
              ) &&
              e.opciones.filter((o) => o === e.respuesta).length === 1
            );
          }),
        );
      })
      .map((e) => e.id);
    // Entonces
    assert.equal(dialogos.length, 58);
    assert.deepEqual(incompletos, []);
  });
  test("cuando se explica un error, entonces no se remite a una escena en lugar de dar una pista", () => {
    // Dado
    const referencia =
      /^(Lo que (dice|cuenta|contesta)|Título de la lección|Pregunta de |Respuesta de |Como en (la videollamada|el libro))/;
    // Cuando
    const referencias = practica
      .filter((e) => referencia.test(e.explicacion))
      .map((e) => e.id);
    // Entonces
    assert.deepEqual(referencias, []);
  });
  for (const [id, pista, respuesta] of [
    ["u06-om-4", "我们坐出租车去", "En taxi"],
    ["u13-om-4", "太多了，我要一半吧", "Porque un jin era demasiado"],
    ["u15-om-3", "要九个小时", "Nueve horas"],
    ["u15-om-4", "大兴机场见", "En el aeropuerto de Daxing"],
    ["u15-l3-g08", "Tres horas", "要三个小时。"],
  ]) {
    test(
      "cuando se pide un dato en " +
        id +
        ", entonces puede deducirse de la propia consigna",
      () => {
        // Dado
        const e = banco.find((e) => e.id === id);
        // Cuando
        const datos = {
          incluye: e.consigna.includes(pista),
          respuesta: e.respuesta,
        };
        // Entonces
        assert.deepEqual(datos, { incluye: true, respuesta });
      },
    );
  }
  test("cuando se regenera la práctica, entonces los 1170 ids siguen siendo únicos y se conservan las 26 preguntas por lección", () => {
    // Dado
    const cantidades = Array(45).fill(0);
    // Cuando
    for (const e of practica) cantidades[3 * (e.unidad - 1) + e.leccion - 1]++;
    // Entonces
    assert.equal(new Set(practica.map((e) => e.id)).size, 1170);
    assert.deepEqual(cantidades, Array(45).fill(26));
  });
});

const dom = new JSDOM("<main></main>", { url: "https://chinito.test/" });
globalThis.window = dom.window;
globalThis.document = window.document;
window.scrollTo = () => {};
globalThis.fetch = async () => Response.json({});
const { dialogoEn } = await import("/js/funcionalidades/videos/subtitulos.js");
const { montarEjercicios } =
  await import("/js/funcionalidades/videos/ejercicios.js");
const turnos = [
  { inicio_s: 0, fin_s: 2, personaje: "甲", hanzi: "你好！", es: "¡Hola!" },
  {
    inicio_s: 2,
    fin_s: 4,
    personaje: "乙",
    hanzi: "你好！今天星期几？",
    es: "¡Hola! ¿Qué día es hoy?",
  },
  { inicio_s: 4, fin_s: 5, personaje: "甲", hanzi: "星期二。", es: "Martes." },
];
describe("Dado un ejercicio de video", () => {
  test("cuando se pide el contexto, entonces se puede leer en chino sin dejar la pregunta ni ver la traducción", async (t) => {
    // Dado
    const ejercicio = {
      id: "prueba",
      tipo: "opcion_multiple",
      consigna: "¿Qué día es?",
      marca_s: 4,
      opciones: ["Martes", "Jueves"],
      respuesta: "Martes",
    };
    t.mock.method(globalThis, "fetch", async (u) =>
      Response.json(
        u.endsWith(".json")
          ? { transcripcion: turnos }
          : { ejercicios: [ejercicio] },
      ),
    );
    const raiz = document.querySelector("main");
    await montarEjercicios(raiz, { id: "clase", vigente: () => true });
    const opcion = raiz.querySelector("button.op");
    const detalle = raiz.querySelector("details");
    // Cuando
    const apertura = new Promise((resolve) =>
      detalle.addEventListener("toggle", () => setImmediate(resolve), {
        once: true,
      }),
    );
    detalle.open = true;
    await apertura;
    // Entonces
    assert.deepEqual(
      [...detalle.querySelectorAll("p")].map((p) => p.textContent),
      ["甲：你好！", "乙：你好！今天星期几？", "甲：星期二。"],
    );
    assert.equal(raiz.querySelector("button.op"), opcion);
    assert.equal(opcion.disabled, false);
  });
  test("cuando falta la marca, entonces no se atribuye un turno a otro momento", () => {
    // Dado
    const marca = 5;
    // Cuando
    const texto = dialogoEn(turnos, marca);
    // Entonces
    assert.deepEqual(texto, []);
  });
  test("cuando se genera una frase para ordenar, entonces se da el significado sin mostrar el chino", () => {
    // Dado
    const transcripcion = [
      { ...turnos[1], hanzi: "今天星期几？", es: "¿Qué día es hoy?" },
    ];
    // Cuando
    const e = generarEjercicios("clase", { transcripcion }).find(
      (e) => e.tipo === "ordenar_oracion",
    );
    // Entonces
    assert.equal(
      e.consigna,
      "Ordená las fichas para decir «¿Qué día es hoy?».",
    );
  });
});
