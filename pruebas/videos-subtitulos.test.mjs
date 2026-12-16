// Dado-Cuando-Entonces: el armado de subtítulos desde la transcripción.
import assert from "node:assert/strict";
import test from "node:test";
import { armarVtt, cuesEn, formatearDuracion, marcaVtt, textoCue, textoUnidades } from "../web/js/funcionalidades/videos/subtitulos.js";

const linea = {
  inicio_s: 1.9,
  fin_s: 3.98,
  personaje: "李文",
  hanzi: "小语，你好！",
  pinyin: "Xiǎoyǔ, nǐ hǎo!",
  es: "¡Xiaoyu, hola!",
};

test("Dado un segundo con milésimas, cuando se escribe en WebVTT, entonces queda HH:MM:SS.mmm", () => {
  assert.equal(marcaVtt(1.9), "00:00:01.900");
  assert.equal(marcaVtt(3.98), "00:00:03.980");
  assert.equal(marcaVtt(65.5), "00:01:05.500");
});

test("Dado un tramo, cuando se arma la pista de hanzi, entonces el cue lleva el personaje y los tiempos", () => {
  const vtt = armarVtt([linea], "hanzi");
  assert.match(vtt, /^WEBVTT\n/);
  assert.match(vtt, /00:00:01\.900 --> 00:00:03\.980\n李文：小语，你好！/);
  assert.equal(textoCue(linea, "pinyin"), "Xiǎoyǔ, nǐ hǎo!");
  assert.equal(textoCue(linea, "es"), "¡Xiaoyu, hola!");
});

test("Dado el instante de la réplica, cuando se busca el cue, entonces entra en [inicio, fin)", () => {
  assert.equal(cuesEn([linea], 1.9).length, 1);
  assert.equal(cuesEn([linea], 3.97).length, 1);
  assert.equal(cuesEn([linea], 3.98).length, 0);
  assert.equal(cuesEn([linea], 0).length, 0);
});

test("Dado un tramo vacío, cuando se arma el VTT, entonces no se publica un cue", () => {
  const vtt = armarVtt([{ ...linea, fin_s: 1.9, hanzi: "" }], "hanzi");
  assert.equal(vtt, "WEBVTT\n\n");
});

test("Dado duración y unidades, cuando se muestran, entonces se leen en minutos y como rango", () => {
  assert.equal(formatearDuracion(165.6), "2:46");
  assert.equal(textoUnidades([1, 7]), "Unidades 1–7");
  assert.equal(textoUnidades([8, 15]), "Unidades 8–15");
});
