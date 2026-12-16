// Segmentador de chino para las palabras tocables (sin DOM: corre igual en el navegador y en Node).
// Usa el vocabulario acumulado de las unidades 1..N (el de la teoría de cada unidad): coincidencia más larga primero y,
// si ninguna palabra coincide, carácter suelto con su pinyin/significado (o «parte de …» si solo aparece dentro de otras palabras).
// Límites: no hay análisis gramatical. Una palabra que no está en el vocabulario se parte en caracteres, y una palabra
// del vocabulario puede "comerse" caracteres de otra más larga que no esté (ej. 不 + 是 vs 不是: gana la más larga).

const HAN = /\p{Script=Han}/u;
const VOCALES = "aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ";
// Una sílaba de pinyin: inicial opcional + vocales + n/ng/r final (solo si lo que sigue no es vocal).
const SILABA = new RegExp(
  "(?:[zcs]h|[bpmfdtnlgkhjqxrzcsyw])?[" +
    VOCALES +
    "]+(?:ng|n|r)?(?![" +
    VOCALES +
    "])",
  "giu",
);

export function silabas(pinyin) {
  return String(pinyin)
    .replace(/['’]/g, " ")
    .split(/\s+/)
    .flatMap((p) => p.match(SILABA) || []);
}

// vocab: [{ hanzi, pinyin, significado }] acumulado (si una palabra se repite en dos unidades gana la primera).
export function construirDic(vocab) {
  const palabras = new Map(),
    chars = new Map();
  let max = 1;
  for (const v of vocab) {
    if (!v || !v.hanzi || palabras.has(v.hanzi)) continue;
    palabras.set(v.hanzi, {
      hanzi: v.hanzi,
      pinyin: v.pinyin,
      significado: v.significado,
    });
    max = Math.max(max, [...v.hanzi].length);
  }
  for (const [hz, v] of palabras)
    if ([...hz].length === 1)
      chars.set(hz, {
        hanzi: hz,
        pinyin: v.pinyin,
        significado: v.significado,
        parteDe: null,
      });
  for (const [hz, v] of palabras) {
    const cs = [...hz];
    if (cs.length < 2 || !cs.every((c) => HAN.test(c))) continue;
    const sil = silabas(v.pinyin);
    if (sil.length !== cs.length) continue; // p. ej. 点儿 (diǎnr): no se puede alinear
    cs.forEach((c, i) => {
      if (!chars.has(c))
        chars.set(c, {
          hanzi: c,
          pinyin: sil[i].toLowerCase(),
          significado: null,
          parteDe: hz + " (" + v.significado + ")",
        });
    });
  }
  return { palabras, chars, max };
}

// → [{ t, han: boolean, entrada: { hanzi, pinyin, significado, parteDe?, palabra: boolean } | null }]
export function segmentar(texto, dic) {
  const cs = [...String(texto)],
    out = [];
  let noHan = "";
  const vaciar = () => {
    if (noHan) {
      out.push({ t: noHan, han: false, entrada: null });
      noHan = "";
    }
  };
  for (let i = 0; i < cs.length;) {
    if (!HAN.test(cs[i])) {
      noHan += cs[i];
      i++;
      continue;
    }
    vaciar();
    let hit = null;
    for (let L = Math.min(dic.max, cs.length - i); L >= 2; L--) {
      const w = cs.slice(i, i + L).join("");
      if (!/^\p{Script=Han}+$/u.test(w)) continue;
      const e = dic.palabras.get(w);
      if (e) {
        hit = { t: w, entrada: { ...e, palabra: true } };
        break;
      }
    }
    if (!hit) {
      const c = cs[i],
        e = dic.chars.get(c);
      hit = {
        t: c,
        entrada: e
          ? { ...e, palabra: false }
          : {
              hanzi: c,
              pinyin: null,
              significado: null,
              parteDe: null,
              palabra: false,
            },
      };
    }
    out.push({ t: hit.t, han: true, entrada: hit.entrada });
    i += [...hit.t].length;
  }
  vaciar();
  return out;
}
