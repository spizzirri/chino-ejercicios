// Amplía el banco (x4): completa cada Lección 1–3 hasta OBJETIVO ejercicios a partir del material del libro
// (vocabulario por lección, diálogos y ejemplos de gramática de teoria-libro-a/b.js) y agrega a cada
// ordenar_oracion 2–3 fichas distractoras (solo vocabulario de esa unidad o anteriores) + su pinyin.
const { pinyin } = require("./pinyin.js");
const OBJETIVO = 26;
const han = (s) => String(s).match(/\p{Script=Han}/gu) || [];
const tieneHan = (s) => /\p{Script=Han}/u.test(String(s));
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
}
const hash = (str) => {
  let x = 2166136261;
  for (const c of str) {
    x ^= c.codePointAt(0);
    x = Math.imul(x, 16777619);
  }
  return x >>> 0;
};
const mezclar = (a, r) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const esNombre = (v) =>
  /^[A-ZĀÁǍÀĒÉĚÈŌÓǑÒ]/.test(v.pinyin) ||
  /apellido|nombre propio|\(nombre|AI del libro/i.test(v.significado);
const nucleo = (s) =>
  s
    .toLowerCase()
    .split(/[,;/(]/)[0]
    .trim();
// Sinónimos o pares intercambiables: nunca se usan como distractor si el otro está en la respuesta.
const SINONIMOS = [
  ["你", "您"],
  ["他", "她", "它"],
  ["星期日", "星期天"],
  ["没关系", "没事"],
  ["这儿", "这里"],
  ["那儿", "那里", "那边"],
  ["哪儿", "哪里"],
  ["二", "两"],
  ["块", "元"],
  ["很", "非常", "真", "太", "有点儿", "一点儿"],
  ["不", "没"],
  ["看见", "见"],
  ["听见", "听"],
  ["睡觉", "睡"],
  ["一些", "些"],
  ["饭店", "店"],
  ["读", "读书"],
  ["们", "大家"],
];
const PARTICULAS = new Set(["了", "的", "吗", "呢", "吧", "们", "儿", "些"]);

function vocabAcum(T, u) {
  const m = new Map();
  for (let k = 1; k <= u; k++)
    for (const [hanzi, py, sig] of T[k].vocab)
      if (!m.has(hanzi))
        m.set(hanzi, { hanzi, pinyin: py, significado: sig, unidad: k });
  return [...m.values()];
}
function tokenizar(frase, palabras) {
  const limpio = frase.replace(/[^\p{Script=Han}]/gu, "");
  const out = [];
  let i = 0;
  while (i < limpio.length) {
    let hit = limpio[i];
    for (let L = Math.min(4, limpio.length - i); L >= 2; L--) {
      const w = limpio.substr(i, L);
      if (palabras.has(w)) {
        hit = w;
        break;
      }
    }
    out.push(hit);
    i += hit.length;
  }
  return out;
}
function distractores(respuesta, u, T, r, cuantos) {
  const vocab = vocabAcum(T, u).filter(
    (v) =>
      !esNombre(v) &&
      !/\s/.test(v.hanzi) &&
      v.hanzi.length <= 3 &&
      !PARTICULAS.has(v.hanzi),
  );
  const enResp = new Set(respuesta),
    chars = new Set(respuesta.join(""));
  const bloqueados = new Set();
  for (const g of SINONIMOS)
    if (
      g.some(
        (w) =>
          enResp.has(w) || ([...w].every((c) => chars.has(c)) && w.length > 1),
      )
    )
      g.forEach((w) => bloqueados.add(w));
  const ok = (v) =>
    !enResp.has(v.hanzi) &&
    !bloqueados.has(v.hanzi) &&
    ![...v.hanzi].some((c) => chars.has(c));
  const deUnidad = mezclar(
      vocab.filter((v) => v.unidad === u && ok(v)),
      r,
    ),
    previas = mezclar(
      vocab.filter((v) => v.unidad < u && ok(v)),
      r,
    );
  const out = [];
  for (const v of [...deUnidad.slice(0, 2), ...previas, ...deUnidad.slice(2)]) {
    if (out.length >= cuantos) break;
    if (
      !out.includes(v.hanzi) &&
      ![...v.hanzi].some((c) => out.join("").includes(c))
    )
      out.push(v.hanzi);
  }
  return out;
}
// Agrega distractores + pinyin a un ordenar_oracion (idempotente sobre la respuesta).
function mejorarOrdenar(e, T, frase) {
  const r = rng(hash(e.id));
  const cuantos = Math.min(
    e.respuesta.length >= 7 ? 3 : 2 + Math.floor(r() * 2),
    16 - e.respuesta.length,
  );
  const d = distractores(e.respuesta, e.unidad, T, r, cuantos);
  let o = mezclar([...e.respuesta, ...d], r);
  if (o.slice(0, e.respuesta.length).join("") === e.respuesta.join(""))
    o = [...o.slice(1), o[0]];
  return { ...e, opciones: o, pinyin: pinyin(frase || e.respuesta.join("")) };
}

// El alumno puede recibir esta pregunta suelta en un examen.
// Mostramos la intervención en chino y la intención de su propia respuesta.
function consignaDeDialogo(pregunta, sentido) {
  const respuesta = sentido.trim().replace(/\.$/, "");
  return (
    "«" + pregunta + "» Elegí la respuesta que significa «" + respuesta + "»."
  );
}

function ampliar(ej, U, T) {
  const nuevos = [];
  const FECHA = "2026-12-13";
  for (const uu of U) {
    const u = uu.n,
      t = T[u],
      tema = "Unidad " + u + " · " + uu.t;
    const acum = vocabAcum(T, u),
      palabras = new Set(acum.map((v) => v.hanzi));
    const porHanzi = new Map(acum.map((v) => [v.hanzi, v]));
    const claves = t.lecciones.map((l) =>
      l.claves.split(/\s+/).filter(Boolean),
    );
    // vocabulario por lección: las claves que son palabras del vocabulario; las palabras de la unidad sin lección van a la más corta
    const vocL = claves.map((ws) =>
      ws.filter((w) => porHanzi.has(w)).map((w) => porHanzi.get(w)),
    );
    for (const [hanzi] of t.vocab)
      if (!vocL.some((l) => l.some((v) => v.hanzi === hanzi))) {
        const k = vocL
          .map((l) => l.length)
          .indexOf(Math.min(...vocL.map((l) => l.length)));
        vocL[k].push(porHanzi.get(hanzi));
      }
    // frases por lección: diálogo i → lección i; ejemplos de gramática por coincidencia de claves
    const frL = [[], [], []];
    t.dialogos.forEach((d, i) =>
      d.lineas.forEach(([hablante, hz, es], j) =>
        frL[Math.min(i, 2)].push({ hz, es, hablante, dialogo: d, j }),
      ),
    );
    for (const g of t.gramatica)
      for (const [hz, es] of g.ejemplos) {
        const sc = claves.map((ws) =>
          ws.reduce(
            (a, w) => a + (hz.includes(w) ? w.length * w.length : 0),
            0,
          ),
        );
        let k = sc.indexOf(Math.max(...sc));
        if (Math.max(...sc) === 0)
          k = frL
            .map((x) => x.length)
            .indexOf(Math.min(...frL.map((x) => x.length)));
        frL[k].push({ hz, es });
      }
    const frasesUnidad = [];
    for (let k = Math.max(1, u - 1); k <= u; k++) {
      T[k].dialogos.forEach((d) =>
        d.lineas.forEach(([, hz, es]) => frasesUnidad.push({ hz, es })),
      );
      T[k].gramatica.forEach((g) =>
        g.ejemplos.forEach(([hz, es]) => frasesUnidad.push({ hz, es })),
      );
    }
    const lineasOtras = [];
    for (let k = 1; k < u; k++)
      T[k].dialogos.forEach((d) =>
        d.lineas.forEach(([, hz]) => {
          if (
            !/[？?]/.test(hz) &&
            han(hz).length >= 4 &&
            !/^[好对是没]/.test(hz)
          )
            lineasOtras.push(hz);
        }),
      );

    for (let l = 1; l <= 3; l++) {
      const r = rng(hash("u" + u + "l" + l + "x4"));
      const existentes = ej.filter((e) => e.unidad === u && e.leccion === l);
      const claveDe = (e) =>
        e.tipo +
        "|" +
        e.consigna +
        "|" +
        (e.audio || "") +
        "|" +
        (e.tipo === "ordenar_oracion" ? e.respuesta.join("") : "");
      const usadas = new Set([...ej, ...nuevos].map(claveDe));
      const ordenesUsados = new Set(
        [...ej, ...nuevos]
          .filter((e) => e.tipo === "ordenar_oracion")
          .map((e) => e.respuesta.join("")),
      );
      let falta = OBJETIVO - existentes.length,
        n = 0;
      const pre = "u" + String(u).padStart(2, "0") + "-l" + l + "-g";
      const base = () => ({
        id: pre + String(++n).padStart(2, "0"),
        tema,
        fecha: FECHA,
        unidad: u,
        leccion: l,
      });
      const voc = vocL[l - 1].filter(Boolean),
        vocSinNombres = voc.filter((v) => !esNombre(v));
      const frases = frL[l - 1].filter(
        (f) => !/[A-Za-z0-9]/.test(f.hz) && !tieneHan(f.es),
      );
      const poolSig = (v) => {
        const cand = acum.filter(
          (x) =>
            x.hanzi !== v.hanzi &&
            !esNombre(x) &&
            nucleo(x.significado) !== nucleo(v.significado) &&
            !x.significado.toLowerCase().includes(nucleo(v.significado)) &&
            !v.significado.toLowerCase().includes(nucleo(x.significado)) &&
            !SINONIMOS.some((g) => g.includes(x.hanzi) && g.includes(v.hanzi)),
        );
        const a = mezclar(
            cand.filter((x) => x.unidad === u),
            r,
          ),
          b = mezclar(
            cand.filter((x) => x.unidad < u),
            r,
          );
        const out = [];
        for (const x of [...a, ...b]) {
          if (out.length >= 3) break;
          if (
            !out.some(
              (y) => y.significado === x.significado || y.pinyin === x.pinyin,
            )
          )
            out.push(x);
        }
        return out.length === 3 ? out : null;
      };
      const parecida = (x, y) => {
        const A = new Set(han(x)),
          B = new Set(han(y));
        let c = 0;
        for (const z of A) if (B.has(z)) c++;
        return c / Math.max(1, Math.min(A.size, B.size)) > 0.5;
      };
      const opcs = (correcta, otras) => mezclar([correcta, ...otras], r);
      const gen = {
        or: frases.map((f) => () => {
          const resp = tokenizar(f.hz, palabras);
          if (
            resp.length < 2 ||
            resp.length > 10 ||
            ordenesUsados.has(resp.join(""))
          )
            return null;
          ordenesUsados.add(resp.join(""));
          return mejorarOrdenar(
            {
              ...base(),
              tipo: "ordenar_oracion",
              consigna: "Ordená las fichas para decir: «" + f.es + "»",
              opciones: resp,
              respuesta: resp,
              explicacion: "Traducción: " + f.es,
            },
            T,
            f.hz,
          );
        }),
        sig: vocSinNombres.map((v) => () => {
          const d = poolSig(v);
          if (!d) return null;
          return {
            ...base(),
            tipo: "opcion_multiple",
            consigna: "¿Qué significa «" + v.hanzi + "»?",
            audio: v.hanzi,
            opciones: opcs(
              v.significado,
              d.map((x) => x.significado),
            ),
            respuesta: v.significado,
            explicacion:
              v.hanzi + " (" + v.pinyin + ") = " + v.significado + ".",
          };
        }),
        esf: frases.map((f) => () => {
          const otras = mezclar(
            frasesUnidad.filter(
              (x) =>
                x.es !== f.es &&
                x.hz !== f.hz &&
                !tieneHan(x.es) &&
                !parecida(x.hz, f.hz) &&
                !x.es.includes(f.es) &&
                !f.es.includes(x.es),
            ),
            r,
          )
            .map((x) => x.es)
            .filter((x, i, a) => a.indexOf(x) === i)
            .slice(0, 3);
          if (otras.length < 3) return null;
          return {
            ...base(),
            tipo: "escuchar_elegir",
            consigna: "Escuchá la frase y elegí qué significa.",
            audio: f.hz,
            opciones: opcs(f.es, otras),
            respuesta: f.es,
            explicacion: f.hz + " (" + pinyin(f.hz) + ") = " + f.es,
          };
        }),
        dec: vocSinNombres.map((v) => () => {
          const d = poolSig(v);
          if (!d) return null;
          return {
            ...base(),
            tipo: "opcion_multiple",
            consigna: "¿Cómo se dice «" + v.significado + "» en chino?",
            opciones: opcs(
              v.hanzi,
              d.map((x) => x.hanzi),
            ),
            respuesta: v.hanzi,
            explicacion:
              "«" + v.significado + "» = " + v.hanzi + " (" + v.pinyin + ").",
          };
        }),
        omf: frases.map((f) => () => {
          const otras = mezclar(
            frasesUnidad.filter(
              (x) =>
                x.es !== f.es &&
                x.hz !== f.hz &&
                !tieneHan(x.es) &&
                !parecida(x.hz, f.hz) &&
                !x.es.includes(f.es) &&
                !f.es.includes(x.es),
            ),
            r,
          )
            .map((x) => x.es)
            .filter((x, i, a) => a.indexOf(x) === i)
            .slice(0, 3);
          if (otras.length < 3) return null;
          return {
            ...base(),
            tipo: "opcion_multiple",
            consigna: "¿Qué significa «" + f.hz + "»?",
            audio: f.hz,
            opciones: opcs(f.es, otras),
            respuesta: f.es,
            explicacion: f.hz + " (" + pinyin(f.hz) + ") = " + f.es,
          };
        }),
        esp: vocSinNombres.map((v) => () => {
          const d = poolSig(v);
          if (!d) return null;
          return {
            ...base(),
            tipo: "escuchar_elegir",
            consigna: "Escuchá la palabra y elegí qué significa.",
            audio: v.hanzi,
            opciones: opcs(
              v.significado,
              d.map((x) => x.significado),
            ),
            respuesta: v.significado,
            explicacion:
              v.hanzi + " (" + v.pinyin + ") = " + v.significado + ".",
          };
        }),
        resp: frases
          .filter(
            (f) =>
              f.dialogo &&
              /[？?]$/.test(f.hz) &&
              f.dialogo.lineas[f.j + 1] &&
              f.dialogo.lineas[f.j + 1][0] !== f.hablante,
          )
          .map((f) => () => {
            const sig = f.dialogo.lineas[f.j + 1];
            const otras = mezclar(
              lineasOtras.filter((x) => x !== sig[1]),
              r,
            ).slice(0, 3);
            if (otras.length < 3) return null;
            return {
              ...base(),
              tipo: "opcion_multiple",
              consigna: consignaDeDialogo(f.hz, sig[2]),
              opciones: opcs(sig[1], otras),
              respuesta: sig[1],
              explicacion: sig[1] + " (" + pinyin(sig[1]) + ") = " + sig[2],
            };
          }),
        un: [0, 1, 2].map(() => () => {
          const lista = mezclar(
            [
              ...voc,
              ...mezclar(
                t.vocab.map(([hz]) => porHanzi.get(hz)),
                r,
              ),
            ],
            r,
          );
          const grupo = [];
          for (const v of lista) {
            if (grupo.length >= 4) break;
            if (
              !grupo.some((x) => x.hanzi === v.hanzi || x.pinyin === v.pinyin)
            )
              grupo.push(v);
          }
          if (grupo.length < 4) return null;
          const pares = grupo.map((v) => ({
            hanzi: v.hanzi,
            pinyin: v.pinyin,
          }));
          return {
            ...base(),
            tipo: "unir_hanzi_pinyin",
            consigna: "Uní cada palabra de la lección con su pinyin.",
            opciones: pares,
            respuesta: Object.fromEntries(
              pares.map((p) => [p.hanzi, p.pinyin]),
            ),
            explicacion: grupo
              .map(
                (v) => v.hanzi + " = " + v.pinyin + " (" + v.significado + ")",
              )
              .join(" · "),
          };
        }),
        py: vocSinNombres.map((v) => () => {
          const d = mezclar(
            acum.filter(
              (x) =>
                x.hanzi !== v.hanzi &&
                x.pinyin !== v.pinyin &&
                x.pinyin.toLowerCase() !== v.pinyin.toLowerCase(),
            ),
            r,
          );
          const parecidos = [
            ...d.filter((x) => x.hanzi.length === v.hanzi.length),
            ...d,
          ]
            .map((x) => x.pinyin)
            .filter((x, i, a) => a.indexOf(x) === i)
            .slice(0, 3);
          if (parecidos.length < 3) return null;
          return {
            ...base(),
            tipo: "opcion_multiple",
            consigna: "¿Cuál es el pinyin de «" + v.hanzi + "»?",
            audio: v.hanzi,
            opciones: opcs(v.pinyin, parecidos),
            respuesta: v.pinyin,
            explicacion:
              v.hanzi +
              " se lee " +
              v.pinyin +
              " y significa «" +
              v.significado +
              "».",
          };
        }),
      };
      const colas = Object.fromEntries(
        Object.entries(gen).map(([k, v]) => [k, mezclar(v, r)]),
      );
      const orden = [
        "or",
        "sig",
        "esf",
        "dec",
        "or",
        "omf",
        "esp",
        "resp",
        "un",
        "py",
      ];
      let vuelta = 0;
      while (falta > 0 && orden.some((k) => colas[k].length) && vuelta < 500) {
        for (const k of orden) {
          if (falta <= 0) break;
          while (colas[k].length) {
            const e = colas[k].shift()();
            if (!e) continue;
            if (usadas.has(claveDe(e))) {
              n--;
              continue;
            }
            usadas.add(claveDe(e));
            nuevos.push(e);
            falta--;
            break;
          }
        }
        vuelta++;
      }
      if (falta > 0) console.warn("U" + u + " L" + l + ": faltan " + falta);
    }
  }
  return nuevos;
}
module.exports = { ampliar, mejorarOrdenar, tokenizar, OBJETIVO };
