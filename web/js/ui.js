export function h(tag, attrs = {}, ...hijos) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith("on") && typeof v === "function")
      el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = v;
    else if (k === "html") el.innerHTML = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of hijos.flat())
    if (c !== null && c !== undefined && c !== false)
      el.append(c.nodeType ? c : document.createTextNode(String(c)));
  return el;
}
export function mezclar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const NOMBRES_TIPO = {
  opcion_multiple: "Opción múltiple",
  unir_hanzi_pinyin: "Unir hanzi y pinyin",
  ordenar_oracion: "Ordenar la oración",
  escuchar_elegir: "Escuchar y elegir",
  comprension_lectora: "Comprensión lectora",
};
