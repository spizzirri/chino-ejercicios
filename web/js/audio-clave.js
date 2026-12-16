// Clave de audio compartida (app y scripts): texto sin espacios; un carácter suelto lleva además su pinyin
// (los polifónicos como 觉 jiào/jué suenan según el pinyin que se muestra).
export function claveAudio(texto, pinyin) {
  const t = String(texto || "").replace(/\s+/g, "");
  const han = [...t].filter((c) => /\p{Script=Han}/u.test(c)).length;
  return han === 1 && [...t].length === 1 && pinyin
    ? t + "|" + String(pinyin).trim().toLowerCase()
    : t;
}
