import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const { JSDOM } = await import("jsdom");
const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "https://chinito.test/#/curiosidades",
});
const w = dom.window;
globalThis.window = w;
globalThis.document = w.document;
globalThis.HTMLElement = w.HTMLElement;
globalThis.Event = w.Event;
globalThis.Node = w.Node;

const { curiosidades } =
  await import("../web/js/funcionalidades/curiosidades/index.js");
const { armarLista, montarLista } =
  await import("../web/js/funcionalidades/curiosidades/lista.js");
const { armarDetalle, montarDetalle } =
  await import("../web/js/funcionalidades/curiosidades/detalle.js");
const { traerCuriosidades } =
  await import("../web/js/funcionalidades/curiosidades/repositorio.js");
const { coincidir } =
  await import("../web/js/funcionalidades/curiosidades/rutas.js");
const { bloquesDe, formatearFecha, vistaDeFuente } =
  await import("../web/js/funcionalidades/curiosidades/texto.js");
const { categoriasDe, filtrarCuriosidades, hayFiltros } =
  await import("../web/js/funcionalidades/curiosidades/filtros.js");
const { montarSprite } = await import("../web/js/nucleo/iconos.js");

function pildora(extra = {}) {
  return {
    id: "2026-10-29-sai-weng",
    fecha: "2026-10-29",
    categoria: "historia",
    titulo: "El caballo",
    emoji: "🐎",
    cuerpo: "Un párrafo.",
    imagen: null,
    imagen_url: null,
    fuentes: [],
    ...extra,
  };
}

function responder(cuerpo, status = 200) {
  globalThis.fetch = async () =>
    new Response(JSON.stringify(cuerpo), {
      status,
      headers: { "Content-Type": "application/json" },
    });
}

const RUTAS = [
  { path: "/curiosidades", resultado: { vista: "lista" } },
  {
    path: "/curiosidades/2026-10-29-sai-weng",
    resultado: { vista: "detalle", id: "2026-10-29-sai-weng" },
  },
  { path: "/curiosidades/2026-10-29-sai-weng/extra", resultado: null },
  { path: "/curiosidades/NO", resultado: null },
  { path: "/videos", resultado: null },
];

const FECHAS = [
  { iso: "2026-10-29", texto: "29 de octubre de 2026" },
  { iso: "2024-02-09", texto: "9 de febrero de 2024" },
  { iso: "2026-13-01", texto: "2026-13-01" },
  { iso: "", texto: "" },
  { iso: "hola", texto: "hola" },
];

describe("Dado las rutas de Curiosidades", () => {
  for (const caso of RUTAS) {
    test(`cuando el path es ${caso.path}, entonces coincidir devuelve ${JSON.stringify(caso.resultado)}`, () => {
      // Dado
      const path = caso.path;

      // Cuando
      const resultado = coincidir(path);

      // Entonces
      assert.deepEqual(resultado, caso.resultado);
    });
  }

  test("cuando la funcionalidad está registrada en el objeto, entonces el id es curiosidades y va al menú", () => {
    // Dado
    const feature = curiosidades;

    // Cuando
    const datos = {
      id: feature.id,
      titulo: feature.titulo,
      enMenu: feature.enMenu,
      lista: feature.coincidir("/curiosidades"),
    };

    // Entonces
    assert.deepEqual(datos, {
      id: "curiosidades",
      titulo: "Curiosidades",
      enMenu: true,
      lista: { vista: "lista" },
    });
  });
});

