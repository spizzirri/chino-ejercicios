import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const { JSDOM } = await import("jsdom");
const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "https://chinito.test/#/videos",
});
const w = dom.window;
globalThis.window = w;
globalThis.document = w.document;
globalThis.localStorage = w.localStorage;
globalThis.CustomEvent = w.CustomEvent;
globalThis.Event = w.Event;
globalThis.HTMLElement = w.HTMLElement;
w.scrollTo = () => {};
globalThis.fetch = async () =>
  new Response("{}", {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });

const { leer, registrar, visto } =
  await import("../web/js/funcionalidades/videos/sesion.js");
const { montarLista } =
  await import("../web/js/funcionalidades/videos/lista.js");
const { montarReproductor } =
  await import("../web/js/funcionalidades/videos/reproductor.js");
const { montarEjercicios } =
  await import("../web/js/funcionalidades/videos/ejercicios.js");
const { traerVideos, traerGuion, traerEjercicios } =
  await import("../web/js/funcionalidades/videos/repositorio.js");
const { videos } = await import("../web/js/funcionalidades/videos/index.js");

function limpiar() {
  w.localStorage.clear();
}

function responder(url, cuerpo, status = 200) {
  globalThis.fetch = async (pedido) => {
    const destino = String(pedido);
    if (destino.endsWith(url) || destino.includes(url)) {
      return new Response(JSON.stringify(cuerpo), {
        status,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response("no", { status: 404 });
  };
}

describe("Dado el progreso de videos en el navegador", () => {
  test("cuando se registra un acierto, entonces queda en chinito.videos.progreso.v1 y no toca unidades", () => {
    // Dado
    limpiar();
    w.localStorage.setItem("chinito.progreso.v1", '{"racha":4}');

    // Cuando
    const estado = registrar("unidades-01-07", "vid-1", true);

    // Entonces
    assert.deepEqual(estado["unidades-01-07"].ejercicios["vid-1"], {
      intentos: 1,
      aciertos: 1,
      ultimo: "ok",
    });
    assert.equal(
      w.localStorage.getItem("chinito.videos.progreso.v1"),
      JSON.stringify(estado),
    );
    assert.equal(w.localStorage.getItem("chinito.progreso.v1"), '{"racha":4}');
    assert.deepEqual(leer(), estado);
  });

  test("cuando se marca el video como visto, entonces el flag queda en esa clave", () => {
    // Dado
    limpiar();

    // Cuando
    const estado = visto("unidades-01-07");

    // Entonces
    assert.equal(estado["unidades-01-07"].visto, true);
    assert.equal(
      JSON.parse(w.localStorage.getItem("chinito.videos.progreso.v1"))[
        "unidades-01-07"
      ].visto,
      true,
    );
  });
});

describe("Dado la lista de videos", () => {
  test("cuando la API trae uno, entonces se ve el título, las unidades y las estrellas en cero", async () => {
    // Dado
    limpiar();
    responder("/videos", {
      videos: [
        {
          id: "unidades-01-07",
          titulo: "Unidades 1–7",
          unidades: [1, 7],
          duracion_s: 165.6,
          poster: "/videos/unidades-01-07.jpg",
          video: "/videos/unidades-01-07.mp4",
          ejercicios: 12,
        },
      ],
    });
    const cont = document.createElement("div");

    // Cuando
    await montarLista(cont, { vigente: () => true });

    // Entonces
    assert.equal(cont.querySelector("h3").textContent, "Unidades 1–7");
    assert.equal(
      cont.querySelector(".video-card").getAttribute("href"),
      "#/videos/unidades-01-07",
    );
    assert.equal(
      cont.querySelector(".video-card .muted").textContent,
      "Unidades 1–7 · 2:46",
    );
    assert.equal(
      cont.querySelector(".video-progreso").textContent.includes("0/12"),
      true,
    );
    assert.equal(cont.querySelectorAll(".estrella").length, 3);
    assert.equal(cont.querySelectorAll(".estrella.llena").length, 0);
    assert.equal(cont.querySelector(".chip.nuevo"), null);
  });

  test("cuando un video tiene menos de 7 días, entonces muestra el badge Nuevo", async () => {
    // Dado
    limpiar();
    const hoy = new Date();
    const dia = (desplazamiento) => {
      const fecha = new Date(
        hoy.getFullYear(),
        hoy.getMonth(),
        hoy.getDate() + desplazamiento,
      );
      const mes = String(fecha.getMonth() + 1).padStart(2, "0");
      const numero = String(fecha.getDate()).padStart(2, "0");
      return fecha.getFullYear() + "-" + mes + "-" + numero;
    };
    const ficha = (id, titulo, fecha) => ({
      id,
      titulo,
      unidades: [1, 2],
      duracion_s: 60,
      poster: "/videos/" + id + ".jpg",
      video: "/videos/" + id + ".mp4",
      ejercicios: 1,
      fecha,
    });
    responder("/videos", {
      videos: [
        ficha("recien", "Recién", dia(0)),
        ficha("viejo", "Viejo", dia(-7)),
        ficha("sin-fecha", "Sin fecha"),
      ],
    });
    const cont = document.createElement("div");

    // Cuando
    await montarLista(cont, { vigente: () => true });
    const tarjetas = [...cont.querySelectorAll(".video-card")].map(
      (tarjeta) => ({
        titulo: tarjeta.querySelector("h3").textContent,
        nuevo: tarjeta.querySelector(".chip.nuevo")
          ? tarjeta.querySelector(".chip.nuevo").textContent
          : null,
      }),
    );

    // Entonces
    assert.deepEqual(tarjetas, [
      { titulo: "Recién", nuevo: "Nuevo" },
      { titulo: "Viejo", nuevo: null },
      { titulo: "Sin fecha", nuevo: null },
    ]);
  });

  test("cuando la API falla, entonces se avisa y no se inventa un video", async () => {
    // Dado
    globalThis.fetch = async () => new Response("no", { status: 500 });
    const cont = document.createElement("div");

    // Cuando
    await montarLista(cont, { vigente: () => true });

    // Entonces
    assert.equal(
      cont.querySelector(".vacio").textContent,
      "No pude traer los videos. Si no hay red, probá de nuevo más tarde.",
    );
    assert.equal(cont.querySelector(".video-card"), null);
  });

  test("cuando la pantalla ya se desmontó, entonces no pinta encima de la siguiente", async () => {
    // Dado
    responder("/videos", { videos: [] });
    const cont = document.createElement("div");
    const promesa = montarLista(cont, { vigente: () => false });

    // Cuando
    const mientrasCarga = cont.textContent;
    await promesa;

    // Entonces
    assert.equal(mientrasCarga, "Cargando videos…");
    assert.equal(cont.textContent, "Cargando videos…");
    assert.equal(cont.querySelector("h2"), null);
  });
});

describe("Dado el reproductor de un video", () => {
  test("cuando el guion no existe, entonces ofrece volver a la lista", async () => {
    // Dado
    globalThis.fetch = async () => new Response("no", { status: 404 });
    const cont = document.createElement("div");

    // Cuando
    await montarReproductor(cont, {
      id: "no-esta",
      consulta: new URLSearchParams(),
      vigente: () => true,
    });

    // Entonces
    assert.equal(
      cont.querySelector(".vacio").textContent,
      "No encontré ese video.",
    );
    assert.equal(cont.querySelector("a").getAttribute("href"), "#/videos");
  });

  test("cuando el guion llega, entonces el video apunta al Worker y el subtítulo arranca en la marca", async () => {
    // Dado
    responder("/videos/unidades-01-07.json", {
      id: "unidades-01-07",
      titulo: "Unidades 1–7",
      unidades: [1, 7],
      transcripcion: [
        {
          inicio_s: 0,
          fin_s: 2,
          personaje: "李文",
          hanzi: "你好",
          pinyin: "nǐ hǎo",
          es: "hola",
        },
      ],
    });
    const cont = document.createElement("div");

    // Cuando
    await montarReproductor(cont, {
      id: "unidades-01-07",
      consulta: new URLSearchParams("t=0"),
      vigente: () => true,
    });
    const video = cont.querySelector("video");

    // Entonces
    assert.equal(cont.querySelector("h2").textContent, "Unidades 1–7");
    assert.equal(video.getAttribute("src"), "/videos/unidades-01-07.mp4");
    assert.equal(video.getAttribute("poster"), "/videos/unidades-01-07.jpg");
    assert.equal(cont.querySelector(".sub-hanzi").textContent, "李文：你好");
    assert.equal(cont.querySelector(".sub-es").textContent, "hola");
    assert.equal(
      cont.querySelector("a.btn").getAttribute("href"),
      "#/videos/unidades-01-07/ejercicios",
    );
  });

  test("cuando se apaga una pista, entonces ese subtítulo deja de mostrarse", async () => {
    // Dado
    responder("/videos/unidades-01-07.json", {
      titulo: "Unidades 1–7",
      unidades: [1, 7],
      transcripcion: [
        { inicio_s: 0, fin_s: 4, hanzi: "你好", pinyin: "nǐ hǎo", es: "hola" },
      ],
    });
    const cont = document.createElement("div");
    await montarReproductor(cont, {
      id: "unidades-01-07",
      consulta: new URLSearchParams(),
      vigente: () => true,
    });
    const pinyin = [...cont.querySelectorAll(".tog")].find(
      (b) => b.textContent === "Pinyin",
    );

    // Cuando
    pinyin.click();

    // Entonces
    assert.equal(pinyin.getAttribute("aria-pressed"), "false");
    assert.equal(cont.querySelector(".sub-pinyin"), null);
    assert.equal(cont.querySelector(".sub-hanzi").textContent, "你好");
  });

  test("cuando el video termina, entonces se marca visto", async () => {
    // Dado
    limpiar();
    responder("/videos/unidades-01-07.json", {
      titulo: "Unidades 1–7",
      unidades: [1],
      transcripcion: [],
    });
    const cont = document.createElement("div");
    await montarReproductor(cont, {
      id: "unidades-01-07",
      consulta: new URLSearchParams(),
      vigente: () => true,
    });

    // Cuando
    cont.querySelector("video").dispatchEvent(new w.Event("ended"));

    // Entonces
    assert.equal(
      JSON.parse(w.localStorage.getItem("chinito.videos.progreso.v1"))[
        "unidades-01-07"
      ].visto,
      true,
    );
    assert.equal(cont.querySelector(".aviso-fin").hidden, false);
  });
});

describe("Dado los ejercicios de un video", () => {
  test("cuando todavía no hay, entonces el panda avisa y se puede volver", async () => {
    // Dado
    responder("/videos/unidades-01-07/ejercicios", { ejercicios: [] });
    const cont = document.createElement("div");

    // Cuando
    await montarEjercicios(cont, { id: "unidades-01-07", vigente: () => true });

    // Entonces
    assert.equal(
      cont.querySelector(".vacio").textContent,
      "Todavía no hay ejercicios de este video.",
    );
    assert.equal(
      cont.querySelector(".globo").textContent,
      "Todavía no hay\nejercicios acá",
    );
    assert.equal(
      cont.querySelector("a").getAttribute("href"),
      "#/videos/unidades-01-07",
    );
  });

  test("cuando la API falla, entonces se ofrece volver al video", async () => {
    // Dado
    globalThis.fetch = async () => {
      throw new Error("red");
    };
    const cont = document.createElement("div");

    // Cuando
    await montarEjercicios(cont, { id: "unidades-01-07", vigente: () => true });

    // Entonces
    assert.equal(
      cont.querySelector(".vacio").textContent,
      "No pude traer los ejercicios.",
    );
  });

  test("cuando se acierta la única pregunta, entonces el resultado guarda el acierto y muestra una estrella", async () => {
    // Dado
    limpiar();
    responder("/videos/unidades-01-07/ejercicios", {
      ejercicios: [
        {
          id: "vid-1",
          tipo: "opcion_multiple",
          consigna: "¿Cómo se saluda?",
          opciones: ["hola", "chao"],
          respuesta: "hola",
          marca_s: 12,
        },
      ],
    });
    const cont = document.createElement("div");
    await montarEjercicios(cont, { id: "unidades-01-07", vigente: () => true });

    // Cuando
    assert.equal(
      cont.querySelector("a.fragmento").getAttribute("href"),
      "#/videos/unidades-01-07?t=12",
    );
    [...cont.querySelectorAll("button")]
      .find((b) => b.textContent === "hola")
      .click();
    const feedback = cont.querySelector(".feedback").textContent;
    cont.querySelector("button.btn").click();

    // Entonces
    assert.equal(feedback.startsWith("¡Bien!"), true);
    assert.equal(cont.querySelector("h2").textContent, "1 de 1 bien");
    assert.equal(cont.textContent.includes("3 de 3 estrellas"), true);
    assert.deepEqual(
      JSON.parse(w.localStorage.getItem("chinito.videos.progreso.v1"))[
        "unidades-01-07"
      ].ejercicios["vid-1"],
      { intentos: 1, aciertos: 1, ultimo: "ok" },
    );
  });

  test("cuando una lectura acierta 2 de 3, entonces cuenta como bien y muestra el parcial", async () => {
    // Dado
    limpiar();
    responder("/videos/unidades-01-07/ejercicios", {
      ejercicios: [
        {
          id: "vid-cl",
          tipo: "comprension_lectora",
          consigna: "Leé",
          audio: "我是学生。",
          opciones: {
            texto: "我是学生。",
            preguntas: [
              { pregunta: "¿Quién?", opciones: ["estudiante", "profesor"] },
              { pregunta: "¿Estudia?", opciones: ["sí", "no"] },
              { pregunta: "¿Es profe?", opciones: ["sí", "no"] },
            ],
          },
          respuesta: ["estudiante", "sí", "no"],
        },
      ],
    });
    const cont = document.createElement("div");
    await montarEjercicios(cont, { id: "unidades-01-07", vigente: () => true });

    // Cuando
    const preguntas = [...cont.querySelectorAll(".pregunta")];
    [...preguntas[0].querySelectorAll("button")]
      .find((b) => b.textContent === "estudiante")
      .click();
    [...preguntas[1].querySelectorAll("button")]
      .find((b) => b.textContent === "sí")
      .click();
    [...preguntas[2].querySelectorAll("button")]
      .find((b) => b.textContent === "sí")
      .click();
    const feedback = cont.querySelector(".feedback").textContent;
    [...cont.querySelectorAll("button")]
      .find((b) => b.textContent === "Ver resultado")
      .click();

    // Entonces
    assert.equal(feedback.includes("Acertaste 2 de 3."), true);
    assert.equal(cont.querySelector("h2").textContent, "1 de 1 bien");
    assert.deepEqual(
      JSON.parse(w.localStorage.getItem("chinito.videos.progreso.v1"))[
        "unidades-01-07"
      ].ejercicios["vid-cl"],
      { intentos: 1, aciertos: 1, ultimo: "ok" },
    );
  });
});

describe("Dado el repositorio de videos", () => {
  test("cuando se piden el catálogo, el guion y los ejercicios, entonces pega a las tres rutas del Worker", async () => {
    // Dado
    const pedidos = [];
    globalThis.fetch = async (url) => {
      pedidos.push(String(url));
      if (String(url).endsWith("/ejercicios"))
        return new Response(JSON.stringify({ ejercicios: [{ id: "a" }] }), {
          status: 200,
        });
      if (String(url).endsWith(".json"))
        return new Response(JSON.stringify({ id: "unidades-01-07" }), {
          status: 200,
        });
      return new Response(
        JSON.stringify({ videos: [{ id: "unidades-01-07" }] }),
        { status: 200 },
      );
    };

    // Cuando
    const videos = await traerVideos();
    const guion = await traerGuion("unidades-01-07");
    const ronda = await traerEjercicios("unidades-01-07");

    // Entonces
    assert.deepEqual(pedidos, [
      "/videos",
      "/videos/unidades-01-07.json",
      "/videos/unidades-01-07/ejercicios",
    ]);
    assert.deepEqual(videos, [{ id: "unidades-01-07" }]);
    assert.deepEqual(guion, { id: "unidades-01-07" });
    assert.deepEqual(ronda, [{ id: "a" }]);
  });

  test("cuando la API responde mal, entonces la lectura falla", async () => {
    // Dado
    globalThis.fetch = async () => new Response("no", { status: 500 });

    // Cuando
    const error = await traerVideos().then(
      () => null,
      (e) => e.message,
    );

    // Entonces
    assert.equal(error, "HTTP 500");
  });
});

describe("Dado la funcionalidad Videos", () => {
  test("cuando el hash es la lista, entonces muestra el catálogo", async () => {
    // Dado
    responder("/videos", {
      videos: [
        {
          id: "unidades-01-07",
          titulo: "Unidades 1 a 7",
          unidades: [1, 7],
          duracion_s: 10,
          poster: "/videos/unidades-01-07.jpg",
          ejercicios: 0,
        },
      ],
    });
    const cont = document.createElement("div");
    document.body.append(cont);

    // Cuando
    await videos.montar(cont, { vista: "lista" });

    // Entonces
    assert.equal(cont.textContent.includes("Unidades 1 a 7"), true);
    videos.desmontar();
    cont.remove();
  });

  test("cuando se desmonta antes de que llegue el guion, entonces no pinta el error", async () => {
    // Dado
    let soltar;
    globalThis.fetch = () =>
      new Promise((resolve) => {
        soltar = resolve;
      });
    const cont = document.createElement("div");
    document.body.append(cont);
    const pendiente = videos.montar(cont, {
      vista: "ver",
      id: "unidades-01-07",
    });

    // Cuando
    videos.desmontar();
    soltar(new Response("no", { status: 404 }));
    await pendiente;

    // Entonces
    assert.equal(cont.textContent.includes("Cargando el video"), true);
    assert.equal(cont.textContent.includes("No encontré"), false);
    cont.remove();
  });

  test("cuando el hash es ejercicios y la API falla, entonces avisa", async () => {
    // Dado
    globalThis.fetch = async () => new Response("no", { status: 500 });
    const cont = document.createElement("div");
    document.body.append(cont);

    // Cuando
    await videos.montar(cont, { vista: "ejercicios", id: "unidades-01-07" });

    // Entonces
    assert.equal(
      cont.textContent.includes("No pude traer los ejercicios."),
      true,
    );
    videos.desmontar();
    cont.remove();
  });
});
