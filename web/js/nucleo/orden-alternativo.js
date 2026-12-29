// Órdenes extra válidos en ordenar_oracion.
// 1) Campo `alternativas` del ejercicio.
// 2) Regla S+T ↔ T+S: una palabra de tiempo puede ir antes del sujeto o justo después.
// Conservador: el sujeto tiene que ser un pronombre o un nombre claro. La palabra de tiempo
// nunca se acepta después del predicado.

export const PALABRAS_TIEMPO = [
  "今年",
  "明年",
  "去年",
  "今天",
  "明天",
  "昨天",
  "现在",
  "上午",
  "下午",
  "中午",
  "晚上",
];

const TIEMPO = new Set(PALABRAS_TIEMPO);
const PRONOMBRES = new Set([
  "我",
  "你",
  "他",
  "她",
  "您",
  "它",
  "我们",
  "你们",
  "他们",
  "她们",
  "它们",
  "咱们",
]);
const NOMBRES = new Set(["李文", "小语", "安妮", "白家月", "陈天中"]);
const PRONOMBRE_MAS_MEN = new Set(["我", "你", "他", "她", "它"]);

function clave(fichas) {
  return fichas.join("\u0000");
}

export function mismasFichas(a, b) {
  return (
    Array.isArray(a) &&
    Array.isArray(b) &&
    a.length === b.length &&
    clave(a) === clave(b)
  );
}

function largoSujeto(fichas, i) {
  if (i < 0 || i >= fichas.length) return 0;
  if (
    i + 1 < fichas.length &&
    fichas[i + 1] === "们" &&
    PRONOMBRE_MAS_MEN.has(fichas[i])
  )
    return 2;
  if (PRONOMBRES.has(fichas[i]) || NOMBRES.has(fichas[i])) return 1;
  return 0;
}

function intercambiar(fichas, desde, medio, hasta) {
  return [
    ...fichas.slice(0, desde),
    ...fichas.slice(medio, hasta),
    ...fichas.slice(desde, medio),
    ...fichas.slice(hasta),
  ];
}

function sujetoAntes(fichas, t) {
  const uno = largoSujeto(fichas, t - 1);
  if (uno === 1) return 1;
  if (t >= 2 && largoSujeto(fichas, t - 2) === 2) return 2;
  return 0;
}

// Devuelve el otro orden S+T / T+S, o null si esta palabra de tiempo no se puede mover.
function alternativaEn(fichas, t) {
  if (!TIEMPO.has(fichas[t])) return null;
  const despues = largoSujeto(fichas, t + 1);
  if (despues && t + 1 + despues < fichas.length)
    return intercambiar(fichas, t, t + 1, t + 1 + despues);
  const antes = sujetoAntes(fichas, t);
  if (antes && t + 1 < fichas.length)
    return intercambiar(fichas, t - antes, t, t + 1);
  return null;
}

export function alternativasDeTiempo(respuesta) {
  if (!Array.isArray(respuesta) || respuesta.length < 3) return [];
  const vistas = new Set([clave(respuesta)]);
  const salida = [];
  for (let t = 0; t < respuesta.length; t++) {
    const alt = alternativaEn(respuesta, t);
    if (!alt) continue;
    const k = clave(alt);
    if (vistas.has(k)) continue;
    vistas.add(k);
    salida.push(alt);
  }
  return salida;
}

function alternativasGuardadas(ej) {
  if (!Array.isArray(ej?.alternativas)) return [];
  return ej.alternativas.filter((a) => Array.isArray(a) && a.length);
}

export function juzgarOrden(ej, fichas) {
  const respuesta = Array.isArray(ej?.respuesta) ? ej.respuesta : [];
  if (mismasFichas(fichas, respuesta))
    return { ok: true, porAlternativa: false };
  for (const alt of alternativasGuardadas(ej)) {
    if (mismasFichas(fichas, alt)) return { ok: true, porAlternativa: true };
  }
  for (const alt of alternativasDeTiempo(respuesta)) {
    if (mismasFichas(fichas, alt)) return { ok: true, porAlternativa: true };
  }
  return { ok: false, porAlternativa: false };
}
