import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");
const { JSDOM } = await import("jsdom");

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "https://chinito.test/",
});
const w = dom.window;
globalThis.window = w;
globalThis.document = w.document;
globalThis.Audio = class {
  play() {
    return Promise.resolve();
  }
  pause() {}
  addEventListener() {}
};
w.Audio = globalThis.Audio;
const dichos = [];
w.speechSynthesis = {
  getVoices: () => [{ lang: "zh-CN" }],
  cancel() {},
  speak(u) {
    dichos.push(u.text);
  },
  addEventListener() {},
};
globalThis.speechSynthesis = w.speechSynthesis;
globalThis.SpeechSynthesisUtterance = class SpeechSynthesisUtterance {
  constructor(text) {
    this.text = text;
    this.lang = "";
    this.rate = 1;
    this.voice = null;
  }
};
w.alert = () => {};
globalThis.fetch = async () =>
  new Response("{}", {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });

const { render: renderLectura } =
  await import("../web/js/tipos/comprension_lectora.js");
const { render: renderEscuchar } =
  await import("../web/js/tipos/escuchar_elegir.js");
const { render: renderUnir } =
  await import("../web/js/tipos/unir_hanzi_pinyin.js");
const { render: renderOrdenar } =
  await import("../web/js/tipos/ordenar_oracion.js");

function caja() {
  const cont = document.createElement("div");
  document.body.append(cont);
  return cont;
}

function boton(cont, texto) {
  return [...cont.querySelectorAll("button")].find((b) =>
    b.textContent.includes(texto),
  );
}

function responderPregunta(cont, indice, texto) {
  const bloque = cont.querySelectorAll(".pregunta")[indice];
  [...bloque.querySelectorAll("button")]
    .find((b) => b.textContent === texto)
    .click();
}

describe("Dado una lectura con pinyin por línea", () => {
  const ejercicio = {
    unidad: 1,
    audio: "我是学生。",
    opciones: {
      texto: "我是学生。",
      lineas: [
        {
          hablante: "",
          hanzi: "我是学生。",
          pinyin: "wǒ shì xuéshēng",
          es: "Soy estudiante.",
        },
      ],
      preguntas: [
        {
          pregunta: "¿Quién habla?",
          opciones: ["un estudiante", "un profesor"],
        },
        { pregunta: "¿Es profesor?", opciones: ["sí", "no"] },
        { pregunta: "¿Saluda?", opciones: ["sí", "no"] },
      ],
    },
    respuesta: ["un estudiante", "no", "sí"],
  };

  test("cuando se muestran y se ocultan el pinyin, entonces el botón cambia de rótulo", () => {
    // Dado
    const cont = caja();
    renderLectura(ejercicio, cont, () => {});

    // Cuando
    boton(cont, "Ver pinyin").click();
    const visible = cont.querySelector(".linea-py").hidden;
    boton(cont, "Ocultar pinyin").click();

    // Entonces
    assert.equal(visible, false);
    assert.equal(cont.querySelector(".linea-py").hidden, true);
    assert.equal(boton(cont, "Ver pinyin").textContent, "Ver pinyin");
  });

  test("cuando se aciertan todas, entonces la traducción aparece y el resultado es bien", () => {
    // Dado
    const cont = caja();
    const resultados = [];
    const tocados = [];
    renderLectura(
      ejercicio,
      cont,
      (ok, detalle) => resultados.push({ ok, detalle }),
      {
        glosas: true,
        tocable: (el, texto) => tocados.push({ tag: el.tagName, texto }),
      },
    );

    // Cuando
    boton(cont, "Escuchar párrafo").click();
    boton(cont, "Más lento").click();
    responderPregunta(cont, 0, "un estudiante");
    responderPregunta(cont, 1, "no");
    responderPregunta(cont, 2, "sí");

    // Entonces
    assert.equal(cont.querySelector(".linea-es").hidden, false);
    assert.deepEqual(resultados, [
      { ok: true, detalle: "3 de 3 preguntas bien." },
    ]);
    assert.deepEqual(tocados, [{ tag: "SPAN", texto: "我是学生。" }]);
    assert.equal(dichos.includes("我是学生。"), true);
  });

  test("cuando se erra una, entonces marca la correcta y el resultado es mal", () => {
    // Dado
    const cont = caja();
    const resultados = [];
    renderLectura(ejercicio, cont, (ok, detalle) =>
      resultados.push({ ok, detalle }),
    );

    // Cuando
    responderPregunta(cont, 0, "un profesor");
    responderPregunta(cont, 1, "sí");
    responderPregunta(cont, 2, "no");

    // Entonces
    assert.equal(cont.querySelector("button.ok").textContent, "un estudiante");
    assert.equal(cont.querySelector("button.mal").textContent, "un profesor");
    assert.deepEqual(resultados, [
      { ok: false, detalle: "0 de 3 preguntas bien." },
    ]);
  });
});

