// Menú de inicio. No conoce a las otras funcionalidades: lee el registro.
import { enMenu } from "/js/nucleo/registro.js";
import { icono, iconoDeSeccion } from "/js/nucleo/iconos.js";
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

        ...items.map((f, i) =>
          h(
            "a",
            {
              class: "btn" + (i ? " sec" : ""),
              href: "#/" + f.id,
              "aria-label": f.titulo,
              title: f.titulo,
            },
            icono(iconoDeSeccion(f.id)),
            h("span", {}, f.titulo),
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
