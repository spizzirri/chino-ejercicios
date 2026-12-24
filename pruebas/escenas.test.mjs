import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import { register } from "node:module";
import { test } from "node:test";
import { JSDOM } from "jsdom";
import {
  cargarFuente,
  grupoTrazos,
  renderizar,
  sentencias,
  valoresDe,
} from "../herramientas/semilla-caracteres.mjs";
register("./cargar-web.mjs", import.meta.url);
const { svgVisible, crearRepositorio } =
  await import("../web/js/funcionalidades/caracteres/repositorio.js");

const { filas } = renderizar();

test("Dado el catálogo original, cuando se ilustran las fichas, entonces se preservan las 243 caligrafías y su correspondencia", () => {
  // Huella del grupo de tinta de cada hanzi en producción antes de este cambio.
  const tinta = [...filas]
    .sort((a, b) => a.hanzi.codePointAt(0) - b.hanzi.codePointAt(0))
    .map((f) => f.hanzi + grupoTrazos(f.ilustracion))
    .join("\n");
  assert.equal(new Set(filas.map((f) => f.hanzi)).size, 243);
  assert.equal(
    createHash("sha256").update(tinta).digest("hex"),
    "68a87aebce00c2f48ee53cb207b374d706fdaa653be12e313f8ae4d187b8b462",
  );
});

test("Dada cada pista, cuando se oculta el carácter en el juego, entonces queda la escena sin tinta, sin texto de la respuesta y con SVG válido", () => {
  const { window } = new JSDOM("");
  const parser = new window.DOMParser();
  const fuente = cargarFuente();
  try {
    for (const { hanzi, ilustracion } of filas) {
      const oculto = svgVisible(ilustracion, true);
      assert.equal(
        oculto,
        fuente.renderCharIllustration(hanzi, { hideChar: true }),
        hanzi,
      );
      assert.notEqual(oculto, ilustracion, hanzi);
      assert.equal(svgVisible(ilustracion, false), ilustracion);
      assert.doesNotMatch(
        oculto,
        /#171717|class="trazos"|<script|<image|NaN|undefined/i,
        hanzi,
      );
      assert.ok(ilustracion.length < 100000, hanzi);
      const doc = parser.parseFromString(oculto, "image/svg+xml");
      assert.equal(doc.documentElement.localName, "svg", hanzi);
      assert.ok(doc.querySelector("g path,g circle,g ellipse,g rect"), hanzi);
      assert.equal(
        doc.documentElement.textContent.includes(hanzi),
        false,
        hanzi,
      );
      for (const [, id] of oculto.matchAll(/url\(#([^)]+)\)/g))
        assert.ok(doc.getElementById(id), hanzi + " " + id);
    }
  } finally {
    window.close();
  }
});

test("Dadas las pistas de estudio, cuando se genera el SQL, entonces cada texto acompaña a la ilustración correcta", () => {
  const dir = new URL("../seed/caracteres/", import.meta.url);
  const pistas = new Map();
  for (const archivo of fs.readdirSync(dir).filter((x) => x.endsWith(".sql"))) {
    for (const sql of sentencias(
      fs.readFileSync(new URL(archivo, dir), "utf8"),
    )) {
      if (!sql.startsWith("INSERT INTO caracteres (")) continue;
      const valores = valoresDe(sql);
      assert.ok(!pistas.has(valores[0]), valores[0]);
      pistas.set(valores[0], valores[8]);
    }
  }
  for (const f of filas) {
    assert.ok(f.mnemotecnia.trim(), f.hanzi);
    assert.equal(pistas.get(f.hanzi), f.mnemotecnia, f.hanzi);
  }
  assert.match(pistas.get("么"), /什么.*pesca/);
  assert.match(pistas.get("是"), /我是学生.*soy estudiante/);
  assert.match(pistas.get("人"), /Dos piernas caminando/);
});

test("Dado un catálogo ya renderizado, cuando se genera de nuevo, entonces no se duplican las capas", () => {
  const otra = renderizar().filas;
  assert.deepEqual(
    Array.from(otra, (f) => f.ilustracion),
    Array.from(filas, (f) => f.ilustracion),
  );
});

test("Dada una ilustración actualizada, cuando se abre otra sesión, entonces se revalida y se reutiliza dentro de esa sesión", async () => {
  const llamadas = [];
  const fetchImpl = async (url, opciones) => {
    llamadas.push([url, opciones.cache]);
    return new Response(
      llamadas.length === 1 ? "<svg>anterior</svg>" : "<svg>actual</svg>",
    );
  };
  const inicial = crearRepositorio({ fetchImpl });
  assert.equal(await inicial.ilustracion("字"), "<svg>anterior</svg>");
  assert.equal(await inicial.ilustracion("字"), "<svg>anterior</svg>");
  assert.equal(
    await crearRepositorio({ fetchImpl }).ilustracion("字"),
    "<svg>actual</svg>",
  );
  assert.equal(llamadas.length, 2);
  for (const [url, politica] of llamadas) {
    assert.ok(url.endsWith("/caracteres/%E5%AD%97/ilustracion"));
    assert.equal(politica, "no-cache");
  }
});
