import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");
const { JSDOM } = await import("jsdom");

const dom = new JSDOM(
  '<!doctype html><html><body><p id="offline" hidden>sin red</p><main id="app"></main></body></html>',
  { url: "https://chinito.test/", pretendToBeVisual: true },
);
const w = dom.window;
globalThis.window = w;
globalThis.document = w.document;
globalThis.location = w.location;
Object.defineProperty(globalThis.navigator, "onLine", {
  configurable: true,
  get: () => enLinea,
});
let enLinea = true;
globalThis.addEventListener = w.addEventListener.bind(w);
globalThis.removeEventListener = w.removeEventListener.bind(w);
globalThis.CustomEvent = w.CustomEvent;
globalThis.Event = w.Event;
globalThis.EventTarget = w.EventTarget;
globalThis.HashChangeEvent = w.HashChangeEvent;
globalThis.localStorage = w.localStorage;
w.scrollTo = () => {};
w.matchMedia = () => ({ matches: false });
w.alert = (mensaje) => {
  alertas.push(mensaje);
};
const alertas = [];
const dichos = [];
w.speechSynthesis = {
  getVoices: () => [],
  cancel() {},
  speak(u) {
    dichos.push(u.text);
  },
  addEventListener() {},
};
globalThis.speechSynthesis = w.speechSynthesis;
globalThis.SpeechSynthesisUtterance = class SpeechSynthesisUtterance {
  constructor(text) {
    this.text = text;
    this.lang = "";
    this.rate = 1;
    this.voice = null;
  }
};
w.Audio = class {
  play() {
    return Promise.resolve();
  }
  pause() {}
  addEventListener() {}
};
globalThis.Audio = w.Audio;
globalThis.AudioContext = function AudioContext() {
  this.currentTime = 0;
  this.state = "running";
  this.destination = {};
  this.resume = () => {};
  this.createGain = () => ({
    gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
    connect() {},
  });
  this.createOscillator = () => ({
    frequency: { setValueAtTime() {}, linearRampToValueAtTime() {} },
    connect() {},
    start() {},
    stop() {},
  });
};

const TEORIA = {
  unidad: 1,
  titulo: "你好",
  titulo_es: "Hola",
  objetivos: ["saludar"],
  lecciones: [
    { numero: 1, titulo: "Saludos", descripcion: "Decir hola" },
    { numero: 2, titulo: "Oído", descripcion: "Escuchar" },
    { numero: 3, titulo: "Orden", descripcion: "Armar la frase" },
    { numero: 4, titulo: "Lectura", descripcion: "Leer" },
  ],
  vocabulario: [{ hanzi: "你好", pinyin: "nǐ hǎo", significado: "hola" }],
  gramatica: [
    {
      titulo: "你好",
      explicacion: "Es un saludo.",
      estructura: "A + 你好",
      ejemplos: [{ hanzi: "你好", pinyin: "nǐ hǎo", es: "hola" }],
    },
  ],
  dialogos: [
    {
      titulo: "Encuentro",
      contexto: "En la calle",
      lineas: [
        { hablante: "李文", hanzi: "你好", pinyin: "nǐ hǎo", es: "hola" },
        { hablante: "王朋", hanzi: "你好", pinyin: "nǐ hǎo", es: "hola" },
      ],
    },
  ],
};

function opcion(id, leccion, respuesta) {
  return {
    id,
    tipo: "opcion_multiple",
    consigna: "Elegí " + respuesta,
    opciones: ["hola", "chao"],
    respuesta,
    tema: "saludos",
    unidad: 1,
    leccion,
    audio: "你好",
    explicacion: "Es un saludo.",
  };
}

