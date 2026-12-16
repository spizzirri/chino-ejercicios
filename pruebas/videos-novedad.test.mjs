import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { esNuevo } from "../web/js/funcionalidades/videos/novedad.js";

const HOY = new Date(2026, 11, 16, 15, 0, 0);

const CASOS = [
  { fecha: "2026-12-16", rotulo: "hoy", nuevo: true },
  { fecha: "2026-12-10", rotulo: "hace 6 días", nuevo: true },
  { fecha: "2026-12-09", rotulo: "hace 7 días", nuevo: false },
  { fecha: "2026-11-01", rotulo: "hace más de una semana", nuevo: false },
  { fecha: "2026-12-17", rotulo: "mañana", nuevo: false },
  { fecha: "", rotulo: "vacía", nuevo: false },
  { fecha: "2026-02-31", rotulo: "un día que no existe", nuevo: false },
  { fecha: "16/12/2026", rotulo: "otro formato", nuevo: false },
];

describe("Dado el 16 de diciembre de 2026", () => {
  for (const caso of CASOS) {
    test(`cuando la fecha es ${caso.rotulo}, entonces nuevo es ${caso.nuevo}`, () => {
      // Dado
      const { fecha } = caso;

      // Cuando
      const nuevo = esNuevo(fecha, HOY);

      // Entonces
      assert.equal(nuevo, caso.nuevo);
    });
  }

  test("cuando no hay fecha, entonces no es nuevo", () => {
    // Dado
    // Cuando
    const nuevo = esNuevo(undefined, HOY);

    // Entonces
    assert.equal(nuevo, false);
  });
});
