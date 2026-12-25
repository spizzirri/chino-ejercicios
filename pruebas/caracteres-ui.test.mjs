import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const { JSDOM } = await import("jsdom");
const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");
const { urlCaracter } = await import("../web/js/nucleo/audio.js");

const personajes = ["人", "口", "水", "火"].map((hanzi, i) => ({
  hanzi,
  pinyin: ["rén", "kǒu", "shuǐ", "huǒ"][i],
  significado: ["persona", "boca", "agua", "fuego"][i],
  categoria: "personas",
  nivel: 1,
  orden: i,
  radicales: [["一", "trazo"]],
  mnemotecnia: "pista " + hanzi,
  ejemplo: [hanzi + "。", "x.", "ejemplo"],
  ejemplos: [
    [hanzi + "吗？", "x ma?", "uno"],
    ["很" + hanzi, "hen", "dos"],
    ["不" + hanzi, "bu", "tres"],
  ],
}));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><g class="trazos"><path d="M1 1" stroke="#171717"/></g></svg>`;

const tipos = [];
const sonados = [];
class AudioFalso {
  constructor() {
    this.onerror = null;
    this.src = "";
  }
  getAttribute(nombre) {
    return nombre === "src" ? this.src : null;
  }
  pause() {}
  load() {}
  play() {
    sonados.push(this.src);
    return Promise.resolve();
  }
  set currentTime(_v) {}
}

const dom = new JSDOM(
  `<!doctype html><html><head></head><body><header class="topbar">Chinito</header><main id="app"></main><footer class="pie">pie</footer></body></html>`,
  {
    url: "https://chinito.test/",
    pretendToBeVisual: true,
  },
);
const w = dom.window;
w.HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
w.HTMLDialogElement.prototype.close = function () {
  this.open = false;
  this.dispatchEvent(new w.Event("close"));
};
w.AudioContext = function () {
  this.currentTime = 0;
  this.state = "running";
  this.destination = {};
  this.resume = () => {};
  this.createGain = () => ({
    gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
    connect() {},
  });
  this.createOscillator = () => {
    const o = {
      frequency: { setValueAtTime() {}, linearRampToValueAtTime() {} },
      connect() {},
      start() {},
      stop() {},
    };
    let tipo = "";
    Object.defineProperty(o, "type", {
      set(v) {
        tipo = v;
        tipos.push(v);
      },
      get() {
        return tipo;
      },
    });
    return o;
  };
};
w.speechSynthesis = {
  getVoices: () => [],
  cancel() {},
  speak() {},
  addEventListener() {},
};
w.Audio = AudioFalso;
w.alert = () => {};
let scrolls = 0;
w.scrollTo = () => {
  scrolls++;
};
w.Element.prototype.scrollIntoView = () => {
  scrolls++;
};
globalThis.window = w;
globalThis.document = w.document;
globalThis.localStorage = w.localStorage;
globalThis.Audio = AudioFalso;
globalThis.AudioContext = w.AudioContext;
globalThis.speechSynthesis = w.speechSynthesis;
globalThis.CustomEvent = w.CustomEvent;
globalThis.EventTarget = w.EventTarget;
globalThis.fetch = async (url) => {
  const u = String(url);
  if (u.endsWith("/ilustracion")) return new Response(svg, { status: 200 });
  if (u.endsWith("/caracteres")) {
    return new Response(
      JSON.stringify({
        categorias: [
          {
            id: "personas",
            zh: "人",
            nombre: "Personas",
            icono: "👪",
            descripcion: "Familia",
            orden: 0,
          },
        ],
        caracteres: personajes,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  }
  return new Response("no", { status: 404 });
};

const { caracteres } =
  await import("../web/js/funcionalidades/caracteres/index.js");
const { escapar } =
  await import("../web/js/funcionalidades/caracteres/texto.js");
const { ids } =
  await import("../web/js/funcionalidades/caracteres/preguntas/registro.js");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

// Azar fijo en 0: la primera opción del pool es el carácter, y el shuffle es estable.
function azarCero() {
  const previo = Math.random;
  Math.random = () => 0;
  return () => {
    Math.random = previo;
  };
}

function limpiarProgreso() {
  w.localStorage.clear();
  sonados.length = 0;
  tipos.length = 0;
  scrolls = 0;
}

function contenedorNuevo() {
  const cont = w.document.createElement("div");
  w.document.body.append(cont);
  return cont;
}

async function montarApunte(t) {
  limpiarProgreso();
  const cont = contenedorNuevo();
  t.after(() => {
    caracteres.desmontar();
    cont.remove();
  });
  await caracteres.montar(cont, { vista: "apunte" });
  return cont;
}

function seleccionarPractica(cont, selector) {
  cont.querySelector("#g-sum").click();
  cont.querySelector(selector).click();
  cont.querySelector("#aplicar-juego").click();
}

async function preguntaPorDibujo(t) {
  const restaurar = azarCero();
  t.after(restaurar);
  limpiarProgreso();
  w.document.documentElement.classList.add("aprendizaje");
  const cont = contenedorNuevo();
  t.after(() => {
    caracteres.desmontar();
    cont.remove();
    w.document.documentElement.classList.remove("aprendizaje");
  });
  await caracteres.montar(cont, { vista: "aprender" });
  await espera(40);
  seleccionarPractica(cont, "[data-q=dibujo]");
  await espera(40);
  return cont;
}

const HANZI_PREGUNTA = "口";
const HANZI_OTRA = "水";
const ORDEN_OPCIONES = ["水", "火", "人", "口"];

describe("Dado el apunte con cuatro caracteres", () => {
  test("cuando se muestra, entonces hay una tarjeta por carácter, en orden", async (t) => {
    // Dado
    const cont = await montarApunte(t);

    // Cuando
    const tarjetas = [...cont.querySelectorAll(".card")].map((card) => ({
      hanzi: card.querySelector(".hz").textContent,
      pinyin: card.querySelector(".py").textContent,
      significado: card.querySelector(".es").textContent,
    }));

    // Entonces
    assert.deepEqual(
      tarjetas,
      personajes.map((p) => ({
        hanzi: p.hanzi,
        pinyin: p.pinyin,
        significado: p.significado,
      })),
    );
  });

  test("cuando se abre la primera tarjeta, entonces la ficha muestra el dibujo y los tres ejemplos", async (t) => {
    // Dado
    const cont = await montarApunte(t);

    // Cuando
    cont.querySelector(".card").click();
    await espera(20);
    const ejemplos = [...cont.querySelectorAll("#m-ex .ej3 li .ej-h")].map(
      (n) => n.textContent,
    );

    // Entonces
    assert.equal(cont.querySelector("#modal").open, true);
    assert.equal(cont.querySelector("#m-illu svg") !== null, true);
    assert.deepEqual(
      ejemplos,
      personajes[0].ejemplos.map((e) => e[0]),
    );
  });
});

describe("Dado el visor de la ficha de un carácter", () => {
  async function abrirVisor(t) {
    const cont = await montarApunte(t);
    cont.querySelector(".card").click();
    await espera(20);
    cont.querySelector("#m-illu").click();
    return cont;
  }

  test("cuando se alternan las capas, entonces se conserva la ficha y se marca solo la opción elegida", async (t) => {
    // Dado
    const cont = await abrirVisor(t);
    const visor = cont.querySelector("#lightbox");
    const original = cont.querySelector("#m-illu svg");
    const [dibujo, ambos, trazos] = visor.querySelectorAll(".lb-capas button");

    // Cuando
    const mostrar = [ambos, dibujo, trazos, ambos].map((b) => {
      b.click();
      return [
        visor.dataset.capa,
        ...Array.from(
          visor.querySelectorAll('[aria-pressed="true"]'),
          (n) => n.textContent,
        ),
      ];
    });

    // Entonces
    assert.deepEqual(mostrar, [
      ["ambos", "Ambos"],
      ["dibujo", "Dibujo"],
      ["trazos", "Trazos"],
      ["ambos", "Ambos"],
    ]);
    assert.notEqual(visor.querySelector("svg"), original);
    assert.ok(original.querySelector(".trazos"));
    assert.equal(visor.querySelector(".lb-cap b").textContent, "人");
  });

  test("cuando se amplía al máximo y se reajusta, entonces los controles indican la escala y sus límites", async (t) => {
    // Dado
    const cont = await abrirVisor(t);
    const [menos, ajustar, mas] = cont.querySelectorAll(".lb-zoom button");

    // Cuando
    const estados = [menos, mas, mas, mas, mas, menos, ajustar].map((b) => {
      b.click();
      return [ajustar.textContent, menos.disabled, mas.disabled];
    });

    // Entonces
    assert.deepEqual(estados, [
      ["100 %", true, false],
      ["150 %", false, false],
      ["200 %", false, false],
      ["300 %", false, true],
      ["300 %", false, true],
      ["200 %", false, false],
      ["100 %", true, false],
    ]);
  });

  test("cuando se navega con las flechas, entonces la ficha solo cambia después de cerrar el visor", async (t) => {
    // Dado
    const cont = await abrirVisor(t);
    const siguiente = () =>
      document.dispatchEvent(
        new w.KeyboardEvent("keydown", { key: "ArrowRight" }),
      );

    // Cuando
    siguiente();
    await espera(20);
    const inicial = cont.querySelector("#m-h").textContent;
    cont.querySelector(".lb-x").click();
    siguiente();
    await espera(20);

    // Entonces
    assert.equal(inicial, "人");
    assert.equal(cont.querySelector("#lightbox"), null);
    assert.equal(cont.querySelector("#modal").open, true);
    assert.equal(cont.querySelector("#m-h").textContent, "口");
  });
});

describe("Dado el modo aprender en «por dibujo», con el azar fijo", () => {
  test("cuando se amplía la pista antes de responder, entonces no aparecen los trazos ni la respuesta", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);

    // Cuando
    cont.querySelector(".q-illu").click();
    const visor = cont.querySelector("#lightbox");
    visor.querySelector('[aria-label="Ampliar"]').click();

    // Entonces
    assert.equal(visor.open, true);
    assert.equal(visor.querySelector(".lb-cap").textContent, "Pista visual");
    assert.equal(
      visor.querySelector("svg").getAttribute("aria-label"),
      "Pista visual",
    );
    assert.equal(visor.querySelector(".lb-capas, .trazos"), null);
    assert.equal(cont.querySelector("#mc .opt .o-x"), null);
  });

  test("cuando todavía no se responde, entonces hay cuatro opciones y ninguna revela la solución", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);

    // Cuando
    const opciones = [...cont.querySelectorAll("#mc .opt")].map(
      (b) => b.dataset.h,
    );

    // Entonces
    assert.deepEqual(opciones, ORDEN_OPCIONES);
    assert.equal(cont.querySelector("#mc .opt .o-x"), null);
  });

  test("cuando se activa la ilustración con el teclado después de responder, entonces se amplía con sus trazos", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);
    cont.querySelector(".opt").click();
    const dibujo = cont.querySelector(".q-illu");

    // Cuando
    dibujo.dispatchEvent(
      new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );

    // Entonces
    assert.equal(cont.querySelector("#lightbox").open, true);
    assert.ok(cont.querySelector("#lightbox svg .trazos"));
    assert.match(cont.querySelector(".lb-cap").textContent, /口/);
  });

  test("cuando se elige el carácter de la pregunta, entonces el efecto es de acierto y el pitido es seno", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);
    const opcion = cont.querySelector(`#mc .opt[data-h="${HANZI_PREGUNTA}"]`);

    // Cuando
    opcion.click();
    const fx = w.document.getElementById("fx");

    // Entonces
    assert.equal(opcion.classList.contains("right"), true);
    assert.equal(fx.className, "fx fx-ok");
    assert.deepEqual([...tipos], ["sine", "sine"]);
  });

  test("cuando se elige otro carácter, entonces el efecto es de error y el pitido es cuadrada", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);
    const opcion = cont.querySelector(`#mc .opt[data-h="${HANZI_OTRA}"]`);

    // Cuando
    opcion.click();
    const fx = w.document.getElementById("fx");

    // Entonces
    assert.equal(opcion.classList.contains("wrong"), true);
    assert.equal(fx.className, "fx fx-ko");
    assert.deepEqual([...tipos], ["square"]);
  });

  test("cuando se acierta, entonces el mp3 del carácter suena después del pitido, no junto con él", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);
    const antes = sonados.length;

    // Cuando
    cont.querySelector(`#mc .opt[data-h="${HANZI_PREGUNTA}"]`).click();
    const enElActo = [...sonados];
    await espera(400);

    // Entonces
    assert.deepEqual(enElActo, []);
    assert.deepEqual(sonados.slice(antes), [urlCaracter(HANZI_PREGUNTA)]);
  });

  test("cuando se responde, entonces las cuatro opciones muestran la solución", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);

    // Cuando
    cont.querySelector(`#mc .opt[data-h="${HANZI_PREGUNTA}"]`).click();
    const reveladas = cont.querySelectorAll("#mc .opt .o-x").length;

    // Entonces
    assert.equal(reveladas, 4);
  });

  test("cuando se responde, entonces no se scrollea la página", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);

    // Cuando
    cont.querySelector(`#mc .opt[data-h="${HANZI_PREGUNTA}"]`).click();
    await espera(400);

    // Entonces
    assert.equal(scrolls, 0);
  });

  test("cuando se responde, entonces el progreso queda en caracteres y no toca unidades ni el apunte viejo", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);

    // Cuando
    cont.querySelector(`#mc .opt[data-h="${HANZI_PREGUNTA}"]`).click();
    const niveles = JSON.parse(
      w.localStorage.getItem("chinito.caracteres.niveles.v1"),
    );

    // Entonces
    assert.equal(niveles[HANZI_PREGUNTA].base, 2);
    assert.equal(w.localStorage.getItem("chinito.progreso.v1"), null);
    assert.equal(w.localStorage.getItem("hsk1_levels"), null);
  });

  test("cuando la persona pidió menos movimiento y acierta, entonces el efecto no tira confeti", async (t) => {
    // Dado
    const previo = w.matchMedia;
    w.matchMedia = () => ({ matches: true });
    t.after(() => {
      w.matchMedia = previo;
    });
    const cont = await preguntaPorDibujo(t);

    // Cuando
    cont.querySelector(`#mc .opt[data-h="${HANZI_PREGUNTA}"]`).click();
    const fx = w.document.getElementById("fx");

    // Entonces
    assert.equal(fx.className, "fx fx-ok fx-rm");
    assert.equal(fx.querySelector("i"), null);
  });
});

