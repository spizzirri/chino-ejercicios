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

export function urlCaracter(texto) {
  const nombre = Array.from(texto || "")
    .map((ch) => ch.codePointAt(0).toString(16))
    .join("-");
  return "/audio/caracteres/" + nombre + ".mp3";
}

let elemento = null;
let turno = 0;

function decirConVoz(texto) {
  if (!("speechSynthesis" in window)) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texto);
  u.lang = "zh-CN";
  u.rate = 0.8;
  if (voz || elegirVoz()) u.voice = voz;
  speechSynthesis.speak(u);
  return true;
}

// Corta lo anterior y prueba el mp3. Si el navegador no lo puede reproducir, cae a la voz.
export function hablarCaracter(texto) {
  const miTurno = ++turno;
  if (typeof window !== "undefined" && "speechSynthesis" in window)
    speechSynthesis.cancel();
  if (typeof Audio === "undefined") return decirConVoz(texto);
  if (!elemento) elemento = new Audio();
  const a = elemento;
  a.onerror = null;
  a.pause();
  let fallo = false;
  const caer = () => {
    if (fallo || miTurno !== turno) return;
    fallo = true;
    a.onerror = null;
    decirConVoz(texto);
  };
  a.onerror = caer;
  a.src = urlCaracter(texto);
  try {
    a.currentTime = 0;
  } catch {
    /* algunos navegadores no dejan antes de cargar */
  }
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
  if (typeof window !== "undefined" && "speechSynthesis" in window)
    speechSynthesis.cancel();
}
