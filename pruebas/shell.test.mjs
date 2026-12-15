import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const web = path.join(raiz, "web");

function importsDe(archivo) {
  const src = fs.readFileSync(archivo, "utf8");
  return [...src.matchAll(/from "(\/[^"]+)"/g)].map((m) => m[1]);
}

function modulosDelArranque() {
  const vistos = [];
  const visitados = new Set();
  const faltanEnDisco = [];
  function recorrer(url) {
    if (visitados.has(url)) return;
    visitados.add(url);
    const archivo = path.join(web, url.replace(/^\//, ""));
    if (!fs.existsSync(archivo)) {
      faltanEnDisco.push(url);
      return;
    }
    vistos.push(url);
    for (const siguiente of importsDe(archivo)) recorrer(siguiente);
  }
  recorrer("/js/arranque.js");
  return { vistos, faltanEnDisco };
}

function shellDelServiceWorker() {
  const sw = fs.readFileSync(path.join(web, "sw.js"), "utf8");
  const bloque = sw.match(/const SHELL = \[([\s\S]*?)\];/);
  const version = sw.match(/const VERSION = "([^"]+)"/);
  return {
    declarado: !!bloque && !!version,
    urls: bloque ? [...bloque[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]) : [],
    version: version ? version[1] : "",
  };
}

describe("Dado el service worker y los módulos que carga el arranque", () => {
  test("cuando se arma el precache, entonces incluye cada módulo y las hojas del shell", () => {
    // Dado
    const { vistos, faltanEnDisco } = modulosDelArranque();
    const shell = shellDelServiceWorker();
    const pedidos = [...vistos, "/estilos/caracteres.css", "/styles.css"];

    // Cuando
    const faltanEnPrecache = pedidos.filter((url) => !shell.urls.includes(url));

    // Entonces
    assert.equal(shell.declarado, true);
    assert.deepEqual({ faltanEnDisco, faltanEnPrecache }, { faltanEnDisco: [], faltanEnPrecache: [] });
  });

  test("cuando se lee la versión de la caché, entonces es la del shell de juego", () => {
    // Dado
    const shell = shellDelServiceWorker();

    // Cuando
    const version = shell.version;

    // Entonces
    assert.equal(version, "chinito-v13-juego");
  });
});
