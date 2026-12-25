// Lista de videos: portada, título, unidades y estrellas del progreso local.
import { h } from "/js/ui.js";
import { icono } from "/js/nucleo/iconos.js";
import { crearMascota } from "/js/nucleo/mascota.js";
import { traerVideos } from "/js/funcionalidades/videos/repositorio.js";
import { resumen } from "/js/funcionalidades/videos/progreso.js";
import { leer } from "/js/funcionalidades/videos/sesion.js";
import {
  formatearDuracion,
  textoUnidades,
} from "/js/funcionalidades/videos/subtitulos.js";
import { montarAvisos } from "/js/funcionalidades/videos/avisos.js";
import { esNuevo } from "/js/funcionalidades/videos/novedad.js";

function estrellasEl(n) {
  const fila = h("span", {
    class: "estrellas",
    role: "img",
    "aria-label": n + " de 3 estrellas",
  });
  for (let i = 1; i <= 3; i++) {
    const estrella = icono("estrella");
    estrella.classList.add("estrella", i <= n ? "llena" : "vacia");
    fila.append(estrella);
  }
  return fila;
}

function tarjeta(video, estado) {
  const r = resumen(estado, video.ejercicios || 0, video.idsEjercicios);
  const meta = [
    textoUnidades(video.unidades),
    formatearDuracion(video.duracion_s),
  ]
    .filter(Boolean)
    .join(" · ");
  return h(
    "a",
    { class: "video-card", href: "#/videos/" + video.id },
    h("img", { src: video.poster, alt: "" }),
    h(
      "div",
      { class: "video-datos" },
      h(
        "div",
        { class: "video-titulo" },
        h("h3", {}, video.titulo),
        esNuevo(video.fecha)
          ? h(
              "span",
              { class: "chip nuevo", title: "Publicado hace menos de 7 días" },
              "Nuevo",
            )
          : null,
      ),
      meta ? h("p", { class: "muted" }, meta) : null,
      h(
        "p",
        { class: "video-progreso" },
        estrellasEl(r.estrellas),
        video.ejercicios
          ? h("span", {}, r.respondidos + "/" + video.ejercicios)
          : null,
        r.visto ? h("span", { class: "chip" }, "Visto") : null,
      ),
    ),
  );
}

export async function montarLista(contenedor, { vigente }) {
  contenedor.replaceChildren(h("p", { class: "vacio" }, "Cargando videos…"));
  let videos = [];
  let fallo = false;
  try {
    videos = await traerVideos();
  } catch {
    fallo = true;
  }
  if (!vigente()) return;
  const estado = leer();
  const panda = crearMascota({
    animo: "saluda",
    mensaje: "Mirá la historia\ny después jugá",
    compacta: true,
  });
  const cuerpo = videos.length
    ? videos.map((video) => tarjeta(video, estado[video.id]))
    : [
        h(
          "p",
          { class: "vacio" },
          fallo
            ? "No pude traer los videos. Si no hay red, probá de nuevo más tarde."
            : "Todavía no hay videos.",
        ),
      ];
  const avisos = montarAvisos({ vigente });
  contenedor.replaceChildren(
    h(
      "section",
      { class: "videos catalogo" },
      h(
        "header",
        { class: "cabecera-catalogo" },
        panda.elemento,
        h("h2", {}, "Videos"),
        h(
          "p",
          { class: "muted" },
          "Las historias de las unidades, con subtítulos y ejercicios.",
        ),
      ),
      h(
        "details",
        { class: "ajustes-catalogo" },
        h("summary", {}, "Avisos de videos nuevos"),
        avisos.elemento,
      ),
      h("div", { class: "videos-grilla" }, ...cuerpo),
    ),
  );
}
