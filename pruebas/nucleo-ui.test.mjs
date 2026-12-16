import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");
const { JSDOM } = await import("jsdom");

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "https://chinito.test/",
});
const w = dom.window;
globalThis.window = w;
globalThis.document = w.document;
globalThis.location = w.location;
globalThis.addEventListener = w.addEventListener.bind(w);
globalThis.CustomEvent = w.CustomEvent;
globalThis.Event = w.Event;
globalThis.HashChangeEvent = w.HashChangeEvent;
globalThis.localStorage = w.localStorage;
w.speechSynthesis = {
  getVoices: () => [],
  cancel() {},
  speak() {},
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
globalThis.Audio = class {
  play() {
    return Promise.resolve();
  }
  pause() {}
  addEventListener() {}
};
globalThis.fetch = async () => new Response("{}", { status: 200 });

const { categoriasConIcono } = await import("../web/js/nucleo/iconos.js");
const { pintarBarra, pintarSegmento } =
  await import("../web/js/nucleo/barra.js");
const { iniciar, irA, leerRuta } = await import("../web/js/nucleo/router.js");
const { registrar, resolver } = await import("../web/js/nucleo/registro.js");
const { calcularZoom, calzar, calzarDialogo } =
  await import("../web/js/nucleo/ajuste-pantalla.js");
const { crearAlmacen } = await import("../web/js/nucleo/almacenamiento.js");
const { hacerTocable, cerrarPopup } = await import("../web/js/popup.js");
const { construirDic } = await import("../web/js/palabras.js");
const { menu } = await import("../web/js/funcionalidades/menu/inicio.js");
await import("../web/js/app.js");

const ZOOMS = [
  {
    detalle: "el bloque queda por encima del viewport",
    entrada: { altoVista: 100, anchoHost: 300, top: 200, medirAlto: () => 10 },
    salida: {
      zoom: 1,
      ancho: 300,
      wide: false,
      apretado: false,
      altoDisp: -106,
    },
  },
  {
    detalle: "el host no tiene ancho",
    entrada: { altoVista: 200, anchoHost: 0, top: 100, medirAlto: () => 10 },
    salida: { zoom: 1, ancho: 0, wide: false, apretado: false, altoDisp: 94 },
  },
  {
    detalle: "el alto libre es menor a 110",
    entrada: { altoVista: 150, anchoHost: 320, top: 50, medirAlto: () => 10 },
    salida: { zoom: 1, ancho: 320, wide: false, apretado: true, altoDisp: 94 },
  },
  {
    detalle: "el contenido entra en un teléfono",
    entrada: { altoVista: 800, anchoHost: 400, top: 0, medirAlto: () => 200 },
    salida: {
      zoom: 0.985,
      ancho: 400,
      wide: false,
      apretado: false,
      altoDisp: 794,
      anchoDisp: 400,
    },
  },
  {
    detalle: "la pantalla es ancha y el contenido es alto",
    entrada: { altoVista: 400, anchoHost: 800, top: 0, medirAlto: () => 1000 },
    salida: {
      zoom: 0.38809,
      ancho: 1000,
      wide: true,
      apretado: false,
      altoDisp: 394,
      anchoDisp: 800,
    },
  },
  {
    detalle: "el piso de zoom todavía se pasa",
    entrada: { altoVista: 300, anchoHost: 400, top: 0, medirAlto: () => 2000 },
    salida: {
      zoom: 0.147,
      ancho: 600,
      wide: false,
      apretado: false,
      altoDisp: 294,
      anchoDisp: 400,
    },
  },
];

describe("Dado los iconos de categoría", () => {
  test("cuando se listan, entonces hay una entrada por categoría conocida", () => {
    // Dado
    // Cuando
    const ids = categoriasConIcono();

    // Entonces
    assert.equal(ids.includes("personas"), true);
    assert.equal(ids.includes("verbos"), true);
  });
});

describe("Dado el cálculo de zoom", () => {
  for (const caso of ZOOMS) {
    test(`cuando ${caso.detalle}, entonces el zoom es el de esa pantalla`, () => {
      // Dado
      const entrada = caso.entrada;

      // Cuando
      const cuenta = calcularZoom(entrada);

      // Entonces
      assert.deepEqual(cuenta, caso.salida);
    });
  }
});

describe("Dado un bloque en el documento", () => {
  test("cuando no hay elemento o no hay alto de ventana, entonces el zoom queda en 1", () => {
    // Dado
    const suelto = document.createElement("div");

    // Cuando
    const sinElemento = calzar(null);
    const sinPadre = calzar(suelto);
    Object.defineProperty(w, "innerHeight", { configurable: true, value: 0 });
    const host = document.createElement("div");
    const el = document.createElement("div");
    host.append(el);
    document.body.append(host);
    const sinAlto = calzar(el);

    // Entonces
    assert.equal(sinElemento, 1);
    assert.equal(sinPadre, 1);
    assert.equal(sinAlto, 1);
  });

  test("cuando el hueco es chico, entonces marca el bloque como apretado", () => {
    // Dado
    Object.defineProperty(w, "innerHeight", { configurable: true, value: 100 });
    const host = document.createElement("div");
    const el = document.createElement("div");
    host.append(el);
    document.body.append(host);
    Object.defineProperty(host, "clientWidth", { value: 320 });
    el.getBoundingClientRect = () => ({
      top: 0,
      height: 40,
      width: 320,
      left: 0,
      right: 320,
      bottom: 40,
    });

    // Cuando
    const zoom = calzar(el, { wideCls: true });

    // Entonces
    assert.equal(zoom, 1);
    assert.equal(el.classList.contains("squeezed"), true);
  });

  test("cuando el diálogo no entra, entonces achica el cuerpo", () => {
    // Dado
    Object.defineProperty(w, "innerHeight", { configurable: true, value: 200 });
    Object.defineProperty(w, "innerWidth", { configurable: true, value: 200 });
    const dlg = document.createElement("dialog");
    const cuerpo = document.createElement("div");
    cuerpo.className = "lb-body";
    dlg.append(cuerpo);
    document.body.append(dlg);
    Object.defineProperty(dlg, "scrollHeight", { value: 800 });
    Object.defineProperty(dlg, "scrollWidth", { value: 400 });

    // Cuando
    calzarDialogo(dlg);
    const conCuerpo = cuerpo.style.zoom;
    calzarDialogo(document.createElement("dialog"));

    // Entonces
    assert.equal(Number(conCuerpo) < 1, true);
  });
});

describe("Dado la barra y el router", () => {
  test("cuando no hay nav, entonces pintar no hace nada", () => {
    // Dado
    // Cuando
    pintarBarra(null, []);
    pintarSegmento(null, []);

    // Entonces
    assert.equal(document.querySelector(".barra-item"), null);
  });

  test("cuando hay un ítem activo, entonces la barra y el segmento lo marcan", () => {
    // Dado
    const barra = document.createElement("nav");
    const segmento = document.createElement("nav");
    document.body.append(barra, segmento);
    const items = [
      { titulo: "Mapa", href: "#/unidades", icono: "mapa", activo: true },
      { titulo: "Videos", href: "#/videos", activo: false },
    ];

    // Cuando
    pintarBarra(barra, items);
    pintarSegmento(segmento, items);

    // Entonces
    assert.equal(
      barra.querySelector("[aria-current]").getAttribute("aria-label"),
      "Mapa",
    );
    assert.equal(
      segmento.querySelector('[aria-selected="true"]').getAttribute("href"),
      "#/unidades",
    );
    assert.equal(segmento.querySelectorAll('[role="tab"]').length, 2);
  });

  test("cuando la ruta no la conoce nadie, entonces vuelve al inicio", async () => {
    // Dado
    const vistos = [];
    registrar(menu);
    registrar({
      id: "pieza",
      coincidir: (path) => (path === "/pieza" ? { vista: "pieza" } : null),
      montar: () => vistos.push("pieza"),
      desmontar() {},
    });
    const cont = document.createElement("main");
    document.body.append(cont);
    location.hash = "#/no-existe";

    // Cuando
    iniciar(cont, { alRuta: () => vistos.push("ruta") });
    await new Promise((r) => setTimeout(r, 0));
    const despues = leerRuta();

    // Entonces
    assert.equal(despues.path, "/");
    assert.equal(cont.textContent.includes("¿Qué querés hacer?"), true);
    assert.equal(resolver("/no-existe"), null);
    assert.equal(menu.coincidir("/otro"), null);
  });

  test("cuando se pide la misma ruta, entonces se vuelve a pintar", () => {
    // Dado
    let pintadas = 0;
    w.addEventListener("hashchange", () => {
      pintadas++;
    });
    location.hash = "#/pieza";
    pintadas = 0;

    // Cuando
    irA("#/pieza");
    irA("/pieza", { reemplazar: true });

    // Entonces
    assert.equal(pintadas >= 1, true);
    assert.equal(leerRuta().path, "/pieza");
  });
});

describe("Dado una palabra tocable", () => {
  const dic = construirDic([
    { hanzi: "你好", pinyin: "nǐ hǎo", significado: "hola" },
    { hanzi: "你", pinyin: "nǐ", significado: "vos" },
  ]);

  test("cuando se toca, entonces el globo muestra pinyin y significado y Escape lo cierra", () => {
    // Dado
    const el = document.createElement("p");
    document.body.append(el);
    hacerTocable(el, "你好!", dic);
    Object.defineProperty(el.querySelector(".pal"), "getBoundingClientRect", {
      value: () => ({
        left: 10,
        top: 400,
        width: 40,
        height: 20,
        bottom: 420,
        right: 50,
      }),
    });

    // Cuando
    el.querySelector(".pal").click();
    document.querySelector(".pop-audio").click();
    const texto = document.querySelector(".popup-palabra").textContent;
    document.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape" }));

    // Entonces
    assert.equal(texto.includes("nǐ hǎo"), true);
    assert.equal(texto.includes("hola"), true);
    assert.equal(document.querySelector(".popup-palabra"), null);
  });

  test("cuando la palabra no está en el diccionario, entonces el globo dice que no hay datos", () => {
    // Dado
    const el = document.createElement("p");
    document.body.append(el);
    const vacio = construirDic([]);
    hacerTocable(el, "水", vacio);
    const pal = el.querySelector(".pal");
    pal.getBoundingClientRect = () => ({
      left: 300,
      top: 0,
      width: 20,
      height: 20,
      bottom: 20,
      right: 320,
    });

    // Cuando
    pal.dispatchEvent(
      new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );

    // Entonces
    assert.equal(
      document
        .querySelector(".popup-palabra")
        .textContent.includes("sin datos"),
      true,
    );
    cerrarPopup();
  });

  test("cuando se toca afuera, entonces el globo se cierra", () => {
    // Dado
    const el = document.createElement("p");
    document.body.append(el);
    hacerTocable(el, "你", dic);
    el.querySelector(".pal").getBoundingClientRect = () => ({
      left: 10,
      top: 10,
      width: 20,
      height: 20,
      bottom: 30,
      right: 30,
    });
    el.querySelector(".pal").click();

    // Cuando
    document.body.dispatchEvent(
      new w.MouseEvent("pointerdown", { bubbles: true }),
    );

    // Entonces
    assert.equal(document.querySelector(".popup-palabra"), null);
  });
});

describe("Dado un almacén que no puede escribir", () => {
  test("cuando localStorage tira, entonces guardar devuelve false y borrar no rompe", () => {
    // Dado
    const previo = globalThis.localStorage;
    globalThis.localStorage = {
      getItem() {
        throw new Error("privado");
      },
      setItem() {
        throw new Error("privado");
      },
      removeItem() {
        throw new Error("privado");
      },
    };
    const almacen = crearAlmacen("x.");

    // Cuando
    const leido = almacen.leer("a", { vacio: true });
    const guardo = almacen.guardar("a", 1);
    almacen.borrar("a");
    globalThis.localStorage = previo;

    // Entonces
    assert.deepEqual(leido, { vacio: true });
    assert.equal(guardo, false);
  });
});
