// Ejercicios de un video. Reusa los render de tipos; el progreso queda en esta sección.
import { h, NOMBRES_TIPO } from "/js/ui.js";
import { icono } from "/js/nucleo/iconos.js";
import { crearMascota } from "/js/nucleo/mascota.js";
import { pitido } from "/js/nucleo/sonidos.js";
import { avisoParcial, leerResultado } from "/js/nucleo/aciertos.js";
import {
  traerEjercicios,
  traerGuion,
} from "/js/funcionalidades/videos/repositorio.js";
import { resumen } from "/js/funcionalidades/videos/progreso.js";
import { leer, registrar } from "/js/funcionalidades/videos/sesion.js";
import {
  formatearMarca,
  dialogoEn,
} from "/js/funcionalidades/videos/subtitulos.js";
import * as opcionMultiple from "/js/tipos/opcion_multiple.js";
import * as unir from "/js/tipos/unir_hanzi_pinyin.js";
import * as ordenar from "/js/tipos/ordenar_oracion.js";
import * as escuchar from "/js/tipos/escuchar_elegir.js";
import * as lectura from "/js/tipos/comprension_lectora.js";

const RENDER = {
  opcion_multiple: opcionMultiple,
  unir_hanzi_pinyin: unir,
  ordenar_oracion: ordenar,
  escuchar_elegir: escuchar,
  comprension_lectora: lectura,
};

function mensajeFinal(estrellas) {
  if (estrellas >= 3) return "¡Tres estrellas!";
  if (estrellas === 2) return "¡Muy bien!";
  if (estrellas === 1) return "Se puede pulir";
  return "Terminaste la ronda";
}