describe("Dado los parlantes del modo aprendizaje", () => {
  test("cuando se toca varias veces el parlante del feedback, entonces el carácter vuelve a sonar", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);
    cont.querySelector(`#mc .opt[data-h="${HANZI_PREGUNTA}"]`).click();
    await espera(400);
    const parlante = cont.querySelector("#mc .rv-btns .say");
    const antes = sonados.length;

    // Cuando
    parlante.click();
    parlante.click();
    parlante.click();

    // Entonces
    assert.deepEqual(sonados.slice(antes), [
      urlCaracter(HANZI_PREGUNTA),
      urlCaracter(HANZI_PREGUNTA),
      urlCaracter(HANZI_PREGUNTA),
    ]);
  });

  test("cuando se tocan las tres oraciones de ejemplo y se repite una, entonces cada toque pide su mp3", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);
    cont.querySelector(`#mc .opt[data-h="${HANZI_PREGUNTA}"]`).click();
    await espera(400);
    let botones = [...cont.querySelectorAll("#mc .ej-say")];
    if (!botones.length) {
      cont.querySelector(".help-open")?.click();
      botones = [...w.document.querySelectorAll("#helpsheet .ej-say")];
    }
    const textos = botones.map((b) => b.dataset.say);
    const antes = sonados.length;

    // Cuando
    botones[2].click();
    botones[0].click();
    botones[1].click();
    botones[0].click();

    // Entonces
    assert.equal(botones.length, 3);
    assert.deepEqual(sonados.slice(antes), [
      urlCaracter(textos[2]),
      urlCaracter(textos[0]),
      urlCaracter(textos[1]),
      urlCaracter(textos[0]),
    ]);
  });

  test("cuando las oraciones están en la hoja de ayuda, entonces cada parlante suena y se puede repetir", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);
    cont.querySelector(`#mc .opt[data-h="${HANZI_PREGUNTA}"]`).click();
    await espera(400);
    cont.querySelector(".help-open").click();
    const botones = [...w.document.querySelectorAll("#helpsheet .ej-say")];
    const textos = botones.map((b) => b.dataset.say);
    const antes = sonados.length;

    // Cuando
    botones[1].click();
    botones[0].click();
    botones[1].click();
    w.document.querySelector("#helpsheet .lb-x").click();

    // Entonces
    assert.equal(botones.length, 3);
    assert.equal(w.document.querySelector("#helpsheet").open, false);
    assert.deepEqual(sonados.slice(antes), [
      urlCaracter(textos[1]),
      urlCaracter(textos[0]),
      urlCaracter(textos[1]),
    ]);
  });

  test("cuando la pregunta es por audio y se toca Reproducir, entonces cada toque vuelve a pedir el mp3", async (t) => {
    // Dado
    const restaurar = azarCero();
    t.after(restaurar);
    limpiarProgreso();
    w.document.documentElement.classList.add("aprendizaje");
    const cont = contenedorNuevo();
    t.after(() => {
      caracteres.desmontar();
      cont.remove();
      w.document.documentElement.classList.remove("aprendizaje");
    });
    await caracteres.montar(cont, { vista: "aprender" });
    await espera(40);
    seleccionarPractica(cont, "[data-q=audio]");
    await espera(300);
    const boton = cont.querySelector(".big-say");
    const hanzi = boton.dataset.say;
    const antes = sonados.length;

    // Cuando
    boton.click();
    boton.click();

    // Entonces
    assert.deepEqual(sonados.slice(antes), [
      urlCaracter(hanzi),
      urlCaracter(hanzi),
    ]);
  });
});

