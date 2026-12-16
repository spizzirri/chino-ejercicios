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

const hablados = [];
let alVoces = () => {};
const voces = [];
w.speechSynthesis = {
  getVoices: () => voces,
  cancel() {},
  speak(u) {
    hablados.push({ texto: u.text, rate: u.rate, voz: u.voice });
  },
  addEventListener(tipo, fn) {
    if (tipo === "voiceschanged") alVoces = fn;
  },
};
globalThis.speechSynthesis = w.speechSynthesis;
w.alert = (mensaje) => {
  alertas.push(mensaje);
};
globalThis.alert = w.alert;
globalThis.SpeechSynthesisUtterance = class SpeechSynthesisUtterance {
  constructor(text) {
    this.text = text;
    this.lang = "";
    this.rate = 1;
    this.voice = null;
  }
};

const audios = [];
class AudioFalso {
  constructor(src) {
    this.src = src || "";
    this.playbackRate = 1;
    this.listeners = {};
    this.resultado = Promise.resolve();
    audios.push(this);
  }
  addEventListener(tipo, fn) {
    this.listeners[tipo] = fn;
  }
  pause() {
    this.pausado = true;
  }
  play() {
    return this.resultado;
  }
}
w.Audio = AudioFalso;
globalThis.Audio = AudioFalso;

let resolverManifiesto;
globalThis.fetch = () =>
  new Promise((resolve) => {
    resolverManifiesto = resolve;
  });

const alertas = [];
const { archivoDe, hablar, hayTTS } = await import("../web/js/tts.js");
const { hablarCaracter, cortarCaracter, urlCaracter } =
  await import("../web/js/nucleo/audio.js");
const { pitido, reiniciarPitido } = await import("../web/js/nucleo/sonidos.js");

function tick() {
  return new Promise((r) => setTimeout(r, 0));
}

describe("Dado el manifiesto de audio todavía en camino", () => {
  test("cuando se pide el archivo, entonces todavía no hay clave", () => {
    // Dado
    // Cuando
    const archivo = archivoDe("你好");

    // Entonces
    assert.equal(archivo, null);
    assert.equal(hayTTS(), true);
  });

  test("cuando el manifiesto llega, entonces un carácter usa el pinyin y una frase el texto", async () => {
    // Dado
    resolverManifiesto(
      new Response(JSON.stringify({ 你好: "nihao.mp3", "你|nǐ": "ni.mp3" }), {
        status: 200,
      }),
    );

    // Cuando
    hablar("你好");
    hablar("你", { pinyin: "Nǐ", lento: true });
    await tick();

    // Entonces
    assert.equal(archivoDe("你好"), "nihao.mp3");
    assert.equal(archivoDe("你", "nǐ"), "ni.mp3");
    assert.deepEqual(
      audios.slice(-2).map((a) => ({ src: a.src, rate: a.playbackRate })),
      [
        { src: "/audio/nihao.mp3", rate: 1 },
        { src: "/audio/ni.mp3", rate: 0.75 },
      ],
    );
    assert.equal(audios[audios.length - 2].pausado, true);
  });
});