const BANCO = [
  opcion("om1", 1, "hola"),
  opcion("om2", 1, "chao"),
  opcion("om3", 1, "hola"),
  {
    id: "ee1",
    tipo: "escuchar_elegir",
    consigna: "Escuchá",
    opciones: ["hola", "chao"],
    respuesta: "hola",
    tema: "saludos",
    unidad: 1,
    leccion: 2,
    audio: "你好",
  },
  {
    id: "un1",
    tipo: "unir_hanzi_pinyin",
    consigna: "Uní",
    opciones: [
      { hanzi: "你", pinyin: "nǐ" },
      { hanzi: "好", pinyin: "hǎo" },
    ],
    respuesta: { 你: "nǐ", 好: "hǎo" },
    tema: "saludos",
    unidad: 1,
    leccion: 2,
  },
  {
    id: "or1",
    tipo: "ordenar_oracion",
    consigna: "Ordená",
    opciones: ["我", "是", "学生"],
    respuesta: ["我", "是", "学生"],
    pinyin: "wǒ shì xuéshēng",
    tema: "saludos",
    unidad: 1,
    leccion: 3,
  },
  {
    id: "cl1",
    tipo: "comprension_lectora",
    consigna: "Leé",
    opciones: {
      texto: "我是学生。",
      pinyin: "wǒ shì xuéshēng",
      preguntas: [
        { pregunta: "¿Quién?", opciones: ["estudiante", "profesor"] },
        { pregunta: "¿Estudia?", opciones: ["sí", "no"] },
        { pregunta: "¿Es profe?", opciones: ["sí", "no"] },
      ],
    },
    respuesta: ["estudiante", "sí", "no"],
    tema: "lectura",
    unidad: 1,
    leccion: 4,
    audio: "我是学生",
  },
  {
    id: "u2",
    tipo: "opcion_multiple",
    consigna: "Unidad 2",
    opciones: ["sí", "no"],
    respuesta: "sí",
    tema: "muralla",
    unidad: 2,
    leccion: 1,
  },
  {
    id: "raro",
    tipo: "inventar",
    consigna: "Este tipo no existe",
    opciones: ["a"],
    respuesta: "a",
    tema: "saludos",
    unidad: 1,
    leccion: 5,
  },
  opcion("om5", 5, "hola"),
];

const UNIDADES = [
  {
    unidad: 1,
    titulo: "Unidad 1 · 你好",
    titulo_es: "Hola",
    lecciones: TEORIA.lecciones.map((l) => ({
      numero: l.numero,
      titulo: l.titulo,
    })),
  },
  {
    unidad: 2,
    titulo: "Unidad 2 · 长城",
    titulo_es: "La muralla",
    lecciones: [{ numero: 1, titulo: "Muralla" }],
  },
];

