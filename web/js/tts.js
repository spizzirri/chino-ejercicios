// Audio en chino. Primero grabaciones/MP3 servidos por el Worker (/audio/, ver /audio/manifest.json):
// en Linux muchas veces no hay ninguna voz china para Web Speech y no sonaba nada. Si el texto no tiene MP3
// (p. ej. un ejercicio nuevo publicado por POST /ejercicios) o el MP3 falla, cae a Web Speech API (zh-CN).
import { claveAudio } from "/js/audio-clave.js";

let voz = null;
function elegirVoz() {
  if (!("speechSynthesis" in window)) return null;
  const voces = speechSynthesis.getVoices();
  voz =
    voces.find((v) => /zh[-_]CN/i.test(v.lang)) ||
    voces.find((v) => /^zh/i.test(v.lang)) ||
    null;
  return voz;
}
if ("speechSynthesis" in window) {
  elegirVoz();
  speechSynthesis.addEventListener?.("voiceschanged", elegirVoz);
}

// Manifiesto clave → archivo. Se pide una vez; el service worker lo guarda para usarlo offline.
let manifiesto = null;
const cargando = fetch("/audio/manifest.json")
  .then((r) => (r.ok ? r.json() : {}))
  .catch(() => ({}))
  .then((m) => (manifiesto = m || {}));

let sonando = null;
function detener() {
  if (sonando) {
    sonando.pause();
    sonando = null;
  }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}

export function hayTTS() {
  return "speechSynthesis" in window || typeof Audio !== "undefined";
}
export function archivoDe(texto, pinyin) {
  if (!manifiesto) return null;
  return (
    manifiesto[claveAudio(texto, pinyin)] ||
    manifiesto[claveAudio(texto)] ||
    null
  );
}

function sintetizar(texto, { lento = false, silencioso = false } = {}) {
  if (!("speechSynthesis" in window)) {
    if (!silencioso)
      alert(
        "No hay audio para este texto y tu navegador no tiene síntesis de voz.",
      );
    return false;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texto);
  u.lang = "zh-CN";
  if (voz || elegirVoz()) u.voice = voz;
  u.rate = lento ? 0.6 : 0.85;
  speechSynthesis.speak(u);
  return !!voz;
}

// opciones: { lento, silencioso, pinyin } — pinyin elige la grabación correcta de un carácter polifónico.
export function hablar(texto, opciones = {}) {
  detener();
  if (manifiesto === null) {
    cargando.then(() => hablar(texto, opciones));
    return true;
  }
  const archivo = archivoDe(texto, opciones.pinyin);
  if (!archivo) return sintetizar(texto, opciones);
  const a = new Audio("/audio/" + archivo);
  a.playbackRate = opciones.lento ? 0.75 : 1;
  sonando = a;
  let caido = false;
  const caer = () => {
    if (caido || sonando !== a) return;
    caido = true;
    sonando = null;
    sintetizar(texto, { ...opciones, silencioso: true });
  };
  a.addEventListener("error", caer);
  a.play().catch((e) => {
    if (e && e.name === "NotAllowedError") return;
    caer();
  }); // sin gesto del usuario no se insiste
  return true;
}
