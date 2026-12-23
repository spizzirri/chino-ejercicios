// Fachada de audio de caracteres: mp3 por codepoints y, si falta o falla, Web Speech zh-CN.
// Unidades sigue usando /js/tts.js (manifiesto propio). No se mezclan para no cambiar qué voz suena ahí.

let voz = null;
function elegirVoz() {
  if (!("speechSynthesis" in window)) return null;
  const voces = speechSynthesis.getVoices();
  voz =
    voces.find((v) => /zh[-_]CN|cmn/i.test(v.lang)) ||
    voces.find((v) => /^zh/i.test(v.lang)) ||
    null;
  return voz;
}
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  elegirVoz();
  speechSynthesis.addEventListener?.("voiceschanged", elegirVoz);
}

// 吧: 5427.mp3 era una frase larga mal etiquetada. El archivo nuevo evita la caché por URL.
const ARCHIVO_DE = { 吧: "5427-2" };

export function urlCaracter(texto) {
  const t = String(texto || "");
  const nombre =
    ARCHIVO_DE[t] ||
    Array.from(t)
      .map((ch) => ch.codePointAt(0).toString(16))
      .join("-");
  return "/audio/caracteres/" + nombre + ".mp3";
}

let elemento = null;
let turno = 0;
// Chromium recolecta la utterance si no queda una referencia viva: onend no dispara.
let utteranceViva = null;

function hayVoz() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

// En Android, cancel() en reposo o cancel()+speak() en el mismo tick puede tragar la voz.
function cortarVoz() {
  if (!hayVoz()) return;
  const colgada =
    speechSynthesis.paused ||
    speechSynthesis.speaking ||
    speechSynthesis.pending;
  if (speechSynthesis.paused && typeof speechSynthesis.resume === "function")
    speechSynthesis.resume();
  if (colgada) speechSynthesis.cancel();
  utteranceViva = null;
}

function decirConVoz(texto) {
  if (!hayVoz()) return false;
  cortarVoz();
  const u = new SpeechSynthesisUtterance(texto);
  utteranceViva = u;
  u.lang = "zh-CN";
  u.rate = 0.8;
  if (voz || elegirVoz()) u.voice = voz;
  const soltar = () => {
    if (utteranceViva === u) utteranceViva = null;
  };
  u.onend = soltar;
  u.onerror = soltar;
  speechSynthesis.speak(u);
  return true;
}

function srcActual(a) {
  if (typeof a.getAttribute === "function") return a.getAttribute("src") || "";
  return a.src || "";
}

// El mismo <audio> tiene que poder rearrancar: si no, el segundo toque queda mudo.
function preparar(a, url) {
  a.onerror = null;
  a.pause();
  const misma = srcActual(a) === url;
  if (!misma) a.src = url;
  else if (typeof a.load === "function") {
    try {
      a.load();
    } catch {
      /* si load no está, se intenta igual con currentTime */
    }
  }
  try {
    a.currentTime = 0;
  } catch {
    /* algunos navegadores no dejan antes de cargar */
  }
}

// Corta lo anterior y prueba el mp3. Si el navegador no lo puede reproducir, cae a la voz.
export function hablarCaracter(texto) {
  const miTurno = ++turno;
  cortarVoz();
  if (typeof Audio === "undefined") return decirConVoz(texto);
  if (!elemento) elemento = new Audio();
  const a = elemento;
  let fallo = false;
  const caer = () => {
    if (fallo || miTurno !== turno) return;
    fallo = true;
    a.onerror = null;
    decirConVoz(texto);
  };
  preparar(a, urlCaracter(texto));
  a.onerror = caer;
  let promesa;
  try {
    promesa = a.play();
  } catch {
    caer();
    return false;
  }
  if (promesa && typeof promesa.catch === "function") {
    promesa.catch((err) => {
      if (err && err.name === "AbortError") return;
      caer();
    });
  }
  return true;
}

export function cortarCaracter() {
  turno++;
  if (elemento) {
    elemento.pause();
    elemento.onerror = null;
  }
  cortarVoz();
}
