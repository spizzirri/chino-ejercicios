// Dado-Cuando-Entonces: progreso local, rutas y el banco de ejercicios de cada video.
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { ejercicios, DURACION, sqlEjercicios } from "../seed/videos/banco.mjs";
import { estrellasDe, marcarVisto, registrarRespuesta, resumen } from "../web/js/funcionalidades/videos/progreso.js";
import { coincidir } from "../web/js/funcionalidades/videos/rutas.js";

const TIPOS = ["opcion_multiple", "unir_hanzi_pinyin", "ordenar_oracion", "escuchar_elegir", "comprension_lectora"];

test("Dado un video sin respuestas, cuando se mira el progreso, entonces no tiene estrellas", () => {
  assert.equal(estrellasDe(0, 0, 0, 12), 0);
  assert.equal(resumen(undefined, 12).estrellas, 0);
  assert.equal(resumen(undefined, 12).visto, false);
});

test("Dado que faltan ejercicios, cuando ya hay algunos bien, entonces las estrellas siguen en cero", () => {
  let estado = registrarRespuesta({}, "unidades-01-07", "vid-0107-01", true);
  assert.equal(resumen(estado["unidades-01-07"], 12).estrellas, 0);
  assert.equal(resumen(estado["unidades-01-07"], 12).respondidos, 1);
  estado = marcarVisto(estado, "unidades-01-07");
  assert.equal(resumen(estado["unidades-01-07"], 12).visto, true);
  assert.equal(resumen(estado["unidades-01-07"], 12).respondidos, 1);
});

test("Dado el banco completo, cuando el porcentaje cruza 90 y 70, entonces las estrellas son 3, 2 o 1", () => {
  assert.equal(estrellasDe(11, 12, 12, 12), 3);
  assert.equal(estrellasDe(9, 10, 10, 10), 3);
  assert.equal(estrellasDe(89, 100, 12, 12), 2);
  assert.equal(estrellasDe(7, 10, 10, 10), 2);
  assert.equal(estrellasDe(69, 100, 12, 12), 1);
});

test("Dado un acierto y un error, cuando se registran, entonces no se mezclan los videos ni se pisa el estado anterior", () => {
  const vacio = {};
  const uno = registrarRespuesta(vacio, "unidades-01-07", "a", true);
  const dos = registrarRespuesta(uno, "unidades-01-07", "a", false);
  const otro = registrarRespuesta(dos, "unidades-08-15", "b", true);
  assert.equal(vacio["unidades-01-07"], undefined);
  assert.equal(uno["unidades-01-07"].ejercicios.a.ultimo, "ok");
  assert.deepEqual(dos["unidades-01-07"].ejercicios.a, { intentos: 2, aciertos: 1, ultimo: "mal" });
  assert.equal(otro["unidades-08-15"].ejercicios.b.aciertos, 1);
  assert.equal(otro["unidades-01-07"].ejercicios.a.intentos, 2);
});

test("Dado el hash de Videos, cuando se resuelve, entonces lista, reproductor y ejercicios no se pisan", () => {
  assert.deepEqual(coincidir("/videos"), { vista: "lista" });
  assert.deepEqual(coincidir("/videos/unidades-01-07"), { vista: "ver", id: "unidades-01-07" });
  assert.deepEqual(coincidir("/videos/unidades-08-15/ejercicios"), { vista: "ejercicios", id: "unidades-08-15" });
  assert.equal(coincidir("/videos/../secreto"), null);
  assert.equal(coincidir("/unidades"), null);
});

test("Dado el banco, cuando se revisa cada video, entonces hay entre 10 y 15 ejercicios de los tipos que ya existen", () => {
  for (const video of Object.keys(DURACION)) {
    const lista = ejercicios.filter((e) => e.video === video);
    assert.ok(lista.length >= 10 && lista.length <= 15, video + " tiene " + lista.length);
    const tipos = new Set(lista.map((e) => e.tipo));
    for (const tipo of TIPOS) assert.ok(tipos.has(tipo), video + " sin " + tipo);
    const conMarca = lista.filter((e) => e.marca_s != null);
    assert.ok(conMarca.length >= 1 && conMarca.length < lista.length, video);
  }
});

test("Dado un ejercicio del banco, cuando se valida como los de la app, entonces la respuesta cierra y el chino del orden es el de la historia", () => {
  for (const ej of ejercicios) {
    assert.ok(ej.consigna.trim().length > 0);
    assert.ok(ej.marca_s == null || (ej.marca_s >= 0 && ej.marca_s <= DURACION[ej.video]));
    if (ej.tipo === "opcion_multiple" || ej.tipo === "escuchar_elegir") {
      assert.equal(new Set(ej.opciones).size, ej.opciones.length);
      assert.ok(ej.opciones.includes(ej.respuesta));
      if (ej.tipo === "escuchar_elegir") assert.ok(ej.audio.trim());
    }
    if (ej.tipo === "unir_hanzi_pinyin") {
      assert.ok(ej.opciones.length >= 2 && ej.opciones.length <= 6);
      for (const par of ej.opciones) assert.equal(ej.respuesta[par.hanzi], par.pinyin);
    }
    if (ej.tipo === "ordenar_oracion") {
      assert.equal(ej.respuesta.join(""), ej.oracion);
      for (const ficha of ej.respuesta) assert.ok(ej.opciones.includes(ficha));
      assert.ok(ej.opciones.length > ej.respuesta.length);
    }
    if (ej.tipo === "comprension_lectora") {
      const texto = ej.opciones.lineas.map((l) => l.hanzi).join("");
      assert.equal(texto, ej.opciones.texto);
      assert.equal(ej.respuesta.length, ej.opciones.preguntas.length);
      ej.opciones.preguntas.forEach((p, i) => assert.ok(p.opciones.includes(ej.respuesta[i])));
      assert.equal(ej.audio, ej.opciones.texto);
    }
  }
});

test("Dado el banco, cuando se escribe la semilla, entonces el SQL del repo es el mismo", () => {
  const archivo = new URL("../seed/videos/ejercicios.sql", import.meta.url);
  assert.equal(fs.readFileSync(archivo, "utf8"), sqlEjercicios());
});
