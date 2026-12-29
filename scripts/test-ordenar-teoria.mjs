// Test sin navegador de: (1) la pestaña Teoría (diálogos sin "[object …]") y (2) ordenar_oracion
// (distractores, pinyin solo después de comprobar, arrastre con Pointer Events y toque para sacar).
// Uso: node scripts/test-ordenar-teoria.mjs   (DOM mínimo falso)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
const raiz = path.resolve(import.meta.dirname, ".."),
  web = path.join(raiz, "web/js");
let n = 0;
const ok = (c, m) => {
  assert.ok(c, m);
  n++;
};
// ---- DOM falso (append() se comporta como el real: lo que no es nodo se convierte con String())
class Nodo {
  constructor(tag, texto) {
    this.tagName = tag;
    this.nodeType = tag === "#text" ? 3 : 1;
    this._t = texto;
    this.children = [];
    this.parent = null;
    this.attrs = {};
    this.ls = {};
    this.style = {};
    this.dataset = {};
    this.hidden = false;
    this.disabled = false;
    this._cls = new Set();
    const self = this;
    this.classList = {
      add: (...c) => c.forEach((x) => self._cls.add(x)),
      remove: (...c) => c.forEach((x) => self._cls.delete(x)),
      contains: (c) => self._cls.has(c),
      toggle: (c, f) =>
        (f ?? !self._cls.has(c)) ? self._cls.add(c) : self._cls.delete(c),
    };
  }
  set className(v) {
    this._cls = new Set(String(v).split(/\s+/).filter(Boolean));
  }
  get className() {
    return [...this._cls].join(" ");
  }
  append(...xs) {
    for (const x of xs) {
      const nd = x && x.nodeType ? x : new Nodo("#text", String(x));
      nd.remove();
      nd.parent = this;
      this.children.push(nd);
    }
  }
  insertBefore(nd, ref) {
    nd.remove();
    nd.parent = this;
    const i = ref ? this.children.indexOf(ref) : -1;
    if (i < 0) this.children.push(nd);
    else this.children.splice(i, 0, nd);
  }
  remove() {
    if (this.parent) {
      const p = this.parent;
      p.children.splice(p.children.indexOf(this), 1);
      this.parent = null;
    }
  }
  replaceChildren(...xs) {
    for (const c of [...this.children]) c.remove();
    this.append(...xs);
  }
  setAttribute(k, v) {
    this.attrs[k] = v;
    if (k === "hidden") this.hidden = true;
    if (k === "disabled") this.disabled = true;
  }
  addEventListener(t, f) {
    (this.ls[t] ||= []).push(f);
  }
  fire(t, ev = {}) {
    for (const f of this.ls[t] || [])
      f({
        preventDefault() {},
        stopPropagation() {},
        pointerId: 1,
        pointerType: "touch",
        button: 0,
        detail: 1,
        ...ev,
        target: this,
      });
  }
  get textContent() {
    return this.nodeType === 3
      ? this._t
      : this.children.map((c) => c.textContent).join("");
  }
  set textContent(v) {
    for (const c of [...this.children]) c.remove();
    this.append(String(v));
  }
  visible() {
    return this.nodeType === 3
      ? this._t
      : this.hidden
        ? ""
        : this.children.map((c) => c.visible()).join("");
  }
  all() {
    return [this, ...this.children.flatMap((c) => c.all())];
  }
  get idx() {
    return this.parent
      ? this.parent.children.filter((c) => c.nodeType === 1).indexOf(this)
      : 0;
  }
  get offsetLeft() {
    return this.idx * 60;
  }
  get offsetTop() {
    return 0;
  }
  get clientLeft() {
    return 0;
  }
  get clientTop() {
    return 0;
  }
  getBoundingClientRect() {
    const l = this.idx * 60;
    return {
      left: l,
      top: 0,
      width: 50,
      height: 40,
      right: l + 50,
      bottom: 40,
    };
  }
  setPointerCapture() {}
}
globalThis.document = {
  createElement: (t) => new Nodo(t),
  createTextNode: (s) => new Nodo("#text", s),
};
// navigator ya existe en Node 21+ (solo lectura); panelTeoria solo lo usa si no hay teoría
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "chinito-ot-"));
const habladas = [];
globalThis.__habladas = habladas;
fs.writeFileSync(
  path.join(tmp, "tts.js"),
  "export const hablar = (t) => { globalThis.__habladas.push(t); return true; }; export const hayTTS = () => true;",
);
fs.writeFileSync(
  path.join(tmp, "ui.js"),
  fs.readFileSync(path.join(web, "ui.js"), "utf8"),
);
fs.mkdirSync(path.join(tmp, "nucleo"));
fs.writeFileSync(
  path.join(tmp, "nucleo/orden-alternativo.js"),
  fs.readFileSync(path.join(web, "nucleo/orden-alternativo.js"), "utf8"),
);
fs.writeFileSync(
  path.join(tmp, "ordenar.js"),
  fs
    .readFileSync(path.join(web, "tipos/ordenar_oracion.js"), "utf8")
    .replaceAll('"/js/ui.js"', '"./ui.js"')
    .replaceAll('"/js/tts.js"', '"./tts.js"')
    .replaceAll(
      '"/js/nucleo/orden-alternativo.js"',
      '"./nucleo/orden-alternativo.js"',
    ),
);
const { h } = await import(path.join(tmp, "ui.js"));
const ordenar = await import(path.join(tmp, "ordenar.js"));

