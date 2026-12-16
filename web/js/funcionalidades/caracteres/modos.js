// La misma barra en Temas, Apunte y Aprender. Iconos del sprite; el nombre va en aria-label y title.
const ITEMS = [
  { id: "temas", href: "#/caracteres", icono: "temas", nombre: "Temas" },
  {
    id: "apunte",
    href: "#/caracteres/apunte",
    icono: "apunte",
    nombre: "Apunte",
  },
  {
    id: "aprender",
    href: "#/caracteres/aprender",
    icono: "aprender",
    nombre: "Aprender",
  },
];

function boton(item, activo) {
  const on = item.id === activo;
  return `<a class="seg-btn${on ? " on" : ""}" href="${item.href}" role="tab" aria-selected="${on ? "true" : "false"}" aria-label="${item.nombre}" title="${item.nombre}">
    <svg class="icono" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#icono-${item.icono}"></use></svg>
    <span>${item.nombre}</span>
  </a>`;
}

export function htmlModos(activo) {
  return `<div class="seg modos" role="tablist" aria-label="Modo">${ITEMS.map((item) => boton(item, activo)).join("")}</div>`;
}