describe("Dado el texto de una píldora", () => {
  for (const caso of FECHAS) {
    test(`cuando la fecha es ${JSON.stringify(caso.iso)}, entonces se lee «${caso.texto}»`, () => {
      // Dado
      const iso = caso.iso;

      // Cuando
      const texto = formatearFecha(iso);

      // Entonces
      assert.equal(texto, caso.texto);
    });
  }

  test("cuando el cuerpo tiene párrafos, negrita, cursiva y una lista, entonces los bloques salen en ese orden", () => {
    // Dado
    const cuerpo = "Linea **uno**\nlinea *dos*\r\n\r\n- item\n- **otro**";

    // Cuando
    const bloques = bloquesDe(cuerpo);

    // Entonces
    assert.deepEqual(bloques, [
      {
        tipo: "parrafo",
        lineas: [
          [
            { tipo: "texto", texto: "Linea " },
            { tipo: "fuerte", texto: "uno" },
          ],
          [
            { tipo: "texto", texto: "linea " },
            { tipo: "enfasis", texto: "dos" },
          ],
        ],
      },
      {
        tipo: "lista",
        items: [
          [{ tipo: "texto", texto: "item" }],
          [{ tipo: "fuerte", texto: "otro" }],
        ],
      },
    ]);
  });

  test("cuando el cuerpo está vacío o la marca no cierra, entonces no inventa bloques ni se come el asterisco", () => {
    // Dado
    const abierto = bloquesDe("**sin cierre");

    // Cuando
    const vacio = bloquesDe("  ");
    const nulo = bloquesDe(null);

    // Entonces
    assert.deepEqual(vacio, []);
    assert.deepEqual(nulo, []);
    assert.deepEqual(abierto, [
      {
        tipo: "parrafo",
        lineas: [[{ tipo: "texto", texto: "**sin cierre" }]],
      },
    ]);
  });

  const fuentes = [
    {
      fuente: " https://ejemplo.test/a ",
      vista: {
        texto: "https://ejemplo.test/a",
        href: "https://ejemplo.test/a",
      },
    },
    {
      fuente: { titulo: " Libro ", url: "https://ejemplo.test/b" },
      vista: { texto: "Libro", href: "https://ejemplo.test/b" },
    },
    {
      fuente: { titulo: "Huainanzi" },
      vista: { texto: "Huainanzi", href: null },
    },
    {
      fuente: { titulo: "", url: "javascript:alert(1)" },
      vista: null,
    },
    { fuente: "Huainanzi", vista: { texto: "Huainanzi", href: null } },
    {
      fuente: { url: "https://ejemplo.test/c" },
      vista: {
        texto: "https://ejemplo.test/c",
        href: "https://ejemplo.test/c",
      },
    },
    { fuente: "  ", vista: null },
    { fuente: ["no"], vista: null },
  ];
  for (const caso of fuentes) {
    test(`cuando la fuente es ${JSON.stringify(caso.fuente)}, entonces la vista es ${JSON.stringify(caso.vista)}`, () => {
      // Dado
      const fuente = caso.fuente;

      // Cuando
      const vista = vistaDeFuente(fuente);

      // Entonces
      assert.deepEqual(vista, caso.vista);
    });
  }
});

describe("Dado el filtro por categoría", () => {
  test("cuando hay categorías repetidas y en blanco, entonces quedan únicas y ordenadas", () => {
    // Dado
    const items = [
      { categoria: "historia" },
      { categoria: "costumbres" },
      { categoria: " historia " },
      { categoria: " " },
      { categoria: "" },
    ];

    // Cuando
    const categorias = categoriasDe(items);

    // Entonces
    assert.deepEqual(categorias, ["costumbres", "historia"]);
    assert.equal(hayFiltros(categorias), true);
    assert.equal(hayFiltros(["historia"]), false);
  });

  test("cuando la categoría es todas o una concreta, entonces la lista se filtra", () => {
    // Dado
    const items = [
      pildora({ id: "a", categoria: "historia" }),
      pildora({ id: "b", categoria: "costumbres" }),
    ];

    // Cuando
    const todas = filtrarCuriosidades(items, "todas");
    const una = filtrarCuriosidades(items, "costumbres");
    const sinElegir = filtrarCuriosidades(items, "");

    // Entonces
    assert.equal(todas.length, 2);
    assert.equal(sinElegir.length, 2);
    assert.deepEqual(
      una.map((item) => item.id),
      ["b"],
    );
  });
});

