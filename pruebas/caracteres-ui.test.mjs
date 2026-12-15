import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const { JSDOM } = await import("jsdom");
const assert = (await import("node:assert/strict")).default;
const test = (await import("node:test")).default;

const personajes = ["人", "口", "水", "火"].map((hanzi, i) => ({
  hanzi,
  pinyin: ["rén", "kǒu", "shuǐ", "huǒ"][i],
  significado: ["persona", "boca", "agua", "fuego"][i],
  categoria: "personas",
  nivel: 1,
  orden: i,
  radicales: [["一", "trazo"]],
  mnemotecnia: "pista " + hanzi,
  ejemplo: [hanzi + "。", "x.", "ejemplo"],
  ejemplos: [[hanzi + "吗？", "x ma?", "uno"], ["很" + hanzi, "hen", "dos"], ["不" + hanzi, "bu", "tres"]],
}));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><g class="trazos"><path d="M1 1" stroke="#171717"/></g></svg>`;

const tipos = [];
const sonados = [];
class AudioFalso {
  constructor() { this.onerror = null; }
  pause() {}
  play() { sonados.push(this.src); return Promise.resolve(); }
  set currentTime(_v) {}
}

const dom = new JSDOM(`<!doctype html><html><head></head><body><header class="topbar">Chinito</header><main id="app"></main><footer class="pie">pie</footer></body></html>`, {
  url: "https://chinito.test/",
  pretendToBeVisual: true,
});
const w = dom.window;
w.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
w.HTMLDialogElement.prototype.close = function () { this.open = false; };
w.AudioContext = function () {
  this.currentTime = 0;
  this.state = "running";
  this.destination = {};
  this.resume = () => {};
  this.createGain = () => ({ gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} });
  this.createOscillator = () => {
    const o = { frequency: { setValueAtTime() {}, linearRampToValueAtTime() {} }, connect() {}, start() {}, stop() {} };
    let tipo = "";
    Object.defineProperty(o, "type", { set(v) { tipo = v; tipos.push(v); }, get() { return tipo; } });
    return o;
  };
};
w.speechSynthesis = { getVoices: () => [], cancel() {}, speak() {}, addEventListener() {} };
w.Audio = AudioFalso;
w.alert = () => {};
let scrolls = 0;
w.scrollTo = () => { scrolls++; };
w.Element.prototype.scrollIntoView = () => { scrolls++; };
globalThis.window = w;
globalThis.document = w.document;
globalThis.localStorage = w.localStorage;
globalThis.Audio = AudioFalso;
globalThis.AudioContext = w.AudioContext;
globalThis.speechSynthesis = w.speechSynthesis;
globalThis.CustomEvent = w.CustomEvent;
globalThis.EventTarget = w.EventTarget;
globalThis.fetch = async (url) => {
  const u = String(url);
  if (u.endsWith("/ilustracion")) return new Response(svg, { status: 200 });
  if (u.endsWith("/caracteres")) {
    return new Response(JSON.stringify({
      categorias: [{ id: "personas", zh: "人", nombre: "Personas", icono: "👪", descripcion: "Familia", orden: 0 }],
      caracteres: personajes,
    }), { status: 200, headers: { "Content-Type": "application/json" } });
  }
  return new Response("no", { status: 404 });
};

const { caracteres } = await import("../web/js/funcionalidades/caracteres/index.js");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

test("el apunte lista los caracteres y abre la ficha", async () => {
  const cont = w.document.createElement("div");
  w.document.body.append(cont);
  await caracteres.montar(cont, { vista: "apunte" });
  assert.equal(cont.querySelectorAll(".card").length, 4);
  assert.ok(cont.querySelector("#chips-prev"));
  cont.querySelector(".card").click();
  await espera(20);
  assert.equal(cont.querySelector("#modal").open, true);
  assert.ok(cont.querySelector("#m-illu svg"));
  assert.equal(cont.querySelectorAll("#m-ex .ej3 li").length, 3);
  caracteres.desmontar();
});

test("responder anima, pita y después suena el carácter, sin scrollear", async () => {
  w.document.documentElement.classList.add("aprendizaje");
  const cont = w.document.createElement("div");
  w.document.body.append(cont);
  await caracteres.montar(cont, { vista: "aprender" });
  cont.querySelector("[data-q=dibujo]").click();
  await espera(40);
  const opt = cont.querySelector("#mc .opt");
  assert.equal(cont.querySelectorAll("#mc .opt").length, 4);
  assert.equal(opt.querySelector(".o-x"), null);
  const antes = sonados.length;
  tipos.length = 0;
  scrolls = 0;
  opt.click();
  const fx = w.document.getElementById("fx");
  const acierto = opt.classList.contains("right");
  assert.ok(fx);
  assert.equal(fx.classList.contains(acierto ? "fx-ok" : "fx-ko"), true);
  assert.equal(tipos[0], acierto ? "sine" : "square");
  assert.equal(sonados.length, antes);
  assert.equal(cont.querySelectorAll("#mc .opt .o-x").length, 4);
  await espera(400);
  assert.equal(sonados.length, antes + 1);
  assert.match(sonados.at(-1), /\/audio\/caracteres\/[0-9a-f]+\.mp3$/);
  assert.equal(scrolls, 0);
  assert.ok(w.localStorage.getItem("chinito.caracteres.niveles.v1"));
  assert.equal(w.localStorage.getItem("chinito.progreso.v1"), null);
  assert.equal(w.localStorage.getItem("hsk1_levels"), null);
  caracteres.desmontar();
});

test("las flashcards suman a la misma racha", async () => {
  const cont = w.document.createElement("div");
  w.document.body.append(cont);
  await caracteres.montar(cont, { vista: "aprender" });
  cont.querySelector("[data-mode=fc]").click();
  await espera(30);
  const antes = JSON.parse(w.localStorage.getItem("chinito.caracteres.racha.v1") || "{\"actual\":0}");
  cont.querySelector("#fc-know").click();
  const despues = JSON.parse(w.localStorage.getItem("chinito.caracteres.racha.v1"));
  assert.equal(despues.actual, antes.actual + 1);
  assert.ok(cont.querySelector("#fc-card") || cont.querySelector(".fc-end"));
  caracteres.desmontar();
});
