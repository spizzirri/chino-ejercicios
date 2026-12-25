import { register } from "node:module";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

register("./cargar-web.mjs", import.meta.url);
const { crearRonda, repasarErrores, lectura } =
  await import("/js/funcionalidades/caracteres/rondas.js");
const { htmlOpcionesJuego } =
  await import("/js/funcionalidades/caracteres/opciones.js");
const { montarAprendizaje } =
  await import("/js/funcionalidades/caracteres/aprendizaje.js");
const { crearRepositorio } =
  await import("/js/funcionalidades/caracteres/repositorio.js");
const cero = () => 0;
const nivel = () => 1;

describe("Dado un grupo de 13 caracteres distintos", () => {
  for (const [cantidad, n] of [
    [5, 5],
    [10, 10],
    [15, 13],
    [20, 13],
  ]) {
    test(
      "cuando se piden " +
        cantidad +
        ", entonces se practican " +
        n +
        " sin repetidos",
      () => {
        // Dado
        const lista = [..."他她它我你山水火木大口人天他"].map((hanzi) => ({
          hanzi,
        }));
        // Cuando
        const ronda = crearRonda(lista, cantidad, "mixto", nivel, cero);
        // Entonces
        assert.equal(ronda.length, n);
        assert.equal(new Set(ronda.map((p) => p.d.hanzi)).size, n);
      },
    );
  }
  test("cuando se piden diez en mixto, entonces se equilibran los cuatro formatos", () => {
    // Dado
    const lista = [..."他她它我你山水火木大口人天"].map((hanzi) => ({ hanzi }));
    // Cuando
    const ronda = crearRonda(lista, 10, "mixto", nivel, cero);
    // Entonces
    assert.deepEqual(ronda.map((p) => p.formato).sort(), [
      "audio",
      "audio",
      "dibujo",
      "dibujo",
      "dibujo",
      "pinyin",
      "pinyin",
      "significado",
      "significado",
      "significado",
    ]);
  });
  test("cuando cambio a audio, entonces se conserva la modalidad y cambia el primer carácter", () => {
    // Dado
    const [a, b] = [{ hanzi: "你" }, { hanzi: "我" }];
    // Cuando
    const ronda = crearRonda([a, b], 5, "audio", nivel, cero, a);
    // Entonces
    assert.deepEqual(ronda, [
      { d: b, formato: "audio" },
      { d: a, formato: "audio" },
    ]);
  });
  test("cuando selecciono libre, entonces no se impone un límite", () => {
    // Dado
    const lista = [{ hanzi: "你" }];
    // Cuando
    const ronda = crearRonda(lista, 0, "audio", nivel, cero);
    // Entonces
    assert.equal(ronda, null);
  });
  test("cuando repaso, entonces cada error cambia de formato una vez", () => {
    // Dado
    const a = { hanzi: "我" },
      b = { hanzi: "你" };
    // Cuando
    const ronda = repasarErrores(
      [
        { d: a, formato: "significado" },
        { d: b, formato: "hanzi" },
      ],
      cero,
    );
    // Entonces
    assert.deepEqual(ronda, [
      { d: b, formato: "significado" },
      { d: a, formato: "pinyin" },
    ]);
  });
});

const esperar = () => new Promise((resolver) => setImmediate(resolver));

async function montar(t, svg = "<svg/>") {
  const dom = new JSDOM(
    `<main>${htmlOpcionesJuego()}<div id="mc"></div></main>`,
  );
  const dialogo = dom.window.document.querySelector("dialog");
  dialogo.showModal = () => {
    dialogo.open = true;
  };
  dialogo.close = () => {
    dialogo.open = false;
  };
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  window.matchMedia = () => ({ matches: true });
  const raiz = document.querySelector("main");
  const bus = new EventTarget(),
    respuestas = [];
  bus.addEventListener("respuesta-registrada", (e) =>
    respuestas.push([e.detail.hanzi, e.detail.acierto]),
  );
  const caracteres = [..."他她它我"].map((hanzi, i) => ({
    hanzi,
    pinyin: ["tā", "Tā", "ta\u0304", "wǒ"][i],
    significado: ["él", "ella", "eso", "yo"][i],
    categoria: "p",
    ejemplos: [],
  }));
  const cerrar = montarAprendizaje(raiz, {
    datos: { categorias: [{ id: "p", nombre: "Pronombres" }], caracteres },
    progreso: { nivelDe: nivel, racha: () => ({ actual: 0, record: 0 }) },
    pedirSvg: async () => svg,
    bus,
    hablar: () => {},
    azar: cero,
  });
  t.after(() => {
    cerrar();
    dom.window.close();
  });
  await esperar();
  return { obtener: (s) => raiz.querySelector(s), respuestas };
}

