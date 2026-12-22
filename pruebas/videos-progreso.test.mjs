import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, test } from "node:test";
import { ejercicios, DURACION, sqlEjercicios } from "../seed/videos/banco.mjs";
import {
  estrellasDe,
  marcarVisto,
  registrarRespuesta,
  resumen,
} from "../web/js/funcionalidades/videos/progreso.js";
import { coincidir } from "../web/js/funcionalidades/videos/rutas.js";

const ESTRELLAS = [
  {
    aciertos: 0,
    intentos: 0,
    respondidos: 0,
    total: 12,
    estrellas: 0,
    detalle: "todavía no se respondió nada",
  },
  {
    aciertos: 1,
    intentos: 1,
    respondidos: 1,
    total: 12,
    estrellas: 0,
    detalle: "falta responder el resto",
  },
  {
    aciertos: 11,
    intentos: 12,
    respondidos: 12,
    total: 12,
    estrellas: 3,
    detalle: "el banco completo está en 90 % o más",
  },
  {
    aciertos: 9,
    intentos: 10,
    respondidos: 10,
    total: 10,
    estrellas: 3,
    detalle: "90 % justo",
  },
  {
    aciertos: 89,
    intentos: 100,
    respondidos: 12,
    total: 12,
    estrellas: 2,
    detalle: "justo debajo de 90 %",
  },
  {
    aciertos: 7,
    intentos: 10,
    respondidos: 10,
    total: 10,
    estrellas: 2,
    detalle: "70 % justo",
  },
  {
    aciertos: 69,
    intentos: 100,
    respondidos: 12,
    total: 12,
    estrellas: 1,
    detalle: "justo debajo de 70 %",
  },
];

describe("Dado el porcentaje de aciertos de un video", () => {
  for (const caso of ESTRELLAS) {
    test(`cuando ${caso.detalle}, entonces son ${caso.estrellas} estrellas`, () => {
      // Dado
      const { aciertos, intentos, respondidos, total } = caso;

      // Cuando
      const estrellas = estrellasDe(aciertos, intentos, respondidos, total);

      // Entonces
      assert.equal(estrellas, caso.estrellas);
    });
  }
});

describe("Dado un video sin respuestas guardadas", () => {
  test("cuando se mira el resumen, entonces no está visto y no tiene estrellas", () => {
    // Dado
    const total = 12;

    // Cuando
    const estado = resumen(undefined, total);

    // Entonces
    assert.deepEqual(estado, {
      visto: false,
      respondidos: 0,
      total: 12,
      aciertos: 0,
      intentos: 0,
      estrellas: 0,
    });
  });
});

describe("Dado un video al que todavía le faltan ejercicios", () => {
  test("cuando se anota un acierto y se marca visto, entonces hay progreso pero las estrellas siguen en cero", () => {
    // Dado
    const conRespuesta = registrarRespuesta(
      {},
      "unidades-01-07",
      "vid-0107-01",
      true,
    );

    // Cuando
    const visto = marcarVisto(conRespuesta, "unidades-01-07");
    const estado = resumen(visto["unidades-01-07"], 12);

    // Entonces
    assert.deepEqual(estado, {
      visto: true,
      respondidos: 1,
      total: 12,
      aciertos: 1,
      intentos: 1,
      estrellas: 0,
    });
  });
});

describe("Dado dos videos y un ejercicio que se responde dos veces", () => {
  test("cuando se registra el acierto y después el error, entonces no se mezclan los videos ni se pisa el estado anterior", () => {
    // Dado
    const vacio = {};

    // Cuando
    const uno = registrarRespuesta(vacio, "unidades-01-07", "a", true);
    const dos = registrarRespuesta(uno, "unidades-01-07", "a", false);
    const otro = registrarRespuesta(dos, "unidades-08-15", "b", true);

    // Entonces
    assert.equal(vacio["unidades-01-07"], undefined);
    assert.deepEqual(uno["unidades-01-07"].ejercicios.a, {
      intentos: 1,
      aciertos: 1,
      ultimo: "ok",
    });
    assert.deepEqual(dos["unidades-01-07"].ejercicios.a, {
      intentos: 2,
      aciertos: 1,
      ultimo: "mal",
    });
    assert.deepEqual(otro["unidades-08-15"].ejercicios.b, {
      intentos: 1,
      aciertos: 1,
      ultimo: "ok",
    });
    assert.equal(otro["unidades-01-07"].ejercicios.a.intentos, 2);
  });
});

const RUTAS = [
  { ruta: "/videos", vista: { vista: "lista" } },
  {
    ruta: "/videos/unidades-01-07",
    vista: { vista: "ver", id: "unidades-01-07" },
  },
  {
    ruta: "/videos/unidades-08-15/ejercicios",
    vista: { vista: "ejercicios", id: "unidades-08-15" },
  },
  {
    ruta: "/videos/2026-12-16_unidades-01-07",
    vista: { vista: "ver", id: "2026-12-16_unidades-01-07" },
  },
  {
    ruta: "/videos/2026-12-16_unidades-01-07/ejercicios",
    vista: { vista: "ejercicios", id: "2026-12-16_unidades-01-07" },
  },
  { ruta: "/videos/../secreto", vista: null },
  { ruta: "/unidades", vista: null },
];

