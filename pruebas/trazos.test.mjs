// Los trazos MakeMeAHanzi del SVG original tienen que ser idénticos a los de la semilla.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { renderizar, grupoTrazos, sentencias, valoresDe, nombreMp3, textosHablables } from "../herramientas/semilla-caracteres.mjs";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("los 243 SVG de la semilla coinciden con illustrations.js, trazos incluidos", () => {
  const { filas } = renderizar();
  assert.equal(filas.length, 243);
  const dir = path.join(raiz, "seed", "caracteres");
  const archivos = fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();
  assert.ok(archivos[0].startsWith("00-"));
  let sql = "";
  for (const a of archivos) {
    const tam = fs.statSync(path.join(dir, a)).size;
    assert.ok(tam < 400 * 1024, a + " pesa " + tam + " y no entra en un wrangler d1 execute");
    sql += fs.readFileSync(path.join(dir, a), "utf8") + "\n";
  }
  const porHanzi = new Map();
  for (const s of sentencias(sql)) {
    if (!s.startsWith("INSERT INTO caracteres (")) continue;
    const vals = valoresDe(s);
    const svg = vals.find((v) => typeof v === "string" && v.startsWith("<svg"));
    porHanzi.set(vals[0], svg);
  }
  assert.equal(porHanzi.size, 243);
  for (const f of filas) {
    const svg = porHanzi.get(f.hanzi);
    assert.equal(svg, f.ilustracion, "SVG distinto en " + f.hanzi);
    assert.ok(svg.includes('viewBox="0 0 400 400"'), f.hanzi);
    const trazos = grupoTrazos(svg);
    assert.ok(trazos.startsWith('<g class="trazos">'), f.hanzi);
    assert.ok(trazos.includes('stroke="#171717"'), f.hanzi);
    assert.equal(trazos, grupoTrazos(f.ilustracion));
  }
});

test("cada texto que el apunte puede decir tiene su mp3", () => {
  const textos = textosHablables();
  const dir = path.join(raiz, "web", "audio", "caracteres");
  const archivos = new Set(fs.readdirSync(dir).filter((f) => f.endsWith(".mp3")));
  const faltan = [];
  for (const t of textos) if (!archivos.has(nombreMp3(t))) faltan.push(t);
  assert.deepEqual(faltan, []);
  assert.equal(archivos.size, textos.size, "hay mp3 de más o de menos");
  const muestra = fs.readFileSync(path.join(dir, nombreMp3("人")));
  const esMp3 = (muestra[0] === 0x49 && muestra[1] === 0x44 && muestra[2] === 0x33) || (muestra[0] === 0xff && (muestra[1] & 0xe0) === 0xe0);
  assert.ok(esMp3, "el mp3 de 人 no tiene cabecera");
});