describe("Dado la grilla de curiosidades", () => {
  test("cuando hay dos categorías, entonces se ven las tarjetas, la fecha y los chips", () => {
    // Dado
    const items = [
      pildora(),
      pildora({
        id: "2026-11-01-te",
        fecha: "2026-11-01",
        categoria: "costumbres",
        titulo: "El té",
        emoji: "",
        imagen_url: "/curiosidades/imagenes/te.jpg",
      }),
    ];
    const cont = document.createElement("div");

    // Cuando
    cont.append(
      armarLista(items, { categoria: "todas", alFiltrar() {}, fallo: false }),
    );
    const tarjetaImagen = cont.querySelector("img");
    tarjetaImagen.dispatchEvent(new w.Event("error"));

    // Entonces
    assert.equal(cont.querySelector("h2").textContent, "Curiosidades");
    assert.equal(
      cont
        .querySelector(".muted")
        .textContent.includes("Contenido generado con IA"),
      true,
    );
    assert.deepEqual(
      [...cont.querySelectorAll(".curiosidad-filtro")].map(
        (b) => b.textContent,
      ),
      ["Todas", "costumbres", "historia"],
    );
    assert.equal(
      cont.querySelector(".curiosidad-filtro").getAttribute("aria-pressed"),
      "true",
    );
    assert.equal(
      cont.querySelector(".curiosidad-card").getAttribute("href"),
      "#/curiosidades/2026-10-29-sai-weng",
    );
    assert.equal(
      cont.querySelector("time").getAttribute("datetime"),
      "2026-10-29",
    );
    assert.equal(
      cont.querySelector("time").textContent,
      "29 de octubre de 2026",
    );
    assert.equal(cont.querySelector("h3").textContent, "El caballo");
    assert.equal(cont.querySelector(".curiosidad-emoji").textContent, "🐎");
    assert.equal(cont.querySelector("img"), null);
  });

  test("cuando se toca una categoría y después Todas, entonces la grilla muestra esa categoría y luego las dos", () => {
    // Dado
    const items = [
      pildora(),
      pildora({
        id: "2026-11-01-te",
        categoria: "costumbres",
        titulo: "El té",
      }),
    ];
    const cont = document.createElement("div");
    let categoria = "todas";
    const pintar = () => {
      cont.replaceChildren(
        armarLista(items, {
          categoria,
          fallo: false,
          alFiltrar(siguiente) {
            categoria = siguiente;
            pintar();
          },
        }),
      );
    };
    pintar();

    // Cuando
    const ajustes = cont.querySelector("details");
    const cerrado = !ajustes.open;
    ajustes.querySelector("summary").click();
    const abierto = ajustes.open;
    [...cont.querySelectorAll("button")]
      .find((b) => b.textContent === "historia")
      .click();
    const seleccion = cont.querySelector("summary").textContent;
    cont.querySelector("summary").click();
    const soloHistoria = [...cont.querySelectorAll("h3")].map(
      (n) => n.textContent,
    );
    const historiaPresionada = [...cont.querySelectorAll("button")].map((b) =>
      b.getAttribute("aria-pressed"),
    );
    [...cont.querySelectorAll("button")]
      .find((b) => b.textContent === "Todas")
      .click();

    // Entonces
    assert.equal(cerrado, true);
    assert.equal(abierto, true);
    assert.equal(seleccion, "Categoría · historia");
    assert.equal(
      cont.querySelector("summary").textContent,
      "Categoría · Todas",
    );
    assert.deepEqual(soloHistoria, ["El caballo"]);
    assert.deepEqual(historiaPresionada, ["false", "false", "true"]);
    assert.equal(cont.querySelectorAll("h3").length, 2);
  });

  test("cuando hay una sola categoría o ninguna, entonces no hay chips", () => {
    // Dado
    const una = document.createElement("div");
    const ninguna = document.createElement("div");

    // Cuando
    una.append(
      armarLista([pildora()], {
        categoria: "todas",
        alFiltrar() {},
        fallo: false,
      }),
    );
    ninguna.append(
      armarLista([], { categoria: "todas", alFiltrar() {}, fallo: false }),
    );

    // Entonces
    assert.equal(una.querySelector(".curiosidades-filtros"), null);
    assert.equal(ninguna.querySelector(".curiosidades-filtros"), null);
    assert.equal(
      ninguna.querySelector(".vacio").textContent,
      "Todavía no hay curiosidades.",
    );
  });

  test("cuando el filtro no deja píldoras o la carga falló, entonces el mensaje lo dice", () => {
    // Dado
    const filtro = document.createElement("div");
    const caido = document.createElement("div");

    // Cuando
    filtro.append(
      armarLista([pildora()], {
        categoria: "costumbres",
        alFiltrar() {},
        fallo: false,
      }),
    );
    caido.append(
      armarLista([], { categoria: "todas", alFiltrar() {}, fallo: true }),
    );

    // Entonces
    assert.equal(
      filtro.querySelector(".vacio").textContent,
      "No hay píldoras en esta categoría.",
    );
    assert.equal(
      caido.querySelector(".vacio").textContent.includes("No pude traer"),
      true,
    );
  });

  test("cuando la API trae píldoras, entonces montarLista las pinta", async () => {
    // Dado
    responder({ curiosidades: [pildora()] });
    const cont = document.createElement("div");

    // Cuando
    await montarLista(cont, { vigente: () => true });

    // Entonces
    assert.equal(cont.querySelector("h3").textContent, "El caballo");
  });

  test("cuando se toca un chip de la lista cargada, entonces queda solo esa categoría", async () => {
    // Dado
    responder({
      curiosidades: [
        pildora(),
        pildora({
          id: "2026-11-01-te",
          categoria: "costumbres",
          titulo: "El té",
        }),
      ],
    });
    const cont = document.createElement("div");
    await montarLista(cont, { vigente: () => true });

    // Cuando
    [...cont.querySelectorAll("button")]
      .find((b) => b.textContent === "historia")
      .click();

    // Entonces
    assert.deepEqual(
      [...cont.querySelectorAll("h3")].map((n) => n.textContent),
      ["El caballo"],
    );
  });

  test("cuando la API falla, entonces montarLista avisa", async () => {
    // Dado
    responder({}, 500);
    const cont = document.createElement("div");

    // Cuando
    await montarLista(cont, { vigente: () => true });

    // Entonces
    assert.equal(
      cont.querySelector(".vacio").textContent.includes("No pude traer"),
      true,
    );
  });

  test("cuando se desmonta antes de que llegue la lista, entonces no pinta las tarjetas", async () => {
    // Dado
    let soltar;
    globalThis.fetch = () =>
      new Promise((resolver) => {
        soltar = resolver;
      });
    const cont = document.createElement("div");
    const promesa = curiosidades.montar(cont, { vista: "lista" });
    curiosidades.desmontar();

    // Cuando
    soltar(
      new Response(JSON.stringify({ curiosidades: [pildora()] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    await promesa;

    // Entonces
    assert.equal(cont.querySelector(".curiosidad-card"), null);
    assert.equal(cont.textContent.includes("Cargando curiosidades"), true);
  });
});

describe("Dado el detalle de una píldora", () => {
  test("cuando el cuerpo trae marcas y las fuentes son mixtas, entonces se leen párrafos, lista y solo los links http", () => {
    // Dado
    montarSprite(document);
    const item = pildora({
      cuerpo:
        "Linea **uno**\nlinea *dos*\n\n- item\n- otro\n\n<script>alert(1)</script>",
      fuentes: [
        { titulo: "Libro", url: "https://ejemplo.test/b" },
        { titulo: "Huainanzi" },
        "https://ejemplo.test/a",
        "javascript:alert(1)",
      ],
    });
    const cont = document.createElement("div");

    // Cuando
    cont.append(armarDetalle(item));

    // Entonces
    assert.equal(cont.querySelector("script"), null);
    assert.equal(cont.querySelector("strong").textContent, "uno");
    assert.equal(cont.querySelector("em").textContent, "dos");
    assert.equal(cont.querySelector("br") !== null, true);
    assert.equal(cont.querySelectorAll(".curiosidad-prosa li").length, 2);
    assert.equal(cont.querySelectorAll(".curiosidad-fuentes li").length, 4);
    assert.deepEqual(
      [...cont.querySelectorAll(".curiosidad-fuentes a")].map((a) => ({
        href: a.getAttribute("href"),
        rel: a.getAttribute("rel"),
        target: a.getAttribute("target"),
      })),
      [
        {
          href: "https://ejemplo.test/b",
          rel: "noopener noreferrer",
          target: "_blank",
        },
        {
          href: "https://ejemplo.test/a",
          rel: "noopener noreferrer",
          target: "_blank",
        },
      ],
    );
    assert.equal(
      cont
        .querySelector(".curiosidad-fuentes")
        .textContent.includes("javascript:alert(1)"),
      true,
    );
    assert.equal(
      cont
        .querySelector(".curiosidad-fuentes")
        .textContent.includes("Huainanzi"),
      true,
    );
    assert.equal(cont.querySelector("h2").textContent, "🐎 El caballo");
    assert.equal(
      cont.querySelector(".volver").getAttribute("aria-label"),
      "Volver a curiosidades",
    );
    assert.equal(
      cont.querySelector(".volver").getAttribute("title"),
      "Volver a curiosidades",
    );
    assert.equal(
      cont.querySelector(".volver use").getAttribute("href"),
      "#icono-curiosidades",
    );
    assert.equal(
      cont.querySelector(".curiosidad-ia").textContent,
      "Contenido generado con IA.",
    );
    assert.equal(cont.textContent.includes("<script>"), true);
  });

  test("cuando no hay emoji ni fuentes, entonces el título queda solo y no hay bloque de fuentes", () => {
    // Dado
    const item = pildora({
      emoji: "",
      imagen_url: "/curiosidades/imagenes/a.jpg",
      fuentes: "no",
    });
    const cont = document.createElement("div");

    // Cuando
    cont.append(armarDetalle(item));

    // Entonces
    assert.equal(cont.querySelector("h2").textContent, "El caballo");
    assert.equal(cont.querySelector(".curiosidad-fuentes"), null);
    assert.equal(
      cont.querySelector("img").getAttribute("src"),
      "/curiosidades/imagenes/a.jpg",
    );
    assert.equal(cont.querySelector("img").getAttribute("alt"), "");
  });

  test("cuando el id está en la lista, entonces montarDetalle muestra esa píldora", async () => {
    // Dado
    responder({ curiosidades: [pildora({ titulo: "En detalle" })] });
    const cont = document.createElement("div");

    // Cuando
    await montarDetalle(cont, {
      id: "2026-10-29-sai-weng",
      vigente: () => true,
    });

    // Entonces
    assert.equal(cont.querySelector("h2").textContent, "🐎 En detalle");
  });

  test("cuando el id no está, entonces avisa que no la encontró", async () => {
    // Dado
    responder({ curiosidades: [] });
    const cont = document.createElement("div");

    // Cuando
    await montarDetalle(cont, { id: "no-esta", vigente: () => true });

    // Entonces
    assert.equal(
      cont.querySelector(".vacio").textContent,
      "No encontré esa píldora.",
    );
    assert.equal(
      cont.querySelector(".volver").getAttribute("href"),
      "#/curiosidades",
    );
  });

  test("cuando la API falla, entonces el detalle avisa y no inventa la píldora", async () => {
    // Dado
    responder({}, 500);
    const cont = document.createElement("div");

    // Cuando
    await montarDetalle(cont, {
      id: "2026-10-29-sai-weng",
      vigente: () => true,
    });

    // Entonces
    assert.equal(
      cont.querySelector(".vacio").textContent.includes("No pude traer"),
      true,
    );
  });

  test("cuando se desmonta antes de la respuesta, entonces sigue el texto de carga", async () => {
    // Dado
    let soltar;
    globalThis.fetch = () =>
      new Promise((resolver) => {
        soltar = resolver;
      });
    const cont = document.createElement("div");
    const promesa = curiosidades.montar(cont, {
      vista: "detalle",
      id: "2026-10-29-sai-weng",
    });
    curiosidades.desmontar();

    // Cuando
    soltar(
      new Response(JSON.stringify({ curiosidades: [pildora()] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    await promesa;

    // Entonces
    assert.equal(cont.textContent.includes("Cargando la píldora"), true);
    assert.equal(cont.querySelector("h2"), null);
  });
});

describe("Dado el repositorio de curiosidades", () => {
  test("cuando la respuesta trae el array, entonces lo devuelve", async () => {
    // Dado
    responder({ curiosidades: [pildora()] });

    // Cuando
    const items = await traerCuriosidades();

    // Entonces
    assert.equal(items[0].titulo, "El caballo");
  });

  test("cuando la respuesta no trae el array, entonces devuelve una lista vacía", async () => {
    // Dado
    responder({ otra: true });

    // Cuando
    const items = await traerCuriosidades();

    // Entonces
    assert.deepEqual(items, []);
  });

  test("cuando el servidor responde 500, entonces rechaza", async () => {
    // Dado
    responder({}, 500);

    // Cuando
    const error = await traerCuriosidades().then(
      () => null,
      (e) => e.message,
    );

    // Entonces
    assert.equal(error, "HTTP 500");
  });
});
