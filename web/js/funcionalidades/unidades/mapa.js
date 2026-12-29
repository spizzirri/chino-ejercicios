// Mapa del camino: paradas de la API y un nodo por lección. No decide el desbloqueo.
import { h } from "/js/ui.js";
import { icono, montarSprite } from "/js/nucleo/iconos.js";
import { crearMascota } from "/js/nucleo/mascota.js";
import { escenaChina } from "/js/funcionalidades/unidades/escena.js";

const LADO = ["izq", "der"];

function estrellasDe(n) {
  const fila = h("span", {
    class: "estrellas",
    role: "img",
    "aria-label": n + " de 3 estrellas",
  });
  for (let i = 1; i <= 3; i++) {
    const s = icono("estrella");
    s.classList.add("estrella", i <= n ? "llena" : "vacia");
    fila.append(s);
  }
  return fila;
}

function etiquetaEstado(estado) {
  if (estado === "completado") return "completada";
  if (estado === "actual") return "la de ahora";
  if (estado === "disponible") return "disponible";
  return "bloqueada";
}

function nodoDe(nodo, alNodo) {
  const figura =
    nodo.estado === "bloqueado"
      ? icono("candado")
      : nodo.estado === "actual"
        ? icono("estrella")
        : h("span", { class: "nodo-num" }, String(nodo.numero));
  const boton = h(
    "button",
    {
      type: "button",
      class: "nodo " + nodo.estado,
      "aria-current": nodo.estado === "actual" ? "step" : null,
      "aria-label":
        "Unidad " +
        nodo.unidad +
        ", lección " +
        nodo.numero +
        ", " +
        nodo.titulo +
        ", " +
        etiquetaEstado(nodo.estado) +
        (nodo.estado === "completado"
          ? ", " + nodo.estrellas + " de 3 estrellas"
          : ""),
      onclick: () => alNodo(nodo),
    },
    figura,
  );
  if (nodo.estado === "bloqueado") boton.setAttribute("aria-disabled", "true");
  const texto = h(
    "span",
    { class: "nodo-texto" },
    h("b", {}, "Lección " + nodo.numero),
    h("span", {}, nodo.titulo),
    nodo.estado === "completado" ? estrellasDe(nodo.estrellas) : null,
    nodo.estado === "actual"
      ? h(
          "span",
          { class: "nodo-estado" },
          "Ahora · Unidad\u00a0" + nodo.unidad,
        )
      : null,
    nodo.estado === "bloqueado"
      ? h("span", { class: "nodo-estado" }, "Bloqueada")
      : null,
  );
  const tramo = h(
    "li",
    {
      class: "tramo lado-" + LADO[nodo.numero % 2],
    },
    boton,
    texto,
  );
  tramo.dataset.unidad = String(nodo.unidad);
  tramo.dataset.leccion = String(nodo.numero);
  return tramo;
}

function paradaDe(parada, nodos, acciones) {
  const cab = h(
    "button",
    {
      type: "button",
      class: "parada-cab" + (parada.abierta ? "" : " cerrada"),
      onclick: () => acciones.alUnidad(parada.unidad),
    },
    h("span", { class: "hito" }, icono(parada.hito || "pagoda")),
    h(
      "span",
      { class: "parada-titulos" },
      h(
        "span",
        { class: "parada-lugar" },
        (parada.zh ? parada.zh + " · " : "") + parada.lugar,
      ),
      h(
        "span",
        { class: "parada-libro" },
        "Unidad " +
          parada.unidad +
          (parada.tituloLibro ? " · " + parada.tituloLibro : ""),
      ),
      parada.aprobada ? h("span", { class: "badge" }, "Aprobada") : null,
    ),
  );
  const extras = [];
  if (parada.abierta) {
    extras.push(
      h(
        "button",
        {
          type: "button",
          class: "pill-examen" + (parada.examenAprobado ? " aprobado" : ""),
          id: "examen-unidad-" + parada.unidad,
          onclick: () => acciones.alExamenUnidad(parada.unidad),
        },
        parada.examenAprobado
          ? "Examen de la unidad aprobado"
          : "Examen de la unidad",
      ),
    );
  }
  if (parada.integrador) {
    extras.push(
      h(
        "button",
        {
          type: "button",
          class:
            "pill-examen integrador" +
            (parada.integrador.aprobado ? " aprobado" : ""),
          id: "integrador-" + parada.integrador.k,
          onclick: () => acciones.alIntegrador(parada.integrador.k),
        },
        parada.integrador.aprobado
          ? "Integrador 1–" + parada.integrador.k + " aprobado"
          : "Integrador 1–" + parada.integrador.k,
      ),
    );
  }
  const li = h(
    "li",
    { class: "parada", id: "unidad-" + parada.unidad },
    cab,
    h(
      "ol",
      { class: "nodos" },
      nodos.map((n) => nodoDe(n, acciones.alNodo)),
    ),
    extras.length ? h("div", { class: "parada-extra" }, extras) : null,
  );
  return li;
}

