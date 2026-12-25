// Grilla de píldoras. La categoría activa vive en el montaje, no en la URL.
import { h } from "/js/ui.js";
import { crearMascota } from "/js/nucleo/mascota.js";
import { traerCuriosidades } from "/js/funcionalidades/curiosidades/repositorio.js";
import {
  categoriasDe,
  filtrarCuriosidades,
  hayFiltros,
} from "/js/funcionalidades/curiosidades/filtros.js";
import { formatearFecha } from "/js/funcionalidades/curiosidades/texto.js";

function bloqueEmoji(emoji) {
  return h(
    "div",
    { class: "curiosidad-emoji", "aria-hidden": "true" },
    emoji || "",
  );
}

function medio(item) {
  if (!item.imagen_url) return bloqueEmoji(item.emoji);
  return h("img", {
    src: item.imagen_url,
    alt: "",
    onerror(evento) {
      evento.currentTarget.replaceWith(bloqueEmoji(item.emoji));
    },
  });
}

function tarjeta(item) {
  return h(
    "a",
    {
      class: "curiosidad-card",
      href: "#/curiosidades/" + item.id,
      title: item.titulo,
    },
    medio(item),
    h(
      "div",
      { class: "curiosidad-cuerpo" },
      h("span", { class: "chip" }, item.categoria),
      h("time", { datetime: item.fecha }, formatearFecha(item.fecha)),
      h("h3", {}, item.titulo),
    ),
  );
}

function filtros(categorias, activa, alFiltrar) {
  if (!hayFiltros(categorias)) return null;
  const opciones = h(
    "div",
    {
      class: "curiosidades-filtros",
      role: "group",
      "aria-label": "Filtrar por categoría",
    },
    h(
      "button",
      {
        type: "button",
        class: "curiosidad-filtro",
        "aria-pressed": activa === "todas" ? "true" : "false",
        onclick: () => alFiltrar("todas"),
      },
      "Todas",
    ),
    ...categorias.map((nombre) =>
      h(
        "button",
        {
          type: "button",
          class: "curiosidad-filtro",
          "aria-pressed": activa === nombre ? "true" : "false",
          onclick: () => alFiltrar(nombre),
        },
        nombre,
      ),
    ),
  );
  return h(
    "details",
    { class: "ajustes-catalogo" },
    h("summary", {}, "Categoría · " + (activa === "todas" ? "Todas" : activa)),
    opciones,
  );
}

export function armarLista(items, { categoria, alFiltrar, fallo }) {
  const activa = categoria || "todas";
  const visibles = filtrarCuriosidades(items, activa);
  const categorias = categoriasDe(items);
  const vacio = fallo
    ? "No pude traer las curiosidades. Si no hay red, probá de nuevo más tarde."
    : items.length
      ? "No hay píldoras en esta categoría."
      : "Todavía no hay curiosidades.";
  const panda = crearMascota({
    animo: "saluda",
    mensaje: "Una píldora\nde cultura china",
    compacta: true,
  });
  return h(
    "section",
    { class: "curiosidades catalogo" },
    h(
      "header",
      { class: "cabecera-catalogo" },
      panda.elemento,
      h("h2", {}, "Curiosidades"),
      h("p", { class: "muted" }, "Cultura china. Contenido generado con IA."),
    ),
    filtros(categorias, activa, alFiltrar),
    h(
      "div",
      { class: "curiosidades-grilla" },
      ...(visibles.length
        ? visibles.map(tarjeta)
        : [h("p", { class: "vacio" }, vacio)]),
    ),
  );
}

export async function montarLista(contenedor, { vigente }) {
  contenedor.replaceChildren(
    h("p", { class: "vacio" }, "Cargando curiosidades…"),
  );
  let items = [];
  let fallo = false;
  try {
    items = await traerCuriosidades();
  } catch {
    fallo = true;
  }
  if (!vigente()) return;
  let categoria = "todas";
  const pintar = () => {
    contenedor.replaceChildren(
      armarLista(items, {
        categoria,
        fallo,
        alFiltrar(siguiente) {
          categoria = siguiente;
          pintar();
          contenedor
            .querySelector(".ajustes-catalogo summary")
            ?.focus({ preventScroll: true });
        },
      }),
    );
  };
  pintar();
}
