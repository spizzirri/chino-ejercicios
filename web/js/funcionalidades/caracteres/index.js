// Funcionalidad Caracteres: Apunte y modo aprendizaje. No importa a Unidades.
import { crearBus } from "/js/nucleo/eventos.js";
import { pitido } from "/js/nucleo/sonidos.js";
import { hablarCaracter } from "/js/nucleo/audio.js";
import { crearRepositorio } from "/js/funcionalidades/caracteres/repositorio.js";
import { crearProgreso } from "/js/funcionalidades/caracteres/progreso.js";
import { montarApunte } from "/js/funcionalidades/caracteres/apunte.js";
import { montarAprendizaje } from "/js/funcionalidades/caracteres/aprendizaje.js";
import { montarCategorias } from "/js/funcionalidades/caracteres/categorias.js";
import { htmlModos } from "/js/funcionalidades/caracteres/modos.js";
import { crearMascota, escucharRespuestas } from "/js/nucleo/mascota.js";

const repo = crearRepositorio();
const progreso = crearProgreso();
const bus = crearBus();

bus.addEventListener("respuesta-registrada", (ev) => {
  const r = progreso.registrar(ev.detail.hanzi, ev.detail.acierto);
  ev.detail.resultado = r;
  if (!ev.detail.sonar) return;
  pitido(ev.detail.acierto);
  const token = ev.detail.token;
  setTimeout(() => {
    if (ev.detail.vigente(token)) hablarCaracter(ev.detail.hanzi);
  }, 250);
});

let generacion = 0;
let limpiar = () => {};
let soltarMascota = () => {};

function guardarMascota() {
  soltarMascota();
  soltarMascota = () => {};
  document.querySelector(".mascota.flotante")?.remove();
}

// El panda del modo aprendizaje escucha el mismo bus que el pitido. No lo retrasa.
function mostrarMascotaDeJuego() {
  guardarMascota();
  const m = crearMascota({ animo: "quieto", compacta: true });
  m.elemento.classList.add("flotante");
  document.body.append(m.elemento);
  const soltarBus = escucharRespuestas(bus, m);
  // El aviso del bus llega antes de que el modo dibuje el resultado. Al frame siguiente
  // el panda se sienta en ese resultado y el zoom lo vuelve a calzar, así no tapa el botón ni scrollea.
  let timer = 0;
  const ubicar = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const slot = document.querySelector(
        "#mc .reveal .rv-row, #fc .reveal .rv-row",
      );
      if (!slot || slot.contains(m.elemento)) return;
      m.elemento.classList.remove("flotante");
      m.elemento.classList.add("en-feedback");
      slot.append(m.elemento);
      window.dispatchEvent(new window.Event("resize"));
    }, 0);
  };
  bus.addEventListener("respuesta-registrada", ubicar);
  soltarMascota = () => {
    clearTimeout(timer);
    soltarBus();
    bus.removeEventListener("respuesta-registrada", ubicar);
  };
}

export function coincidir(path) {
  if (path === "/caracteres") return { vista: "categorias" };
  if (path === "/caracteres/apunte") return { vista: "apunte" };
  if (path === "/caracteres/aprender") return { vista: "aprender" };
  return null;
}