describe("Dado las flashcards del mismo progreso", () => {
  test("cuando se marca «lo sé», entonces la racha sube uno y sigue habiendo tarjeta", async (t) => {
    // Dado
    limpiarProgreso();
    const cont = contenedorNuevo();
    t.after(() => {
      caracteres.desmontar();
      cont.remove();
    });
    await caracteres.montar(cont, { vista: "aprender" });
    seleccionarPractica(cont, "[data-mode=fc]");
    await espera(30);

    // Cuando
    cont.querySelector("#fc-know").click();
    const racha = JSON.parse(
      w.localStorage.getItem("chinito.caracteres.racha.v1"),
    );

    // Entonces
    assert.deepEqual(racha, { actual: 1, record: 1 });
    assert.equal(cont.querySelector("#fc-card") !== null, true);
  });

  test("cuando se toca el parlante de la tarjeta varias veces, entonces el carácter vuelve a sonar", async (t) => {
    // Dado
    limpiarProgreso();
    const cont = contenedorNuevo();
    t.after(() => {
      caracteres.desmontar();
      cont.remove();
    });
    await caracteres.montar(cont, { vista: "aprender" });
    seleccionarPractica(cont, "[data-mode=fc]");
    await espera(30);
    const parlante = cont.querySelector("#fc .say");
    const hanzi = parlante.dataset.say;
    const antes = sonados.length;

    // Cuando
    parlante.click();
    parlante.click();

    // Entonces
    assert.deepEqual(sonados.slice(antes), [
      urlCaracter(hanzi),
      urlCaracter(hanzi),
    ]);
  });
});

