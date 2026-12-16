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
globalThis.CustomEvent = w.CustomEvent;
globalThis.Event = w.Event;
globalThis.EventTarget = w.EventTarget;
globalThis.localStorage = w.localStorage;
globalThis.fetch = async () => new Response("no", { status: 500 });
let enLinea = true;
Object.defineProperty(globalThis.navigator, "onLine", {
  configurable: true,
  get: () => enLinea,
});
w.speechSynthesis = {
  getVoices: () => [],
  cancel() {},
  speak() {},
  addEventListener() {},
};
globalThis.speechSynthesis = w.speechSynthesis;
globalThis.SpeechSynthesisUtterance = class {
  constructor(text) {
    this.text = text;
  }
};
globalThis.Audio = class {
  play() {
    return Promise.resolve();
  }
  pause() {}
  addEventListener() {}
};

const { caracteres } =
  await import("../web/js/funcionalidades/caracteres/index.js");

describe("Dado la carga de caracteres sin respuesta de la API", () => {
  test("cuando hay red, entonces avisa que no pudo cargar", async () => {
    // Dado
    const cont = document.createElement("div");
    document.body.append(cont);

    // Cuando
    await caracteres.montar(cont, { vista: "apunte" });

    // Entonces
    assert.equal(
      cont.textContent.includes("No pude cargar los caracteres."),
      true,
    );
    caracteres.desmontar();
    cont.remove();
  });

  test("cuando no hay red, entonces pide abrir Practicar una vez con internet", async () => {
    // Dado
    enLinea = false;
    const cont = document.createElement("div");
    document.body.append(cont);

    // Cuando
    await caracteres.montar(cont, { vista: "categorias" });

    // Entonces
    assert.equal(
      cont.textContent,
      "Sin conexión: abrí Practicar caracteres una vez con internet.",
    );
  });
});
