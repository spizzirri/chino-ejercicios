import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");
const { JSDOM } = await import("jsdom");

const dom = new JSDOM(
  '<!doctype html><html><body><nav id="barra"></nav><nav id="menu-superior"></nav><main id="app"></main></body></html>',
  { url: "https://chinito.test/", pretendToBeVisual: true },
);
const w = dom.window;
globalThis.window = w;
globalThis.document = w.document;
globalThis.location = w.location;
globalThis.addEventListener = w.addEventListener.bind(w);
globalThis.removeEventListener = w.removeEventListener.bind(w);
globalThis.CustomEvent = w.CustomEvent;
globalThis.Event = w.Event;
globalThis.HashChangeEvent = w.HashChangeEvent;
globalThis.localStorage = w.localStorage;
globalThis.fetch = async () =>
  new Response(JSON.stringify({ ejercicios: [], total: 0, unidades: [] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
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
w.scrollTo = () => {};

const registros = [];
let alCambio = () => {};
const recargas = { n: 0 };
const ubicacion = {
  hash: "",
  replace(valor) {
    this.hash = valor;
  },
  reload() {
    recargas.n++;
  },
};
Object.defineProperty(ubicacion, "hash", {
  get() {
    return this._hash || "";
  },
  set(valor) {
    this._hash = valor.startsWith("#") ? valor : "#" + valor;
    w.dispatchEvent(new w.HashChangeEvent("hashchange"));
  },
});
globalThis.location = ubicacion;
Object.defineProperty(globalThis.navigator, "serviceWorker", {
  configurable: true,
  value: {
    controller: { activo: true },
    addEventListener(tipo, fn) {
      if (tipo === "controllerchange") alCambio = fn;
    },
    register(url) {
      registros.push(url);
      return Promise.resolve();
    },
  },
});

await import("../web/js/arranque.js");

describe("Dado el arranque de la aplicación", () => {
  test("cuando carga en la raíz, entonces la barra muestra Mapa, Practicar, Videos y Curiosidades", async () => {
    // Dado
    await new Promise((r) => setTimeout(r, 0));

    // Cuando
    const etiquetas = [...document.querySelectorAll("#barra a")].map((a) =>
      a.getAttribute("aria-label"),
    );
    const curiosidad = [...document.querySelectorAll("#menu-superior a")].find(
      (a) => a.getAttribute("aria-label") === "Curiosidades",
    );

    // Entonces
    const iconos = (zona) =>
      Array.from(document.querySelectorAll(zona + " a use"), (n) =>
        n.getAttribute("href"),
      );
    assert.deepEqual(iconos(".menu-inicio"), iconos("#barra"));
    assert.deepEqual(etiquetas, [
      "Mapa",
      "Practicar",
      "Videos",
      "Curiosidades",
    ]);
    assert.equal(
      curiosidad.querySelector("use").getAttribute("href"),
      "#icono-curiosidades",
    );
    assert.equal(document.getElementById("icono-curiosidades") !== null, true);
    assert.equal(
      document.getElementById("app").textContent.includes("¿Qué querés hacer?"),
      true,
    );
  });

  test("cuando un service worker nuevo toma el control, entonces recarga una sola vez", () => {
    // Dado
    // En Node 24 el documento dispara load solo; en Node 22 hay que dispararlo.
    if (!registros.length) w.dispatchEvent(new w.Event("load"));

    // Cuando
    alCambio();
    alCambio();

    // Entonces
    assert.deepEqual([...new Set(registros)], ["/sw.js"]);
    assert.equal(recargas.n, 1);
  });
});

describe("Dado el mapa abierto", () => {
  for (const barra of ["barra", "menu-superior"]) {
    test(
      "cuando toco de nuevo Mapa en " +
        barra +
        ", entonces vuelve al paso actual sin cambiar la ruta",
      async () => {
        // Dado
        ubicacion.hash = "#/unidades";
        await new Promise((r) => setTimeout(r, 0));
        const app = document.getElementById("app");
        app.innerHTML =
          '<section class="mapa-camino"><button aria-current="step">Paso</button></section>';
        const paso = app.querySelector("button");
        const llamados = [];
        paso.scrollIntoView = (opts) => llamados.push(opts);
        // Cuando
        document.querySelector("#" + barra + ' a[href="#/unidades"]').click();
        // Entonces
        assert.equal(ubicacion.hash, "#/unidades");
        assert.deepEqual(llamados, [{ behavior: "instant", block: "center" }]);
      },
    );
  }
});
