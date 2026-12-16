import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { coincidir } from "../web/js/funcionalidades/unidades/rutas.js";

const RUTAS = [
  { ruta: "/unidades", vista: { vista: "inicio" } },
  { ruta: "/unidades/3", vista: { vista: "unidad", n: 3, tab: "lecciones" } },
  {
    ruta: "/unidades/3/teoria",
    vista: { vista: "unidad", n: 3, tab: "teoria" },
  },
  { ruta: "/unidades/3/leccion/2", vista: { vista: "leccion", n: 3, l: 2 } },
  { ruta: "/unidades/3/practicar", vista: { vista: "practicar", n: 3 } },
  { ruta: "/unidades/3/examen", vista: { vista: "examen-unidad", n: 3 } },
  { ruta: "/unidades/examen/14", vista: { vista: "examen", k: 14 } },
  { ruta: "/caracteres", vista: null },
  { ruta: "/", vista: null },
];

describe("Dado el router de unidades", () => {
  for (const caso of RUTAS) {
    test(`cuando la ruta es ${caso.ruta}, entonces la vista es ${caso.vista ? caso.vista.vista : "ninguna"}`, () => {
      // Dado
      const { ruta } = caso;

      // Cuando
      const vista = coincidir(ruta);

      // Entonces
      assert.deepEqual(vista, caso.vista);
    });
  }
});
