// Inventario de TODO lo que la app manda a tts.js (hablar), a partir de los datos reales de D1 (descargados en data/).
// Salida: inventario.json = [{ clave, texto, pinyin?, tipos: [...] }]
import fs from "node:fs"; import path from "node:path";
const dir = import.meta.dirname, web = path.resolve(dir, "../web/js");
const { claveAudio } = await import(path.join(web, "audio-clave.js"));
const { construirDic, segmentar } = await import(path.join(web, "palabras.js"));
const { lineasDe } = await import(path.join(web, "lineas.js"));
const ej = [0, 500, 1000].flatMap((o) => JSON.parse(fs.readFileSync(path.join(dir, "data/ej-" + o + ".json"))).ejercicios);
const T = Array.from({ length: 15 }, (_, i) => JSON.parse(fs.readFileSync(path.join(dir, "data/u-" + (i + 1) + ".json"))));
const inv = new Map();
const add = (texto, tipo, pinyin) => {
  if (!texto || !/\p{Script=Han}/u.test(texto)) return;
  const clave = claveAudio(texto, pinyin);
  const it = inv.get(clave) || { clave, texto: String(texto).replace(/\s+/g, ""), ...(clave.includes("|") ? { pinyin: clave.split("|")[1] } : {}), tipos: [] };
  if (!it.tipos.includes(tipo)) it.tipos.push(tipo);
  inv.set(clave, it);
};
const dicHasta = (n) => construirDic(T.slice(0, n).flatMap((t) => t.vocabulario));
const tocables = (texto, n) => { const d = dicHasta(n); for (const s of segmentar(texto, d)) if (s.han) add(s.t, "popup", s.entrada.pinyin); };
// Teoría
for (const t of T) {
  for (const v of t.vocabulario) { add(v.hanzi, "vocab", v.pinyin); if ([...v.hanzi].length > 1) add(v.hanzi, "vocab"); }
  for (const g of t.gramatica) for (const x of g.ejemplos) { add(x.hanzi, "ejemplo"); tocables(x.hanzi, t.unidad); }
  for (const d of t.dialogos) { for (const l of d.lineas) { add(l.hanzi, "dialogo-linea"); tocables(l.hanzi, t.unidad); } add(d.lineas.map((l) => l.hanzi).join(" "), "dialogo-completo"); }
}
// Ejercicios
for (const e of ej) {
  if (e.audio) add(e.audio, e.tipo + ".audio");
  if (e.tipo === "ordenar_oracion") { for (const t of e.opciones) add(t, "ficha"); add(e.respuesta.join(""), "oracion"); tocables(e.respuesta.join(""), e.unidad); }
  if (e.tipo === "unir_hanzi_pinyin") for (const p of e.opciones) add(p.hanzi, "unir", p.pinyin);
  if (e.tipo === "comprension_lectora") { add(e.opciones.texto, "lectura"); for (const l of lineasDe(e.opciones)) tocables(l.hanzi, e.unidad); }
}
const out = [...inv.values()].sort((a, b) => a.clave.localeCompare(b.clave));
fs.writeFileSync(path.join(dir, "inventario.json"), JSON.stringify(out, null, 1));
const cuenta = {}; for (const x of out) { const k = x.pinyin ? "caracter+pinyin" : [...x.texto].length <= 4 ? "palabra(<=4)" : "frase"; cuenta[k] = (cuenta[k] || 0) + 1; }
console.log(out.length, cuenta);