describe("Dado una lectura que solo trae el pinyin del párrafo", () => {
  test("cuando no hay pinyin por línea, entonces el botón muestra el párrafo entero", () => {
    // Dado
    const cont = caja();
    const ejercicio = {
      audio: "你好",
      opciones: {
        texto: "你好。",
        pinyin: "nǐ hǎo",
        preguntas: [{ pregunta: "¿Hola?", opciones: ["sí", "no"] }],
      },
      respuesta: ["sí"],
    };

    // Cuando
    renderLectura(ejercicio, cont, () => {});
    boton(cont, "Ver pinyin").click();

    // Entonces
    assert.equal(cont.querySelector(".lectura-py").hidden, false);
    assert.equal(cont.querySelector(".lectura-py").textContent, "nǐ hǎo");
  });
});

describe("Dado escuchar y elegir", () => {
  const ejercicio = {
    audio: "你好",
    opciones: ["hola", "chao"],
    respuesta: "hola",
  };

  test("cuando se elige la opción correcta, entonces avisa bien", async () => {
    // Dado
    const cont = caja();
    const resultados = [];
    dichos.length = 0;

    // Cuando
    renderEscuchar(ejercicio, cont, (ok, detalle) =>
      resultados.push({ ok, detalle }),
    );
    boton(cont, "Más lento").click();
    boton(cont, "hola").click();
    await new Promise((r) => setTimeout(r, 320));

    // Entonces
    assert.equal(
      cont.querySelector(".muted").textContent,
      "Tocá para escuchar",
    );
    assert.deepEqual(resultados, [{ ok: true, detalle: null }]);
    assert.equal(dichos.filter((t) => t === "你好").length >= 1, true);
  });

  test("cuando el navegador no tiene audio, entonces lo dice", () => {
    // Dado
    const cont = caja();
    const previoAudio = globalThis.Audio;
    const previaVoz = w.speechSynthesis;
    globalThis.Audio = undefined;
    delete w.speechSynthesis;

    // Cuando
    renderEscuchar(ejercicio, cont, () => {});
    globalThis.Audio = previoAudio;
    w.speechSynthesis = previaVoz;

    // Entonces
    assert.equal(
      cont.querySelector(".muted").textContent,
      "Tu navegador no tiene audio",
    );
  });
});

describe("Dado unir hanzi y pinyin", () => {
  const ejercicio = {
    opciones: [
      { hanzi: "你", pinyin: "nǐ" },
      { hanzi: "好", pinyin: "hǎo" },
      { hanzi: "我", pinyin: "wǒ" },
    ],
    respuesta: { 你: "nǐ", 好: "hǎo", 我: "wǒ" },
  };

  test("cuando se empareja mal y después bien, entonces el resultado cuenta el primer intento", async () => {
    // Dado
    const cont = caja();
    const resultados = [];
    renderUnir(ejercicio, cont, (ok, detalle) =>
      resultados.push({ ok, detalle }),
    );

    // Cuando
    boton(cont, "你").click();
    boton(cont, "hǎo").click();
    const mal = cont.querySelector("button.mal") !== null;
    await new Promise((r) => setTimeout(r, 520));
    boton(cont, "nǐ").click();
    boton(cont, "好").click();
    boton(cont, "hǎo").click();
    boton(cont, "我").click();
    boton(cont, "wǒ").click();

    // Entonces
    assert.equal(mal, true);
    assert.equal(cont.querySelector("button.mal"), null);
    assert.deepEqual(resultados, [
      { ok: true, detalle: "Acertaste 2 de 3 al primer intento." },
    ]);
  });

  test("cuando se empareja todo bien de entrada, entonces no hay mensaje de error", () => {
    // Dado
    const cont = caja();
    const resultados = [];
    renderUnir(ejercicio, cont, (ok, detalle) =>
      resultados.push({ ok, detalle }),
    );

    // Cuando
    boton(cont, "你").click();
    boton(cont, "nǐ").click();
    boton(cont, "好").click();
    boton(cont, "hǎo").click();
    boton(cont, "我").click();
    boton(cont, "wǒ").click();
    boton(cont, "nǐ").click();

    // Entonces
    assert.deepEqual(resultados, [{ ok: true, detalle: null }]);
  });
});