describe("Dado las rutas de Practicar", () => {
  const RUTAS = [
    { path: "/caracteres", vista: "categorias" },
    { path: "/caracteres/apunte", vista: "apunte" },
    { path: "/caracteres/aprender", vista: "aprender" },
    { path: "/caracteres/otra", vista: null },
  ];

  for (const caso of RUTAS) {
    test(`cuando el path es ${caso.path}, entonces la vista es ${caso.vista || "ninguna"}`, () => {
      // Dado
      const path = caso.path;

      // Cuando
      const hallado = caracteres.coincidir(path);

      // Entonces
      assert.deepEqual(hallado, caso.vista ? { vista: caso.vista } : null);
    });
  }

  test("cuando el path es aprender, entonces es el modo sin scroll", () => {
    // Dado
    // Cuando
    const es = caracteres.esAprendizaje("/caracteres/aprender");
    const no = caracteres.esAprendizaje("/caracteres/apunte");

    // Entonces
    assert.equal(es, true);
    assert.equal(no, false);
  });
});

describe("Dado el apunte ya abierto", () => {
  test("cuando se busca por significado y se filtra el nivel 5, entonces no queda nadie", async (t) => {
    // Dado
    const cont = await montarApunte(t);

    // Cuando
    cont.querySelector("#q").value = "fuego";
    cont.querySelector("#q").dispatchEvent(new w.Event("input"));
    await espera(150);
    const conFuego = cont.querySelectorAll(".card").length;
    const hanzi = cont.querySelector(".card .hz").textContent;
    cont.querySelector("#abrir-filtros").click();
    cont.querySelector('[data-lv="5"]').click();
    cont.querySelector("#aplicar-filtros").click();
    const frescos = cont.querySelectorAll(".card").length;

    // Entonces
    assert.equal(conFuego, 1);
    assert.equal(hanzi, "火");
    assert.equal(frescos, 0);
    assert.equal(cont.textContent.includes("No encontré caracteres"), true);
  });

  test("cuando se abre una ficha y se pasa a la siguiente, entonces cambia el carácter", async (t) => {
    // Dado
    const cont = await montarApunte(t);
    cont.querySelector(".card").click();
    await espera(20);

    // Cuando
    cont.querySelector("#m-say").click();
    cont.querySelector("#m-next").click();
    await espera(20);
    const hanzi = cont.querySelector("#m-h").textContent;
    cont.querySelector("#m-prev").click();
    await espera(20);

    // Entonces
    assert.equal(hanzi, "口");
    assert.equal(cont.querySelector("#m-h").textContent, "人");
    assert.equal(sonados.length >= 1, true);
  });

  test("cuando se toca Escuchar dos veces en la ficha, entonces el mp3 se pide las dos veces", async (t) => {
    // Dado
    const cont = await montarApunte(t);
    cont.querySelector(".card").click();
    await espera(20);
    const antes = sonados.length;

    // Cuando
    cont.querySelector("#m-say").click();
    cont.querySelector("#m-say").click();

    // Entonces
    assert.deepEqual(sonados.slice(antes), [
      urlCaracter("人"),
      urlCaracter("人"),
    ]);
  });

  test("cuando el modo repaso está activo, entonces el primer toque solo muestra la pista", async (t) => {
    // Dado
    const cont = await montarApunte(t);
    cont.querySelector("#abrir-filtros").click();
    cont.querySelector("#repaso").click();
    cont.querySelector("#aplicar-filtros").click();

    // Cuando
    cont.querySelector(".card").click();
    const asomo = cont.querySelector(".card.peek") !== null;
    cont.querySelector(".card").click();
    await espera(20);

    // Entonces
    assert.equal(asomo, true);
    assert.equal(cont.querySelector("#modal").open, true);
  });

  test("cuando cierro sin aplicar, entonces recupero los filtros anteriores", async (t) => {
    // Dado
    const cont = await montarApunte(t);
    const buscar = (selector) => cont.querySelector(selector);
    buscar("#abrir-filtros").click();
    buscar('[data-lv="5"]').click();
    buscar("#repaso").click();

    // Cuando
    buscar("#filtros .cerrar").click();
    buscar("#abrir-filtros").click();

    // Entonces
    assert.equal(buscar("#filtros").open, true);
    assert.equal(buscar("#repaso").checked, false);
    assert.equal(buscar("[data-lv=todos]").checked, true);
    assert.equal(cont.querySelectorAll(".card").length, 4);
  });

  test("cuando limpio los tres filtros, entonces reaparece el resultado de la búsqueda", async (t) => {
    // Dado
    const cont = await montarApunte(t);
    const buscar = (selector) => cont.querySelector(selector);
    buscar("#q").value = "agua";
    buscar("#q").dispatchEvent(new w.Event("input"));
    await espera(150);
    buscar("#abrir-filtros").click();
    buscar("#tema-apunte").value = "personas";
    buscar("#repaso").click();
    buscar('[data-lv="5"]').click();
    buscar("#aplicar-filtros").click();
    const activos = buscar("#abrir-filtros span").textContent;

    // Cuando
    buscar("#abrir-filtros").click();
    buscar("#limpiar").click();
    buscar("#aplicar-filtros").click();

    // Entonces
    assert.equal(activos, "3");
    assert.equal(buscar("#filtros").open, false);
    assert.equal(buscar("#abrir-filtros span").hidden, true);
    assert.equal(buscar("#tema-apunte").value, "todas");
    assert.equal(buscar(".caracteres").classList.contains("repaso"), false);
    assert.deepEqual(
      [...cont.querySelectorAll(".card .hz")].map((el) => el.textContent),
      ["水"],
    );
  });

  test("cuando avanzo con el teclado en una ficha, entonces se muestra la siguiente", async (t) => {
    // Dado
    const cont = await montarApunte(t);
    cont.querySelector(".card").click();
    await espera(20);

    // Cuando
    document.dispatchEvent(
      new w.KeyboardEvent("keydown", { key: "ArrowRight" }),
    );
    await espera(20);

    // Entonces
    assert.equal(cont.querySelector("#m-h").textContent, "口");
  });
});

