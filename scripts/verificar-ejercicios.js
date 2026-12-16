// Verifica seed/ejercicios-libro.json y seed/teoria-unidades.json: esquema, leccion, vocabulario sin adelantar y sin spoilers.
const fs = require("fs");
const { U, EXTRA } = require("./generar-ejercicios-libro.js");
const src = fs
  .readFileSync(__dirname + "/../worker/src/index.js", "utf8")
  .replace(/^import .*\n/gm, "");
const cut = src.slice(0, src.indexOf("function fila"));
const { validar, validarTeoria } = new Function(
  cut.replace(/^export /gm, "") + "; return { validar, validarTeoria };",
)();
const ej = JSON.parse(
  fs.readFileSync(__dirname + "/../seed/ejercicios-libro.json", "utf8"),
);
const teoria = JSON.parse(
  fs.readFileSync(__dirname + "/../seed/teoria-unidades.json", "utf8"),
);
const han = (s) => String(s).match(/\p{Script=Han}/gu) || [];
let errores = 0;
const err = (...a) => {
  errores++;
  console.log(...a);
};
const permitido = {};
let acc = new Set();
for (const u of U) {
  for (const c of han(u.vocab + (EXTRA[u.n] || ""))) acc.add(c);
  permitido[u.n] = new Set(acc);
}
const cuenta = {},
  ids = new Set(),
  preguntas = new Map();
for (const e of ej) {
  const v = validar(e);
  if (v.length) err("SCHEMA", e.id, v);
  if (ids.has(e.id)) err("ID DUPLICADO", e.id);
  ids.add(e.id);
  if (!(Number.isInteger(e.unidad) && e.unidad >= 1 && e.unidad <= 15))
    err("UNIDAD", e.id);
  if (!(Number.isInteger(e.leccion) && e.leccion >= 1 && e.leccion <= 4))
    err("LECCION", e.id);
  if ((e.tipo === "comprension_lectora") !== (e.leccion === 4))
    err("LECCION 4 = lectura", e.id);
  const c = ((cuenta[e.unidad] ||= {})[e.leccion] ||= { n: 0, tipos: {} });
  c.n++;
  c.tipos[e.tipo] = (c.tipos[e.tipo] || 0) + 1;
  if (e.tipo === "ordenar_oracion") {
    if (han(e.consigna).length) err("LEAK consigna", e.id, e.consigna);
    if (e.audio) err("LEAK audio", e.id);
    const extra = e.opciones.length - e.respuesta.length;
    if (extra < 2 || extra > 3) err("DISTRACTORES (2–3)", e.id, extra);
    const resto = [...e.opciones];
    for (const t of e.respuesta) {
      const k = resto.indexOf(t);
      if (k < 0) err("SUPERSET", e.id, t);
      else resto.splice(k, 1);
    }
    if (resto.some((t) => e.respuesta.includes(t)))
      err("DISTRACTOR = ficha de la respuesta", e.id, resto);
    if (
      !e.pinyin ||
      han(e.pinyin).length ||
      !/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(e.pinyin)
    )
      err("PINYIN ordenar", e.id, e.pinyin);
  } else if (e.pinyin !== undefined)
    err("pinyin solo en ordenar_oracion", e.id);
  const clave =
    e.tipo +
    "|" +
    e.consigna +
    "|" +
    (e.audio || "") +
    "|" +
    JSON.stringify(e.respuesta);
  if (preguntas.has(clave))
    err("PREGUNTA DUPLICADA", e.id, preguntas.get(clave));
  preguntas.set(clave, e.id);
  if (
    e.tipo === "comprension_lectora" &&
    /yì xuě|\s[，。！？]/.test(e.opciones.pinyin || "")
  )
    err("PINYIN", e.id, e.opciones.pinyin);
  if (e.tipo === "comprension_lectora") {
    // Párrafos con comillas “…” deben traer `lineas` (un turno por línea) y coincidir con el parser de la app.
    const tieneDialogo = /“[^”]*”/.test(e.opciones.texto);
    if (tieneDialogo && !e.opciones.lineas) err("LINEAS faltan", e.id);
    if (e.opciones.lineas) {
      const ls = e.opciones.lineas;
      if (!ls.some((l) => l.hablante)) err("LINEAS sin hablantes", e.id);
      if (ls.some((l) => !l.pinyin)) err("LINEAS sin pinyin", e.id);
      if (
        ls.some((l) => l.es === undefined) &&
        ls.some((l) => l.es !== undefined)
      )
        err("LINEAS es parcial", e.id);
      if (!ls.some((l) => l.es)) err("LINEAS sin traduccion por línea", e.id);
    }
  }
  const textos = [
    e.consigna,
    JSON.stringify(e.opciones),
    JSON.stringify(e.respuesta),
    e.audio || "",
    e.explicacion || "",
    e.pinyin || "",
  ].join(" ");
  const fuera = [
    ...new Set(han(textos).filter((c) => !permitido[e.unidad].has(c))),
  ];
  if (fuera.length) err("VOCAB", e.id, fuera.join(""));
}
for (let u = 1; u <= 15; u++) {
  const c = cuenta[u] || {};
  for (const l of [1, 2, 3]) {
    if (!c[l] || c[l].n < 24)
      err("LECCION CORTA (<24)", "U" + u, "L" + l, c[l] && c[l].n);
    else
      for (const t of ["opcion_multiple", "ordenar_oracion", "escuchar_elegir"])
        if (!c[l].tipos[t]) err("LECCION sin " + t, "U" + u, "L" + l);
  }
  const lect = u <= 6 ? 2 : u <= 10 ? 3 : 5;
  if (!c[4] || c[4].n !== lect)
    err("LECTURAS (deben ser " + lect + ")", "U" + u, c[4] && c[4].n);
}
for (const t of teoria) {
  const desc = t.lecciones.find((l) => l.numero === 4)?.descripcion || "";
  const lect = t.unidad <= 6 ? 2 : t.unidad <= 10 ? 3 : 5;
  if (!desc.startsWith(lect + " "))
    err("TEORIA L4 descripción", t.unidad, desc);
}
// La teoría que se renderiza no puede tener objetos donde va texto (bug "[object Object]").
for (const t of teoria)
  for (const d of t.dialogos)
    for (const l of d.lineas)
      for (const k of ["hablante", "hanzi", "pinyin", "es"])
        if (typeof l[k] !== "string")
          err("TEORIA diálogo campo no string", t.unidad, k);