function esqueleto(vista) {
  const aprender = vista === "aprender";
  return `<div class="caracteres" data-vista="${aprender ? "aprender" : "apunte"}">
    ${htmlModos(aprender ? "aprender" : "apunte")}
    <div class="tools apunte-only">
      <input id="q" type="search" placeholder="Buscar: 好, hao, hǎo, bueno…" autocomplete="off" aria-label="Buscar carácter">
      <label class="toggle"><input type="checkbox" id="repaso"><span>Modo repaso (ocultar pinyin)</span></label>
      <div class="lvfilter" id="lvfilter" role="group" aria-label="Filtrar por nivel de frescura"><span class="lvf-t">Nivel:</span>
        <button class="pill on" data-lv="todos" type="button">Todos</button>
        <button class="pill" data-lv="12" type="button">1–2 flojos</button>
        <button class="pill" data-lv="34" type="button">3–4</button>
        <button class="pill" data-lv="5" type="button">5 frescos</button>
      </div>
    </div>
    <div class="chips-wrap apunte-only" id="chips-wrap">
      <button class="chips-arrow prev" id="chips-prev" type="button" aria-label="Ver categorías anteriores" hidden>‹</button>
      <nav id="chips" class="chips" aria-label="Categorías"></nav>
      <button class="chips-arrow next" id="chips-next" type="button" aria-label="Ver más categorías" hidden>›</button>
    </div>
    <div id="view-apunte"><p id="count" class="count"></p><div id="groups"></div></div>
    <section id="view-juego" class="juego" aria-label="Modo aprendizaje">
      <details class="g-opts" id="g-opts"><summary id="g-sum"><svg class="icono" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#icono-engranaje"></use></svg><span id="g-sum-txt">Opciones</span></summary>
        <div class="g-controls">
          <div class="seg small" id="g-modes">
            <button class="seg-btn2 on" data-mode="mc" type="button">✅ Múltiple opción</button>
            <button class="seg-btn2" data-mode="fc" type="button">🃏 Flashcards con racha</button>
          </div>
          <div class="g-seleccion">
            <select id="g-cat" aria-label="Categoría"></select>
            <select id="g-longitud" class="mc-only" aria-label="Tamaño de la ronda">
              <option value="5">Ronda de 5</option>
              <option value="10" selected>Ronda de 10</option>
              <option value="15">Ronda de 15</option>
              <option value="20">Ronda de 20</option>
              <option value="0">Libre</option>
            </select>
          </div>
          <div class="qtypes mc-only" id="g-qtype">
            <button class="pill on" data-q="mixto" type="button">🔀 Mixto</button>
            <button class="pill" data-q="dibujo" type="button">🎨 Por dibujo</button>
            <button class="pill" data-q="caracter" type="button">字 Por carácter</button>
            <button class="pill" data-q="audio" type="button">🔊 Por audio</button>
          </div>
        </div>
      </details>
      <div id="g-stats" class="g-stats"></div>
      <div id="mc" class="mc mc-only"></div>
      <div id="fc" class="fc fc-only"></div>
    </section>
    <dialog id="modal" aria-labelledby="m-h">
      <form method="dialog" class="close-row"><button class="close" aria-label="Cerrar">✕</button></form>
      <div class="m-head"><div id="m-h" class="m-hanzi"></div><div class="m-meta"><div id="m-p" class="m-pinyin"></div><div id="m-cat" class="m-cat"></div><button id="m-say" class="say" type="button">🔊 Escuchar</button></div></div>
      <div id="m-illu" class="m-illu"></div>
      <section><h3 id="m-mean-title">Significado en español</h3><p id="m-mean" class="m-mean"></p></section>
      <section><h3>Nivel de frescura</h3><div id="m-lv" class="m-lv"></div></section>
      <section><h3>Radicales que lo componen</h3><ul id="m-rad" class="rad"></ul><p id="m-mnemo" class="mnemo"></p></section>
      <section><h3>Ejemplo</h3><div id="m-ex" class="ex"></div></section>
      <div class="nav-row"><button id="m-prev" type="button">← Anterior</button><button id="m-next" type="button">Siguiente →</button></div>
    </dialog>
  </div>`;
}

export const caracteres = {
  id: "caracteres",
  titulo: "Practicar caracteres",
  descripcion: "Apunte, niveles y modo aprendizaje",
  enMenu: true,
  coincidir,
  esAprendizaje(path) {
    return path === "/caracteres/aprender";
  },
  async montar(contenedor, ctx) {
    const g = generacion;
    const vista = ctx.vista || "apunte";
    contenedor.innerHTML =
      vista === "categorias"
        ? `<p class="vacio cr-estado">Cargando caracteres…</p>`
        : esqueleto(vista) +
          `<p class="vacio cr-estado">Cargando caracteres…</p>`;
    let datos;
    try {
      datos = await repo.listar();
    } catch (e) {
      console.warn("caracteres", e);
      if (g !== generacion) return;
      const estado = contenedor.querySelector(".cr-estado");
      if (estado)
        estado.textContent = navigator.onLine
          ? "No pude cargar los caracteres."
          : "Sin conexión: abrí Practicar caracteres una vez con internet.";
      return;
    }
    if (g !== generacion) return;
    if (vista === "categorias") {
      limpiar = montarCategorias(contenedor, { datos });
      return;
    }
    contenedor.querySelector(".cr-estado")?.remove();
    const raiz = contenedor.querySelector(".caracteres");
    const deps = {
      datos,
      progreso,
      hablar: hablarCaracter,
      pedirSvg: (hanzi) => repo.ilustracion(hanzi),
      bus,
      ahora: () => Date.now(),
      categoriaInicial: ctx.consulta?.get("cat") || "",
    };
    limpiar =
      vista === "aprender"
        ? montarAprendizaje(raiz, deps)
        : montarApunte(raiz, deps);
    if (vista === "aprender") mostrarMascotaDeJuego();
  },
  desmontar() {
    generacion++;
    guardarMascota();
    limpiar();
    limpiar = () => {};
    document.getElementById("fx")?.remove();
    document.getElementById("lightbox")?.remove();
    document.getElementById("helpsheet")?.remove();
  },
};