let modo = "ok";
globalThis.fetch = async (url) => {
  const destino = String(url);
  if (
    modo === "fallo" &&
    destino.includes("/ejercicios") &&
    !destino.includes("unidad=")
  )
    throw new Error("red");
  if (destino.includes("/ejercicios")) {
    const q = new URL(destino, "https://chinito.test").searchParams;
    let lista = BANCO;
    if (q.get("unidad"))
      lista = lista.filter((e) => String(e.unidad) === q.get("unidad"));
    if (q.get("leccion"))
      lista = lista.filter((e) => String(e.leccion) === q.get("leccion"));
    if (q.get("unidad_hasta"))
      lista = lista.filter((e) => e.unidad <= Number(q.get("unidad_hasta")));
    return json({ ejercicios: lista, total: lista.length });
  }
  if (/\/unidades\/\d+$/.test(destino)) {
    const n = Number(destino.match(/(\d+)$/)[1]);
    if (n === 1) return json(TEORIA);
    return json({ error: "No hay teoría" }, 404);
  }
  if (destino.endsWith("/unidades")) return json({ unidades: UNIDADES });
  return json({});
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

const { armarExamen, desmontar, montar } =
  await import("../web/js/funcionalidades/unidades/vistas.js");

const app = document.getElementById("app");

function tick() {
  return new Promise((r) => setTimeout(r, 20));
}

async function ir(ctx) {
  await montar(app, ctx);
  await tick();
}

function boton(texto) {
  return [...document.querySelectorAll("button")].find((b) =>
    b.textContent.includes(texto),
  );
}

function elegir(texto) {
  const b = [...app.querySelectorAll("button.op")].find(
    (x) => x.textContent === texto,
  );
  b.click();
}

function responderLectura(respuestas) {
  respuestas.forEach((texto, i) => {
    const bloque = app.querySelectorAll(".pregunta")[i];
    [...bloque.querySelectorAll("button.op")]
      .find((b) => b.textContent === texto)
      .click();
  });
}

describe("Dado el mapa cuando la primera carga falla", () => {
  test("cuando después la red responde, entonces la visita siguiente muestra el recorrido", async () => {
    // Dado
    modo = "fallo";
    localStorage.clear();

    // Cuando
    await ir({ vista: "inicio" });
    const vacio = app.textContent;
    modo = "ok";
    await ir({ vista: "inicio" });

    // Entonces
    assert.equal(vacio.includes("Todavía no hay ejercicios"), true);
    assert.equal(app.textContent.includes("Beijing"), true);
    assert.equal(app.querySelector(".nodo.actual") !== null, true);
  });
});

describe("Dado el recorrido con la unidad 1 abierta y la 2 cerrada", () => {
  test("cuando se toca un nodo bloqueado, entonces avisa y no cambia de lección", async () => {
    // Dado
    await ir({ vista: "inicio" });
    const hash = location.hash;

    // Cuando
    app.querySelector(".nodo.bloqueado").click();

    // Entonces
    assert.equal(
      document.querySelector(".toast").textContent.includes("lección anterior"),
      true,
    );
    assert.equal(location.hash, hash);
  });

  test("cuando se toca la unidad cerrada, entonces pide aprobar la 1", async () => {
    // Dado
    await ir({ vista: "inicio" });

    // Cuando
    app.querySelector(".parada-cab.cerrada").click();

    // Entonces
    assert.equal(
      document.querySelector(".toast").textContent.includes("Unidad 1"),
      true,
    );
  });

  test("cuando se toca el examen y el integrador, entonces el hash apunta a esas pantallas", async () => {
    // Dado
    await ir({ vista: "inicio" });

    // Cuando
    app.querySelector(".pill-examen:not(.integrador)").click();
    const examen = location.hash;
    app.querySelector(".pill-examen.integrador").click();

    // Entonces
    assert.equal(examen, "#/unidades/1/examen");
    assert.equal(location.hash, "#/unidades/examen/2");
  });

  test("cuando se abre la unidad 2 por el hash, entonces explica que está bloqueada", async () => {
    // Dado
    // Cuando
    await ir({ vista: "unidad", n: 2, tab: "lecciones" });

    // Entonces
    assert.equal(app.textContent.includes("Unidad 2 bloqueada"), true);
    assert.equal(app.textContent.includes("Unidad 1"), true);
  });

  test("cuando la unidad no existe, entonces ofrece volver", async () => {
    // Dado
    // Cuando
    await ir({ vista: "unidad", n: 99, tab: "lecciones" });
    boton("Volver al recorrido").click();

    // Entonces
    assert.equal(app.textContent.includes("Esa unidad no existe"), true);
    assert.equal(location.hash, "#/unidades");
  });
});

describe("Dado la lección 1 con tres opciones", () => {
  test("cuando se acierta todo, entonces la lección queda hecha y ofrece la siguiente", async () => {
    // Dado
    localStorage.clear();
    await ir({ vista: "leccion", n: 1, l: 1, consulta: new URLSearchParams() });

    // Cuando
    for (let i = 0; i < 3; i++) {
      const consigna = app.querySelector(".consigna").textContent;
      elegir(consigna.includes("chao") ? "chao" : "hola");
      boton(i < 2 ? "Siguiente" : "Ver resultado").click();
    }

    // Entonces
    assert.equal(app.textContent.includes("3 de 3 bien"), true);
    assert.equal(boton("Seguir con la Lección 2") !== undefined, true);
    assert.equal(
      JSON.parse(localStorage.getItem("chinito.lecciones.v1"))["1-1"].veces,
      1,
    );
  });

  test("cuando se falla tres veces, entonces se corta la partida", async () => {
    // Dado
    localStorage.clear();
    await ir({ vista: "leccion", n: 1, l: 1, consulta: new URLSearchParams() });

    // Cuando
    for (let i = 0; i < 3; i++) {
      const consigna = app.querySelector(".consigna").textContent;
      elegir(consigna.includes("chao") ? "hola" : "chao");
      if (i < 2) boton("Siguiente").click();
      else boton("Continuar").click();
    }

    // Entonces
    assert.equal(app.textContent.includes("Te quedaste sin vidas"), true);
  });

  test("cuando se abre la teoría rápida, entonces el modal se cierra con Escape y al desmontar", async () => {
    // Dado
    await ir({ vista: "leccion", n: 1, l: 1, consulta: new URLSearchParams() });
    boton("Teoría").focus();
    boton("Teoría").click();
    await tick();

    // Cuando
    const abierto = document.querySelector(".modal") !== null;
    const focoDentro =
      document.activeElement === document.querySelector(".drawer-cab button");
    document.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape" }));
    const cerroConTecla = document.querySelector(".modal") === null;
    const focoRestaurado = document.activeElement === boton("Teoría");
    boton("Teoría").click();
    await tick();
    document.querySelector(".drawer").click();
    const sigueAbierto = document.querySelector(".modal") !== null;
    document.querySelector(".modal").click();
    desmontar();

    // Entonces
    assert.equal(abierto, true);
    assert.equal(cerroConTecla, true);
    assert.equal(focoDentro, true);
    assert.equal(focoRestaurado, true);
    assert.equal(sigueAbierto, true);
    assert.equal(document.querySelector(".modal"), null);
    assert.equal(app.childElementCount, 0);
  });
});

describe("Dado las otras lecciones de la unidad 1", () => {
  test("cuando se practica escuchar, unir, ordenar y leer, entonces cada tipo se puede responder", async () => {
    // Dado
    localStorage.setItem(
      "chinito.lecciones.v1",
      JSON.stringify({
        "1-1": { veces: 1, ultimo: 1 },
        "1-2": { veces: 1, ultimo: 1 },
        "1-3": { veces: 1, ultimo: 1 },
      }),
    );

    // Cuando
    await ir({ vista: "leccion", n: 1, l: 2, consulta: new URLSearchParams() });
    const huboEscuchar = app.textContent.includes("Escuchar y elegir");
    const huboUnir = app.textContent.includes("Unir");
    boton("hola")?.click();
    if (boton("Siguiente")) boton("Siguiente").click();
    boton("你")?.click();
    boton("nǐ")?.click();
    boton("好")?.click();
    boton("hǎo")?.click();
    if (boton("Ver resultado") || boton("Siguiente"))
      (boton("Ver resultado") || boton("Siguiente")).click();

    await ir({ vista: "leccion", n: 1, l: 3, consulta: new URLSearchParams() });
    boton("我").click();
    boton("是").click();
    boton("学生").click();
    boton("Comprobar").click();
    boton("Ver resultado").click();
    const ordeno = app.textContent.includes("1 de 1 bien");

    await ir({ vista: "leccion", n: 1, l: 4, consulta: new URLSearchParams() });
    responderLectura(["estudiante", "sí", "no"]);
    boton("Ver resultado").click();

    // Entonces
    assert.equal(huboEscuchar || huboUnir, true);
    assert.equal(ordeno, true);
    assert.equal(app.textContent.includes("1 de 1 bien"), true);
  });

  test("cuando la lección 5 trae un tipo desconocido, entonces lo saltea y muestra la opción", async () => {
    // Dado
    // Cuando
    await ir({ vista: "leccion", n: 1, l: 5, consulta: new URLSearchParams() });

    // Entonces
    assert.equal(app.textContent.includes("Elegí hola"), true);
    assert.equal(app.textContent.includes("Este tipo no existe"), false);
  });

  test("cuando se practica toda la unidad, entonces la ronda sale del banco", async () => {
    // Dado
    // Cuando
    await ir({ vista: "practicar", n: 1 });

    // Entonces
    assert.equal(app.textContent.includes("8 ejercicios al azar de 8"), true);
    assert.equal(app.querySelector(".consigna") !== null, true);
  });

  test("cuando no quedan ejercicios, entonces la práctica no registra una ronda vacía", async (t) => {
    // Dado
    const clave = "chinito.validadas.v1";
    const inicial = localStorage.getItem(clave);
    t.after(() =>
      inicial === null
        ? localStorage.removeItem(clave)
        : localStorage.setItem(clave, inicial),
    );
    localStorage.setItem(clave, JSON.stringify([1, 2]));
    const antes = localStorage.getItem("chinito.progreso.v1");
    // Cuando
    await ir({ vista: "practicar", n: 3 });
    // Entonces
    assert.match(app.textContent, /No hay ejercicios disponibles/);
    assert.equal(localStorage.getItem("chinito.progreso.v1"), antes);
  });
});

describe("Dado la ficha de la unidad 1", () => {
  test("cuando se ve la teoría, entonces están los objetivos, el diálogo y se puede ocultar el pinyin", async () => {
    // Dado
    await ir({ vista: "unidad", n: 1, tab: "teoria" });

    // Cuando
    boton("Ocultar pinyin").click();
    document.querySelector('[aria-label="Escuchar 你好"]').click();
    await tick();
    document.querySelector(".pal")?.click();
    const popup = document.querySelector(".popup-palabra") !== null;
    document.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape" }));

    // Entonces
    assert.ok(
      app
        .querySelector('[role="tab"][aria-selected="true"]')
        .textContent.includes("Teoría"),
    );
    assert.equal(app.textContent.includes("saludar"), true);
    assert.equal(app.textContent.includes("En la calle"), true);
    assert.equal(boton("Mostrar pinyin") !== undefined, true);
    assert.equal(popup, true);
    assert.equal(document.querySelector(".popup-palabra"), null);
  });

  test("cuando se ven las lecciones, entonces la primera se puede jugar y la práctica está habilitada", async () => {
    // Dado
    await ir({ vista: "unidad", n: 1, tab: "lecciones" });

    // Cuando
    const practica = boton("Practicar toda la unidad");
    app.querySelector("button.leccion").click();

    // Entonces
    assert.ok(
      app
        .querySelector('[role="tab"][aria-selected="true"]')
        .textContent.includes("Lecciones"),
    );
    assert.equal(practica.disabled, false);
    assert.equal(location.hash, "#/unidades/1/leccion/1");
  });

  test("cuando no hay conexión y no hay teoría, entonces lo dice", async () => {
    // Dado
    enLinea = false;

    // Cuando
    await ir({ vista: "unidad", n: 2, tab: "lecciones" });
    const bloqueada = app.textContent.includes("bloqueada");
    localStorage.setItem(
      "chinito.examenes_unidad.v1",
      JSON.stringify({
        1: { aprobado: true, mejor: 1, total: 1, mejorPct: 100, intentos: 1 },
      }),
    );
    await ir({ vista: "unidad", n: 2, tab: "teoria" });
    enLinea = true;

    // Entonces
    assert.equal(bloqueada, true);
    assert.equal(app.textContent.includes("Sin conexión"), true);
  });
});

describe("Dado un integrador 1–2 aprobado sin haber hecho las lecciones", () => {
  test("cuando se abre el mapa, entonces las lecciones de la unidad 1 se pueden jugar", async () => {
    // Dado
    localStorage.clear();
    localStorage.setItem("chinito.validadas.v1", JSON.stringify([1, 2]));
    localStorage.setItem(
      "chinito.examenes.v1",
      JSON.stringify({
        2: { aprobado: true, mejor: 20, mejorPct: 100, total: 20, intentos: 1 },
      }),
    );

    // Cuando
    await ir({ vista: "inicio" });
    const nodosUnidad1 = [...app.querySelectorAll('.tramo[data-unidad="1"]')];
    const bloqueadas = nodosUnidad1.filter((n) =>
      n.querySelector(".nodo.bloqueado"),
    );

    // Entonces
    assert.equal(nodosUnidad1.length, 4);
    assert.equal(bloqueadas.length, 0);
    assert.equal(app.querySelector(".nodo.actual"), null);
    assert.equal(app.querySelector(".nodo.disponible") !== null, true);
  });

  test("cuando se entra a la lección 2 de la unidad 1, entonces no vuelve al mapa", async () => {
    // Dado
    localStorage.setItem("chinito.validadas.v1", JSON.stringify([1, 2]));

    // Cuando
    await ir({ vista: "leccion", n: 1, l: 2, consulta: new URLSearchParams() });

    // Entonces
    assert.equal(app.querySelector(".consigna") !== null, true);
    assert.equal(
      app.textContent.includes("Terminá la lección anterior"),
      false,
    );
  });
});

describe("Dado el examen de la unidad y el integrador", () => {
  test("cuando la unidad tiene menos de 14 ejercicios válidos, entonces no se puede comenzar el examen", async () => {
    // Dado
    localStorage.clear();
    // Cuando
    await ir({ vista: "examen-unidad", n: 1 });
    // Entonces
    assert.match(app.textContent, /Faltan ejercicios/);
    assert.equal(boton("Empezar"), undefined);
    assert.equal(localStorage.getItem("chinito.examenes_unidad.v1"), null);
  });

  test("cuando el integrador solo tiene la primera unidad, entonces no se puede validar la segunda", async (t) => {
    // Dado
    localStorage.clear();
    const ejercicios = Array.from({ length: 20 }, (_, i) =>
      opcion("parcial" + i, 1, "hola"),
    );
    t.mock.method(globalThis, "fetch", async () =>
      json({ ejercicios, total: ejercicios.length }),
    );
    // Cuando
    await ir({ vista: "examen", k: 2 });
    // Entonces
    assert.match(app.textContent, /Faltan ejercicios/);
    assert.equal(boton("Empezar"), undefined);
    assert.equal(localStorage.getItem("chinito.validadas.v1"), null);
  });

  test("cuando se aprueba el examen de la unidad, entonces se abre la siguiente", async (t) => {
    // Dado
    localStorage.clear();
    const ejercicios = [
      ...BANCO.filter((e) => e.unidad === 1 && e.leccion <= 4),
      ...Array.from({ length: 7 }, (_, i) => opcion("ex" + i, 1, "hola")),
    ];
    t.mock.method(globalThis, "fetch", async () =>
      json({ ejercicios, total: ejercicios.length }),
    );
    await ir({ vista: "examen-unidad", n: 1 });

    // Cuando
    boton("Empezar").click();
    let guard = 0;
    while (app.querySelector(".consigna") && guard < 20) {
      const tipo =
        [...app.querySelectorAll("p.muted")]
          .map((p) => p.textContent)
          .find((t) =>
            [
              "Opción múltiple",
              "Unir",
              "Ordenar",
              "Escuchar y elegir",
              "Comprensión lectora",
            ].some((nombre) => t.startsWith(nombre)),
          ) || "";
      if (tipo.startsWith("Opción") || tipo.startsWith("Escuchar")) {
        const buena = [...app.querySelectorAll("button.op")].find((b) =>
          ["hola", "chao", "sí"].includes(b.textContent),
        );
        // La consigna de opción dice la respuesta correcta en este banco, salvo unidad 2.
        const consigna = app.querySelector(".consigna").textContent;
        const exacta = [...app.querySelectorAll("button.op")].find(
          (b) =>
            consigna.includes(b.textContent) ||
            b.textContent === "sí" ||
            b.textContent === "hola",
        );
        if (!exacta && !buena)
          throw new Error("sin opcion: " + app.textContent.slice(0, 240));
        (exacta || buena).click();
      } else if (tipo.includes("Unir")) {
        boton("你").click();
        boton("nǐ").click();
        boton("好").click();
        boton("hǎo").click();
      } else if (tipo.includes("Ordenar")) {
        boton("我").click();
        boton("是").click();
        boton("学生").click();
        boton("Comprobar").click();
      } else if (tipo.includes("Comprensión")) {
        responderLectura(["estudiante", "sí", "no"]);
      }
      (boton("Siguiente") || boton("Ver resultado")).click();
      guard++;
    }

    // Entonces
    assert.equal(guard, 14);
    assert.equal(app.textContent.includes("Examen aprobado"), true);
    assert.equal(
      JSON.parse(localStorage.getItem("chinito.examenes_unidad.v1"))[1]
        .aprobado,
      true,
    );
  });

  test("cuando el examen pedido no está en el plan, entonces avisa", async () => {
    // Dado
    // Cuando
    await ir({ vista: "examen", k: 3 });

    // Entonces
    assert.equal(app.textContent.includes("Ese examen no existe"), true);
  });

  test("cuando se cae la red, entonces el aviso offline deja de estar oculto", () => {
    // Dado
    const aviso = document.getElementById("offline");
    enLinea = false;

    // Cuando
    w.dispatchEvent(new w.Event("offline"));
    const oculto = aviso.hidden;
    enLinea = true;
    w.dispatchEvent(new w.Event("online"));

    // Entonces
    assert.equal(oculto, false);
    assert.equal(aviso.hidden, true);
  });
});

describe("Dado un banco para un examen integrador", () => {
  const lista = [
    { id: "a", unidad: 1, tipo: "opcion_multiple" },
    { id: "b", unidad: 1, tipo: "ordenar_oracion" },
    { id: "c", unidad: 2, tipo: "opcion_multiple" },
    { id: "d", unidad: 2, tipo: "escuchar_elegir" },
    { id: "fuera", unidad: 9, tipo: "opcion_multiple" },
  ];

  test("cuando se piden 3 preguntas hasta la unidad 2, entonces entran las dos unidades y no la 9", () => {
    // Dado
    const azar = Math.random;
    Math.random = () => 0;

    // Cuando
    const ronda = armarExamen(lista, 2, 3)
      .map((e) => e.id)
      .sort();
    Math.random = azar;

    // Entonces
    assert.equal(ronda.includes("fuera"), false);
    assert.equal(ronda.length, 3);
    assert.equal(
      ronda.some((id) => "ab".includes(id)),
      true,
    );
    assert.equal(
      ronda.some((id) => "cd".includes(id)),
      true,
    );
  });

  test("cuando no hay ejercicios en el rango, entonces el examen queda vacío", () => {
    // Dado
    // Cuando
    const ronda = armarExamen(
      [{ id: "x", unidad: 8, tipo: "opcion_multiple" }],
      2,
      4,
    );

    // Entonces
    assert.deepEqual(ronda, []);
  });
});

describe("Dado una lectura de 3 preguntas en la lección", () => {
  function prepararLectura() {
    localStorage.clear();
    localStorage.setItem(
      "chinito.lecciones.v1",
      JSON.stringify({
        "1-1": { veces: 1 },
        "1-2": { veces: 1 },
        "1-3": { veces: 1 },
      }),
    );
  }
  test("cuando acierta 2 de 3, entonces no pierde vida y lo dice", async () => {
    // Dado
    prepararLectura();
    await ir({ vista: "leccion", n: 1, l: 4, consulta: new URLSearchParams() });

    // Cuando
    responderLectura(["estudiante", "sí", "sí"]);

    // Entonces
    assert.equal(app.querySelector(".vidas").textContent, "❤️❤️❤️");
    assert.equal(
      app.textContent.includes("Acertaste 2 de 3. No perdés vida."),
      true,
    );
    assert.equal(app.textContent.includes("2 de 3 preguntas bien."), true);
  });

  test("cuando acierta 1 de 3, entonces pierde una vida", async () => {
    // Dado
    prepararLectura();
    await ir({ vista: "leccion", n: 1, l: 4, consulta: new URLSearchParams() });

    // Cuando
    responderLectura(["estudiante", "no", "sí"]);

    // Entonces
    assert.equal(app.querySelector(".vidas").textContent, "❤️❤️🤍");
    assert.equal(app.textContent.includes("Perdiste una vida"), true);
  });
});

describe("Dado la unidad 1 validada, con lecciones salteadas, y la unidad 2 con su lección hecha", () => {
  test("cuando se abre el mapa, entonces el próximo paso es el examen de la unidad 2", async () => {
    // Dado
    localStorage.clear();
    localStorage.setItem("chinito.validadas.v1", JSON.stringify([1]));
    localStorage.setItem(
      "chinito.lecciones.v1",
      JSON.stringify({ "2-1": { veces: 1, ultimo: 1 } }),
    );

    // Cuando
    await ir({ vista: "inicio" });

    // Entonces
    assert.equal(app.querySelector(".nodo.actual"), null);
    assert.equal(
      app.querySelector("#examen-unidad-2").getAttribute("aria-current"),
      "step",
    );
    assert.equal(
      app.querySelector("#unidad-1 .nodo.disponible") !== null,
      true,
    );
  });
});

describe("Dado un regreso al mapa después de validar unidades", () => {
  test("cuando queda un foco viejo en la ruta, entonces centra la lección del panda también al volver a ubicarme", async (t) => {
    // Dado
    localStorage.clear();
    localStorage.setItem("chinito.validadas.v1", "[1]");
    const destinos = [];
    w.Element.prototype.scrollIntoView = function (opciones) {
      destinos.push([this, opciones.block]);
    };
    t.after(() => {
      delete w.Element.prototype.scrollIntoView;
      localStorage.clear();
    });
    // Cuando
    await ir({
      vista: "inicio",
      consulta: new URLSearchParams("foco=unidad-1"),
    });
    boton("Ir a donde estoy").click();
    // Entonces
    const actual = app.querySelector("#unidad-2 .nodo.actual");
    assert.ok(actual);
    assert.equal(actual.getAttribute("aria-current"), "step");
    assert.ok(actual.closest(".tramo").querySelector(".mascota"));
    assert.deepEqual(destinos, [
      [actual, "center"],
      [actual, "center"],
    ]);
  });
});
