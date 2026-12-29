import { register } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

register("./cargar-web.mjs", import.meta.url);

const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");
const { JSDOM } = await import("jsdom");
const { iconoDeCategoria, estiloDeCategoria, icono, montarSprite } =
  await import("../web/js/nucleo/iconos.js");
const { crearMascota, escucharRespuestas, elegirMensaje, MENSAJES } =
  await import("../web/js/nucleo/mascota.js");
const { crearBus, emitir } = await import("../web/js/nucleo/eventos.js");
const { dibujarMapa } =
  await import("../web/js/funcionalidades/unidades/mapa.js");
const { htmlModos } =
  await import("../web/js/funcionalidades/caracteres/modos.js");

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dom = new JSDOM("<!doctype html><html><head></head><body></body></html>");
globalThis.document = dom.window.document;

function cargarHojas() {
  for (const archivo of ["styles.css", "estilos/caracteres.css"]) {
    const style = document.createElement("style");
    style.textContent = fs.readFileSync(
      path.join(raiz, "web", archivo),
      "utf8",
    );
    document.head.append(style);
  }
}
cargarHojas();

function estiloDe(elemento) {
  return document.defaultView.getComputedStyle(elemento);
}

function limpiarCuerpo() {
  document.body.replaceChildren();
}

const CATEGORIAS = [
  ["personas", { icono: "familia", fondo: "#FDECEC", tinta: "#9E1228" }],
  ["pronombres", { icono: "pregunta", fondo: "#E7F0FF", tinta: "#1D4E89" }],
  ["verbos", { icono: "correr", fondo: "#E5F6EE", tinta: "#146454" }],
  ["adjetivos", { icono: "arcoiris", fondo: "#FFF4D6", tinta: "#8A5A00" }],
  ["particulas", { icono: "puzzle", fondo: "#F3E8FF", tinta: "#5B2E86" }],
  ["numeros", { icono: "abaco", fondo: "#FDECEC", tinta: "#9E1228" }],
  ["lugares", { icono: "edificio", fondo: "#E5F6EE", tinta: "#146454" }],
  ["objetos", { icono: "remera", fondo: "#FFF1E4", tinta: "#8A4B12" }],
  ["comida", { icono: "arroz", fondo: "#FFF6E4", tinta: "#8A4B12" }],
  ["naturaleza", { icono: "sol", fondo: "#E7F4FF", tinta: "#1D4E89" }],
  ["expresiones", { icono: "globo", fondo: "#F3E8FF", tinta: "#5B2E86" }],
];

describe("Dado el catálogo de categorías", () => {
  for (const [id, esperado] of CATEGORIAS) {
    test(`cuando la categoría es ${id}, entonces el icono y los colores son los de esa categoría`, () => {
      // Dado
      // Cuando
      const estilo = { icono: iconoDeCategoria(id), ...estiloDeCategoria(id) };

      // Entonces
      assert.deepEqual(estilo, esperado);
    });
  }

  test("cuando la categoría no está en el catálogo, entonces cae al icono genérico", () => {
    // Dado
    const id = "colores-que-no-existen";

    // Cuando
    const estilo = { icono: iconoDeCategoria(id), ...estiloDeCategoria(id) };

    // Entonces
    assert.deepEqual(estilo, {
      icono: "categoria",
      fondo: "#F4EFE6",
      tinta: "#1F1A17",
    });
  });
});

const ICONOS_DE_LA_APP = [
  ...new Set([
    ...CATEGORIAS.map(([, estilo]) => estilo.icono),
    "categoria",
    "mapa",
    "practicar",
    "estrella",
    "candado",
    "pagoda",
    "muralla",
    "guerreros",
    "ciudad",
    "aeropuerto",
    "temas",
    "apunte",
    "aprender",
    "curiosidades",
  ]),
];

describe("Dado el sprite montado en el documento", () => {
  for (const nombre of ICONOS_DE_LA_APP) {
    test(`cuando se dibuja el icono ${nombre}, entonces el use apunta a un symbol que existe`, () => {
      // Dado
      limpiarCuerpo();
      montarSprite(document);

      // Cuando
      const svg = icono(nombre);

      // Entonces
      assert.equal(
        svg.querySelector("use").getAttribute("href"),
        "#icono-" + nombre,
      );
      assert.equal(document.getElementById("icono-" + nombre) !== null, true);
    });
  }

  test("cuando se monta dos veces, entonces el sprite queda una sola vez", () => {
    // Dado
    limpiarCuerpo();

    // Cuando
    montarSprite(document);
    montarSprite(document);

    // Entonces
    assert.equal(document.querySelectorAll("#iconos-sprite").length, 1);
  });
});

