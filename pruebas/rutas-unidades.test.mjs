import assert from "node:assert/strict";
import test from "node:test";
import { coincidir } from "../web/js/funcionalidades/unidades/rutas.js";

test("el recorrido, la unidad, la lección y los exámenes tienen ruta", () => {
  assert.deepEqual(coincidir("/unidades"), { vista: "inicio" });
  assert.deepEqual(coincidir("/unidades/3"), { vista: "unidad", n: 3, tab: "lecciones" });
  assert.deepEqual(coincidir("/unidades/3/teoria"), { vista: "unidad", n: 3, tab: "teoria" });
  assert.deepEqual(coincidir("/unidades/3/leccion/2"), { vista: "leccion", n: 3, l: 2 });
  assert.deepEqual(coincidir("/unidades/3/practicar"), { vista: "practicar", n: 3 });
  assert.deepEqual(coincidir("/unidades/3/examen"), { vista: "examen-unidad", n: 3 });
  assert.deepEqual(coincidir("/unidades/examen/14"), { vista: "examen", k: 14 });
  assert.equal(coincidir("/caracteres"), null);
  assert.equal(coincidir("/"), null);
});
