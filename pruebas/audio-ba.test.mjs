import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { urlCaracter } from "../web/js/nucleo/audio.js";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifiesto = JSON.parse(
  fs.readFileSync(path.join(raiz, "web/audio/manifest.json"), "utf8"),
);
const ARCHIVO_UNIDADES = "c397a9ad4852.mp3";
const ARCHIVO_CARACTER = "5427-2.mp3";

describe("Dado el manifiesto de audio de unidades", () => {
  test("cuando se pide 吧, entonces apunta al mp3 nuevo y el archivo existe", () => {
    // Dado
    const clave = "吧";

    // Cuando
    const archivo = manifiesto[clave];
    const ruta = path.join(raiz, "web/audio", archivo);

    // Entonces
    assert.equal(archivo, ARCHIVO_UNIDADES);
    assert.equal(fs.existsSync(ruta), true);
  });

  test("cuando se pide 吧|ba, entonces apunta al mp3 nuevo y el archivo existe", () => {
    // Dado
    const clave = "吧|ba";

    // Cuando
    const archivo = manifiesto[clave];
    const ruta = path.join(raiz, "web/audio", archivo);

    // Entonces
    assert.equal(archivo, ARCHIVO_UNIDADES);
    assert.equal(fs.existsSync(ruta), true);
  });
});

describe("Dado el parlante de caracteres", () => {
  test("cuando se arma la URL de 吧, entonces usa el mp3 nuevo y el archivo existe", () => {
    // Dado
    const hanzi = "吧";

    // Cuando
    const url = urlCaracter(hanzi);
    const ruta = path.join(raiz, "web", url.replace(/^\//, ""));

    // Entonces
    assert.equal(url, "/audio/caracteres/" + ARCHIVO_CARACTER);
    assert.equal(fs.existsSync(ruta), true);
  });
});