function ponerPanda(raiz, panda) {
  if (!panda) return;
  const mascota = crearMascota({
    animo: panda.tipo === "nodo" ? "saluda" : "quieto",
    mensaje: panda.mensaje,
  });
  if (panda.tipo === "nodo") {
    const tramo = raiz.querySelector(
      '.tramo[data-unidad="' +
        panda.unidad +
        '"][data-leccion="' +
        panda.leccion +
        '"]',
    );
    tramo?.append(mascota.elemento);
    return;
  }
  if (panda.tipo === "examen" || panda.tipo === "integrador") {
    const parada =
      raiz.querySelector("#unidad-" + panda.unidad + " .parada-extra") ||
      raiz.querySelector("#unidad-" + panda.unidad);
    parada?.append(mascota.elemento);
    const marca =
      panda.tipo === "examen"
        ? "#examen-unidad-" + panda.unidad
        : "#integrador-" + (panda.k || panda.unidad);
    raiz.querySelector(marca)?.setAttribute("aria-current", "step");
    return;
  }
  raiz
    .querySelector(".sendero")
    ?.append(
      h(
        "li",
        { class: "parada-fin", "aria-current": "step" },
        mascota.elemento,
      ),
    );
}

export function centrarProximo(contenedor, animar = false) {
  const destino = contenedor.querySelector(
    '.mapa-camino [aria-current="step"]',
  );
  const reducido = globalThis.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  destino?.scrollIntoView?.({
    behavior: !animar ? "instant" : reducido ? "auto" : "smooth",
    block: "center",
  });
}

export function dibujarMapa(contenedor, modelo, acciones) {
  montarSprite(contenedor.ownerDocument || document);
  const resumen = modelo.resumen || { pct: 0, hechas: 0, total: 0 };
  const porUnidad = new Map();
  for (const nodo of modelo.nodos || []) {
    if (!porUnidad.has(nodo.unidad)) porUnidad.set(nodo.unidad, []);
    porUnidad.get(nodo.unidad).push(nodo);
  }
  const irActual =
    modelo.panda && modelo.panda.tipo !== "fin"
      ? h(
          "button",
          {
            type: "button",
            class: "btn sec chico",
            onclick: () => centrarProximo(contenedor, true),
          },
          "Ir a donde estoy",
        )
      : null;
  const postal = h("div", { class: "mapa-cielo", html: escenaChina() });
  postal
    .querySelector("svg")
    ?.setAttribute("preserveAspectRatio", "xMidYMid slice");
  const lado = h(
    "div",
    { class: "mapa-lado" },
    postal,
    h(
      "div",
      { class: "mapa-resumen" },
      h("h2", {}, "Mapa del camino"),
      h(
        "p",
        { class: "muted chico" },
        "Completá cada lección para abrir la siguiente. Aprobá el examen para pasar de unidad.",
      ),
      h(
        "div",
        {
          class: "realizado",
          "aria-label":
            resumen.pct +
            " % realizado: " +
            resumen.hechas +
            " de " +
            resumen.total +
            " lecciones",
        },
        h(
          "div",
          { class: "fila" },
          h("b", {}, resumen.pct + " % realizado"),
          h(
            "span",
            { class: "muted" },
            resumen.hechas + " de " + resumen.total + " lecciones",
          ),
        ),
        h(
          "div",
          { class: "barra" },
          h("i", { style: "width:" + resumen.pct + "%" }),
        ),
      ),
      irActual,
    ),
  );
  const sendero = h(
    "ol",
    { class: "sendero" },
    (modelo.paradas || []).map((p) =>
      paradaDe(p, porUnidad.get(p.unidad) || [], acciones),
    ),
  );
  const raiz = h("section", { class: "mapa-camino" }, lado, sendero);
  contenedor.replaceChildren(raiz);
  ponerPanda(raiz, modelo.panda);
}
