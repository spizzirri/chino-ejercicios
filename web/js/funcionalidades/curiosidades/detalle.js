// Vista de una píldora. Sale de la misma lista que la grilla, así anda offline.
import { h } from "/js/ui.js";
import { icono } from "/js/nucleo/iconos.js";
import { traerCuriosidades } from "/js/funcionalidades/curiosidades/repositorio.js";
import {
  bloquesDe,
  formatearFecha,
  vistaDeFuente,
} from "/js/funcionalidades/curiosidades/texto.js";

function volver() {
  return h(
    "a",
    {
      class: "volver",
      href: "#/curiosidades",
      "aria-label": "Volver a curiosidades",
      title: "Volver a curiosidades",
    },
    icono("curiosidades"),
    h("span", {}, "Curiosidades"),
  );
}

function nodos(partes) {
  return partes.map((parte) => {
    if (parte.tipo === "fuerte") return h("strong", {}, parte.texto);
    if (parte.tipo === "enfasis") return h("em", {}, parte.texto);
    return parte.texto;
  });
}

function bloque(nodo) {
  if (nodo.tipo === "lista")
    return h(
      "ul",
      {},
      ...nodo.items.map((item) => h("li", {}, ...nodos(item))),
    );
  const hijos = [];
  nodo.lineas.forEach((linea, indice) => {
    if (indice) hijos.push(h("br"));
    hijos.push(...nodos(linea));
  });
  return h("p", {}, ...hijos);
}

function enlaceFuente(fuente) {
  if (!fuente.href) return fuente.texto;
  return h(
    "a",
    { href: fuente.href, rel: "noopener noreferrer", target: "_blank" },
    fuente.texto,
  );
}

function fuentesDe(fuentes) {
  const visibles = (Array.isArray(fuentes) ? fuentes : [])
    .map(vistaDeFuente)
    .filter(Boolean);
  if (!visibles.length) return null;
  return h(
    "section",
    { class: "curiosidad-fuentes" },
    h("h3", {}, "Fuentes"),
    h("ol", {}, ...visibles.map((fuente) => h("li", {}, enlaceFuente(fuente)))),
  );
}

function medio(item) {
  if (!item.imagen_url) {
    return h(
      "div",
      { class: "curiosidad-emoji curiosidad-medio", "aria-hidden": "true" },
      item.emoji || "",
    );
  }
  return h("img", {
    class: "curiosidad-medio",
    src: item.imagen_url,
    alt: "",
  });
}

export function armarDetalle(item) {
  return h(
    "article",
    { class: "curiosidades curiosidad-detalle" },
    volver(),
    medio(item),
    h(
      "p",
      { class: "curiosidad-meta" },
      h("span", { class: "chip" }, item.categoria),
      h("time", { datetime: item.fecha }, formatearFecha(item.fecha)),
    ),
    h("h2", {}, item.emoji ? item.emoji + " " + item.titulo : item.titulo),
    h(
      "div",
      { class: "curiosidad-prosa" },
      ...bloquesDe(item.cuerpo).map(bloque),
    ),
    fuentesDe(item.fuentes),
    h("p", { class: "curiosidad-ia" }, "Contenido generado con IA."),
  );
}

export function armarAviso(mensaje) {
  return h(
    "section",
    { class: "curiosidades" },
    volver(),
    h("p", { class: "vacio" }, mensaje),
  );
}

export async function montarDetalle(contenedor, { id, vigente }) {
  contenedor.replaceChildren(
    h("p", { class: "vacio" }, "Cargando la píldora…"),
  );
  let items = [];
  let fallo = false;
  try {
    items = await traerCuriosidades();
  } catch {
    fallo = true;
  }
  if (!vigente()) return;
  if (fallo) {
    contenedor.replaceChildren(
      armarAviso(
        "No pude traer las curiosidades. Si no hay red, probá de nuevo más tarde.",
      ),
    );
    return;
  }
  const item = items.find((curiosidad) => curiosidad.id === id);
  contenedor.replaceChildren(
    item ? armarDetalle(item) : armarAviso("No encontré esa píldora."),
  );
}
