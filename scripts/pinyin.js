// Pinyin por palabras: diccionario del libro (con tonos neutros y sandhi correctos) + pinyin-pro como respaldo por carácter.
let pp = null;
try {
  pp = require("/workspace/chino-ejercicios-tools/node_modules/pinyin-pro");
} catch {}
const DICT = {
  王一雪: "Wáng Yīxuě",
  王一飞: "Wáng Yīfēi",
  一飞: "Yīfēi",
  家月: "Jiāyuè",
  小雪: "Xiǎoxuě",
  小明: "Xiǎomíng",
  同乐: "Tónglè",
  小胡: "Xiǎo Hú",
  刘小雪: "Liú Xiǎoxuě",
  刘小明: "Liú Xiǎomíng",
  同学们: "tóngxuémen",
  学生们: "xuéshengmen",
  朋友们: "péngyoumen",
  你们: "nǐmen",
  他们: "tāmen",
  她们: "tāmen",
  老师好: "lǎoshī hǎo",
  大家好: "dàjiā hǎo",
  您好: "nín hǎo",
  哪国人: "nǎ guó rén",
  中国人: "Zhōngguórén",
  法国人: "Fǎguórén",
  泰国人: "Tàiguórén",
  不是: "bú shì",
  是的: "shì de",
  好的: "hǎo de",
  一个: "yí ge",
  两个: "liǎng ge",
  几个: "jǐ ge",
  这个: "zhège",
  哪个: "nǎge",
  四十个: "sìshí ge",
  星期日: "xīngqīrì",
  星期天: "xīngqītiān",
  星期六: "xīngqīliù",
  星期几: "xīngqī jǐ",
  几号: "jǐ hào",
  几点: "jǐ diǎn",
  几岁: "jǐ suì",
  九月: "jiǔ yuè",
  八号: "bā hào",
  不会: "bú huì",
  不想: "bù xiǎng",
  不能: "bù néng",
  不要: "búyào",
  不去: "bú qù",
  不贵: "bú guì",
  不大: "bú dà",
  不忙: "bù máng",
  不好: "bù hǎo",
  不知道: "bù zhīdào",
  听不见: "tīng bu jiàn",
  手机号: "shǒujīhào",
  多少钱: "duōshao qián",
  三块五: "sān kuài wǔ",
  五块钱: "wǔ kuài qián",
  一斤: "yì jīn",
  一杯: "yì bēi",
  一件: "yí jiàn",
  一本: "yì běn",
  一家: "yì jiā",
  一只: "yì zhī",
  第二本: "dì-èr běn",
  第一: "dì-yī",
  第二: "dì-èr",
  一三九: "yāo sān jiǔ",
  一八六: "yāo bā liù",
  八点四十: "bā diǎn sìshí",
  十点十分: "shí diǎn shí fēn",
  四点半: "sì diǎn bàn",
  六点半: "liù diǎn bàn",
  两点: "liǎng diǎn",
  七点: "qī diǎn",
  十分钟: "shí fēnzhōng",
  二十: "èrshí",
  十二: "shí'èr",
  四十: "sìshí",
  九百九十九: "jiǔbǎi jiǔshíjiǔ",
  一千五百二十八: "yìqiān wǔbǎi èrshíbā",
  二十二: "èrshí'èr",
  一百二十: "yìbǎi èrshí",
  看一看: "kàn yi kàn",
  一下: "yíxià",
  一些: "yìxiē",
  一点儿: "yìdiǎnr",
  有点儿: "yǒudiǎnr",
  点儿: "diǎnr",
  一半: "yíbàn",
  太好了: "tài hǎo le",
  太多了: "tài duō le",
  太冷了: "tài lěng le",
  太晚了: "tài wǎn le",
  中国菜: "Zhōngguó cài",
  女孩子: "nǚháizi",
  男孩子: "nánháizi",
  中文书: "Zhōngwén shū",
  热水: "rè shuǐ",
  别的: "bié de",
  还要: "hái yào",
  还有: "hái yǒu",
  下雨: "xià yǔ",
  下雪: "xià xuě",
  了: "le",
  还: "hái",
  都: "dōu",
  得: "de",
  看见了: "kànjiàn le",
  大医院: "dà yīyuàn",
  学校书店: "xuéxiào shūdiàn",
  几口人: "jǐ kǒu rén",
  四口人: "sì kǒu rén",
  不客气: "bú kèqi",
  请坐: "qǐng zuò",
  去年: "qùnián",
  坐车: "zuò chē",
  上火车: "shàng huǒchē",
  会写: "huì xiě",
};
let MAX = 8;
function addVocab(lista) {
  for (const [h, p] of lista) if (!DICT[h]) DICT[h] = p;
}
const TONO = {
  ā: 1,
  á: 2,
  ǎ: 3,
  à: 4,
  ē: 1,
  é: 2,
  ě: 3,
  è: 4,
  ī: 1,
  í: 2,
  ǐ: 3,
  ì: 4,
  ō: 1,
  ó: 2,
  ǒ: 3,
  ò: 4,
  ū: 1,
  ú: 2,
  ǔ: 3,
  ù: 4,
  ǖ: 1,
  ǘ: 2,
  ǚ: 3,
  ǜ: 4,
};
const tono = (s) => {
  for (const c of s || "") if (TONO[c]) return TONO[c];
  return 0;
};
const charPy = (c) => (pp ? pp.pinyin(c, { toneSandhi: false }) : c);
const PUNT = {
  "，": ", ",
  "。": ". ",
  "！": "! ",
  "？": "? ",
  "：": ": ",
  "、": ", ",
  "“": "“",
  "”": "” ",
  "……": "… ",
  "…": "…",
  "；": "; ",
};
function pinyin(texto) {
  const segs = [];
  let i = 0;
  while (i < texto.length) {
    if (texto.startsWith("……", i)) {
      segs.push({ p: true, t: PUNT["……"] });
      i += 2;
      continue;
    }
    const c = texto[i];
    if (PUNT[c] !== undefined) {
      segs.push({ p: true, t: PUNT[c] });
      i++;
      continue;
    }
    if (!/\p{Script=Han}/u.test(c)) {
      segs.push({ p: true, t: c });
      i++;
      continue;
    }
    let hit = null;
    for (let L = Math.min(MAX, texto.length - i); L >= 1; L--) {
      const w = texto.substr(i, L);
      if (DICT[w]) {
        hit = w;
        break;
      }
    }
    if (hit) {
      segs.push({ w: hit, t: DICT[hit] });
      i += hit.length;
    } else {
      segs.push({ w: c, t: charPy(c), suelto: true });
      i++;
    }
  }
  // sandhi de 一 y 不 sueltos
  segs.forEach((s, k) => {
    if (!s.w || s.w.length !== 1 || !"一不".includes(s.w)) return;
    const sig = segs[k + 1],
      ant = segs[k - 1];
    const tn = sig && !sig.p ? tono(sig.t) : 0;
    if (s.w === "不") s.t = tn === 4 ? "bú" : "bù";
    else
      s.t =
        !sig || sig.p || (ant && ant.w && /[十第]$/.test(ant.w))
          ? "yī"
          : tn === 4
            ? "yí"
            : "yì";
  });
  let out = "";
  for (const s of segs) {
    if (s.p) {
      out = out.replace(/\s+$/, "") + s.t;
      continue;
    }
    out += (out && !/[\s“]$/.test(out) ? " " : "") + s.t;
  }
  out = out.replace(/\s+/g, " ").trim().replace(/“\s+/g, "“");
  return out.replace(
    /(^|[.!?…]\s+|“)([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])/g,
    (m, a, b) => a + b.toUpperCase(),
  );
}
module.exports = { pinyin, addVocab, DICT };
