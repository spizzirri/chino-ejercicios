// Barra inferior. No conoce las funcionalidades: arranque le pasa los ítems del registro.
import { icono } from "/js/nucleo/iconos.js";
import { h } from "/js/ui.js";

export function pintarBarra(nav, items) {
  if (!nav) return;
  nav.replaceChildren(...(items || []).map((it) => {
    const enlace = h("a", { class: "barra-item" + (it.activo ? " activo" : ""), href: it.href },
      icono(it.icono || "categoria"),
      h("span", {}, it.titulo));
    if (it.activo) enlace.setAttribute("aria-current", "page");
    return enlace;
  }));
}