describe("Dado la barra Temas, Apunte y Aprender", () => {
  const PESTANAS = [
    { nombre: "Temas", href: "#/caracteres", icono: "#icono-temas" },
    { nombre: "Apunte", href: "#/caracteres/apunte", icono: "#icono-apunte" },
    {
      nombre: "Aprender",
      href: "#/caracteres/aprender",
      icono: "#icono-aprender",
    },
  ];

  for (const activa of ["temas", "apunte", "aprender"]) {
    test(`cuando ${activa} está activa, entonces solo esa pestaña queda seleccionada y cada una usa su icono`, () => {
      // Dado
      limpiarCuerpo();
      montarSprite(document);
      const cont = document.createElement("div");
      cont.innerHTML = htmlModos(activa);
      document.body.append(cont);

      // Cuando
      const pestanas = [...cont.querySelectorAll(".seg-btn")].map((b) => ({
        nombre: b.getAttribute("aria-label"),
        href: b.getAttribute("href"),
        seleccionado: b.getAttribute("aria-selected"),
        icono: b.querySelector("use").getAttribute("href"),
        symbol:
          document.getElementById(
            b.querySelector("use").getAttribute("href").slice(1),
          ) !== null,
      }));

      // Entonces
      assert.deepEqual(
        pestanas,
        PESTANAS.map((p) => ({
          ...p,
          seleccionado: p.nombre.toLowerCase() === activa ? "true" : "false",
          symbol: true,
        })),
      );
    });
  }

  test("cuando se mide un segmento, entonces el alto mínimo es 44 px", () => {
    // Dado
    const cont = document.createElement("div");
    cont.innerHTML = htmlModos("temas");
    document.body.append(cont);
    const segmento = cont.querySelector(".seg-btn");

    // Cuando
    const alto = estiloDe(segmento).minHeight;

    // Entonces
    assert.equal(alto, "44px");
  });

  test("cuando el segmento está activo, entonces la pastilla no tiene sombra", (t) => {
    // Dado
    document.documentElement.classList.add("aprendizaje");
    t.after(() => document.documentElement.classList.remove("aprendizaje"));
    const cont = document.createElement("div");
    cont.innerHTML = htmlModos("temas");
    document.body.append(cont);
    const activo = cont.querySelector(".seg-btn.on");

    // Cuando
    const sombra = estiloDe(activo).boxShadow;

    // Entonces
    assert.equal(sombra, "none");
  });
});

const MENSAJES_POR_AZAR = [
  { animo: "festeja", azar: 0, mensaje: "¡Bien ahí!" },
  { animo: "festeja", azar: 0.999, mensaje: "¡Qué groso!" },
  { animo: "consuela", azar: 0, mensaje: "Tranqui, la próxima sale" },
  { animo: "consuela", azar: 0.999, mensaje: "No pasa nada, seguí" },
  { animo: "quieto", azar: 0, mensaje: MENSAJES.quieto[0] },
];

describe("Dado los mensajes de un ánimo", () => {
  for (const caso of MENSAJES_POR_AZAR) {
    test(`cuando el ánimo es ${caso.animo} y el azar da ${caso.azar}, entonces el mensaje es el de esa posición`, () => {
      // Dado
      const azar = () => caso.azar;

      // Cuando
      const mensaje = elegirMensaje(caso.animo, azar);

      // Entonces
      assert.equal(mensaje, caso.mensaje);
    });
  }

  test("cuando el panda está quieto, entonces el mensaje es el de seguir", () => {
    // Dado
    // Cuando
    const mensaje = MENSAJES.quieto[0];

    // Entonces
    assert.equal(mensaje, "¡加油!\nSeguí así");
  });
});

describe("Dado un panda enganchado al bus de respuestas", () => {
  function pandaEscuchando() {
    const mascota = crearMascota({ animo: "quieto", compacta: true });
    const bus = crearBus();
    const soltar = escucharRespuestas(bus, mascota, () => 0);
    return { mascota, bus, soltar };
  }

  test("cuando el bus avisa un acierto, entonces festeja con el mensaje que elige el azar", () => {
    // Dado
    const { mascota, bus, soltar } = pandaEscuchando();

    // Cuando
    emitir(bus, "respuesta-registrada", { acierto: true });

    // Entonces
    assert.equal(mascota.elemento.dataset.animo, "festeja");
    assert.equal(mascota.elemento.querySelector(".globo").hidden, false);
    assert.equal(
      mascota.elemento.querySelector(".globo").textContent,
      "¡Bien ahí!",
    );
    soltar();
  });

  test("cuando el bus avisa un error, entonces consuela con el mensaje que elige el azar", () => {
    // Dado
    const { mascota, bus, soltar } = pandaEscuchando();

    // Cuando
    emitir(bus, "respuesta-registrada", { acierto: false });

    // Entonces
    assert.equal(mascota.elemento.dataset.animo, "consuela");
    assert.equal(
      mascota.elemento.querySelector(".globo").textContent,
      "Tranqui, la próxima sale",
    );
    soltar();
  });

  test("cuando se suelta la escucha, entonces un aviso nuevo no cambia el ánimo", () => {
    // Dado
    const { mascota, bus, soltar } = pandaEscuchando();
    emitir(bus, "respuesta-registrada", { acierto: true });
    soltar();

    // Cuando
    emitir(bus, "respuesta-registrada", { acierto: false });

    // Entonces
    assert.equal(mascota.elemento.dataset.animo, "festeja");
    assert.equal(
      mascota.elemento.querySelector(".globo").textContent,
      "¡Bien ahí!",
    );
  });
});

