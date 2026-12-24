// Genera seed/ejercicios-libro.json (con leccion) y seed/teoria-unidades.json a partir de:
// generar-ejercicios-libro.js (banco base), teoria-libro-a/b.js (teoría), ejercicios-extra-lecciones.js (extras por lección).
const fs = require("fs"),
  path = require("path");
const { out, U } = require("./generar-ejercicios-libro.js");
const { asignar, T } = require("./asignar-lecciones.js");
const EXTRA = require("./ejercicios-extra-lecciones.js");
const { pinyin, addVocab } = require("./pinyin.js");
const { ampliar, mejorarOrdenar } = require("./ampliar-banco.js");
const { dividirHablantes, dividirTraduccion } = require("../web/js/lineas.js"); // el mismo parser que usa la app (require(esm))
// Párrafos con diálogo: un turno por línea ({ hablante, hanzi, pinyin, es? }). Los párrafos sin diálogo no llevan `lineas` (la app los muestra corridos).
function lineasLectura(texto, explicacion) {
  const ls = dividirHablantes(texto);
  if (!ls.some((l) => l.hablante)) return null;
  const es = dividirTraduccion(explicacion, ls);
  return ls.map((l, i) => ({
    hablante: l.hablante,
    hanzi: l.hanzi,
    pinyin: pinyin(l.hanzi),
    ...(es ? { es: es[i] } : {}),
  }));
}
for (const u in T) addVocab(T[u].vocab);
let s = 777;
const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
const mezclar = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const FECHA = "2026-12-12";
// Agregar contexto en chino cambia la puntuación de asignar(). Mantenemos
// las lecciones publicadas para no desplazar los ids de la práctica ampliada.
const leccionesPublicadas = new Map([
  ["u06-om-4", 1],
  ["u06-or-4", 3],
  ["u15-om-3", 2],
  ["u15-om-2", 3],
]);
const ej = [];
for (const u of U) {
  const base = out.filter((e) => e.unidad === u.n);
  const practica = base.filter((e) => e.tipo !== "comprension_lectora");
  const m = asignar(practica, u.n);
  for (const e of practica)
    ej.push({ ...e, leccion: leccionesPublicadas.get(e.id) ?? m.get(e.id) });
  const tema = "Unidad " + u.n + " · " + u.t,
    pre = "u" + String(u.n).padStart(2, "0") + "-l";
  (EXTRA[u.n] || []).forEach((x, i) => {
    const [leccion, t] = x,
      id = pre + leccion + "-x" + (i + 1),
      b = { id, tema, fecha: FECHA, unidad: u.n, leccion };
    if (t === "om")
      ej.push({
        ...b,
        tipo: "opcion_multiple",
        consigna: x[2],
        opciones: mezclar(x[3]),
        respuesta: x[3][0],
        explicacion: x[4],
      });
    else if (t === "es")
      ej.push({
        ...b,
        tipo: "escuchar_elegir",
        consigna: "Escuchá y elegí qué significa.",
        audio: x[2],
        opciones: mezclar(x[3]),
        respuesta: x[3][0],
        explicacion: x[4],
      });
    else if (t === "or") {
      let o = mezclar(x[3]);
      if (o.join("") === x[3].join("")) o = [...o.slice(1), o[0]];
      ej.push({
        ...b,
        tipo: "ordenar_oracion",
        consigna: "Ordená los caracteres para decir: «" + x[2] + "»",
        opciones: o,
        respuesta: x[3],
        explicacion: x[4],
      });
    } else if (t === "un") {
      const pares = x[2].map((p) => {
        const k = p.indexOf(":");
        return { hanzi: p.slice(0, k), pinyin: p.slice(k + 1) };
      });
      ej.push({
        ...b,
        tipo: "unir_hanzi_pinyin",
        consigna: "Uní cada hanzi con su pinyin.",
        opciones: mezclar(pares),
        respuesta: Object.fromEntries(pares.map((p) => [p.hanzi, p.pinyin])),
        explicacion: pares.map((p) => p.hanzi + " = " + p.pinyin).join(" · "),
      });
    }
  });
  for (const e of base.filter((e) => e.tipo === "comprension_lectora")) {
    const lineas = lineasLectura(e.opciones.texto, e.explicacion);
    ej.push({
      ...e,
      leccion: 4,
      opciones: {
        ...e.opciones,
        pinyin: pinyin(e.opciones.texto),
        ...(lineas ? { lineas } : {}),
      },
    });
  }
}
// x4: completar L1–L3 hasta 26 ejercicios y distractores + pinyin en todo ordenar_oracion
ej.push(...ampliar(ej, U, T));
for (let i = 0; i < ej.length; i++)
  if (ej[i].tipo === "ordenar_oracion" && !ej[i].pinyin)
    ej[i] = mejorarOrdenar(ej[i], T);
ej.sort((a, b) => a.unidad - b.unidad || a.leccion - b.leccion);
const teoria = U.map((u) => {
  const t = T[u.n],
    nCl = u.n <= 6 ? 2 : u.n <= 10 ? 3 : 5;
  return {
    unidad: u.n,
    titulo: u.t,
    titulo_es: u.es_t,
    objetivos: t.objetivos,
    lecciones: [
      ...t.lecciones.map((l, i) => ({
        numero: i + 1,
        titulo: l.titulo,
        descripcion: l.descripcion,
      })),
      {
        numero: 4,
        titulo: "Lectura y comprensión",
        descripcion:
          nCl +
          " párrafos con lo visto hasta esta unidad, con audio y preguntas.",
      },
    ],
    vocabulario: t.vocab.map(([hanzi, py, significado]) => ({
      hanzi,
      pinyin: py,
      significado,
    })),
    gramatica: t.gramatica.map((g) => ({
      titulo: g.titulo,
      explicacion: g.explicacion,
      estructura: g.estructura,
      ejemplos: g.ejemplos.map(([hanzi, es]) => ({
        hanzi,
        pinyin: pinyin(hanzi),
        es,
      })),
    })),
    dialogos: t.dialogos.map((d) => ({
      titulo: d.titulo,
      contexto: d.contexto,
      lineas: d.lineas.map(([hablante, hanzi, es]) => ({
        hablante,
        hanzi,
        pinyin: pinyin(hanzi),
        es,
      })),
    })),
  };
});
fs.writeFileSync(
  path.join(__dirname, "..", "seed", "ejercicios-libro.json"),
  JSON.stringify(ej, null, 2) + "\n",
);
fs.writeFileSync(
  path.join(__dirname, "..", "seed", "teoria-unidades.json"),
  JSON.stringify(teoria, null, 2) + "\n",
);
console.log("ejercicios", ej.length, "unidades con teoría", teoria.length);
