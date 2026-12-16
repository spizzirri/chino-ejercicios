// Menú de inicio. No conoce a las otras funcionalidades: lee el registro.
import { enMenu } from "/js/nucleo/registro.js";
import { h } from "/js/ui.js";

export const menu = {
  id: "menu",
  titulo: "Inicio",
  enMenu: false,
  coincidir(path) {
    return path === "/" ? { vista: "menu" } : null;
  },
  montar(contenedor) {
    const items = enMenu();
    contenedor.replaceChildren(
      h(
        "section",
        { class: "card menu-inicio" },
        h("h2", {}, "¿Qué querés hacer?"),
        h(
          "p",
          { class: "muted" },
          "Unidades del libro, caracteres, videos o curiosidades.",
        ),
        ...items.map((f, i) =>
          h(
            "a",
            {
              class: "btn" + (i ? " sec" : ""),
              href: "#/" + f.id,
            },
            f.titulo,
            f.descripcion
              ? h("small", { class: "menu-desc" }, f.descripcion)
              : null,
          ),
        ),
      ),
    );
  },
  desmontar() {},
};