const REACCIONES = [
  { animo: "festeja", animacion: "mascota-festeja .25s ease" },
  { animo: "consuela", animacion: "mascota-consuela .25s ease" },
];

describe("Dado un panda que reacciona a la respuesta", () => {
  for (const caso of REACCIONES) {
    test(`cuando el ánimo pasa a ${caso.animo}, entonces marca la reacción y la animación calculada dura 0,25 s`, () => {
      // Dado
      const mascota = crearMascota({ animo: "quieto" });
      document.body.append(mascota.elemento);

      // Cuando
      mascota.reaccionar(caso.animo, "aviso");
      const animacion = estiloDe(mascota.elemento).animation;

      // Entonces
      assert.equal(mascota.elemento.classList.contains("reaccion"), true);
      assert.equal(mascota.elemento.dataset.animo, caso.animo);
      assert.equal(
        mascota.elemento.querySelector(".globo").textContent,
        "aviso",
      );
      assert.equal(animacion, caso.animacion);
      mascota.elemento.remove();
    });
  }
});

function modeloDeMapa() {
  return {
    resumen: { pct: 25, hechas: 1, total: 4 },
    paradas: [
      {
        unidad: 1,
        lugar: "Beijing",
        hito: "pagoda",
        zh: "北京",
        tituloLibro: "Hola",
        abierta: true,
        aprobada: false,
        examenAprobado: false,
        integrador: null,
      },
      {
        unidad: 2,
        lugar: "La Gran Muralla",
        hito: "muralla",
        zh: "长城",
        tituloLibro: "Nombres",
        abierta: false,
        aprobada: false,
        examenAprobado: false,
        integrador: { k: 2, aprobado: false },
      },
    ],
    nodos: [
      {
        unidad: 1,
        numero: 1,
        titulo: "Saludar",
        estado: "completado",
        estrellas: 3,
      },
      { unidad: 1, numero: 2, titulo: "Aula", estado: "actual", estrellas: 0 },
      {
        unidad: 2,
        numero: 1,
        titulo: "Nombre",
        estado: "bloqueado",
        estrellas: 0,
      },
    ],
    panda: {
      tipo: "nodo",
      unidad: 1,
      leccion: 2,
      mensaje: "¡Dale, esta es la tuya!",
    },
  };
}

function accionesDeMapa(tocados) {
  return {
    alNodo(nodo) {
      tocados.push(nodo.estado);
    },
    alUnidad() {},
    alExamenUnidad() {},
    alIntegrador() {},
  };
}

function dibujar() {
  limpiarCuerpo();
  const cont = document.createElement("div");
  document.body.append(cont);
  const tocados = [];
  dibujarMapa(cont, modeloDeMapa(), accionesDeMapa(tocados));
  return { cont, tocados };
}

