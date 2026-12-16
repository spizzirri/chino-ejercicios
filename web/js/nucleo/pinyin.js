// Clase de tono (t1–t4) a partir de las marcas combinantes del pinyin. Vacío = tono neutro o sin marca.
export function claseTono(pinyin) {
  const n = (pinyin || "").normalize("NFD");
  if (/\u0304/.test(n)) return "t1";
  if (/\u0301/.test(n)) return "t2";
  if (/\u030c/.test(n)) return "t3";
  if (/\u0300/.test(n)) return "t4";
  return "";
}

export function sinTildes(s) {
  // La ü con tono se descompone en u + diéresis. Si se sacan las marcas primero, «lǜ» queda «lu» y el reemplazo por v no corre.
  return (s || "")
    .normalize("NFD")
    .replace(/u\u0308/gi, "v")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
