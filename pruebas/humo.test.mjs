// El runner es node:test. Este archivo existe para que `npm test` tenga
// al menos una prueba de nodo además de los scripts de unidades.
import assert from "node:assert/strict";
import test from "node:test";

test("el runner de pruebas está activo", () => {
  assert.equal(1 + 1, 2);
});
