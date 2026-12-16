// Chequeos de datos, del manifiesto y del precache. No toca la base remota.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const web = path.join(raiz, "web");

function fallar(mensaje) {
  console.error(mensaje);
  process.exit(1);
}

function archivos(dir, ext) {
  if (!fs.existsSync(dir)) return [];
  const salida = [];
  for (const nombre of fs.readdirSync(dir, { withFileTypes: true })) {
    const completo = path.join(dir, nombre.name);
    if (nombre.isDirectory()) salida.push(...archivos(completo, ext));
    else if (nombre.name.endsWith(ext)) salida.push(completo);
  }
  return salida.sort();
}

function leerJson(archivo) {
  try {
    return JSON.parse(fs.readFileSync(archivo, "utf8"));
  } catch (error) {
    fallar(
      "JSON inválido en " + path.relative(raiz, archivo) + ": " + error.message,
    );
  }
}

const jsons = [
  ...archivos(path.join(raiz, "seed"), ".json"),
  ...archivos(path.join(raiz, "schema"), ".json"),
  path.join(web, "manifest.webmanifest"),
  path.join(web, "audio/manifest.json"),
];
for (const archivo of jsons) leerJson(archivo);
console.log("JSON ok:", jsons.length);

const manifest = leerJson(path.join(web, "manifest.webmanifest"));
const faltan = ["name", "short_name", "start_url", "display", "icons"].filter(
  (clave) => manifest[clave] == null || manifest[clave] === "",
);
if (faltan.length) fallar("al manifiesto le falta: " + faltan.join(", "));
if (manifest.display !== "standalone")
  fallar("el manifiesto no está en standalone");
if (!Array.isArray(manifest.icons) || !manifest.icons.length)
  fallar("el manifiesto no tiene íconos");
for (const icono of manifest.icons) {
  const archivo = path.join(web, String(icono.src || "").replace(/^\//, ""));
  if (!icono.src || !icono.sizes || !icono.type)
    fallar("ícono incompleto: " + JSON.stringify(icono));
  if (!fs.existsSync(archivo)) fallar("falta el ícono " + icono.src);
}
console.log("manifiesto ok");

const sw = fs.readFileSync(path.join(web, "sw.js"), "utf8");
const bloque = sw.match(/const SHELL = \[([\s\S]*?)\];/);
if (!bloque) fallar("el service worker no declara SHELL");
const urls = [...bloque[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const rotos = urls.filter(
  (url) =>
    url !== "/" && !fs.existsSync(path.join(web, url.replace(/^\//, ""))),
);
if (rotos.length)
  fallar("el precache apunta a archivos que no existen:\n" + rotos.join("\n"));
if (urls.some((url) => url.endsWith(".mp4")))
  fallar("el precache no tiene que incluir mp4");
console.log("precache ok:", urls.length);

const sql = [
  ...archivos(path.join(raiz, "worker/migrations"), ".sql"),
  ...archivos(path.join(raiz, "seed"), ".sql"),
];
const persistencia = fs.mkdtempSync(path.join(os.tmpdir(), "chinito-d1-"));
for (const archivo of sql) {
  const resultado = spawnSync(
    "npx",
    [
      "wrangler",
      "d1",
      "execute",
      "chino-ejercicios-db",
      "--local",
      "--persist-to",
      persistencia,
      "--file",
      archivo,
    ],
    { cwd: raiz, encoding: "utf8" },
  );
  if (resultado.status !== 0) {
    console.error(resultado.stdout);
    console.error(resultado.stderr);
    fallar("no parseó " + path.relative(raiz, archivo));
  }
  console.log("SQL ok:", path.relative(raiz, archivo));
}

console.log("validación ok");
