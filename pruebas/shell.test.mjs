// El precache del service worker tiene que incluir cada módulo que arranque.js termina cargando.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const web = path.join(raiz, "web");

function importsDe(archivo) {
  const src = fs.readFileSync(archivo, "utf8");
  return [...src.matchAll(/from "(\/[^"]+)"/g)].map((m) => m[1]);
}
function recorrer(url, vistos) {
  if (vistos.has(url)) return;
  const archivo = path.join(web, url.replace(/^\//, ""));
  assert.equal(fs.existsSync(archivo), true, "no existe " + url);
  vistos.add(url);
  for (const u of importsDe(archivo)) recorrer(u, vistos);
}

test("el service worker precachea el shell, incluida Caracteres", () => {
  const vistos = new Set();
  recorrer("/js/arranque.js", vistos);
  vistos.add("/estilos/caracteres.css");
  vistos.add("/estilos/videos.css");
  vistos.add("/styles.css");
  const sw = fs.readFileSync(path.join(web, "sw.js"), "utf8");
  for (const url of vistos) assert.ok(sw.includes('"' + url + '"'), "falta en el SW: " + url);
  assert.match(sw, /chinito-v14-videos/);
  assert.match(sw, /\/caracteres/);
  assert.match(sw, /pathname\.endsWith\("\.mp4"\)/);
});
