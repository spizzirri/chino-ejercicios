import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import {
  renderizar,
  grupoTrazos,
  sentencias,
  valoresDe,
  nombreMp3,
  textosHablables,
} from "../herramientas/semilla-caracteres.mjs";
import { urlCaracter } from "../web/js/nucleo/audio.js";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TOPE_SQL = 400 * 1024;

function archivosSql() {
  return fs
    .readdirSync(path.join(raiz, "seed", "caracteres"))
    .filter((f) => f.endsWith(".sql"))
    .sort();
}

function svgsDeLaSemilla() {
  let sql = "";
  for (const archivo of archivosSql())
    sql +=
      fs.readFileSync(path.join(raiz, "seed", "caracteres", archivo), "utf8") +
      "\n";
  const porHanzi = new Map();
  for (const sentencia of sentencias(sql)) {
    if (!sentencia.startsWith("INSERT INTO caracteres (")) continue;
    const valores = valoresDe(sentencia);
    const svg = valores.find(
      (v) => typeof v === "string" && v.startsWith("<svg"),
    );
    porHanzi.set(valores[0], svg);
  }
  return porHanzi;
}

function marcaDe(svg, ilustracion) {
  const trazos = grupoTrazos(svg || "");
  return {
    igual: svg === ilustracion,
    viewBox: !!svg && svg.includes('viewBox="0 0 400 400"'),
    grupo:
      trazos.startsWith('<g class="trazos">') &&
      trazos === grupoTrazos(ilustracion),
    tinta: trazos.includes('stroke="#171717"'),
  };
}

describe("Dado las ilustraciones de la semilla y las de illustrations.js", () => {
  test("cuando se comparan, entonces los 243 SVG coinciden, con viewBox 400 y trazos #171717", () => {
    // Dado
    const { filas } = renderizar();
    const porHanzi = svgsDeLaSemilla();

    // Cuando
    const marcas = filas.map((fila) => ({
      hanzi: fila.hanzi,
      ...marcaDe(porHanzi.get(fila.hanzi), fila.ilustracion),
    }));

    // Entonces
    assert.deepEqual(
      { enFuente: filas.length, enSql: porHanzi.size, marcas },
      {
        enFuente: 243,
        enSql: 243,
        marcas: filas.map((fila) => ({
          hanzi: fila.hanzi,
          igual: true,
          viewBox: true,
          grupo: true,
          tinta: true,
        })),
      },
    );
  });
});

describe("Dado los archivos SQL de la semilla", () => {
  test("cuando se mide cada parte, entonces entra en un wrangler d1 execute y la primera es la 00", () => {
    // Dado
    const archivos = archivosSql();

    // Cuando
    const pesados = archivos
      .map((archivo) => ({
        archivo,
        bytes: fs.statSync(path.join(raiz, "seed", "caracteres", archivo)).size,
      }))
      .filter((item) => item.bytes >= TOPE_SQL);

    // Entonces
    assert.equal(archivos[0].startsWith("00-"), true);
    assert.deepEqual(pesados, []);
  });
});

describe("Dado los textos que el apunte puede decir", () => {
  test("cuando se listan los mp3, entonces hay uno por texto y ninguno de más", () => {
    // Dado
    const textos = [...textosHablables()];
    const dir = path.join(raiz, "web", "audio", "caracteres");

    // Cuando
    const enDisco = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".mp3"))
      .sort();
    const esperados = textos
      .map((texto) => urlCaracter(texto).split("/").pop())
      .sort();

    // Entonces
    assert.deepEqual(enDisco, esperados);
  });

  test("cuando se lee el mp3 de 人, entonces la cabecera es ID3", () => {
    // Dado
    const archivo = path.join(
      raiz,
      "web",
      "audio",
      "caracteres",
      nombreMp3("人"),
    );

    // Cuando
    const cabecera = [...fs.readFileSync(archivo).subarray(0, 3)];

    // Entonces
    assert.deepEqual(cabecera, [0x49, 0x44, 0x33]);
  });
});
