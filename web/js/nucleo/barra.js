// Controles de sección. No conocen las funcionalidades: arranque les pasa los ítems del registro.
import { icono } from "/js/nucleo/iconos.js";
import { h } from "/js/ui.js";

function enlaceDe(it, clase) {
  const enlace = h(
    "a",
    {
      class: clase + (it.activo ? " activo" : ""),
      href: it.href,
      "aria-label": it.titulo,
      title: it.titulo,
    },
    icono(it.icono || "categoria"),
    h("span", {}, it.titulo),
  );
  if (it.activo) enlace.setAttribute("aria-current", "page");
  return enlace;
}

export function pintarBarra(nav, items) {
  if (!nav) return;
  nav.replaceChildren(...(items || []).map((it) => enlaceDe(it, "barra-item")));
}

// Control segmentado del encabezado: ícono y, si entra, la etiqueta chica debajo.
export function pintarSegmento(nav, items) {
  if (!nav) return;
  nav.replaceChildren(
    ...(items || []).map((it) => {
      const enlace = enlaceDe(it, "");
      enlace.setAttribute("role", "tab");
      enlace.setAttribute("aria-selected", it.activo ? "true" : "false");
      return enlace;
    }),
  );
}