describe("Dado un texto que no está en el manifiesto", () => {
  test("cuando hay voz zh-CN, entonces habla con esa voz y la velocidad lenta", () => {
    // Dado
    voces.splice(0, voces.length, { lang: "zh-CN" });
    alVoces();
    hablados.length = 0;

    // Cuando
    const ok = hablar("再见", { lento: true });

    // Entonces
    assert.equal(ok, true);
    assert.equal(hablados.length, 1);
    assert.equal(hablados[0].texto, "再见");
    assert.equal(hablados[0].rate, 0.6);
    assert.deepEqual(hablados[0].voz, { lang: "zh-CN" });
  });

  test("cuando el mp3 falla, entonces cae a la voz", async () => {
    // Dado
    hablados.length = 0;
    const antes = audios.length;

    // Cuando
    hablar("你好");
    audios[antes].resultado = Promise.reject(new Error("red"));
    await audios[antes].play().catch(() => {});
    audios[antes].listeners.error?.();
    await tick();

    // Entonces
    assert.equal(
      hablados.some((h) => h.texto === "你好"),
      true,
    );
  });

  test("cuando el navegador bloquea el autoplay, entonces no insiste con la voz", async () => {
    // Dado
    hablados.length = 0;
    const previo = AudioFalso.prototype.play;
    AudioFalso.prototype.play = function () {
      return Promise.reject(
        Object.assign(new Error("bloqueado"), { name: "NotAllowedError" }),
      );
    };

    // Cuando
    hablar("你好");
    await tick();
    AudioFalso.prototype.play = previo;

    // Entonces
    assert.deepEqual(hablados, []);
  });

  test("cuando no hay síntesis ni grabación, entonces avisa", () => {
    // Dado
    delete w.speechSynthesis;
    alertas.length = 0;

    // Cuando
    const ok = hablar("没有");

    // Entonces
    assert.equal(ok, false);
    assert.equal(alertas.length, 1);
    w.speechSynthesis = globalThis.speechSynthesis;
  });
});

describe("Dado el audio de un carácter", () => {
  test("cuando se arma la URL, entonces el nombre son los codepoints en hexa", () => {
    // Dado
    const texto = "你";

    // Cuando
    const url = urlCaracter(texto);

    // Entonces
    assert.equal(url, "/audio/caracteres/4f60.mp3");
  });

  test("cuando el mp3 arranca, entonces devuelve true y corta lo anterior al siguiente", async () => {
    // Dado
    hablados.length = 0;

    // Cuando
    const ok = hablarCaracter("你");
    const primero = audios.at(-1);
    cortarCaracter();
    primero.listeners = primero.listeners || {};
    if (primero.onerror) primero.onerror();

    // Entonces
    assert.equal(ok, true);
    assert.equal(primero.src.endsWith("/4f60.mp3"), true);
    assert.equal(primero.pausado, true);
    assert.deepEqual(hablados, []);
  });

  test("cuando play rechaza por otro motivo, entonces cae a la voz", async () => {
    // Dado
    hablados.length = 0;
    AudioFalso.prototype.play = function () {
      return Promise.reject(
        Object.assign(new Error("roto"), { name: "NotSupportedError" }),
      );
    };

    // Cuando
    hablarCaracter("好");
    await tick();
    AudioFalso.prototype.play = function () {
      return this.resultado;
    };

    // Entonces
    assert.equal(
      hablados.some((h) => h.texto === "好"),
      true,
    );
  });

  test("cuando no hay constructor de Audio, entonces usa la voz", () => {
    // Dado
    hablados.length = 0;
    const AudioPrevio = globalThis.Audio;
    globalThis.Audio = undefined;
    w.Audio = undefined;

    // Cuando
    const ok = hablarCaracter("水");
    globalThis.Audio = AudioPrevio;
    w.Audio = AudioPrevio;

    // Entonces
    assert.equal(ok, true);
    assert.equal(hablados.at(-1).texto, "水");
  });
});

describe("Dado el pitido de una respuesta", () => {
  test("cuando el contexto de audio no se puede crear, entonces no suena", () => {
    // Dado
    reiniciarPitido();

    // Cuando
    const ok = pitido(true, function AudioRoto() {
      throw new Error("sin audio");
    });

    // Entonces
    assert.equal(ok, false);
  });

  test("cuando se reinicia y hay contexto, entonces el acierto suena", () => {
    // Dado
    reiniciarPitido();
    w.AudioContext = function () {
      this.currentTime = 0;
      this.state = "suspended";
      this.destination = {};
      this.resume = () => {};
      this.createGain = () => ({
        gain: {
          setValueAtTime() {},
          exponentialRampToValueAtTime() {},
        },
        connect() {},
      });
      this.createOscillator = () => ({
        type: "",
        frequency: { setValueAtTime() {}, linearRampToValueAtTime() {} },
        connect() {},
        start() {},
        stop() {},
      });
    };

    // Cuando
    const ok = pitido(false);

    // Entonces
    assert.equal(ok, true);
  });
});
