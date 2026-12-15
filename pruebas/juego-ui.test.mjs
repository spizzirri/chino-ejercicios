import { register } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

register("./cargar-web.mjs", import.meta.url);

const assert = (await import("node:assert/strict")).default;
const test = (await import("node:test")).default;
const { JSDOM } = await import("jsdom");
const { SPRITE, categoriasConIcono, iconoDeCategoria, estiloDeCategoria, icono, montarSprite } = await import("../web/js/nucleo/iconos.js");
const { crearMascota, escucharRespuestas, MENSAJES } = await import("../web/js/nucleo/mascota.js");
const { crearBus, emitir } = await import("../web/js/nucleo/eventos.js");
const { dibujarMapa } = await import("../web/js/funcionalidades/unidades/mapa.js");

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dom = new JSDOM("<!doctype html><html><body></body></html>");
globalThis.document = dom.window.document;

test("cada categoría real tiene icono en el sprite, y una desconocida cae al genérico", () => {
  for (const id of categoriasConIcono()) {
    const nombre = iconoDeCategoria(id);
    assert.match(SPRITE, new RegExp(`id="icono-${nombre}"`));
    const est = estiloDeCategoria(id);
    assert.match(est.fondo, /^#[0-9A-F]{6}$/);
    assert.match(est.tinta, /^#[0-9A-F]{6}$/);
  }
  assert.equal(iconoDeCategoria("colores-que-no-existen"), "categoria");
  assert.match(SPRITE, /id="icono-categoria"/);
  for (const nombre of ["mapa", "practicar", "estrella", "candado", "pagoda", "muralla", "guerreros", "ciudad", "aeropuerto"]) {
    assert.match(SPRITE, new RegExp(`id="icono-${nombre}"`));
  }
});

test("el icono se dibuja con use apuntando al symbol", () => {
  montarSprite(document);
  const svg = icono("abaco");
  assert.equal(svg.querySelector("use").getAttribute("href"), "#icono-abaco");
  assert.ok(document.getElementById("icono-abaco"));
  assert.equal(document.querySelectorAll("#iconos-sprite").length, 1);
  montarSprite(document);
  assert.equal(document.querySelectorAll("#iconos-sprite").length, 1);
});

test("el panda festeja o consuela cuando el bus avisa, sin elegir el mensaje por su cuenta", () => {
  const m = crearMascota({ animo: "quieto", compacta: true });
  const bus = crearBus();
  const soltar = escucharRespuestas(bus, m, () => 0);
  emitir(bus, "respuesta-registrada", { acierto: true });
  assert.equal(m.elemento.dataset.animo, "festeja");
  assert.equal(m.elemento.querySelector(".globo").textContent, MENSAJES.festeja[0]);
  assert.equal(m.elemento.querySelector(".globo").hidden, false);
  emitir(bus, "respuesta-registrada", { acierto: false });
  assert.equal(m.elemento.dataset.animo, "consuela");
  assert.ok(MENSAJES.consuela.includes(m.elemento.querySelector(".globo").textContent));
  assert.match(m.elemento.querySelector(".globo").textContent, /Tranqui|Casi|seguí|Seguí|aflojes|pasa nada/);
  soltar();
  emitir(bus, "respuesta-registrada", { acierto: true });
  assert.equal(m.elemento.dataset.animo, "consuela");
});

test("la reacción dura 0,25 s y se apaga si piden menos movimiento", () => {
  const css = fs.readFileSync(path.join(raiz, "web/styles.css"), "utf8");
  assert.match(css, /\.mascota\.reaccion\[data-animo="festeja"\]\{[^}]*\.25s/);
  assert.match(css, /\.mascota\.reaccion\[data-animo="consuela"\]\{[^}]*\.25s/);
  assert.match(css, /prefers-reduced-motion:\s*reduce[\s\S]*\.mascota\.reaccion\{[^}]*animation:\s*none/);
  const caracteres = fs.readFileSync(path.join(raiz, "web/estilos/caracteres.css"), "utf8");
  assert.match(caracteres, /\.seg\.modos \.seg-btn[\s\S]{0,220}min-height:44px/);
  assert.match(caracteres, /\.seg\.modos \.seg-btn\.on[\s\S]{0,180}box-shadow:none/);
  assert.match(SPRITE, /id="icono-temas"/);
  assert.match(SPRITE, /id="icono-apunte"/);
  assert.match(SPRITE, /id="icono-aprender"/);
  assert.match(MENSAJES.quieto[0], /Seguí así/);
});

test("el mapa pinta completada, actual y bloqueada en orden, con el panda en la actual", () => {
  const cont = document.createElement("div");
  document.body.append(cont);
  const paradas = [
    { unidad: 1, lugar: "Beijing", hito: "pagoda", zh: "北京", tituloLibro: "Hola", abierta: true, aprobada: false, examenAprobado: false, integrador: null },
    { unidad: 2, lugar: "La Gran Muralla", hito: "muralla", zh: "长城", tituloLibro: "Nombres", abierta: false, aprobada: false, examenAprobado: false, integrador: { k: 2, aprobado: false } },
  ];
  const nodos = [
    { unidad: 1, numero: 1, titulo: "Saludar", estado: "completado", estrellas: 3 },
    { unidad: 1, numero: 2, titulo: "Aula", estado: "actual", estrellas: 0 },
    { unidad: 2, numero: 1, titulo: "Nombre", estado: "bloqueado", estrellas: 0 },
  ];
  let tocado = null;
  dibujarMapa(cont, {
    resumen: { pct: 25, hechas: 1, total: 4 },
    paradas, nodos,
    panda: { tipo: "nodo", unidad: 1, leccion: 2, mensaje: "¡Dale, esta es la tuya!" },
  }, {
    alNodo(n) { tocado = n.estado; },
    alUnidad() {},
    alExamenUnidad() {},
    alIntegrador() {},
  });
  assert.equal(cont.querySelectorAll(".nodo").length, 3);
  assert.ok(cont.querySelector(".nodo.completado .nodo-num, .nodo.completado"));
  assert.equal(cont.querySelectorAll(".estrella.llena").length, 3);
  const actual = cont.querySelector(".nodo.actual");
  const bloqueado = cont.querySelector(".nodo.bloqueado");
  assert.ok(actual);
  assert.ok(bloqueado);
  assert.ok(bloqueado.compareDocumentPosition(actual) & dom.window.Node.DOCUMENT_POSITION_PRECEDING);
  assert.equal(cont.querySelector(".mascota").dataset.animo, "saluda");
  assert.match(cont.querySelector(".globo").textContent, /esta es la tuya/);
  assert.match(cont.textContent, /Beijing/);
  assert.doesNotMatch(cont.textContent, /XP|racha|moneda/i);
  bloqueado.click();
  assert.equal(tocado, "bloqueado");
  assert.equal(bloqueado.getAttribute("aria-disabled"), "true");
  assert.match(actual.getAttribute("aria-label"), /la de ahora/);
});
