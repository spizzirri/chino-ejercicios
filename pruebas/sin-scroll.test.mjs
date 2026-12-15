// El modo aprendizaje cabe en el viewport, del celu chico al monitor ancho, con el encabezado del shell.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { calcularZoom } from "../web/js/nucleo/ajuste-pantalla.js";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ALTO_ENCABEZADO = 64;

test("el zoom deja el contenido adentro, de 320×568 a 2560×1440", () => {
  const anchos = [320, 360, 768, 1280, 1920, 2560];
  const altos = [568, 640, 800, 1024, 1440];
  for (const ancho of anchos) {
    for (const alto of altos) {
      for (const altoNatural of [180, 700, 1600, 4000]) {
        const cuenta = calcularZoom({
          altoVista: alto,
          anchoHost: ancho,
          top: ALTO_ENCABEZADO,
          medirAlto: () => altoNatural,
        });
        const visual = altoNatural * cuenta.zoom;
        const libre = alto - ALTO_ENCABEZADO - 6;
        if (!cuenta.apretado) assert.ok(visual <= libre + 1, `${ancho}x${alto} contenido ${altoNatural} visual ${visual} libre ${libre}`);
      }
    }
  }
});

test("el CSS del modo aprendizaje esconde el scroll, encabezado incluido", () => {
  const css = fs.readFileSync(path.join(raiz, "web/estilos/caracteres.css"), "utf8");
  assert.match(css, /html\.aprendizaje,\s*html\.aprendizaje body\s*\{[^}]*overflow:\s*hidden/);
  assert.match(css, /html\.aprendizaje \.pie/);
  assert.doesNotMatch(css, /fonts\.googleapis/);
  const aprendizaje = fs.readFileSync(path.join(raiz, "web/js/funcionalidades/caracteres/aprendizaje.js"), "utf8");
  assert.equal(/scrollIntoView|scrollTo\(/.test(aprendizaje), false);
});