// ---- (1) Teoría: panelTeoria real de app.js con las 15 unidades del seed
const app = fs.readFileSync(
  path.join(web, "funcionalidades/unidades/vistas.js"),
  "utf8",
);
const fnTeoria = app.slice(
  app.indexOf("function panelTeoria"),
  app.indexOf("async function abrirTeoriaRapida"),
);
const inicioAudio = app.indexOf("const audio =");
const finAudio = app.indexOf("\nfunction ", inicioAudio);
const lineaAudio = app.slice(inicioAudio, finAudio);
const { colorear } = await import(path.join(web, "lineas.js"));
const panelTeoria = new Function(
  "h",
  "hablar",
  "tocable",
  "colorear",
  lineaAudio + "\n" + fnTeoria + "; return panelTeoria;",
)(
  h,
  () => {},
  () => {},
  colorear,
);
const teoria = JSON.parse(
  fs.readFileSync(path.join(raiz, "seed/teoria-unidades.json"), "utf8"),
);
for (const t of teoria)
  for (const completa of [true, false]) {
    const txt = panelTeoria(t, { completa }).textContent;
    ok(
      !txt.includes("[object"),
      "U" + t.unidad + (completa ? " pestaña" : " drawer") + ": sin [object …]",
    );
    ok(
      !/\bnull\b|\bundefined\b/.test(txt),
      "U" + t.unidad + ": sin null/undefined",
    );
    if (completa)
      for (const d of t.dialogos)
        for (const l of d.lineas)
          ok(
            txt.includes(l.hablante + "：") &&
              txt.includes(l.hanzi) &&
              txt.includes(l.pinyin) &&
              txt.includes(l.es),
            "U" + t.unidad + " diálogo «" + d.titulo + "» se ve completo",
          );
  }
// El bug viejo (array pasado a append() nativo) lo detecta este mismo DOM:
{
  const c = new Nodo("section");
  c.append(new Nodo("div"), [new Nodo("div")]);
  ok(c.textContent.includes("[object"), "el test detectaría el bug viejo");
}

