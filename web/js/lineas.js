// Párrafos de lectura por hablante: parser (sin DOM, se usa en el navegador y en los scripts/tests de Node) + paleta.
// Estructura: lineas = [{ hablante, hanzi, pinyin?, es? }]. hablante "" = narración. Cada turno de habla va en su propia línea.

// Colores para hablantes sobre fondo claro (#fff / #fbf8f3 / #faf7f2). Todos >= 4.5:1 (lo verifica scripts/test-lineas.mjs).
// El orden importa: los primeros son los más distintos entre sí (la mayoría de los párrafos tiene 2–3 hablantes).
export const PALETA = [
  { nombre: "azul", color: "#1a4fc4" },
  { nombre: "ladrillo", color: "#b02a1c" },
  { nombre: "verde", color: "#1b6b2f" },
  { nombre: "violeta", color: "#6b2fc0" },
  { nombre: "turquesa", color: "#0b6e6e" },
  { nombre: "marrón", color: "#7a4a12" },
];

const VERBOS_HABLA = "说问对给答告";
const PRONOMBRES = new Set(["他", "她"]);
const FIN_ZH = /[。！？]/;

// «他问妈妈：» → «他». Toma lo que está antes del primer verbo de habla; si no hay verbo («王老师：») toma el nombre.
export function hablanteDe(lead) {
  const s = String(lead).replace(/[：:，,\s]+$/u, "");
  let i = 0;
  while (i < s.length && !VERBOS_HABLA.includes(s[i])) i++;
  return s.slice(0, i) || s;
}

// Sujeto de la primera oración (para resolver 他/她): «陈天中正在找…» → «陈天中».
function sujetoInicial(texto) {
  const primera = texto.split(FIN_ZH)[0];
  const m = primera.match(
    /^(.{1,5}?)(?:正在|今年|还没|还|在|去|想|有|是|会|的|很|都|也|没)/u,
  );
  return m ? m[1] : "";
}

// Divide un párrafo en líneas: narración, y un turno por cada «lead-in + “cita”».
export function dividirHablantes(texto) {
  const t = String(texto);
  const lineas = [];
  const re = /“[^”]*”/gu;
  let pos = 0,
    m;
  while ((m = re.exec(t))) {
    const antes = t.slice(pos, m.index);
    let corte = -1;
    for (let k = antes.length - 1; k >= 0; k--)
      if (FIN_ZH.test(antes[k])) {
        corte = k;
        break;
      }
    const narracion = antes.slice(0, corte + 1),
      lead = antes.slice(corte + 1);
    if (narracion.trim())
      lineas.push({ hablante: "", hanzi: narracion.trim() });
    let fin = re.lastIndex;
    while (fin < t.length && "。，！？；".includes(t[fin])) fin++; // la puntuación pegada a la cita va en su línea
    re.lastIndex = fin;
    lineas.push({
      hablante: lead.trim() ? hablanteDe(lead) : "?",
      hanzi: (lead + t.slice(m.index, fin)).trim(),
    });
    pos = fin;
  }
  const resto = t.slice(pos);
  if (resto.trim()) lineas.push({ hablante: "", hanzi: resto.trim() });
  // 他/她 → el sujeto de la primera oración (en estos párrafos es el protagonista).
  const suj = sujetoInicial(t);
  if (suj)
    for (const l of lineas) if (PRONOMBRES.has(l.hablante)) l.hablante = suj;
  // «小雪» y «刘小雪» son la misma persona: se unifica al nombre más largo.
  const nombres = [
    ...new Set(lineas.map((l) => l.hablante).filter((x) => x && x !== "?")),
  ];
  for (const l of lineas) {
    const largo = nombres.find(
      (n) =>
        n.length > l.hablante.length &&
        l.hablante.length >= 2 &&
        n.endsWith(l.hablante) &&
        !n.startsWith("我"),
    );
    if (largo) l.hablante = largo;
  }
  return lineas;
}

// Lo mismo para la traducción al español (citas «…»). Devuelve un array de strings alineado con `lineas`, o null si la
// estructura (narración / turno) no coincide: en ese caso se muestra la traducción completa sin cortar.
export function dividirTraduccion(es, lineas) {
  const t = String(es).replace(/^Traducción:\s*/i, "");
  const partes = [];
  const re = /«[^»]*»/gu;
  let pos = 0,
    m;
  while ((m = re.exec(t))) {
    const antes = t.slice(pos, m.index);
    let corte = -1;
    const fin = /[.!?](?=\s|$)/g;
    let f;
    while ((f = fin.exec(antes))) corte = f.index;
    const narracion = antes.slice(0, corte + 1),
      lead = antes.slice(corte + 1);
    if (narracion.trim()) partes.push({ habla: false, t: narracion.trim() });
    let fi = re.lastIndex;
    while (fi < t.length && ".,;".includes(t[fi])) fi++;
    re.lastIndex = fi;
    partes.push({ habla: true, t: (lead + t.slice(m.index, fi)).trim() });
    pos = fi;
  }
  const resto = t.slice(pos);
  if (resto.trim()) partes.push({ habla: false, t: resto.trim() });
  if (partes.length !== lineas.length) return null;
  if (!partes.every((p, i) => p.habla === (lineas[i].hablante !== "")))
    return null;
  return partes.map((p) => p.t);
}

// Color por hablante, en orden de aparición dentro del párrafo. La narración ("") no tiene color (texto normal).
export function colorear(lineas) {
  const orden = [];
  for (const l of lineas)
    if (l.hablante && !orden.includes(l.hablante)) orden.push(l.hablante);
  return (hablante) =>
    hablante && orden.includes(hablante)
      ? PALETA[orden.indexOf(hablante) % PALETA.length]
      : null;
}

// Líneas de un ejercicio: las guardadas en los datos (opciones.lineas) o, si el ejercicio se publicó sin ellas, el parser.
export function lineasDe(opciones) {
  if (Array.isArray(opciones.lineas) && opciones.lineas.length)
    return opciones.lineas;
  return dividirHablantes(opciones.texto);
}
