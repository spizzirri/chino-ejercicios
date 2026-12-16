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
const { traerEjercicios, traerTemas, traerUnidad } =
  await import("../web/js/api.js");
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
    const soltar = montarCategorias(cont, {
      datos: { categorias: [], caracteres: [] },
    });
    soltar();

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

  test("cuando la categoría no tiene hanzi y tiene un solo carácter, entonces la cuenta es singular", () => {
    // Dado
    const cont = document.createElement("div");
    const datos = {
      categorias: [{ id: "nueva", nombre: "Nueva" }],
      caracteres: [{ categoria: "nueva" }],
    };

    // Cuando
    const soltar = montarCategorias(cont, { datos });
    soltar();
    const tarjeta = cont.querySelector(".cat-card");

    // Entonces
    assert.equal(tarjeta.getAttribute("aria-label"), "Nueva, 1 caracteres");
    assert.equal(
      tarjeta.querySelector(".cat-cuenta").textContent,
      "1 carácter",
    );
    assert.equal(tarjeta.querySelector(".cat-zh").textContent, "");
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

  test("cuando el banco pasa de una página, entonces junta los lotes hasta el total", async () => {
    // Dado
    const pedidos = [];
    globalThis.fetch = async (url) => {
      pedidos.push(String(url));
      const offset = Number(
        new URL(url, "https://x").searchParams.get("offset"),
      );
      const ejercicios =
        offset === 0
          ? Array.from({ length: 500 }, (_, i) => ({ id: "e" + i }))
          : [{ id: "ultimo" }];
      return new Response(JSON.stringify({ ejercicios, total: 501 }), {
        status: 200,
      });
    };

    // Cuando
    const lista = await traerEjercicios({
      tema: "saludos",
      tipo: "opcion_multiple",
      unidad_hasta: 2,
    });

    // Entonces
    assert.equal(lista.length, 501);
    assert.equal(lista[500].id, "ultimo");
    assert.equal(pedidos.length, 2);
    assert.equal(pedidos[0].includes("tema=saludos"), true);
    assert.equal(pedidos[0].includes("tipo=opcion_multiple"), true);
    assert.equal(pedidos[0].includes("unidad_hasta=2"), true);
  });

  test("cuando la API no manda temas, entonces la lista queda vacía", async () => {
    // Dado
    globalThis.fetch = async () =>
      new Response(JSON.stringify({}), { status: 200 });

    // Cuando
    const temas = await traerTemas();

    // Entonces
    assert.deepEqual(temas, []);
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

  test("cuando se piden los temas, entonces devuelve la lista de la API", async () => {
    // Dado
    globalThis.fetch = async () =>
      new Response(
        JSON.stringify({ temas: [{ tema: "saludos", cantidad: 2 }] }),
        {
          status: 200,
        },
      );

    // Cuando
    const temas = await traerTemas();

    // Entonces
    assert.deepEqual(temas, [{ tema: "saludos", cantidad: 2 }]);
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

  test("cuando falta una unidad del rango, entonces no reutiliza el diccionario", async () => {
    // Dado
    usarProveedor(async (n) =>
      n === 1
        ? { vocabulario: [{ hanzi: "你", pinyin: "nǐ", significado: "vos" }] }
        : null,
    );

    // Cuando
    const primero = await diccionarioHasta(2);
    const segundo = await diccionarioHasta(2);

    // Entonces
    assert.equal(primero === segundo, false);
    assert.equal(primero.palabras.has("你"), true);
    assert.equal(segundo.palabras.has("你"), true);
  });
});

describe("Dado un texto con letras y un carácter suelto", () => {
  test("cuando se segmenta, entonces las letras van aparte y el carácter sin ficha no tiene pinyin", () => {
    // Dado
    const dic = construirDic([
      { hanzi: "你", pinyin: "nǐ", significado: "vos" },
    ]);

    // Cuando
    const partes = segmentar("ab你水", dic);

    // Entonces
    assert.deepEqual(
      partes.map((p) => ({
        t: p.t,
        han: p.han,
        pinyin: p.entrada && p.entrada.pinyin,
      })),
      [
        { t: "ab", han: false, pinyin: null },
        { t: "你", han: true, pinyin: "nǐ" },
        { t: "水", han: true, pinyin: null },
      ],
    );
  });
});
