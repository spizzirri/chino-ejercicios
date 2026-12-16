// Tests del audio: claves, manifiesto (cubre todo el inventario de D1, archivos existen, límites de Workers Static Assets)
// y tts.js (MP3 primero, Web Speech de respaldo) con Audio/speechSynthesis/fetch falsos.
// Uso: node scripts/test-audio.mjs   (requiere haber corrido audio_gen/inventario.mjs y publicar_audio.py)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
const raiz = path.resolve(import.meta.dirname, ".."),
  web = path.join(raiz, "web");
let n = 0;
const ok = (c, m) => {
  assert.ok(c, m);
  n++;
};
const { claveAudio } = await import(path.join(web, "js/audio-clave.js"));
ok(claveAudio("你 好") === "你好", "sin espacios");
ok(
  claveAudio("觉", "Jiào ") === "觉|jiào" && claveAudio("觉") === "觉",
  "carácter suelto + pinyin",
);
ok(
  claveAudio("老师", "lǎoshī") === "老师",
  "palabra: el pinyin no cambia la clave",
);
// ---- manifiesto
const man = JSON.parse(
  fs.readFileSync(path.join(web, "audio/manifest.json"), "utf8"),
);
const inv = JSON.parse(
  fs.readFileSync(path.join(raiz, "audio_gen/inventario.json"), "utf8"),
);
for (const it of inv)
  ok(man[it.clave], "el manifiesto cubre «" + it.clave + "»");
const archivos = new Set(Object.values(man));
let total = 0;
for (const f of archivos) {
  const p = path.join(web, "audio", f);
  ok(fs.existsSync(p), f + " existe");
  const s = fs.statSync(p).size;
  total += s;
  ok(s > 1000 && s < 25 * 1024 * 1024, f + " tamaño válido");
  ok(/^[0-9a-f]{12}\.mp3$/.test(f), f + " nombre determinista");
}
const enDisco = fs
  .readdirSync(path.join(web, "audio"))
  .filter((f) => f.endsWith(".mp3"));
ok(
  enDisco.every((f) => archivos.has(f)),
  "no hay mp3 huérfanos",
);
const todos = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    fs.statSync(p).isDirectory() ? walk(p) : todos.push(p);
  }
})(web);
ok(
  todos.length < 20000,
  "menos de 20.000 archivos (límite de Static Assets): " + todos.length,
);
// polifónicos: misma grafía, pinyin distinto → archivos distintos si ambos están
const poli = Object.keys(man).filter((k) => k.includes("|"));
const porChar = {};
for (const k of poli) (porChar[k.split("|")[0]] ||= new Set()).add(man[k]);
ok(
  Object.keys(porChar).length > 100,
  "caracteres sueltos con su pinyin: " + Object.keys(porChar).length,
);
// ---- tts.js con falsos
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "chinito-au-"));
fs.writeFileSync(
  path.join(tmp, "audio-clave.js"),
  fs.readFileSync(path.join(web, "js/audio-clave.js"), "utf8"),
);
fs.writeFileSync(
  path.join(tmp, "tts.js"),
  fs
    .readFileSync(path.join(web, "js/tts.js"), "utf8")
    .replaceAll('"/js/', '"./'),
);
const audios = [],
  habladas = [];
class FakeAudio {
  constructor(src) {
    this.src = src;
    this.ls = {};
    this.playbackRate = 1;
    audios.push(this);
  }
  addEventListener(t, f) {
    this.ls[t] = f;
  }
  play() {
    this.jugando = true;
    return FakeAudio.falla
      ? Promise.reject(
          Object.assign(new Error("x"), { name: "NotSupportedError" }),
        )
      : Promise.resolve();
  }
  pause() {
    this.jugando = false;
  }
}
globalThis.window = globalThis;
globalThis.Audio = FakeAudio;
globalThis.SpeechSynthesisUtterance = function (t) {
  this.text = t;
};
globalThis.speechSynthesis = {
  getVoices: () => [{ lang: "zh-CN" }],
  speak: (u) => habladas.push(u.text),
  cancel() {},
  addEventListener() {},
};
globalThis.alert = () => {};
globalThis.fetch = async (u) => ({
  ok: u === "/audio/manifest.json",
  json: async () => man,
});
const T = await import(path.join(tmp, "tts.js"));
const espera = () => new Promise((r) => setTimeout(r, 20));
T.hablar("你好");
await espera();
const k = Object.keys(man).find((x) => !x.includes("|") && [...x].length === 2);
audios.length = 0;
habladas.length = 0;
T.hablar(k);
await espera();
ok(
  audios.length === 1 &&
    audios[0].src === "/audio/" + man[k] &&
    habladas.length === 0,
  "texto con MP3: suena el MP3, no Web Speech",
);
const c = poli[0];
audios.length = 0;
T.hablar(c.split("|")[0], { pinyin: c.split("|")[1] });
await espera();
ok(
  audios[0].src === "/audio/" + man[c],
  "carácter + pinyin: la grabación de esa lectura",
);
audios.length = 0;
T.hablar(k, { lento: true });
await espera();
ok(audios[0].playbackRate === 0.75, "más lento = playbackRate 0.75");
audios.length = 0;
habladas.length = 0;
T.hablar("这是一个新的句子，没有录音");
await espera();
ok(
  audios.length === 0 && habladas.length === 1,
  "texto sin MP3 (ejercicio nuevo): Web Speech",
);
audios.length = 0;
habladas.length = 0;
T.hablar(k);
await espera();
audios[0].ls.error();
audios[0].ls.error();
ok(habladas.length === 1, "si el MP3 falla, cae a Web Speech una sola vez");
FakeAudio.falla = true;
audios.length = 0;
habladas.length = 0;
T.hablar(k);
await espera();
ok(habladas.length === 1, "si play() falla, Web Speech");
FakeAudio.falla = false;
const a1 = ((audios.length = 0), T.hablar(k), audios[0]);
await espera();
T.hablar(k);
ok(a1.jugando === false, "un audio nuevo corta el anterior");
// ---- SW
const sw = fs.readFileSync(path.join(web, "sw.js"), "utf8");
ok(
  /AUDIO_CACHE/.test(sw) &&
    /startsWith\("\/audio\/"\)/.test(sw) &&
    !/\.mp3",\s*\]/.test(sw),
  "SW: cache-first para /audio/ y sin precachear MP3",
);
console.log(
  "OK: " +
    n +
    " aserciones · " +
    archivos.size +
    " mp3 · " +
    (total / 1e6).toFixed(1) +
    " MB",
);