// ---- (2) ordenar_oracion
const banco = JSON.parse(
  fs.readFileSync(path.join(raiz, "seed/ejercicios-libro.json"), "utf8"),
).filter((e) => e.tipo === "ordenar_oracion");
for (const ej of banco) {
  const cont = new Nodo("div");
  let res = null;
  ordenar.render(ej, cont, (bien, det) => {
    res = { bien, det };
  });
  const oracion = ej.respuesta.join("");
  const fin = cont.all().find((x) => x.classList.contains("ordenar-final"));
  ok(
    fin.hidden &&
      !fin.children.length &&
      !cont.visible().includes(ej.pinyin) &&
      !/\p{Script=Han}/u.test(
        cont.all().find((x) => x.classList.contains("muted")).textContent,
      ),
    ej.id + ": sin solución ni pinyin antes de comprobar",
  );
  const zona = cont.all().find((x) => x.classList.contains("zona")),
    banc = cont.all().find((x) => x.classList.contains("banco"));
  ok(
    banc.children.length === ej.opciones.length &&
      banc.children.length - ej.respuesta.length >= 2,
    ej.id + ": fichas con distractores",
  );
  ok(
    cont
      .visible()
      .includes("Arrastrá las fichas para reordenar o tocalas para sacarlas."),
    ej.id + ": hint",
  );
  const comprobar = cont
    .all()
    .find((x) => x.tagName === "button" && x.textContent === "Comprobar");
  // tocar las fichas de la respuesta en orden (cada toque suena)
  const usados = new Set();
  habladas.length = 0;
  for (const t of ej.respuesta) {
    const b = banc.children.find((c) => c.textContent === t && !usados.has(c));
    usados.add(b);
    b.fire("click");
  }
  ok(habladas.length === ej.respuesta.length, ej.id + ": cada toque suena");
  ok(
    !comprobar.disabled,
    ej.id + ": comprobar habilitado con " + ej.respuesta.length + " fichas",
  );
  if (ej.respuesta.length >= 3) {
    // arrastrar la 1ra ficha más allá de la 3ra y volverla a su lugar (no se saca)
    const chip0 = zona.children[0];
    chip0.fire("pointerdown", { clientX: 25, clientY: 20 });
    chip0.fire("pointermove", { clientX: 160, clientY: 20 });
    chip0.fire("pointerup", { clientX: 160, clientY: 20 });
    ok(
      zona.children.indexOf(chip0) === 2 &&
        zona.children.length === ej.respuesta.length,
      ej.id + ": arrastre reordena",
    );
    chip0.fire("pointerdown", { clientX: 145, clientY: 20 });
    chip0.fire("pointermove", { clientX: 5, clientY: 20 });
    chip0.fire("pointerup", { clientX: 5, clientY: 20 });
    ok(zona.children.indexOf(chip0) === 0, ej.id + ": arrastre de vuelta");
    // toque corto: saca la ficha al banco
    const ult = zona.children[zona.children.length - 1];
    ult.fire("pointerdown", { clientX: 1, clientY: 1 });
    ult.fire("pointerup", { clientX: 3, clientY: 2 });
    ok(
      zona.children.length === ej.respuesta.length - 1 && comprobar.disabled,
      ej.id + ": toque saca la ficha",
    );
    banc.children.find(
      (c) =>
        c.textContent === ult.textContent &&
        c.classList.contains("usado") === false &&
        !zona.children.some((z) => z === c),
    );
    const libre = banc.children
      .filter((c) => !c.classList.contains("usado"))
      .find((c) => c.textContent === ej.respuesta[ej.respuesta.length - 1]);
    libre.fire("click");
  }
  comprobar.fire("click");
  ok(res && res.bien === true, ej.id + ": respuesta correcta");
  ok(
    cont.visible().includes(oracion) && cont.visible().includes(ej.pinyin),
    ej.id + ": después de comprobar muestra oración + pinyin",
  );
}
{
  // error: orden incorrecto también muestra pinyin
  const ej = banco.find(
    (e) =>
      e.respuesta.length >= 3 &&
      new Set(e.respuesta).size === e.respuesta.length,
  );
  const cont = new Nodo("div");
  let res = null;
  ordenar.render(ej, cont, (b, d) => {
    res = { b, d };
  });
  const banc = cont.all().find((x) => x.classList.contains("banco"));
  for (const t of [...ej.respuesta].reverse())
    banc.children
      .find((c) => c.textContent === t && !c.classList.contains("usado"))
      .fire("click");
  cont
    .all()
    .find((x) => x.textContent === "Comprobar" && x.tagName === "button")
    .fire("click");
  ok(
    res.b === false &&
      /orden correcto/.test(res.d) &&
      cont.visible().includes(ej.pinyin),
    "incorrecto: marca error y muestra pinyin",
  );
}
console.log(
  "OK: " +
    n +
    " aserciones (" +
    teoria.length +
    " unidades de teoría, " +
    banco.length +
    " ordenar_oracion)",
);