describe("Dado el hash de Videos", () => {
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

const TIPOS = [
  "opcion_multiple",
  "unir_hanzi_pinyin",
  "ordenar_oracion",
  "escuchar_elegir",
  "comprension_lectora",
];

describe("Dado el banco de ejercicios de cada video", () => {
  for (const video of Object.keys(DURACION)) {
    test(`cuando se mira ${video}, entonces hay entre 10 y 15 ejercicios y están los cinco tipos`, () => {
      // Dado
      const lista = ejercicios.filter((e) => e.video === video);

      // Cuando
      const tipos = [...new Set(lista.map((e) => e.tipo))].sort();
      const conMarca = lista.filter((e) => e.marca_s != null).length;

      // Entonces
      assert.equal(lista.length >= 10 && lista.length <= 15, true);
      assert.deepEqual(tipos, [...TIPOS].sort());
      assert.equal(conMarca >= 1 && conMarca < lista.length, true);
    });
  }

  test("cuando se revisa cada ejercicio, entonces la consigna cierra y la marca cae dentro del video", () => {
    // Dado
    // Cuando
    const marcas = ejercicios.map((ej) => ({
      id: ej.id,
      consigna: ej.consigna.trim().length > 0,
      marca:
        ej.marca_s == null ||
        (ej.marca_s >= 0 && ej.marca_s <= DURACION[ej.video]),
    }));

    // Entonces
    assert.deepEqual(
      marcas,
      ejercicios.map((ej) => ({ id: ej.id, consigna: true, marca: true })),
    );
  });

  test("cuando el tipo es opción o audio, entonces la respuesta es una de las opciones", () => {
    // Dado
    const lista = ejercicios.filter(
      (e) => e.tipo === "opcion_multiple" || e.tipo === "escuchar_elegir",
    );

    // Cuando
    const informe = lista.map((ej) => ({
      id: ej.id,
      sinRepetidos: new Set(ej.opciones).size === ej.opciones.length,
      respuestaAdentro: ej.opciones.includes(ej.respuesta),
      audio: ej.tipo !== "escuchar_elegir" || ej.audio.trim().length > 0,
    }));

    // Entonces
    assert.deepEqual(
      informe,
      lista.map((ej) => ({
        id: ej.id,
        sinRepetidos: true,
        respuestaAdentro: true,
        audio: true,
      })),
    );
  });

  test("cuando el tipo es unir, entonces cada hanzi apunta a su pinyin", () => {
    // Dado
    const lista = ejercicios.filter((e) => e.tipo === "unir_hanzi_pinyin");

    // Cuando
    const informe = lista.map((ej) => ({
      id: ej.id,
      cantidad: ej.opciones.length >= 3 && ej.opciones.length <= 5,
      pares: ej.opciones.every((par) => ej.respuesta[par.hanzi] === par.pinyin),
    }));

    // Entonces
    assert.deepEqual(
      informe,
      lista.map((ej) => ({ id: ej.id, cantidad: true, pares: true })),
    );
  });

  test("cuando el tipo es ordenar, entonces las fichas de la respuesta reconstruyen la oración", () => {
    // Dado
    const lista = ejercicios.filter((e) => e.tipo === "ordenar_oracion");

    // Cuando
    const informe = lista.map((ej) => ({
      id: ej.id,
      oracion: ej.respuesta.join("") === ej.oracion,
      fichas: ej.respuesta.every((ficha) => ej.opciones.includes(ficha)),
      distractores: ej.opciones.length > ej.respuesta.length,
    }));

    // Entonces
    assert.deepEqual(
      informe,
      lista.map((ej) => ({
        id: ej.id,
        oracion: true,
        fichas: true,
        distractores: true,
      })),
    );
  });

  test("cuando el tipo es lectura, entonces las líneas reconstruyen el texto y cada pregunta tiene su respuesta", () => {
    // Dado
    const lista = ejercicios.filter((e) => e.tipo === "comprension_lectora");

    // Cuando
    const informe = lista.map((ej) => ({
      id: ej.id,
      texto:
        ej.opciones.lineas.map((l) => l.hanzi).join("") === ej.opciones.texto,
      respuestas:
        ej.respuesta.length === ej.opciones.preguntas.length &&
        ej.opciones.preguntas.every((p, i) =>
          p.opciones.includes(ej.respuesta[i]),
        ),
      audio: ej.audio === ej.opciones.texto,
      cantidad:
        ej.opciones.preguntas.length >= 3 && ej.opciones.preguntas.length <= 5,
    }));

    // Entonces
    assert.deepEqual(
      informe,
      lista.map((ej) => ({
        id: ej.id,
        texto: true,
        respuestas: true,
        audio: true,
        cantidad: true,
      })),
    );
  });

  test("cuando se escribe la semilla, entonces el SQL del repo es el mismo", () => {
    // Dado
    const archivo = new URL("../seed/videos/ejercicios.sql", import.meta.url);

    // Cuando
    const enDisco = fs.readFileSync(archivo, "utf8");

    // Entonces
    assert.equal(enDisco, sqlEjercicios());
  });
});
