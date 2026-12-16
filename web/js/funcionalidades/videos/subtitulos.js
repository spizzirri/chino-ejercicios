// Subtítulos a partir de la transcripción del JSON. Puro: no toca el DOM.
// Cada pista (hanzi, pinyin, español) sale del mismo tramo de tiempo.

const PISTAS = {
  hanzi: (linea) =>
    (linea.personaje ? linea.personaje + "：" : "") + (linea.hanzi || ""),
  pinyin: (linea) => linea.pinyin || "",
  es: (linea) => linea.es || "",
};

export function textoCue(linea, pista) {
  const armar = PISTAS[pista];
  if (!linea || !armar) return "";
  return armar(linea);
}

export function marcaVtt(segundos) {
  let totalMs = Math.round(Math.max(0, Number(segundos) || 0) * 1000);
  const ms = totalMs % 1000;
  let resto = Math.floor(totalMs / 1000);
  const s = resto % 60;
  resto = Math.floor(resto / 60);
  const m = resto % 60;
  const h = Math.floor(resto / 60);
  const pad = (n, w = 2) => String(n).padStart(w, "0");
  return pad(h) + ":" + pad(m) + ":" + pad(s) + "." + pad(ms, 3);
}

export function armarVtt(transcripcion, pista) {
  const cues = [];
  (transcripcion || []).forEach((linea, i) => {
    const inicio = Number(linea.inicio_s);
    const fin = Number(linea.fin_s);
    const texto = textoCue(linea, pista).trim();
    if (!(fin > inicio) || !texto) return;
    cues.push(
      i + 1 + "\n" + marcaVtt(inicio) + " --> " + marcaVtt(fin) + "\n" + texto,
    );
  });
  return "WEBVTT\n\n" + (cues.length ? cues.join("\n\n") + "\n" : "");
}

// El instante `fin_s` ya pertenece al silencio o a la réplica siguiente.
export function cuesEn(transcripcion, tiempo) {
  const t = Number(tiempo);
  if (!Number.isFinite(t)) return [];
  return (transcripcion || []).filter(
    (linea) => t >= Number(linea.inicio_s) && t < Number(linea.fin_s),
  );
}

export function formatearDuracion(segundos) {
  const s = Math.max(0, Math.round(Number(segundos) || 0));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}

export function formatearMarca(segundos) {
  const s = Math.max(0, Math.floor(Number(segundos) || 0));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}

// unidades: [desde, hasta], como viene en el JSON.
export function textoUnidades(unidades) {
  if (!Array.isArray(unidades) || !unidades.length) return "";
  if (unidades.length === 1) return "Unidad " + unidades[0];
  return "Unidades " + unidades[0] + "–" + unidades[unidades.length - 1];
}