describe("Dado ordenar una oración con una ficha de más", () => {
  const ejercicio = {
    unidad: 1,
    opciones: ["我", "是", "学生", "老师"],
    respuesta: ["我", "是", "学生"],
    pinyin: "wǒ shì xuéshēng",
    consigna: "Yo soy estudiante",
  };

  test("cuando se arma el orden correcto y se comprueba, entonces muestra la oración y el pinyin", () => {
    // Dado
    const cont = caja();
    const resultados = [];
    const tocados = [];
    renderOrdenar(
      ejercicio,
      cont,
      (ok, detalle) => resultados.push({ ok, detalle }),
      {
        glosas: true,
        tocable: (_el, texto) => tocados.push(texto),
      },
    );

    // Cuando
    boton(cont, "我").click();
    boton(cont, "是").click();
    boton(cont, "学生").click();
    const sobran = cont.textContent.includes("sobran 1");
    boton(cont, "Comprobar").click();
    boton(cont, "Escuchar de nuevo").click();

    // Entonces
    assert.equal(sobran, true);
    assert.equal(cont.querySelector(".ordenar-hz").textContent, "我是学生");
    assert.equal(
      cont.querySelector(".ordenar-pinyin").textContent,
      "wǒ shì xuéshēng",
    );
    assert.deepEqual(resultados, [{ ok: true, detalle: null }]);
    assert.deepEqual(tocados, ["我是学生"]);
    assert.equal(boton(cont, "Comprobar"), undefined);
  });

  test("cuando el orden está mal, entonces dice cuál era", () => {
    // Dado
    const cont = caja();
    const resultados = [];
    renderOrdenar({ ...ejercicio, pinyin: "" }, cont, (ok, detalle) =>
      resultados.push({ ok, detalle }),
    );

    // Cuando
    boton(cont, "是").click();
    boton(cont, "我").click();
    boton(cont, "学生").click();
    boton(cont, "Comprobar").click();

    // Entonces
    assert.equal(cont.querySelector(".ordenar-pinyin"), null);
    assert.deepEqual(resultados, [
      { ok: false, detalle: "El orden correcto es: 我 是 学生" },
    ]);
  });

  test("cuando el orden es una alternativa de tiempo, entonces lo da por bueno y muestra el original", () => {
    // Dado
    const cont = caja();
    const resultados = [];
    renderOrdenar(
      {
        opciones: ["她", "今年", "十", "二", "岁", "他"],
        respuesta: ["她", "今年", "十", "二", "岁"],
        pinyin: "Tā jīnnián shí'èr suì.",
      },
      cont,
      (ok, detalle) => resultados.push({ ok, detalle }),
    );

    // Cuando
    boton(cont, "今年").click();
    boton(cont, "她").click();
    boton(cont, "十").click();
    boton(cont, "二").click();
    boton(cont, "岁").click();
    boton(cont, "Comprobar").click();

    // Entonces
    assert.equal(cont.querySelector(".ordenar-hz").textContent, "今年她十二岁");
    assert.equal(cont.querySelector(".ordenar-pinyin"), null);
    assert.deepEqual(resultados, [
      { ok: true, detalle: "También se dice: 她 今年 十 二 岁" },
    ]);
  });

  test("cuando se toca una ficha colocada, entonces vuelve al banco y comprobar sigue apagado", () => {
    // Dado
    const cont = caja();
    renderOrdenar(ejercicio, cont, () => {});
    boton(cont, "我").click();
    const chip = cont.querySelector(".zona .colocada");

    // Cuando
    chip.dispatchEvent(new w.MouseEvent("click", { bubbles: true, detail: 0 }));

    // Entonces
    assert.equal(cont.querySelector(".zona .colocada"), null);
    assert.equal(boton(cont, "Comprobar").disabled, true);
    assert.equal(boton(cont, "我").classList.contains("usado"), false);
  });

  test("cuando se arrastra una ficha colocada delante de la otra, entonces cambian de lugar", () => {
    // Dado
    const cont = caja();
    renderOrdenar(ejercicio, cont, () => {});
    boton(cont, "是").click();
    boton(cont, "我").click();
    const [primera, segunda] = cont.querySelectorAll(".zona .colocada");
    primera.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      right: 40,
      bottom: 20,
      width: 40,
      height: 20,
    });
    segunda.getBoundingClientRect = () => ({
      left: 50,
      top: 0,
      right: 90,
      bottom: 20,
      width: 40,
      height: 20,
    });
    const zona = cont.querySelector(".zona");
    zona.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      right: 200,
      bottom: 40,
      width: 200,
      height: 40,
    });

    // Cuando
    const puntero = (tipo, x) => {
      const ev = new w.MouseEvent(tipo, {
        bubbles: true,
        clientX: x,
        clientY: 10,
        button: 0,
      });
      Object.defineProperty(ev, "pointerId", { value: 1 });
      Object.defineProperty(ev, "pointerType", { value: "touch" });
      return ev;
    };
    segunda.dispatchEvent(puntero("pointerdown", 60));
    segunda.dispatchEvent(puntero("pointermove", 10));
    segunda.dispatchEvent(puntero("pointerup", 10));
    const orden = [...cont.querySelectorAll(".zona .colocada")].map(
      (el) => el.textContent,
    );

    // Entonces
    assert.deepEqual(orden, ["我", "是"]);
  });
});

