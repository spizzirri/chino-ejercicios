import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  armarVtt,
  cuesEn,
  formatearDuracion,
  formatearMarca,
  marcaVtt,
  textoCue,
  textoUnidades,
} from "../web/js/funcionalidades/videos/subtitulos.js";

const linea = {
  inicio_s: 1.9,
  fin_s: 3.98,
  personaje: "李文",
  hanzi: "小语，你好！",
  pinyin: "Xiǎoyǔ, nǐ hǎo!",
  es: "¡Xiaoyu, hola!",
};

const MARCAS = [
  { segundos: 1.9, marca: "00:00:01.900" },
  { segundos: 3.98, marca: "00:00:03.980" },
  { segundos: 65.5, marca: "00:01:05.500" },
];

describe("Dado un instante de la transcripción", () => {
  for (const caso of MARCAS) {
    test(`cuando son ${caso.segundos} segundos, entonces el cue de WebVTT es ${caso.marca}`, () => {
      // Dado
      const { segundos } = caso;

      // Cuando
      const marca = marcaVtt(segundos);

      // Entonces
      assert.equal(marca, caso.marca);
    });
  }
});

describe("Dado una réplica con personaje", () => {
  test("cuando se arma la pista de hanzi, entonces el cue lleva el personaje y los tiempos", () => {
    // Dado
    const transcripcion = [linea];

    // Cuando
    const vtt = armarVtt(transcripcion, "hanzi");

    // Entonces
    assert.equal(
      vtt,
      "WEBVTT\n\n1\n00:00:01.900 --> 00:00:03.980\n李文：小语，你好！\n",
    );
  });

  test("cuando se pide pinyin o español, entonces el texto es el de esa pista", () => {
    // Dado
    // Cuando
    const pistas = {
      pinyin: textoCue(linea, "pinyin"),
      es: textoCue(linea, "es"),
      otra: textoCue(linea, "ingles"),
    };

    // Entonces
    assert.deepEqual(pistas, {
      pinyin: "Xiǎoyǔ, nǐ hǎo!",
      es: "¡Xiaoyu, hola!",
      otra: "",
    });
  });
});

const INSTANTES = [
  { tiempo: 1.9, cantidad: 1 },
  { tiempo: 3.97, cantidad: 1 },
  { tiempo: 3.98, cantidad: 0 },
  { tiempo: 0, cantidad: 0 },
];

describe("Dado el instante de una réplica", () => {
  for (const caso of INSTANTES) {
    test(`cuando el tiempo es ${caso.tiempo}, entonces hay ${caso.cantidad} cue activo`, () => {
      // Dado
      const transcripcion = [linea];

      // Cuando
      const cues = cuesEn(transcripcion, caso.tiempo);

      // Entonces
      assert.equal(cues.length, caso.cantidad);
    });
  }
});

describe("Dado un tramo vacío", () => {
  test("cuando se arma el VTT, entonces no se publica un cue", () => {
    // Dado
    const transcripcion = [{ ...linea, fin_s: 1.9, hanzi: "" }];

    // Cuando
    const vtt = armarVtt(transcripcion, "hanzi");

    // Entonces
    assert.equal(vtt, "WEBVTT\n\n");
  });
});

const DURACIONES = [
  { segundos: 165.6, texto: "2:46" },
  { segundos: 65, texto: "1:05" },
  { segundos: 0, texto: "0:00" },
];

describe("Dado la duración de un video", () => {
  for (const caso of DURACIONES) {
    test(`cuando dura ${caso.segundos} segundos, entonces se lee ${caso.texto}`, () => {
      // Dado
      // Cuando
      const texto = formatearDuracion(caso.segundos);

      // Entonces
      assert.equal(texto, caso.texto);
    });
  }

  test("cuando la marca es 90 segundos, entonces se muestra sin milésimas", () => {
    // Dado
    // Cuando
    const marca = formatearMarca(90.9);

    // Entonces
    assert.equal(marca, "1:30");
  });
});

const UNIDADES = [
  { unidades: [1, 7], texto: "Unidades 1–7" },
  { unidades: [8, 15], texto: "Unidades 8–15" },
  { unidades: [3], texto: "Unidad 3" },
  { unidades: [], texto: "" },
];

describe("Dado el rango de unidades de un video", () => {
  for (const caso of UNIDADES) {
    test(`cuando las unidades son ${JSON.stringify(caso.unidades)}, entonces el texto es «${caso.texto || "vacío"}»`, () => {
      // Dado
      // Cuando
      const texto = textoUnidades(caso.unidades);

      // Entonces
      assert.equal(texto, caso.texto);
    });
  }
});
