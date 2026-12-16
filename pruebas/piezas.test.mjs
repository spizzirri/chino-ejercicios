import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const { JSDOM } = await import("jsdom");
const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "https://chinito.test/",
});
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.localStorage = dom.window.localStorage;
globalThis.fetch = async () => new Response("{}", { status: 200 });

const { claseTono, sinTildes } = await import("../web/js/nucleo/pinyin.js");
const { montarCategorias } =
  await import("../web/js/funcionalidades/caracteres/categorias.js");
const { menu } = await import("../web/js/funcionalidades/menu/inicio.js");
const { registrar } = await import("../web/js/nucleo/registro.js");
const { traerEjercicios, traerUnidad } = await import("../web/js/api.js");
const { armarExamenUnidad } = await import("../web/js/examen.js");
const { construirDic, segmentar, silabas } =
  await import("../web/js/palabras.js");
const { diccionarioHasta, usarProveedor } =
  await import("../web/js/diccionario.js");

const TONOS = [
  { pinyin: "mā", clase: "t1" },
  { pinyin: "má", clase: "t2" },
  { pinyin: "mǎ", clase: "t3" },
  { pinyin: "mà", clase: "t4" },
  { pinyin: "ma", clase: "" },
];

describe("Dado un pinyin", () => {
  for (const caso of TONOS) {
    test(`cuando es ${caso.pinyin}, entonces la clase de tono es ${caso.clase || "neutro"}`, () => {
      // Dado
      // Cuando
      const clase = claseTono(caso.pinyin);

      // Entonces
      assert.equal(clase, caso.clase);
    });
  }

  test("cuando se le sacan las tildes, entonces queda en minúsculas y la ü pasa a v", () => {
    // Dado
    // Cuando
    const plano = sinTildes("Nǐ hǎo, lǜ");

    // Entonces
    assert.equal(plano, "ni hao, lv");
  });
});

describe("Dado la grilla de categorías", () => {
  test("cuando no hay categorías, entonces avisa que todavía no hay", () => {
    // Dado
    const cont = document.createElement("div");

    // Cuando
    montarCategorias(cont, { datos: { categorias: [], caracteres: [] } });

    // Entonces
    assert.equal(
      cont.querySelector(".vacio").textContent,
      "Todavía no hay categorías cargadas.",
    );
    assert.equal(
      cont.querySelector(".seg-btn.on").getAttribute("aria-label"),
      "Temas",
    );
  });

  test("cuando hay una categoría conocida, entonces la tarjeta lleva su icono, su color y la cantidad", () => {
    // Dado
    const cont = document.createElement("div");
    const datos = {
      categorias: [{ id: "personas", zh: "人", nombre: "Personas" }],
      caracteres: [{ categoria: "personas" }, { categoria: "personas" }],
    };

    // Cuando
    montarCategorias(cont, { datos });
    const tarjeta = cont.querySelector(".cat-card");

    // Entonces
    assert.equal(
      tarjeta.getAttribute("href"),
      "#/caracteres/aprender?cat=personas",
    );
    assert.equal(
      tarjeta.getAttribute("aria-label"),
      "Personas, 人, 2 caracteres",
    );
    assert.equal(tarjeta.style.getPropertyValue("--fondo"), "#FDECEC");
    assert.equal(
      tarjeta.querySelector("use").getAttribute("href"),
      "#icono-familia",
    );
    assert.equal(
      tarjeta.querySelector(".cat-cuenta").textContent,
      "2 caracteres",
    );
  });
});

describe("Dado el menú de inicio", () => {
  test("cuando hay una funcionalidad en el menú, entonces el enlace usa su id y su descripción", () => {
    // Dado
    const id = "pieza-" + Math.random().toString(16).slice(2);
    registrar({
      id,
      titulo: "Pieza",
      descripcion: "Para probar",
      enMenu: true,
      coincidir: () => null,
    });
    const cont = document.createElement("div");

    // Cuando
    menu.montar(cont);
    const enlace = [...cont.querySelectorAll("a")].find(
      (a) => a.getAttribute("href") === "#/" + id,
    );

    // Entonces
    assert.equal(cont.querySelector("h2").textContent, "¿Qué querés hacer?");
    assert.equal(enlace.textContent.includes("Pieza"), true);
    assert.equal(enlace.querySelector("small").textContent, "Para probar");
  });
});

describe("Dado la API del cliente", () => {
  test("cuando el banco cabe en una página, entonces traerEjercicios devuelve esa lista", async () => {
    // Dado
    const pedidos = [];
    globalThis.fetch = async (url) => {
      pedidos.push(String(url));
      return new Response(
        JSON.stringify({ ejercicios: [{ id: "e1" }], total: 1 }),
        { status: 200 },
      );
    };

    // Cuando
    const lista = await traerEjercicios({ unidad: 1, leccion: 2 });

    // Entonces
    assert.deepEqual(lista, [{ id: "e1" }]);
    assert.equal(pedidos[0].includes("unidad=1"), true);
    assert.equal(pedidos[0].includes("leccion=2"), true);
  });

  test("cuando la unidad no trae teoría, entonces traerUnidad falla", async () => {
    // Dado
    globalThis.fetch = async () =>
      new Response(JSON.stringify({ offline: true }), { status: 200 });

    // Cuando
    const error = await traerUnidad(4).then(
      () => null,
      (e) => e.message,
    );

    // Entonces
    assert.equal(error, "sin teoría");
  });
});

describe("Dado un banco chico de una unidad", () => {
  test("cuando se arma el examen, entonces hay una pregunta de cada tipo y no se repite el id", () => {
    // Dado
    const tipos = [
      "opcion_multiple",
      "unir_hanzi_pinyin",
      "ordenar_oracion",
      "escuchar_elegir",
      "comprension_lectora",
    ];
    const lista = tipos.map((tipo, i) => ({ id: "u1-" + i, unidad: 1, tipo }));

    // Cuando
    const ronda = armarExamenUnidad(lista, 1, 5);

    // Entonces
    assert.deepEqual(ronda.map((e) => e.tipo).sort(), [...tipos].sort());
    assert.equal(new Set(ronda.map((e) => e.id)).size, 5);
  });
});

describe("Dado un vocabulario de dos palabras", () => {
  test("cuando se segmenta una oración, entonces gana la coincidencia más larga", () => {
    // Dado
    const dic = construirDic([
      { hanzi: "老师", pinyin: "lǎoshī", significado: "profesor" },
      { hanzi: "你", pinyin: "nǐ", significado: "vos" },
      { hanzi: "好", pinyin: "hǎo", significado: "bien" },
    ]);

    // Cuando
    const partes = segmentar("老师你好", dic).map((s) => s.t);
    const sil = silabas("lǎoshī");

    // Entonces
    assert.deepEqual(partes, ["老师", "你", "好"]);
    assert.deepEqual(sil, ["lǎo", "shī"]);
  });

  test("cuando el diccionario de la unidad 1 está cargado, entonces diccionarioHasta lo reutiliza", async () => {
    // Dado
    usarProveedor(async (n) =>
      n === 1
        ? { vocabulario: [{ hanzi: "你", pinyin: "nǐ", significado: "vos" }] }
        : null,
    );

    // Cuando
    const primero = await diccionarioHasta(1);
    const segundo = await diccionarioHasta(1);

    // Entonces
    assert.equal(primero, segundo);
    assert.equal(primero.palabras.has("你"), true);
  });
});
