import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  DIA,
  nivelEfectivo,
  aplicarRespuesta,
  elegirPonderado,
  pasoRacha,
  PESO,
} from "../web/js/funcionalidades/caracteres/niveles.js";

const T0 = 1.8e12;

function encadenar(inicio, aciertos) {
  return aciertos.reduce((racha, acierto) => pasoRacha(racha, acierto), inicio);
}

describe("Dado una racha compartida entre modos", () => {
  test("cuando se encadenan cinco aciertos desde cero, entonces actual y récord quedan en 5", () => {
    // Dado
    const inicio = { actual: 0, record: 0 };

    // Cuando
    const racha = encadenar(inicio, [true, true, true, true, true]);

    // Entonces
    assert.deepEqual(racha, { actual: 5, record: 5, nuevoRecord: true });
  });

  test("cuando se erra con récord en 5, entonces la racha vuelve a 0 y el récord se queda", () => {
    // Dado
    const racha = { actual: 5, record: 5 };

    // Cuando
    const siguiente = pasoRacha(racha, false);

    // Entonces
    assert.deepEqual(siguiente, { actual: 0, record: 5, nuevoRecord: false });
  });

  test("cuando se vuelve a acertar por debajo del récord, entonces el récord no baja", () => {
    // Dado
    const inicio = { actual: 0, record: 5 };

    // Cuando
    const racha = encadenar(inicio, [true, true, true]);

    // Entonces
    assert.deepEqual(racha, { actual: 3, record: 5, nuevoRecord: false });
  });

  test("cuando el acierto supera el récord, entonces lo marca como récord nuevo", () => {
    // Dado
    const racha = { actual: 5, record: 5 };

    // Cuando
    const siguiente = pasoRacha(racha, true);

    // Entonces
    assert.deepEqual(siguiente, { actual: 6, record: 6, nuevoRecord: true });
  });

  test("cuando es el primer acierto, entonces no marca récord nuevo", () => {
    // Dado
    const racha = { actual: 0, record: 0 };

    // Cuando
    const siguiente = pasoRacha(racha, true);

    // Entonces
    assert.deepEqual(siguiente, { actual: 1, record: 1, nuevoRecord: false });
  });
});

describe("Dado el nivel de frescura de un carácter", () => {
  test("cuando no hay registro, entonces el nivel efectivo es 1", () => {
    // Dado
    const registro = undefined;

    // Cuando
    const nivel = nivelEfectivo(registro, T0);

    // Entonces
    assert.equal(nivel, 1);
  });

  test("cuando se acierta seis veces, entonces sube hasta 5 y no pasa de ahí", () => {
    // Dado
    let registro;
    let ahora = T0;

    // Cuando
    const bases = [];
    for (let i = 0; i < 6; i++) {
      registro = aplicarRespuesta(registro, true, ahora);
      bases.push(registro.base);
      ahora += 1000;
    }

    // Entonces
    assert.deepEqual(bases, [2, 3, 4, 5, 5, 5]);
  });

  test("cuando se erra en el nivel 5, entonces baja a 4", () => {
    // Dado
    const registro = { base: 5, cuando: T0 };

    // Cuando
    const siguiente = aplicarRespuesta(registro, false, T0);

    // Entonces
    assert.deepEqual(siguiente, { base: 4, cuando: T0 });
  });

  test("cuando se erra de más, entonces no baja de 1", () => {
    // Dado
    let registro = { base: 4, cuando: T0 };

    // Cuando
    for (let i = 0; i < 6; i++)
      registro = aplicarRespuesta(registro, false, T0);

    // Entonces
    assert.equal(registro.base, 1);
  });
});

const DECAIMIENTO = [
  { dias: 7, nivel: 4 },
  { dias: 14, nivel: 3 },
  { dias: 28, nivel: 1 },
];

describe("Dado un carácter en nivel 5 sin practicar", () => {
  for (const caso of DECAIMIENTO) {
    test(`cuando pasaron ${caso.dias} días, entonces el nivel efectivo es ${caso.nivel}`, () => {
      // Dado
      const registro = { base: 5, cuando: T0 };

      // Cuando
      const nivel = nivelEfectivo(registro, T0 + caso.dias * DIA);

      // Entonces
      assert.equal(nivel, caso.nivel);
    });
  }

  test("cuando se acierta después de dos semanas, entonces parte del nivel ya decaído", () => {
    // Dado
    const registro = { base: 5, cuando: T0 };
    const ahora = T0 + 14 * DIA;

    // Cuando
    const siguiente = aplicarRespuesta(registro, true, ahora);

    // Entonces
    assert.deepEqual(siguiente, { base: 4, cuando: ahora });
  });

  test("cuando se erra después de dos semanas, entonces baja desde el nivel ya decaído", () => {
    // Dado
    const registro = { base: 5, cuando: T0 };
    const ahora = T0 + 14 * DIA;

    // Cuando
    const siguiente = aplicarRespuesta(registro, false, ahora);

    // Entonces
    assert.deepEqual(siguiente, { base: 2, cuando: ahora });
  });
});

const ITEMS = [
  { id: "a", n: 1 },
  { id: "b", n: 2 },
  { id: "c", n: 3 },
  { id: "d", n: 4 },
  { id: "e", n: 5 },
];
const TOTAL_PESO = Object.values(PESO).reduce((s, n) => s + n, 0);
const CORTES = [
  { azar: 0, id: "a" },
  { azar: (PESO[1] - 0.001) / TOTAL_PESO, id: "a" },
  { azar: PESO[1] / TOTAL_PESO, id: "b" },
  { azar: (PESO[1] + PESO[2] - 0.001) / TOTAL_PESO, id: "b" },
  { azar: (PESO[1] + PESO[2]) / TOTAL_PESO, id: "c" },
  { azar: (PESO[1] + PESO[2] + PESO[3] - 0.001) / TOTAL_PESO, id: "c" },
  { azar: (PESO[1] + PESO[2] + PESO[3]) / TOTAL_PESO, id: "d" },
  {
    azar: (PESO[1] + PESO[2] + PESO[3] + PESO[4] - 0.001) / TOTAL_PESO,
    id: "d",
  },
  { azar: (PESO[1] + PESO[2] + PESO[3] + PESO[4]) / TOTAL_PESO, id: "e" },
  { azar: 0.999, id: "e" },
];

describe("Dado cinco caracteres, uno por nivel", () => {
  for (const caso of CORTES) {
    test(`cuando el azar cae en el tramo de ${caso.id}, entonces sale ese carácter`, () => {
      // Dado
      const azar = () => caso.azar;

      // Cuando
      const elegido = elegirPonderado(ITEMS, (item) => item.n, null, azar);

      // Entonces
      assert.equal(elegido.id, caso.id);
    });
  }

  test("cuando el anterior sigue en la lista y hay otros, entonces no lo repite", () => {
    // Dado
    const anterior = ITEMS[0];
    const azar = () => 0;

    // Cuando
    const elegido = elegirPonderado(ITEMS, (item) => item.n, anterior, azar);

    // Entonces
    assert.equal(elegido.id, "b");
  });

  test("cuando el único carácter es el que se acaba de mostrar, entonces lo devuelve igual", () => {
    // Dado
    const unico = ITEMS[0];

    // Cuando
    const elegido = elegirPonderado(
      [unico],
      (item) => item.n,
      unico,
      () => 0,
    );

    // Entonces
    assert.equal(elegido, unico);
  });
});