function lecturaDe(total) {
  const preguntas = [];
  const respuesta = [];
  for (let i = 0; i < total; i++) {
    preguntas.push({
      pregunta: "Pregunta " + (i + 1),
      opciones: ["sí", "no"],
    });
    respuesta.push("sí");
  }
  return {
    audio: "你好",
    opciones: { texto: "你好。", preguntas },
    respuesta,
  };
}

function unirDe(total) {
  const pares = [
    { hanzi: "你", pinyin: "nǐ" },
    { hanzi: "好", pinyin: "hǎo" },
    { hanzi: "我", pinyin: "wǒ" },
    { hanzi: "他", pinyin: "tā" },
    { hanzi: "她", pinyin: "nǐmen" },
  ].slice(0, total);
  return {
    opciones: pares,
    respuesta: Object.fromEntries(pares.map((p) => [p.hanzi, p.pinyin])),
  };
}

function botonExacto(cont, texto) {
  return [...cont.querySelectorAll("button")].find(
    (b) => b.textContent === texto && !b.disabled,
  );
}

async function fallarPrimerosUnir(cont, ejercicio, fallos) {
  for (let i = 0; i < ejercicio.opciones.length; i++) {
    const par = ejercicio.opciones[i];
    botonExacto(cont, par.hanzi).click();
    if (i < fallos) {
      const otro = ejercicio.opciones[(i + 1) % ejercicio.opciones.length];
      botonExacto(cont, otro.pinyin).click();
      await new Promise((r) => setTimeout(r, 520));
    }
    botonExacto(cont, par.pinyin).click();
  }
}

const BORDES_LECTURA = [
  { total: 3, aciertos: 1, ok: false },
  { total: 3, aciertos: 2, ok: true },
  { total: 4, aciertos: 1, ok: false },
  { total: 4, aciertos: 2, ok: true },
  { total: 5, aciertos: 2, ok: false },
  { total: 5, aciertos: 3, ok: true },
];

describe("Dado una lectura con varios ítems", () => {
  for (const fila of BORDES_LECTURA) {
    test(`cuando acierta ${fila.aciertos} de ${fila.total}, entonces ${fila.ok ? "aprueba" : "no aprueba"}`, () => {
      // Dado
      const ejercicio = lecturaDe(fila.total);
      const cont = caja();
      const resultados = [];
      renderLectura(ejercicio, cont, (ok, detalle, extra) =>
        resultados.push({ ok, detalle, extra }),
      );

      // Cuando
      for (let i = 0; i < fila.total; i++) {
        const quiere = i < fila.aciertos ? "sí" : "no";
        responderPregunta(cont, i, quiere);
      }

      // Entonces
      assert.deepEqual(resultados, [
        {
          ok: fila.ok,
          detalle: fila.aciertos + " de " + fila.total + " preguntas bien.",
          extra: { aciertos: fila.aciertos, total: fila.total },
        },
      ]);
    });
  }
});

describe("Dado un unir con varios ítems", () => {
  for (const fila of BORDES_LECTURA) {
    test(`cuando acierta ${fila.aciertos} de ${fila.total} al primer intento, entonces ${fila.ok ? "aprueba" : "no aprueba"}`, async () => {
      // Dado
      const ejercicio = unirDe(fila.total);
      const cont = caja();
      const resultados = [];
      renderUnir(ejercicio, cont, (ok, detalle, extra) =>
        resultados.push({ ok, detalle, extra }),
      );

      // Cuando
      await fallarPrimerosUnir(cont, ejercicio, fila.total - fila.aciertos);

      // Entonces
      assert.deepEqual(resultados, [
        {
          ok: fila.ok,
          detalle:
            fila.aciertos === fila.total
              ? null
              : "Acertaste " +
                fila.aciertos +
                " de " +
                fila.total +
                " al primer intento.",
          extra: { aciertos: fila.aciertos, total: fila.total },
        },
      ]);
    });
  }
});