describe("Dado el mapa con una lección hecha, la actual y una bloqueada", () => {
  test("cuando se dibuja, entonces los nodos salen en ese orden y se anuncian con su estado", () => {
    // Dado
    // Cuando
    const { cont } = dibujar();
    const anuncios = [...cont.querySelectorAll(".nodo")].map((n) => ({
      clase: n.className,
      etiqueta: n.getAttribute("aria-label"),
      deshabilitado: n.getAttribute("aria-disabled"),
    }));

    // Entonces
    assert.deepEqual(anuncios, [
      {
        clase: "nodo completado",
        etiqueta: "Unidad 1, lección 1, Saludar, completada, 3 de 3 estrellas",
        deshabilitado: null,
      },
      {
        clase: "nodo actual",
        etiqueta: "Unidad 1, lección 2, Aula, la de ahora",
        deshabilitado: null,
      },
      {
        clase: "nodo bloqueado",
        etiqueta: "Unidad 2, lección 1, Nombre, bloqueada",
        deshabilitado: "true",
      },
    ]);
  });

  test("cuando la lección está completada, entonces muestra sus estrellas llenas y las otras ninguna", () => {
    // Dado
    // Cuando
    const { cont } = dibujar();
    const llenas = [...cont.querySelectorAll(".tramo")].map(
      (tramo) => tramo.querySelectorAll(".estrella.llena").length,
    );

    // Entonces
    assert.deepEqual(llenas, [3, 0, 0]);
  });

  test("cuando el panda apunta a la lección actual, entonces saluda ahí con ese mensaje", () => {
    // Dado
    // Cuando
    const { cont } = dibujar();
    const tramo = cont.querySelector(
      '.tramo[data-unidad="1"][data-leccion="2"]',
    );

    // Entonces
    assert.equal(tramo.querySelector(".mascota").dataset.animo, "saluda");
    assert.equal(tramo.querySelector(".globo").hidden, false);
    assert.equal(
      tramo.querySelector(".globo").textContent,
      "¡Dale, esta es la tuya!",
    );
  });

  test("cuando se lee la parada, entonces se ve el lugar y no hay XP, racha ni monedas", () => {
    // Dado
    // Cuando
    const { cont } = dibujar();
    const texto = cont.textContent.toLowerCase();
    const prohibidas = ["xp", "racha", "moneda"].filter((palabra) =>
      texto.includes(palabra),
    );

    // Entonces
    assert.equal(
      cont.querySelector(".parada-lugar").textContent,
      "北京 · Beijing",
    );
    assert.deepEqual(prohibidas, []);
  });

  test("cuando se toca un nodo bloqueado, entonces el mapa avisa ese estado", () => {
    // Dado
    const { cont, tocados } = dibujar();
    const bloqueado = cont.querySelector(".nodo.bloqueado");

    // Cuando
    bloqueado.click();

    // Entonces
    assert.deepEqual(tocados, ["bloqueado"]);
  });
});

const MOVIMIENTO = [
  {
    reducido: false,
    behavior: "smooth",
    detalle: "el movimiento está permitido",
  },
  {
    reducido: true,
    behavior: "auto",
    detalle: "la persona pidió menos movimiento",
  },
];

describe("Dado el botón para ir a la lección actual", () => {
  for (const caso of MOVIMIENTO) {
    test(`cuando ${caso.detalle}, entonces el scroll usa behavior ${caso.behavior}`, (t) => {
      // Dado
      const llamadas = [];
      const proto = document.defaultView.Element.prototype;
      const scrollPrevio = proto.scrollIntoView;
      const matchPrevio = globalThis.matchMedia;
      proto.scrollIntoView = function (opciones) {
        llamadas.push(opciones);
      };
      globalThis.matchMedia = (consulta) => ({
        matches: caso.reducido && String(consulta).includes("reduce"),
        media: consulta,
      });
      t.after(() => {
        proto.scrollIntoView = scrollPrevio;
        globalThis.matchMedia = matchPrevio;
      });
      const { cont } = dibujar();

      // Cuando
      cont.querySelector(".btn.sec.chico").click();

      // Entonces
      assert.deepEqual(llamadas, [
        { behavior: caso.behavior, block: "center" },
      ]);
    });
  }
});

describe("Dado el mapa cuando el próximo paso es un examen", () => {
  test("cuando el panda señala el examen de la unidad, entonces esa pastilla queda como paso actual", () => {
    // Dado
    limpiarCuerpo();
    const cont = document.createElement("div");
    document.body.append(cont);
    const modelo = modeloDeMapa();
    modelo.nodos[1].estado = "completado";
    modelo.panda = {
      tipo: "examen",
      unidad: 1,
      mensaje: "Aprobá el examen y seguimos.",
    };

    // Cuando
    dibujarMapa(cont, modelo, accionesDeMapa([]));

    // Entonces
    assert.equal(
      cont.querySelector("#examen-unidad-1").getAttribute("aria-current"),
      "step",
    );
    assert.equal(cont.querySelector(".btn.sec.chico") !== null, true);
    assert.equal(cont.querySelector("#unidad-1 .mascota") !== null, true);
  });

  test("cuando el panda señala el integrador, entonces esa pastilla queda como paso actual", () => {
    // Dado
    limpiarCuerpo();
    const cont = document.createElement("div");
    document.body.append(cont);
    const modelo = modeloDeMapa();
    modelo.paradas[1].abierta = true;
    modelo.panda = {
      tipo: "integrador",
      unidad: 2,
      k: 2,
      mensaje: "Aprobá el integrador y seguimos.",
    };

    // Cuando
    dibujarMapa(cont, modelo, accionesDeMapa([]));

    // Entonces
    assert.equal(
      cont.querySelector("#integrador-2").getAttribute("aria-current"),
      "step",
    );
    assert.equal(cont.querySelector("#unidad-2 .mascota") !== null, true);
  });
});