export async function montarEjercicios(contenedor, { id, vigente }) {
  contenedor.replaceChildren(
    h("p", { class: "vacio" }, "Cargando ejercicios…"),
  );
  let ronda = [];
  try {
    ronda = await traerEjercicios(id);
  } catch {
    ronda = null;
  }
  if (!vigente()) return;
  if (!ronda) {
    contenedor.replaceChildren(
      h(
        "section",
        { class: "videos" },
        h("p", { class: "vacio" }, "No pude traer los ejercicios."),
        h("a", { class: "btn sec", href: "#/videos/" + id }, "Volver al video"),
      ),
    );
    return;
  }
  if (!ronda.length) {
    const panda = crearMascota({
      animo: "consuela",
      mensaje: "Todavía no hay\nejercicios acá",
      compacta: true,
    });
    contenedor.replaceChildren(
      h(
        "section",
        { class: "videos" },
        panda.elemento,
        h("p", { class: "vacio" }, "Todavía no hay ejercicios de este video."),
        h("a", { class: "btn sec", href: "#/videos/" + id }, "Volver al video"),
      ),
    );
    return;
  }

  let i = 0;
  let buenos = 0;
  const panda = crearMascota({
    animo: "quieto",
    mensaje: "¡A ver si estabas\natento!",
    compacta: true,
  });

  let guion;
  function contexto(ej) {
    if (ej.tipo !== "opcion_multiple" || ej.marca_s == null) return null;
    const cuerpo = h("div", { "aria-live": "polite", lang: "zh-CN" });
    const detalle = h(
      "details",
      { class: "contexto-video" },
      h("summary", {}, "Leer el fragmento en chino"),
      cuerpo,
    );
    detalle.addEventListener("toggle", async () => {
      if (!detalle.open || cuerpo.childElementCount) return;
      cuerpo.textContent = "…";
      try {
        guion ??= traerGuion(id);
        const lineas = dialogoEn((await guion).transcripcion, ej.marca_s);
        if (!lineas.length) throw new Error("Sin fragmento");
        cuerpo.replaceChildren(...lineas.map((l) => h("p", {}, l)));
      } catch {
        guion = null;
        cuerpo.replaceChildren(
          h(
            "span",
            { lang: "es" },
            "No se pudo cargar el texto. Podés volver a ver el fragmento.",
          ),
        );
      }
    });
    return detalle;
  }

  function fragmento(marca) {
    if (marca == null || marca === "") return null;
    return h(
      "a",
      {
        class: "btn sec fragmento",
        href: "#/videos/" + id + "?t=" + marca,
        "aria-label": "Volver a ver ese fragmento",
        title: "Volver a ver ese fragmento",
      },
      icono("videos"),
      h("span", {}, "Ver " + formatearMarca(marca)),
    );
  }

  function final() {
    const r = resumen(
      leer()[id],
      ronda.length,
      ronda.map((e) => e.id),
    );
    panda.reaccionar(
      r.estrellas >= 2 ? "festeja" : "consuela",
      mensajeFinal(r.estrellas),
    );
    contenedor.replaceChildren(
      h(
        "section",
        { class: "videos card" },
        h("p", { class: "grande" }, r.estrellas >= 2 ? "🏆" : "💪"),
        h("h2", {}, buenos + " de " + ronda.length + " bien"),
        h("p", {}, r.estrellas + " de 3 estrellas"),
        panda.elemento,
        h("a", { class: "btn", href: "#/videos/" + id }, "Volver a ver"),
        h("a", { class: "btn sec", href: "#/videos" }, "Volver a los videos"),
      ),
    );
  }

  function mostrar() {
    if (!vigente()) return;
    if (i >= ronda.length) return final();
    const ej = ronda[i];
    const cuerpo = h("div");
    const pie = h("div");
    contenedor.replaceChildren(
      h(
        "section",
        { class: "videos card" },
        h(
          "div",
          { class: "progreso-sup" },
          h("i", {
            style: "width:" + Math.round((i / ronda.length) * 100) + "%",
          }),
        ),
        h(
          "div",
          { class: "fila" },
          h(
            "a",
            {
              class: "volver",
              href: "#/videos/" + id,
              "aria-label": "Volver al video",
              title: "Volver al video",
            },
            icono("videos"),
            h("span", {}, "Video"),
          ),
          h("span", { class: "muted" }, i + 1 + " / " + ronda.length),
        ),
        h("p", { class: "muted" }, NOMBRES_TIPO[ej.tipo] || ej.tipo),
        h("p", { class: "consigna" }, ej.consigna),
        contexto(ej),
        fragmento(ej.marca_s),
        cuerpo,
        pie,
        panda.elemento,
      ),
    );
    window.scrollTo(0, 0);
    const mod = RENDER[ej.tipo];
    if (!mod) {
      i++;
      return mostrar();
    }
    let respondido = false;
    mod.render(ej, cuerpo, (ok, detalle, extra) => {
      if (respondido || !vigente()) return;
      respondido = true;
      const resultado = leerResultado(ok, extra);
      registrar(id, ej.id, resultado.aprobado);
      if (resultado.aprobado) buenos++;
      pitido(resultado.aprobado);
      panda.reaccionar(
        resultado.aprobado ? "festeja" : "consuela",
        resultado.perfecto
          ? "¡Bien ahí!"
          : resultado.aprobado
            ? "Casi todo bien"
            : "Casi: mirá el fragmento",
      );
      const ultimo = i + 1 >= ronda.length;
      const titulo = resultado.perfecto
        ? "¡Bien!"
        : resultado.aprobado
          ? "Bien a medias"
          : "Casi…";
      const parcial = avisoParcial(resultado);
      pie.append(
        h(
          "div",
          { class: "feedback " + (resultado.aprobado ? "ok" : "mal") },
          titulo,
          parcial ? h("p", {}, parcial) : null,
          detalle ? h("p", {}, detalle) : null,
          ej.explicacion ? h("p", {}, ej.explicacion) : null,
        ),
        h(
          "button",
          {
            type: "button",
            class: "btn",
            onclick: () => {
              i++;
              mostrar();
            },
          },
          ultimo ? "Ver resultado" : "Siguiente",
        ),
      );
    });
  }

  mostrar();
}