describe("Dada una práctica con una respuesta registrada", () => {
  for (const [accion, selector] of [
    ["cierro las opciones", "#g-opts .cerrar"],
    ["confirmo sin cambios", "#aplicar-juego"],
  ]) {
    test(
      "cuando " + accion + ", entonces conservo la pregunta y el puntaje",
      async (t) => {
        // Dado
        const cont = await preguntaPorDibujo(t);
        const buscar = (selector) => cont.querySelector(selector);
        buscar('.opt[data-h="口"]').click();
        const boton = buscar("#mc-next");

        // Cuando
        buscar("#g-sum").click();
        buscar(selector).click();

        // Entonces
        assert.equal(buscar("#g-opts").open, false);
        assert.equal(buscar("#mc-next"), boton);
        assert.equal(buscar(".s-score b").textContent, "1/1");
      },
    );
  }

  test("cuando cancelo el cambio a tarjetas, entonces al reabrir veo el tipo y el tamaño originales", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);
    const buscar = (selector) => cont.querySelector(selector);
    buscar("#g-sum").click();
    buscar("[data-q=audio]").click();
    buscar("#g-longitud").value = "0";
    buscar("[data-mode=fc]").click();
    const ocultas = buscar("#g-qtype").hidden;

    // Cuando
    buscar("#g-opts").click();
    buscar("#g-sum").click();

    // Entonces
    assert.equal(ocultas, true);
    assert.equal(buscar("[data-mode=mc]").checked, true);
    assert.equal(buscar("[data-q=dibujo]").checked, true);
    assert.equal(buscar("#g-longitud").value, "10");
    assert.equal(buscar("#g-qtype").hidden, false);
    assert.equal(buscar("#fc-card"), null);
  });

  test("cuando combino tema, duración y tipo, entonces la ronda cambia recién al confirmar", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);
    const buscar = (selector) => cont.querySelector(selector);
    buscar(".opt").click();
    buscar("#g-sum").click();
    buscar("#g-longitud").value = "0";
    buscar("#g-cat").value = "personas";
    buscar("[data-q=caracter]").click();
    const anterior = buscar(".s-score b").textContent;

    // Cuando
    buscar("#aplicar-juego").click();
    await espera(30);

    // Entonces
    assert.equal(anterior, "0/1");
    assert.equal(buscar(".s-score b").textContent, "0/0");
    assert.match(buscar(".q-type").textContent, /Libre/);
    assert.match(buscar("#g-sum-txt").textContent, /Carácter · Personas/);
    assert.ok(buscar(".q-hanzi"));
  });

  test("cuando giro la tarjeta y pido detalles, entonces veo los ejemplos y la cara oculta no recibe foco", async (t) => {
    // Dado
    const cont = await preguntaPorDibujo(t);
    const buscar = (selector) => cont.querySelector(selector);
    seleccionarPractica(cont, "[data-mode=fc]");

    // Cuando
    buscar("#fc-hintbtn").dispatchEvent(
      new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );
    const seguiaDeFrente = buscar(".back").hasAttribute("inert");
    buscar("#fc-card").dispatchEvent(
      new w.KeyboardEvent("keydown", { key: "Enter" }),
    );
    buscar("#fc .help-open").click();

    // Entonces
    assert.equal(seguiaDeFrente, true);
    assert.equal(buscar(".front").hasAttribute("inert"), true);
    assert.equal(buscar(".back").hasAttribute("inert"), false);
    assert.equal(buscar("#helpsheet").open, true);
    assert.equal(cont.querySelectorAll("#helpsheet .ej-say").length, 3);
    assert.equal(cont.querySelectorAll("#helpsheet .rad li").length, 1);
  });
});

describe("Dado las estrategias de pregunta", () => {
  test("cuando el texto tiene HTML, entonces se escapa", () => {
    // Dado
    const crudo = 'a&b<c>"';

    // Cuando
    const seguro = escapar(crudo);

    // Entonces
    assert.equal(seguro, "a&amp;b&lt;c&gt;&quot;");
  });

  test("cuando se listan, entonces son dibujo, carácter y audio", () => {
    // Dado
    // Cuando
    const lista = ids();

    // Entonces
    assert.deepEqual(lista, ["dibujo", "caracter", "audio"]);
  });
});

describe("Dado el modo aprender con una categoría inicial", () => {
  test("cuando se entra con ?cat=personas, entonces el filtro arranca en esa categoría", async (t) => {
    // Dado
    limpiarProgreso();
    const cont = contenedorNuevo();
    t.after(() => {
      caracteres.desmontar();
      cont.remove();
    });

    // Cuando
    await caracteres.montar(cont, {
      vista: "aprender",
      consulta: new URLSearchParams("cat=personas"),
    });

    // Entonces
    assert.equal(cont.querySelector("#g-cat").value, "personas");
  });
});