describe("Dado el formulario de práctica", () => {
  test("cuando suena tā, entonces las únicas opciones son el objetivo y 我", async (t) => {
    // Dado
    const { obtener } = await montar(t);
    // Cuando
    obtener("#g-sum").click();
    obtener("[data-q=audio]").click();
    obtener("#aplicar-juego").click();
    await esperar();
    // Entonces
    assert.match(obtener("#g-sum-txt").textContent, /4 disponibles/);
    assert.equal(obtener(".big-say").dataset.say, "她");
    assert.deepEqual(
      [...document.querySelectorAll(".opt")].map((b) => b.dataset.h).sort(),
      ["她", "我"],
    );
  });
  test("cuando se normaliza el pinyin, entonces conserva tonos y diéresis", () => {
    // Dado
    const silabas = [" Nǚ ", "nu\u0308\u030c", "nǔ", "nǜ"];
    // Cuando
    const normalizadas = silabas.map((pinyin) => lectura({ pinyin }));
    // Entonces
    assert.deepEqual(normalizadas, ["nǚ", "nǚ", "nǔ", "nǜ"]);
  });
  test("cuando no hay dibujo, entonces se evalúa el mismo carácter sin anotar un fallo", async (t) => {
    // Dado
    const { obtener, respuestas } = await montar(t, "");
    // Cuando
    obtener("#g-sum").click();
    obtener("[data-q=dibujo]").click();
    obtener("#aplicar-juego").click();
    await esperar();
    // Entonces
    assert.equal(obtener(".q-hanzi").textContent, "她");
    assert.equal(obtener(".q-illu"), null);
    assert.deepEqual(respuestas, []);
  });
  test("cuando termino con un error y vuelvo a fallar, entonces el repaso termina y conserva el primer puntaje", async (t) => {
    // Dado
    const { obtener, respuestas } = await montar(t);
    obtener("#g-sum").click();
    obtener("[data-q=caracter]").click();
    obtener("#aplicar-juego").click();
    await esperar();
    // Cuando
    for (const h of ["我", "他", "它", "我"]) {
      const boton = obtener('.opt[data-h="' + h + '"]');
      boton.click();
      boton.click();
      obtener("#mc-next").click();
      await esperar();
    }
    const cierre = obtener(".fin-ronda").textContent;
    obtener("#mc-repasar").click();
    await esperar();
    obtener('.opt[data-h="我"]').click();
    obtener("#mc-next").click();
    // Entonces
    assert.match(cierre, /3\/4 aciertos/);
    assert.deepEqual(respuestas, [
      ["她", false],
      ["他", true],
      ["它", true],
      ["我", true],
      ["她", false],
    ]);
    assert.match(obtener(".fin-ronda").textContent, /3\/4.*0\/1/s);
    assert.equal(obtener("#mc-repasar"), null);
    assert.equal(obtener(".fin-ronda a").getAttribute("href"), "#/caracteres");
  });
  test("cuando inicio otra ronda perfecta, entonces vuelve a la primera pregunta sin arrastrar puntos", async (t) => {
    // Dado
    const { obtener } = await montar(t);
    for (const h of [..."他她它我"]) {
      obtener('.opt[data-h="' + h + '"]').click();
      obtener("#mc-next").click();
      await esperar();
    }
    // Cuando
    const repaso = obtener("#mc-repasar");
    obtener("#mc-otra").click();
    await esperar();
    // Entonces
    assert.equal(repaso, null);
    assert.match(obtener(".q-type").textContent, /Pregunta 1\/4/);
    assert.equal(obtener(".s-score b").textContent, "0/0");
  });
  test("cuando paso a libre, entonces puedo seguir más allá de la cantidad disponible", async (t) => {
    // Dado
    const { obtener, respuestas } = await montar(t);
    const selector = obtener("#g-longitud");
    // Cuando
    obtener("#g-sum").click();
    selector.value = "0";
    selector.dispatchEvent(new window.Event("change"));
    obtener("#aplicar-juego").click();
    await esperar();
    for (let n = 0; n < 5; n++) {
      obtener(".opt").click();
      obtener("#mc-next").click();
      await esperar();
    }
    // Entonces
    assert.match(obtener(".q-type").textContent, /Libre/);
    assert.equal(respuestas.length, 5);
  });
});

describe("Dado un dibujo que falla una vez", () => {
  for (const [motivo, primera] of [
    [
      "error de red",
      async () => {
        throw Error("sin red");
      },
    ],
    ["archivo ausente", async () => new Response(null, { status: 404 })],
    ["JSON de contingencia", async () => Response.json({ offline: true })],
    ["HTML", async () => new Response("<html></html>")],
  ]) {
    test(
      "cuando se recupera de " +
        motivo +
        ", entonces guarda solo el SVG válido",
      async () => {
        // Dado
        let n = 0;
        const repo = crearRepositorio({
          fetchImpl: async () =>
            ++n === 1 ? primera() : new Response("<svg/>"),
        });
        // Cuando
        const dibujos = [];
        for (let i = 0; i < 3; i++) dibujos.push(await repo.ilustracion("口"));
        // Entonces
        assert.deepEqual(dibujos, ["", "<svg/>", "<svg/>"]);
        assert.equal(n, 2);
      },
    );
  }
});
