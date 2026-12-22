import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  avisoParcial,
  leerResultado,
  pierdeVida,
  resultadoDe,
} from "../web/js/nucleo/aciertos.js";

const UMBRALES = [
  { aciertos: 0, total: 1, pierde: true },
  { aciertos: 1, total: 1, pierde: false },
  { aciertos: 0, total: 3, pierde: true },
  { aciertos: 1, total: 3, pierde: true },
  { aciertos: 2, total: 3, pierde: false },
  { aciertos: 3, total: 3, pierde: false },
  { aciertos: 1, total: 4, pierde: true },
  { aciertos: 2, total: 4, pierde: false },
  { aciertos: 2, total: 5, pierde: true },
  { aciertos: 3, total: 5, pierde: false },
];

describe("Dado el umbral de vidas por aciertos", () => {
  for (const fila of UMBRALES) {
    test(`cuando hay ${fila.aciertos} de ${fila.total}, entonces ${fila.pierde ? "pierde" : "no pierde"} vida`, () => {
      // Dado
      const { aciertos, total, pierde } = fila;

      // Cuando
      const resultado = pierdeVida(aciertos, total);

      // Entonces
      assert.equal(resultado, pierde);
    });
  }

  test("cuando el total no es válido, entonces se pierde vida", () => {
    // Dado
    const entradas = [
      [1, 0],
      [1.5, 3],
      [1, "3"],
    ];

    // Cuando
    const casos = entradas.map(([aciertos, total]) =>
      pierdeVida(aciertos, total),
    );

    // Entonces
    assert.deepEqual(casos, [true, true, true]);
  });
});

describe("Dado el resultado de un ejercicio", () => {
  test("cuando se aprueba a medias, entonces el aviso dice cuántos acertó y que no pierde vida", () => {
    // Dado
    const resultado = resultadoDe(2, 3);

    // Cuando
    const aviso = avisoParcial(resultado, { conVidas: true });
    const sinVidas = avisoParcial(resultado);

    // Entonces
    assert.deepEqual(resultado, {
      aciertos: 2,
      total: 3,
      pierdeVida: false,
      aprobado: true,
      perfecto: false,
    });
    assert.equal(aviso, "Acertaste 2 de 3. No perdés vida.");
    assert.equal(sinVidas, "Acertaste 2 de 3.");
  });

  test("cuando está perfecto o reprobado, entonces no hay aviso parcial", () => {
    // Dado
    const perfecto = resultadoDe(3, 3);
    const reprobado = resultadoDe(1, 3);

    // Cuando
    const avisos = [
      avisoParcial(perfecto, { conVidas: true }),
      avisoParcial(reprobado, { conVidas: true }),
    ];

    // Entonces
    assert.deepEqual(avisos, [null, null]);
  });

  test("cuando el tipo no manda el detalle, entonces se lee como un solo ítem", () => {
    // Dado
    // Cuando
    const bien = leerResultado(true);
    const mal = leerResultado(false, { aciertos: "2", total: 3 });
    const conExtra = leerResultado(false, { aciertos: 2, total: 3 });

    // Entonces
    assert.deepEqual(
      { bien, mal, conExtra },
      {
        bien: resultadoDe(1, 1),
        mal: resultadoDe(0, 1),
        conExtra: resultadoDe(2, 3),
      },
    );
  });
});
