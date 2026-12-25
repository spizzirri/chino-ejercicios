// Reproductor nativo. Los subtítulos se arman con el tiempo del video, no con una librería.
import { h } from "/js/ui.js";
import { icono } from "/js/nucleo/iconos.js";
import { crearMascota } from "/js/nucleo/mascota.js";
import { traerGuion } from "/js/funcionalidades/videos/repositorio.js";
import { visto } from "/js/funcionalidades/videos/sesion.js";
import {
  cuesEn,
  textoCue,
  textoUnidades,
} from "/js/funcionalidades/videos/subtitulos.js";

const PISTAS = [
  { id: "hanzi", nombre: "汉字" },
  { id: "pinyin", nombre: "Pinyin" },
  { id: "es", nombre: "Español" },
];

function leerMarca(consulta) {
  const t = Number(consulta?.get("t"));
  return Number.isFinite(t) && t >= 0 ? t : null;
}

export async function montarReproductor(contenedor, { id, consulta, vigente }) {
  contenedor.replaceChildren(h("p", { class: "vacio" }, "Cargando el video…"));
  let guion;
  try {
    guion = await traerGuion(id);
  } catch {
    guion = null;
  }
  if (!vigente()) return;
  if (!guion) {
    contenedor.replaceChildren(
      h(
        "section",
        { class: "videos" },
        h("p", { class: "vacio" }, "No encontré ese video."),
        h("a", { class: "btn sec", href: "#/videos" }, "Volver a los videos"),
      ),
    );
    return;
  }

  const transcripcion = Array.isArray(guion.transcripcion)
    ? guion.transcripcion
    : [];
  const activas = { hanzi: true, pinyin: true, es: true };
  const marca = leerMarca(consulta);
  const capa = h("div", { class: "subtitulos", "aria-live": "polite" });
  const aviso = h(
    "p",
    { class: "aviso-fin", hidden: true },
    "¡Listo el video! Ahora las preguntas.",
  );
  const video = h("video", {
    controls: true,
    playsinline: true,
    preload: "metadata",
    poster: "/videos/" + id + ".jpg",
    src: "/videos/" + id + ".mp4",
    "aria-label": guion.titulo || "Video",
  });
  const panda = crearMascota({
    animo: "quieto",
    mensaje: "Activá los subtítulos\nsi los necesitás",
    compacta: true,
  });

  function pintar(tiempo) {
    const linea = cuesEn(transcripcion, tiempo)[0];
    const partes = PISTAS.filter((pista) => activas[pista.id] && linea).map(
      (pista) => ({
        pista,
        texto: textoCue(linea, pista.id),
      }),
    );
    const firma = partes.map((parte) => parte.texto).join("\n");
    if (capa.dataset.firma === firma) return;
    capa.dataset.firma = firma;
    capa.replaceChildren(
      ...partes.map((parte) =>
        h(
          "p",
          {
            class: "sub-" + parte.pista.id,
            lang: parte.pista.id === "es" ? "es" : "zh-CN",
          },
          parte.texto,
        ),
      ),
    );
  }

  function buscar(segundos) {
    const ir = () => {
      const tope = Number.isFinite(video.duration)
        ? Math.min(segundos, Math.max(0, video.duration - 0.05))
        : segundos;
      try {
        video.currentTime = tope;
      } catch {
        /* todavía no se puede seekear */
      }
    };
    if (video.readyState >= 1) ir();
    else video.addEventListener("loadedmetadata", ir, { once: true });
  }

  video.addEventListener("timeupdate", () => pintar(video.currentTime));
  video.addEventListener("seeked", () => pintar(video.currentTime));
  video.addEventListener("ended", () => {
    visto(id);
    aviso.hidden = false;
    panda.reaccionar("festeja", "¡Ahora a responder!");
  });
  video.addEventListener("error", () => {
    aviso.hidden = false;
    aviso.textContent =
      "El video necesita conexión: no se guardan los mp4 en el celular.";
  });

  const toggles = PISTAS.map((pista) => {
    const boton = h(
      "button",
      {
        type: "button",
        class: "tog",
        "aria-pressed": "true",
        "aria-label": "Subtítulos: " + pista.nombre,
        title: "Subtítulos: " + pista.nombre,
        onclick: () => {
          activas[pista.id] = !activas[pista.id];
          boton.setAttribute(
            "aria-pressed",
            activas[pista.id] ? "true" : "false",
          );
          pintar(video.currentTime);
        },
      },
      pista.nombre,
    );
    return boton;
  });

  const unidades = textoUnidades(guion.unidades);
  contenedor.replaceChildren(
    h(
      "section",
      { class: "videos reproductor" },
      h(
        "a",
        {
          class: "volver",
          href: "#/videos",
          "aria-label": "Volver a los videos",
          title: "Volver a los videos",
        },
        icono("mapa"),
        h("span", {}, "Videos"),
      ),
      h("h2", {}, guion.titulo || id),
      unidades ? h("p", { class: "muted" }, unidades) : null,
      h(
        "div",
        { class: "pantalla-video" },
        h("div", { class: "video-marco" }, video),
        capa,
      ),
      h(
        "div",
        { class: "controles-video" },
        h(
          "div",
          { class: "toggles", role: "group", "aria-label": "Subtítulos" },
          ...toggles,
        ),
        aviso,
        h(
          "a",
          {
            class: "btn",
            href: "#/videos/" + id + "/ejercicios",
            "aria-label": "Responder",
            title: "Responder",
          },
          icono("pregunta"),
          h("span", {}, "Responder"),
        ),
        panda.elemento,
      ),
    ),
  );

  pintar(marca || 0);
  if (marca != null) buscar(marca);
}