if (teoria.length !== 15) err("TEORIA: deben ser 15 unidades", teoria.length);
for (const t of teoria) {
  const v = validarTeoria(t);
  if (v.length) err("TEORIA SCHEMA", t.unidad, v);
  if (t.lecciones.length !== 4) err("TEORIA lecciones != 4", t.unidad);
  // ejemplos y diálogos solo con caracteres vistos hasta la unidad (los nombres de hablante no cuentan)
  const textos = [
    ...t.gramatica.flatMap((g) => g.ejemplos.map((x) => x.hanzi)),
    ...t.dialogos.flatMap((d) => d.lineas.map((x) => x.hanzi)),
  ].join(" ");
  const fuera = [
    ...new Set(han(textos).filter((c) => !permitido[t.unidad].has(c))),
  ];
  if (fuera.length) err("TEORIA VOCAB", t.unidad, fuera.join(""));
}
const resumen = Object.entries(cuenta)
  .map(
    ([u, c]) =>
      "U" + u + ":" + [1, 2, 3, 4].map((l) => (c[l] ? c[l].n : 0)).join("/"),
  )
  .join(" ");
console.log(resumen);
const tot = (f) => ej.filter(f).length;
console.log(
  "practica L1-3",
  tot((e) => e.leccion <= 3),
  "lecturas",
  tot((e) => e.tipo === "comprension_lectora"),
  "ordenar",
  tot((e) => e.tipo === "ordenar_oracion"),
);
console.log(
  "total",
  ej.length,
  "unidades",
  Object.keys(cuenta).length,
  "teoria",
  teoria.length,
  "errores",
  errores,
);
process.exit(errores ? 1 : 0);
