import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { calcularZoom } from "../web/js/nucleo/ajuste-pantalla.js";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ALTO_ENCABEZADO = 64;

const VISTAS = [320, 360, 768, 1280, 1920, 2560].flatMap((ancho) =>
  [568, 640, 800, 1024, 1440].flatMap((alto) =>
    [180, 700, 1600, 4000].map((altoNatural) => ({ ancho, alto, altoNatural })),
  ),
);

describe("Dado el alto libre debajo del encabezado", () => {
  for (const caso of VISTAS) {
    test(`cuando la pantalla es ${caso.ancho}×${caso.alto} y el contenido mide ${caso.altoNatural} px, entonces el zoom lo deja adentro`, () => {
      // Dado
      const { ancho, alto, altoNatural } = caso;

      // Cuando
      const cuenta = calcularZoom({
        altoVista: alto,
        anchoHost: ancho,
        top: ALTO_ENCABEZADO,
        medirAlto: () => altoNatural,
      });
      const visual = altoNatural * cuenta.zoom;
      const libre = alto - ALTO_ENCABEZADO - 6;

      // Entonces
      assert.equal(cuenta.apretado, false);
      assert.ok(
        visual <= libre + 1,
        `queda en ${visual} px y el hueco es ${libre} px`,
      );
    });
  }
});

function domConHojas(cuerpo) {
  const estilos = fs.readFileSync(path.join(raiz, "web/styles.css"), "utf8");
  const caracteres = fs.readFileSync(
    path.join(raiz, "web/estilos/caracteres.css"),
    "utf8",
  );
  return new JSDOM(
    `<!doctype html><html class="aprendizaje"><head><style>${estilos}\n${caracteres}</style></head><body>${cuerpo}</body></html>`,
    {
      pretendToBeVisual: true,
    },
  );
}

describe("Dado el modo aprendizaje con las hojas reales", () => {
  test("cuando se calcula el estilo, entonces la página no scrollea, el encabezado sigue y se esconden pie y barra", () => {
    // Dado
    const dom = domConHojas(`
      <header class="topbar">Chinito</header>
      <main id="app"></main>
      <footer class="pie">pie</footer>
      <nav id="barra" class="barra"></nav>
      <div id="offline" class="offline">sin red</div>
    `);
    const doc = dom.window.document;
    const estilo = (sel) =>
      dom.window.getComputedStyle(
        sel === "html" ? doc.documentElement : doc.querySelector(sel),
      );

    // Cuando
    const pantalla = {
      overflowHtml: estilo("html").overflow,
      overflowBody: estilo("body").overflow,
      overflowMain: estilo("main").overflow,
      encabezado: estilo(".topbar").display,
      pie: estilo(".pie").display,
      barra: estilo(".barra").display,
      offline: estilo("#offline").display,
    };

    // Entonces
    assert.deepEqual(pantalla, {
      overflowHtml: "hidden",
      overflowBody: "hidden",
      overflowMain: "hidden",
      encabezado: "flex",
      pie: "none",
      barra: "none",
      offline: "none",
    });
  });

  test("cuando se mide la tipografía, entonces es del sistema y no se pide Google Fonts", () => {
    // Dado
    const dom = domConHojas(`<div class="caracteres"><p>人</p></div>`);
    const html = fs.readFileSync(path.join(raiz, "web/index.html"), "utf8");
    const hojas = [
      fs.readFileSync(path.join(raiz, "web/styles.css"), "utf8"),
      fs.readFileSync(path.join(raiz, "web/estilos/caracteres.css"), "utf8"),
    ];

    // Cuando
    const familia = dom.window.getComputedStyle(
      dom.window.document.querySelector(".caracteres"),
    ).fontFamily;
    const pedidos = [html, ...hojas].filter((texto) =>
      texto.includes("fonts.googleapis"),
    );

    // Entonces
    assert.equal(familia.split(",")[0].trim().replaceAll('"', ""), "system-ui");
    assert.deepEqual(pedidos, []);
  });
});
