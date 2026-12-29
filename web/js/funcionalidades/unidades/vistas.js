import { traerEjercicios, traerUnidades, traerUnidad } from "/js/api.js";
import {
  cargar,
  registrar,
  leccionCompletada,
  registrarLeccionCompletada,
  porcentajeRealizado,
  lecturaCompletada,
  muestrear,
  crearVidas,
  corazones,
  examenAprobado,
  examenes,
  registrarExamen,
  examenesUnidad,
  registrarExamenUnidad,
  unidadAprobada,
  unidadDesbloqueada,
  primeraPendiente,
  leccionesLibres,
} from "/js/storage.js";
import {
  armarExamenUnidad,
  examenCompleto,
  PREGUNTAS_EXAMEN_UNIDAD,
} from "/js/examen.js";
import { colorear } from "/js/lineas.js";
import { diccionarioHasta, usarProveedor } from "/js/diccionario.js";
import { hacerTocable } from "/js/popup.js";
import { hablar } from "/js/tts.js";
import { irA } from "/js/nucleo/router.js";
import { crearBus, emitir } from "/js/nucleo/eventos.js";
import { crearMascota, escucharRespuestas } from "/js/nucleo/mascota.js";
import { avisoParcial, leerResultado } from "/js/nucleo/aciertos.js";
import { h, mezclar, NOMBRES_TIPO } from "/js/ui.js";
import {
  armarNodos,
  dondeVaElPanda,
  estrellasPorAciertos,
  proximoPaso,
} from "/js/funcionalidades/unidades/camino.js";
import { temasDe } from "/js/funcionalidades/unidades/paradas.js";
import {
  dibujarMapa,
  centrarProximo,
} from "/js/funcionalidades/unidades/mapa.js";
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
let app = null;
let generacion = 0;
const estado = { todos: [], unidades: [], teoria: {} };
const POR_RONDA = 10;
const POR_LECCION = 8; // cada partida de una lección: 8 al azar de su banco (24+)
// Recorrido del libro: un examen integrador cada 2 unidades (siempre acumulativo 1..K) y uno final tras la 15.
// La cantidad de preguntas crece con el alcance para que el examen sea exhaustivo.
const EXAMENES = [
  { k: 2, n: 1, preguntas: 20 },
  { k: 4, n: 2, preguntas: 26 },
  { k: 6, n: 3, preguntas: 30 },
  { k: 8, n: 4, preguntas: 34 },
  { k: 10, n: 5, preguntas: 38 },
  { k: 12, n: 6, preguntas: 42 },
  { k: 14, n: 7, preguntas: 46 },
  { k: 15, n: "final", preguntas: 50 },
];
const TOTAL_UNIDADES = 15;
const tituloExamen = (ex) =>
  (ex.n === "final" ? "Examen integrador final" : "Examen integrador " + ex.n) +
  " (Unidades 1–" +
  ex.k +
  ")";

function avisar(msg) {
  document.querySelector(".toast")?.remove();
  const t = h("div", { class: "toast", role: "status" }, msg);
  document.body.append(t);
  setTimeout(() => t.remove(), 3000);
}
const notaBloqueo = (u) =>
  "Aprobá la Unidad " +
  primeraPendiente(u) +
  " o un examen integrador para desbloquear";
// Pantalla para quien llega a una unidad bloqueada por un link viejo o navegación directa.
function vistaBloqueada(u) {
  marcarNav("");
  app.replaceChildren(
    h(
      "section",
      { class: "card final" },
      h("div", { class: "grande" }, "🔒"),
      h("h2", {}, "Unidad " + u + " bloqueada"),
      h("p", {}, notaBloqueo(u) + "."),
      h(
        "button",
        {
          class: "btn",
          onclick: () => aUnidad(primeraPendiente(u)),
        },
        "Ir a la Unidad " + primeraPendiente(u),
      ),
      h(
        "button",
        { class: "btn sec", onclick: () => aInicio() },
        "Volver al recorrido",
      ),
    ),
  );
}

function marcarNav() {}
const aInicio = () => irA("#/unidades");
const aUnidad = (u, tab) =>
  irA("#/unidades/" + u + (tab === "teoria" ? "/teoria" : ""));
const aLeccion = (u, l) => irA("#/unidades/" + u + "/leccion/" + l);
const aPractica = (u) => irA("#/unidades/" + u + "/practicar");
const aExamenUnidad = (u) => irA("#/unidades/" + u + "/examen");
const aExamen = (k) => irA("#/unidades/examen/" + k);

async function cargarDatos() {
  try {
    const [todos, unidades] = await Promise.all([
      traerEjercicios(),
      traerUnidades(),
    ]);
    estado.todos = todos;
    estado.unidades = unidades;
    return true;
  } catch (e) {
    console.warn("No pude cargar ejercicios", e);
    return false;
  }
}
const deUnidad = (u) => estado.todos.filter((e) => e.unidad === u);
const deLeccion = (u, l) =>
  estado.todos.filter((e) => e.unidad === u && e.leccion === l);
function tituloUnidad(u) {
  const info = estado.unidades.find((x) => x.unidad === u);
  const tema = info?.titulo || info?.tema || deUnidad(u)[0]?.tema || "";
  return tema.replace(/^Unidad \d+ · /, "");
}
const subtituloUnidad = (u) =>
  estado.teoria[u]?.titulo_es ||
  estado.unidades.find((x) => x.unidad === u)?.titulo_es ||
  "";
function dominio(lista) {
  const p = cargar();
  const ok = lista.filter((e) => p.ejercicios[e.id]?.ultimo === "ok").length;
  return {
    ok,
    total: lista.length,
    pct: lista.length ? Math.round((ok / lista.length) * 100) : 0,
  };
}
// Teoría: memoria → red (el SW la guarda para leer offline).
const enVuelo = {};
async function teoriaDe(u) {
  if (estado.teoria[u]) return estado.teoria[u];
  enVuelo[u] ||= traerUnidad(u)
    .then((t) => (estado.teoria[u] = t))
    .catch(() => null)
    .finally(() => {
      delete enVuelo[u];
    });
  return enVuelo[u];
}
// Palabras tocables: el diccionario de las unidades 1..N sale de la teoría (ya cacheada por el SW para uso offline).
usarProveedor(teoriaDe);
function tocable(el, texto, unidad) {
  if (!unidad) return;
  diccionarioHasta(unidad)
    .then((dic) => hacerTocable(el, texto, dic))
    .catch((e) => console.warn("palabras tocables", e));
}
function precargarTeoria() {
  for (let u = 1; u <= TOTAL_UNIDADES; u++) teoriaDe(u);
}
const audio = (texto, etiqueta = "🔊") =>
  h(
    "button",
    {
      class: "audio",
      "aria-label": "Escuchar " + texto,
      onclick: (ev) => {
        ev.stopPropagation();
        hablar(texto);
      },
    },
    etiqueta,
  );

// Si /unidades no respondió, el mapa igual sale de los ejercicios ya cargados (sin fijar cuántas hay).
function unidadesParaMapa() {
  if (estado.unidades.length) return estado.unidades;
  const map = new Map();
  for (const e of estado.todos) {
    if (!e.unidad || !e.leccion) continue;
    if (!map.has(e.unidad))
      map.set(e.unidad, {
        unidad: e.unidad,
        titulo_es: "",
        titulo: e.tema || "",
        lecciones: new Map(),
      });
    const u = map.get(e.unidad);
    if (!u.lecciones.has(e.leccion))
      u.lecciones.set(e.leccion, {
        numero: e.leccion,
        titulo: "Lección " + e.leccion,
      });
  }
  return [...map.values()]
    .sort((a, b) => a.unidad - b.unidad)
    .map((u) => ({ ...u, lecciones: [...u.lecciones.values()] }));
}
function aciertosDeLeccion(u, numero) {
  const p = cargar();
  let aciertos = 0,
    intentos = 0;
  for (const e of deLeccion(u, numero)) {
    const r = p.ejercicios[e.id];
    if (!r) continue;
    aciertos += r.aciertos || 0;
    intentos += r.intentos || 0;
  }
  return estrellasPorAciertos(aciertos, intentos);
}
function consultaDelCamino() {
  const ex = examenes();
  const exu = examenesUnidad();
  return {
    abierta: (u) => unidadDesbloqueada(u),
    completada: (u, lec) => leccionHecha(u, lec),
    estrellas: (u, lec) => aciertosDeLeccion(u, lec.numero),
    leccionesLibres: (u) => leccionesLibres(u),
    examenUnidadAprobado: (u) => exu[u]?.aprobado === true,
    integradorDe: (u) => {
      const exa = EXAMENES.find((x) => x.k === u);
      return exa ? { k: exa.k, aprobado: ex[exa.k]?.aprobado === true } : null;
    },
  };
}
function nodosDelCamino() {
  return armarNodos(temasDe(unidadesParaMapa()), consultaDelCamino());
}
function avisoSiBloqueada(nodo) {
  if (!nodo || nodo.estado !== "bloqueado") return false;
  avisar(
    nodo.motivo === "leccion"
      ? "Terminá la lección anterior para abrir esta."
      : notaBloqueo(nodo.unidad),
  );
  return true;
}
function leccionHecha(u, lec) {
  const ejercicios = deLeccion(u, lec.numero);
  if (lec.numero >= 4) return lecturaCompletada(ejercicios);
  return leccionCompletada(u, lec.numero, ejercicios, POR_LECCION);
}

// ---------- Inicio: el mapa del camino ----------
function vistaInicio() {
  marcarNav("inicio");
  const lista = unidadesParaMapa();
  if (!lista.length) {
    app.replaceChildren(
      h(
        "p",
        { class: "vacio" },
        navigator.onLine
          ? "Todavía no hay ejercicios cargados."
          : "Sin conexión y sin ejercicios guardados todavía.",
      ),
    );
    return;
  }
  const temas = temasDe(lista);
  const consulta = consultaDelCamino();
  const nodos = armarNodos(temas, consulta);
  const ex = examenes(),
    exu = examenesUnidad();
  const paradas = temas.map((t) => {
    const exa = EXAMENES.find((x) => x.k === t.unidad);
    return {
      ...t,
      abierta: unidadDesbloqueada(t.unidad),
      aprobada: unidadAprobada(t.unidad),
      examenAprobado: !!exu[t.unidad]?.aprobado,
      // El integrador sigue siempre abierto: sirve para saltearse unidades que ya sabés.
      integrador: exa ? { k: exa.k, aprobado: !!ex[exa.k]?.aprobado } : null,
    };
  });
  const r = porcentajeRealizado(estado.todos, POR_LECCION);
  dibujarMapa(
    app,
    {
      resumen: r,
      paradas,
      nodos,
      panda: dondeVaElPanda(proximoPaso(temas, consulta)),
    },
    {
      alNodo(nodo) {
        if (!avisoSiBloqueada(nodo)) aLeccion(nodo.unidad, nodo.numero);
      },
      alUnidad(u) {
        unidadDesbloqueada(u) ? aUnidad(u) : avisar(notaBloqueo(u));
      },
      alExamenUnidad: aExamenUnidad,
      alIntegrador: aExamen,
    },
  );
  centrarProximo(app);
}

// ---------- Juego (unidad o examen) ----------
function vistaJuego(ronda, ctx = {}) {
  marcarNav("");
  let i = 0,
    buenos = 0;
  const resultados = [];
  const esExamen = !!(ctx.examen || ctx.examenUnidad);
  const vidas = crearVidas(esExamen ? "examen" : "leccion");
  const busJuego = crearBus();
  const mascota = crearMascota({ animo: "quieto", compacta: true });
  escucharRespuestas(busJuego, mascota);
  mostrar();
  function mostrar() {
    if (
      ctx.unidad &&
      !ctx.examenUnidad &&
      !ctx.examen &&
      !unidadDesbloqueada(ctx.unidad)
    )
      return vistaBloqueada(ctx.unidad);
    if (vidas.sinVidas)
      return ctx.examenUnidad
        ? finalExamenUnidad(true)
        : ctx.examen
          ? finalExamen(true)
          : sinVidas();
    if (i >= ronda.length)
      return ctx.examenUnidad
        ? finalExamenUnidad()
        : ctx.examen
          ? finalExamen()
          : final();
    const ej = ronda[i];
    const cuerpo = h("div"),
      pie = h("div");
    // Ojo: en ordenar_oracion y comprension_lectora NO se muestra el audio/texto chino arriba (sería la solución).
    const mostrarAudio =
      ej.audio &&
      !["escuchar_elegir", "ordenar_oracion", "comprension_lectora"].includes(
        ej.tipo,
      );
    const vidasEl = h(
      "span",
      {
        class: "vidas",
        "aria-label": vidas.vidas + " de " + vidas.max + " vidas",
      },
      corazones(vidas),
    );
    app.replaceChildren(
      h(
        "section",
        { class: "card" },
        h(
          "div",
          { class: "progreso-sup" },
          h("i", {
            style: "width:" + Math.round((i / ronda.length) * 100) + "%",
          }),
        ),
        h(
          "div",
          { class: "fila fila-vidas" },
          vidasEl,
          h(
            "span",
            { class: "muted chico" },
            esExamen ? "1 solo fallo permitido" : "3 vidas por lección",
          ),
        ),
        esExamen && vidas.vidas === 1
          ? h(
              "p",
              { class: "aviso-vida" },
              "⚠️ Te queda 1 vida (un fallo más y se termina el examen)",
            )
          : null,
        i === 0 && ctx.nota
          ? h("p", { class: "muted chico" }, "🎲 " + ctx.nota)
          : null,
        h(
          "div",
          { class: "fila" },
          h(
            "span",
            { class: "chip" },
            ctx.examenUnidad
              ? "Examen de la Unidad " + ctx.examenUnidad
              : ctx.examen
                ? tituloExamen(ctx.examen)
                : ctx.leccion
                  ? "Unidad " + ctx.unidad + " · Lección " + ctx.leccion
                  : ej.tema,
          ),
          h(
            "span",
            { class: "fila-der" },
            ctx.unidad && !ctx.examen && !ctx.examenUnidad
              ? h(
                  "button",
                  {
                    class: "btn-teoria",
                    onclick: () => abrirTeoriaRapida(ctx.unidad),
                  },
                  "📖 Teoría",
                )
              : null,
            h("span", { class: "muted" }, i + 1 + " / " + ronda.length),
          ),
        ),
        h(
          "p",
          { class: "muted", style: "margin:.6em 0 .2em" },
          NOMBRES_TIPO[ej.tipo] + (ctx.examen ? " · Unidad " + ej.unidad : ""),
        ),
        h("div", { class: "consigna" }, ej.consigna),
        mostrarAudio
          ? h(
              "button",
              {
                class: "btn sec chico",
                style: "margin-top:10px",
                onclick: () => hablar(ej.audio),
              },
              "🔊 Escuchar",
            )
          : null,
        cuerpo,
        pie,
      ),
    );
    window.scrollTo(0, 0);
    const mod = RENDER[ej.tipo];
    if (!mod) {
      i++;
      return mostrar();
    }
    let respondido = false;
    // glosas (palabras tocables): en lecciones sí; en exámenes no (el significado de las palabras es parte de lo que se evalúa).
    mod.render(
      ej,
      cuerpo,
      (ok, detalle, extra) => {
        if (respondido) return;
        respondido = true;
        const resultado = leerResultado(ok, extra);
        registrar(ej, resultado.aprobado);
        if (resultado.aprobado) buenos++;
        else {
          vidas.fallar();
          vidasEl.textContent = corazones(vidas);
          vidasEl.setAttribute(
            "aria-label",
            vidas.vidas + " de " + vidas.max + " vidas",
          );
          vidasEl.classList.add("pierde");
        }
        resultados.push({ ej, ok: resultado.aprobado });
        emitir(busJuego, "respuesta-registrada", {
          acierto: resultado.aprobado,
        });
        const aviso = resultado.pierdeVida
          ? vidas.sinVidas
            ? esExamen
              ? "💔 Segundo fallo: se terminó el examen."
              : "💔 Te quedaste sin vidas."
            : esExamen
              ? "⚠️ Te queda 1 vida (un fallo más y se termina el examen)"
              : "Perdiste una vida: te quedan " + vidas.vidas + "."
          : avisoParcial(resultado, { conVidas: true });
        const titulo = resultado.perfecto
          ? "¡Bien! 很好!"
          : resultado.aprobado
            ? "Bien a medias"
            : "Casi…";
        pie.append(
          h(
            "div",
            { class: "feedback " + (resultado.aprobado ? "ok" : "mal") },
            titulo,
            detalle ? h("p", {}, detalle) : null,
            ej.explicacion ? h("p", {}, ej.explicacion) : null,
            aviso ? h("p", { class: "aviso-vida" }, aviso) : null,
          ),
          mascota.elemento,
          h(
            "button",
            {
              class: "btn",
              onclick: () => {
                i++;
                mostrar();
              },
            },
            vidas.sinVidas
              ? esExamen
                ? "Ver resultado"
                : "Continuar"
              : i + 1 < ronda.length
                ? "Siguiente"
                : "Ver resultado",
          ),
        );
      },
      { glosas: !esExamen, tocable },
    );
  }
  const otraRonda = () =>
    ctx.leccion
      ? practicarLeccion(ctx.unidad, ctx.leccion)
      : practicarUnidad(ctx.unidad);
  // Lección sin vidas: se corta la partida.
  function sinVidas() {
    const u = ctx.unidad,
      l = ctx.leccion;
    app.replaceChildren(
      h(
        "section",
        { class: "card final" },
        h("div", { class: "grande" }, "💔"),
        h("h2", {}, "Te quedaste sin vidas"),
        h(
          "p",
          {},
          "Respondiste " +
            resultados.length +
            " de " +
            ronda.length +
            ": " +
            buenos +
            " bien y " +
            vidas.fallos +
            " mal.",
        ),
        h(
          "p",
          { class: "muted" },
          "La próxima partida trae otros ejercicios al azar (priorizando los que fallaste).",
        ),
        h(
          "button",
          { class: "btn", onclick: otraRonda },
          l ? "Reintentar la lección" : "Reintentar la práctica",
        ),
        h(
          "button",
          { class: "btn sec", onclick: () => aUnidad(u, "teoria") },
          "📖 Repasar la teoría",
        ),
        h(
          "button",
          { class: "btn sec", onclick: () => aUnidad(u) },
          "Volver a la unidad",
        ),
      ),
    );
  }
  function final() {
    const p = cargar(),
      u = ctx.unidad,
      l = ctx.leccion;
    if (u && l) registrarLeccionCompletada(u, l); // llegó al final con vidas: lección completada
    const otra = otraRonda;
    app.replaceChildren(
      h(
        "section",
        { class: "card final" },
        h(
          "div",
          { class: "grande" },
          buenos === ronda.length
            ? "🏆"
            : buenos >= ronda.length / 2
              ? "👏"
              : "💪",
        ),
        h("h2", {}, buenos + " de " + ronda.length + " bien"),
        h(
          "p",
          {},
          "Terminaste con " +
            corazones(vidas) +
            " (" +
            vidas.vidas +
            " vida" +
            (vidas.vidas === 1 ? "" : "s") +
            ").",
        ),
        h(
          "p",
          { class: "muted" },
          "Racha actual: " + p.racha + " · Mejor racha: " + p.mejorRacha,
        ),
        h(
          "button",
          { class: "btn", onclick: otra },
          l ? "Repetir la Lección " + l : "Otra ronda de la Unidad " + u,
        ),
        l && l < 4
          ? h(
              "button",
              { class: "btn sec", onclick: () => aLeccion(u, l + 1) },
              "Seguir con la Lección " + (l + 1),
            )
          : null,
        h(
          "button",
          { class: "btn sec", onclick: () => aUnidad(u) },
          "Volver a la Unidad " + u,
        ),
        h(
          "button",
          { class: "btn sec", onclick: () => aInicio() },
          "Volver al recorrido",
        ),
      ),
    );
  }
  function finalExamenUnidad(perdido = false) {
    const u = ctx.examenUnidad,
      total = ronda.length;
    const { pct, aprobado } = registrarExamenUnidad(u, buenos, total, {
      aprobado:
        !perdido && examenAprobado(resultados.length, total, vidas.fallos),
    });
    const porTipo = {};
    for (const { ej, ok } of resultados) {
      const x = (porTipo[ej.tipo] ||= { b: 0, t: 0 });
      x.t++;
      if (ok) x.b++;
    }
    const sig = u + 1;
    const desglose = h(
      "table",
      { class: "desglose" },
      Object.entries(porTipo).map(([t, x]) =>
        h(
          "tr",
          {},
          h("td", {}, NOMBRES_TIPO[t] || t),
          h("td", {}, x.b + "/" + x.t),
          h("td", {}, x.b === x.t ? "✔" : x.b / x.t >= 0.5 ? "≈" : "✘"),
        ),
      ),
    );
    const botones = aprobado
      ? [
          sig <= TOTAL_UNIDADES && unidadDesbloqueada(sig)
            ? h(
                "button",
                { class: "btn", onclick: () => aUnidad(sig) },
                "Ir a la Unidad " + sig,
              )
            : null,
          sig > TOTAL_UNIDADES ? h("p", {}, "🏆 ¡Terminaste el libro!") : null,
          EXAMENES.find((x) => x.k === u)
            ? h(
                "button",
                { class: "btn sec", onclick: () => aExamen(u) },
                "Rendir Examen integrador 1–" + u,
              )
            : null,
          h(
            "button",
            { class: "btn sec", onclick: () => aInicio() },
            "Volver al recorrido",
          ),
        ]
      : [
          h(
            "button",
            { class: "btn", onclick: () => vistaExamenUnidad(u) },
            "Reintentar el examen",
          ),
          h(
            "button",
            { class: "btn sec", onclick: () => aUnidad(u) },
            "Repasar las lecciones de la Unidad " + u,
          ),
          h(
            "button",
            { class: "btn sec", onclick: () => aUnidad(u, "teoria") },
            "📖 Repasar la teoría",
          ),
          h(
            "button",
            { class: "btn sec", onclick: () => aInicio() },
            "Volver al recorrido",
          ),
        ];
    app.replaceChildren(
      h(
        "section",
        { class: "card final" },
        h("div", { class: "grande" }, aprobado ? "🎓" : "📚"),
        h("h2", {}, buenos + " / " + total + " · " + pct + "%"),
        h(
          "p",
          {},
          aprobado
            ? "✔ ¡Examen aprobado! Unidad " +
                u +
                " aprobada" +
                (vidas.fallos ? " con 1 fallo" : " sin fallos") +
                "." +
                (sig <= TOTAL_UNIDADES
                  ? " Se desbloqueó la Unidad " + sig + "."
                  : "")
            : "❌ No aprobado: " +
                (perdido
                  ? "tuviste 2 fallos y te quedaste sin vidas después de responder " +
                    resultados.length +
                    " de " +
                    total +
                    " preguntas."
                  : "el examen admite 1 solo fallo."),
        ),
        desglose,
        botones,
      ),
    );
  }
  function finalExamen(perdido = false) {
    const ex = ctx.examen,
      total = ronda.length;
    const { pct, aprobado } = registrarExamen(ex.k, buenos, total, {
      aprobado:
        !perdido && examenAprobado(resultados.length, total, vidas.fallos),
    });
    const porUnidad = {};
    for (const { ej, ok } of resultados) {
      const x = (porUnidad[ej.unidad] ||= { b: 0, t: 0 });
      x.t++;
      if (ok) x.b++;
    }
    const siguiente = ex.k + 1;
    app.replaceChildren(
      h(
        "section",
        { class: "card final" },
        h("div", { class: "grande" }, aprobado ? "🎓" : "📚"),
        h("h2", {}, buenos + " / " + total + " · " + pct + "%"),
        h(
          "p",
          {},
          aprobado
            ? "✔ ¡Examen aprobado" +
                (vidas.fallos ? " con 1 fallo" : " sin fallos") +
                "! Las unidades 1–" +
                ex.k +
                " quedan validadas por examen."
            : "❌ No aprobado: " +
                (perdido
                  ? "tuviste 2 fallos y te quedaste sin vidas después de responder " +
                    resultados.length +
                    " de " +
                    total +
                    " preguntas. "
                  : "") +
                "Repasá las unidades con más errores y probá de nuevo (cada intento trae preguntas distintas).",
        ),
        h(
          "table",
          { class: "desglose" },
          Object.entries(porUnidad)
            .sort((a, b) => a[0] - b[0])
            .map(([u, x]) =>
              h(
                "tr",
                {},
                h("td", {}, "Unidad " + u),
                h("td", {}, x.b + "/" + x.t),
                h("td", {}, x.b === x.t ? "✔" : x.b / x.t >= 0.5 ? "≈" : "✘"),
              ),
            ),
        ),
        aprobado && siguiente <= TOTAL_UNIDADES
          ? h(
              "button",
              { class: "btn", onclick: () => aUnidad(siguiente) },
              "Ir a la Unidad " + siguiente,
            )
          : null,
        aprobado && siguiente > TOTAL_UNIDADES
          ? h("p", {}, "🏆 ¡Terminaste el libro!")
          : null,
        h(
          "button",
          {
            class: aprobado ? "btn sec" : "btn",
            onclick: () => vistaExamen(ex),
          },
          "Rendir de nuevo",
        ),
        !aprobado
          ? h(
              "button",
              {
                class: "btn sec",
                onclick: () => {
                  const u = Object.entries(porUnidad).sort(
                    (x, y) => x[1].b / x[1].t - y[1].b / y[1].t,
                  )[0]?.[0];
                  u && unidadDesbloqueada(Number(u))
                    ? aUnidad(Number(u), "teoria")
                    : aInicio();
                },
              },
              "📖 Repasar la teoría",
            )
          : null,
        h(
          "button",
          { class: "btn sec", onclick: () => aInicio() },
          "Volver al recorrido",
        ),
      ),
    );
  }
}

// ---------- Vista de Unidad: lecciones + teoría ----------
async function vistaUnidad(u, tab = "lecciones") {
  if (!unidadDesbloqueada(u)) return vistaBloqueada(u);
  const g = generacion;
  marcarNav("");
  const cont = h("div", { class: "unidad-contenido" });
  const cab = () => {
    const d = dominio(deUnidad(u));
    return h(
      "section",
      { class: "card unidad-cab" },
      h("button", { class: "volver", onclick: () => aInicio() }, "← Recorrido"),
      h("p", { class: "muted", style: "margin:.4em 0 0" }, "Unidad " + u),
      h("h2", { class: "hanzi-tit" }, tituloUnidad(u)),
      h("p", { class: "muted", style: "margin:0 0 .6em" }, subtituloUnidad(u)),
      h("div", { class: "barra" }, h("i", { style: "width:" + d.pct + "%" })),
      h(
        "p",
        { class: "muted chico" },
        d.ok + "/" + d.total + " ejercicios dominados (" + d.pct + "%)",
      ),
      unidadAprobada(u)
        ? h(
            "p",
            {},
            h("span", { class: "badge", style: "margin-left:0" }, "✔ Aprobada"),
          )
        : null,
      tarjetaExamenUnidad(u),
      h(
        "div",
        { class: "tabs", role: "tablist" },
        h(
          "button",
          {
            class: "tab" + (tab === "lecciones" ? " activo" : ""),
            role: "tab",
            "aria-selected": String(tab === "lecciones"),
            onclick: () => aUnidad(u),
          },
          "🎯 Lecciones",
        ),
        h(
          "button",
          {
            class: "tab" + (tab === "teoria" ? " activo" : ""),
            role: "tab",
            "aria-selected": String(tab === "teoria"),
            onclick: () => aUnidad(u, "teoria"),
          },
          "📖 Teoría",
        ),
      ),
    );
  };
  app.replaceChildren(cab(), cont);
  window.scrollTo(0, 0);
  cont.append(h("p", { class: "vacio" }, "Cargando…"));
  const t = await teoriaDe(u);
  if (g !== generacion) return;
  app.replaceChildren(cab(), cont);
  cont.replaceChildren(
    tab === "teoria"
      ? panelTeoria(t, { completa: true })
      : panelLecciones(u, t),
  );
}
// Acceso directo al examen de la unidad: no hace falta terminar las lecciones.
function tarjetaExamenUnidad(u) {
  const eu = examenesUnidad()[u];
  return h(
    "button",
    {
      class: "examen-unidad" + (eu?.aprobado ? " aprobado" : ""),
      id: "examen-unidad-" + u,
      onclick: () => aExamenUnidad(u),
    },
    h(
      "b",
      {},
      "📝 Examen de la Unidad " + u,
      eu?.aprobado
        ? h("span", { class: "badge" }, "Aprobado")
        : h("span", { class: "badge ex" }, "Abierto"),
    ),
    h(
      "span",
      { class: "muted" },
      "14 preguntas · 1 fallo permitido" +
        (eu
          ? " · Mejor: " +
            eu.mejor +
            "/" +
            eu.total +
            " (" +
            eu.mejorPct +
            "%) · Intentos: " +
            eu.intentos
          : ""),
    ),
  );
}
function panelLecciones(u, t) {
  const lecciones =
    t?.lecciones ||
    [1, 2, 3, 4].map((n) => ({
      numero: n,
      titulo: n === 4 ? "Lectura y comprensión" : "Lección " + n,
      descripcion: "",
    }));
  const todo = deUnidad(u);
  const nodos = nodosDelCamino();
  const tarjetas = lecciones.map((l) => {
    const lista = deLeccion(u, l.numero),
      d = dominio(lista);
    const nodo = nodos.find((n) => n.unidad === u && n.numero === l.numero);
    const cerrada = nodo?.estado === "bloqueado";
    return h(
      "button",
      {
        class: "leccion" + (cerrada ? " bloqueada" : ""),
        "aria-current": nodo?.estado === "actual" ? "step" : null,
        "aria-disabled": cerrada ? "true" : null,
        disabled: !cerrada && lista.length === 0,
        onclick: () => {
          if (!avisoSiBloqueada(nodo)) aLeccion(u, l.numero);
        },
      },
      h(
        "div",
        { class: "fila" },
        h(
          "b",
          {},
          (l.numero === 4 ? "📚 " : "🎯 ") +
            "Lección " +
            l.numero +
            " · " +
            l.titulo,
        ),
        (
          l.numero <= 3
            ? leccionCompletada(u, l.numero, lista, POR_LECCION)
            : d.pct === 100
        )
          ? h("span", { class: "badge" }, "✔")
          : null,
      ),
      l.descripcion ? h("span", { class: "muted" }, l.descripcion) : null,
      h(
        "span",
        { class: "muted chico" },
        (l.numero === 4
          ? lista.length + " lecturas, en orden al azar"
          : POR_LECCION + " ejercicios al azar de " + lista.length) +
          " · " +
          d.ok +
          " dominados · ❤️❤️❤️",
      ),
      h("div", { class: "barra" }, h("i", { style: "width:" + d.pct + "%" })),
    );
  });
  return h(
    "div",
    {},
    h(
      "button",
      {
        class: "btn",
        disabled: todo.length === 0,
        onclick: () => aPractica(u),
      },
      "▶ Practicar toda la unidad (" +
        POR_RONDA +
        " al azar de " +
        todo.length +
        ")",
    ),
    h("section", { class: "lecciones" }, tarjetas),
    h(
      "p",
      { class: "muted chico", style: "text-align:center" },
      "En 📖 Teoría tenés ejemplos para preparar la lección.",
    ),
  );
}
async function practicarLeccion(u, l) {
  if (!unidadDesbloqueada(u)) return vistaBloqueada(u);
  const nodo = nodosDelCamino().find((n) => n.unidad === u && n.numero === l);
  if (avisoSiBloqueada(nodo)) return aInicio();
  const g = generacion;
  let lista;
  try {
    lista = await traerEjercicios({ unidad: u, leccion: l });
  } catch {
    lista = null;
  }
  if (g !== generacion) return;
  if (!lista || !lista.length) lista = deLeccion(u, l);
  if (!lista.length) {
    alert("Esta lección todavía no tiene ejercicios.");
    return;
  }
  // Cada partida es distinta: L1–L3 sacan 8 al azar (ponderando los nuevos y los fallados); L4 mezcla las lecturas.
  const ronda = l === 4 ? mezclar(lista) : muestrear(lista, POR_LECCION);
  const nota =
    l === 4
      ? ronda.length + " lecturas en orden al azar"
      : ronda.length +
        " ejercicios al azar de " +
        lista.length +
        " en esta lección";
  vistaJuego(ronda, { unidad: u, leccion: l, nota });
}
function practicarUnidad(u) {
  if (!unidadDesbloqueada(u)) return vistaBloqueada(u);
  const todo = deUnidad(u).filter((e) => Object.hasOwn(RENDER, e.tipo));
  if (!todo.length) {
    app.replaceChildren(
      h(
        "p",
        { class: "vacio" },
        "No hay ejercicios disponibles para practicar.",
      ),
    );
    return;
  }
  vistaJuego(muestrear(todo, POR_RONDA), {
    unidad: u,
    nota:
      Math.min(POR_RONDA, todo.length) +
      " ejercicios al azar de " +
      todo.length +
      " de toda la unidad",
  });
}
// Teoría: completa (pestaña) o rápida (modal durante la práctica: vocabulario + gramática).
function panelTeoria(t, { completa = false } = {}) {
  if (!t)
    return h(
      "p",
      { class: "vacio" },
      navigator.onLine
        ? "Esta unidad todavía no tiene teoría cargada."
        : "Sin conexión: abrí esta unidad una vez con internet para guardarla.",
    );
  const secs = [];
  if (completa)
    secs.push(
      h(
        "section",
        { class: "card" },
        h("h3", {}, "🎯 Objetivos"),
        h(
          "ul",
          { class: "objetivos" },
          t.objetivos.map((o) => h("li", {}, o)),
        ),
      ),
    );
  secs.push(
    h(
      "section",
      { class: "card" },
      h("h3", {}, "🈶 Vocabulario clave"),
      h(
        "div",
        { class: "vocab" },
        t.vocabulario.map((v) =>
          h(
            "button",
            {
              class: "palabra",
              onclick: () => hablar(v.hanzi, { pinyin: v.pinyin }),
            },
            h("span", { class: "hz" }, v.hanzi),
            h("span", { class: "py" }, v.pinyin),
            h("span", { class: "sig" }, v.significado),
            h("span", { class: "parlante" }, "🔊"),
          ),
        ),
      ),
    ),
  );
  secs.push(
    h(
      "section",
      { class: "card" },
      h("h3", {}, "🧩 Gramática y ejemplos"),
      t.gramatica.map((g) =>
        h(
          "div",
          { class: "regla" },
          h("h4", {}, g.titulo),
          g.estructura ? h("div", { class: "formula" }, g.estructura) : null,
          h("p", {}, g.explicacion),
          h(
            "ul",
            { class: "ejemplos" },
            g.ejemplos.map((x) => {
              const hz = h("div", { class: "hz", lang: "zh-CN" }, x.hanzi);
              tocable(hz, x.hanzi, t.unidad);
              return h(
                "li",
                {},
                audio(x.hanzi),
                h(
                  "div",
                  {},
                  hz,
                  h("div", { class: "py" }, x.pinyin),
                  h("div", { class: "muted" }, x.es),
                ),
              );
            }),
          ),
        ),
      ),
    ),
  );
  if (completa) {
    let conPinyin = true;
    const caja = h("section", { class: "card dialogos" });
    const toggle = h(
      "button",
      {
        class: "btn sec chico",
        onclick: () => {
          conPinyin = !conPinyin;
          caja.classList.toggle("sin-pinyin", !conPinyin);
          toggle.textContent = conPinyin ? "Ocultar pinyin" : "Mostrar pinyin";
        },
      },
      "Ocultar pinyin",
    );
    // Ojo: Element.append() NO aplana arrays (los convierte en "[object …]"): por eso el spread.
    caja.append(
      h("div", { class: "fila" }, h("h3", {}, "💬 Diálogos del libro"), toggle),
      ...t.dialogos.map((d) =>
        h(
          "div",
          { class: "dialogo" },
          h(
            "div",
            { class: "fila" },
            h("h4", {}, d.titulo),
            h(
              "button",
              {
                class: "btn sec chico",
                onclick: () => hablar(d.lineas.map((l) => l.hanzi).join(" ")),
              },
              "🔊 Escuchar diálogo",
            ),
          ),
          d.contexto ? h("p", { class: "muted chico" }, d.contexto) : null,
          d.lineas.map((l, k, todas) => {
            const c = colorear(todas)(l.hablante); // un color por personaje dentro de cada diálogo
            const hz = h("span", { class: "hz", lang: "zh-CN" }, l.hanzi);
            tocable(hz, l.hanzi, t.unidad);
            return h(
              "div",
              {
                class: "linea" + (c ? " habla" : ""),
                style: c ? "--hab:" + c.color : null,
              },
              audio(l.hanzi),
              h(
                "div",
                {},
                h("span", { class: "hablante" }, l.hablante + "："),
                hz,
                h("div", { class: "py" }, l.pinyin),
                h("div", { class: "muted" }, l.es),
              ),
            );
          }),
        ),
      ),
    );
    secs.push(caja);
  }
  return h("div", { class: "teoria" }, secs);
}
let cerrarTeoria;
async function abrirTeoriaRapida(u) {
  const g = generacion;
  const t = await teoriaDe(u);
  if (g !== generacion || cerrarTeoria) return;
  const anterior = document.activeElement;
  const cerrar = () => {
    capa.remove();
    document.removeEventListener("keydown", esc);
    cerrarTeoria = null;
    anterior?.focus({ preventScroll: true });
  };
  const esc = (e) => {
    if (e.key === "Escape") cerrar();
  };
  const capa = h(
    "div",
    {
      class: "modal",
      onclick: (e) => {
        if (e.target === capa) cerrar();
      },
    },
    h(
      "div",
      { class: "drawer", role: "dialog", "aria-label": "Teoría de la unidad" },
      h(
        "div",
        { class: "fila drawer-cab" },
        h("b", {}, "📖 Unidad " + u + " · " + tituloUnidad(u)),
        h("button", { class: "btn sec chico", onclick: cerrar }, "✕ Cerrar"),
      ),
      panelTeoria(t),
    ),
  );
  cerrarTeoria = cerrar;
  document.addEventListener("keydown", esc);
  document.body.append(capa);
  capa.querySelector(".drawer-cab button").focus();
}

// ---------- Exámenes integradores ----------
// Arma un examen balanceado: reparte las preguntas entre TODAS las unidades 1..K (las más nuevas reciben el resto)
// y dentro de cada unidad alterna los 5 tipos de ejercicio.
export function armarExamen(lista, k, n) {
  const porUnidad = {};
  for (const e of lista)
    if (e.unidad >= 1 && e.unidad <= k) (porUnidad[e.unidad] ||= []).push(e);
  const unidades = Object.keys(porUnidad)
    .map(Number)
    .sort((a, b) => a - b);
  if (!unidades.length) return [];
  const cupo = {};
  const base = Math.floor(n / unidades.length);
  let resto = n - base * unidades.length;
  for (const u of unidades) cupo[u] = base;
  for (
    let j = unidades.length - 1;
    resto > 0;
    j = (j - 1 + unidades.length) % unidades.length, resto--
  )
    cupo[unidades[j]]++;
  const elegidos = [];
  for (const u of unidades) {
    const tipos = {};
    for (const e of mezclar(porUnidad[u])) (tipos[e.tipo] ||= []).push(e);
    const orden = mezclar(Object.keys(tipos));
    let t = 0,
      tomados = 0;
    while (tomados < cupo[u] && orden.some((x) => tipos[x].length)) {
      const tipo = orden[t++ % orden.length];
      if (tipos[tipo].length) {
        elegidos.push(tipos[tipo].pop());
        tomados++;
      }
    }
  }
  return mezclar(elegidos);
}
async function vistaExamen(ex) {
  if (!ex) {
    app.replaceChildren(h("p", { class: "vacio" }, "Ese examen no existe."));
    return;
  }
  const g = generacion;
  marcarNav("");
  app.replaceChildren(h("p", { class: "vacio" }, "Armando el examen…"));
  let lista;
  try {
    lista = await traerEjercicios({ unidad_hasta: ex.k });
  } catch {
    lista = estado.todos.filter((e) => e.unidad <= ex.k);
  }
  if (g !== generacion) return;
  const ronda = armarExamen(
    lista.filter((e) => Object.hasOwn(RENDER, e.tipo)),
    ex.k,
    ex.preguntas,
  );
  const esperadas = Array.from({ length: ex.k }, (_, i) => i + 1);
  if (!examenCompleto(ronda, ex.preguntas, esperadas)) {
    app.replaceChildren(
      h(
        "p",
        { class: "vacio" },
        "Faltan ejercicios para armar el examen completo. Revisá tu conexión y volvé a intentarlo.",
      ),
    );
    return;
  }
  app.replaceChildren(
    h(
      "section",
      { class: "card" },
      h("h2", {}, "📝 " + tituloExamen(ex)),
      h(
        "p",
        {},
        ronda.length +
          " preguntas al azar de las unidades 1–" +
          ex.k +
          ", con los 5 tipos de ejercicio.",
      ),
      h(
        "p",
        { class: "aviso-vida" },
        "❤️❤️ Solo se permite 1 fallo: al segundo fallo el examen termina como no aprobado.",
      ),
      h(
        "p",
        { class: "muted" },
        "Si aprobás, las unidades 1–" +
          ex.k +
          " quedan validadas, todas sus lecciones se pueden jugar y podés pasar directo a la " +
          (ex.k < TOTAL_UNIDADES ? "Unidad " + (ex.k + 1) : "meta") +
          ".",
      ),
      h(
        "button",
        { class: "btn", onclick: () => vistaJuego(ronda, { examen: ex }) },
        "Empezar",
      ),
      h("button", { class: "btn sec", onclick: () => aInicio() }, "Volver"),
    ),
  );
}

// ---------- Examen de la Unidad ----------
async function vistaExamenUnidad(u) {
  if (!unidadDesbloqueada(u)) return vistaBloqueada(u);
  const g = generacion;
  marcarNav("");
  app.replaceChildren(h("p", { class: "vacio" }, "Armando el examen…"));
  let lista;
  try {
    lista = await traerEjercicios({ unidad: u });
  } catch {
    lista = null;
  }
  if (g !== generacion) return;
  if (!lista || !lista.length) lista = deUnidad(u);
  const ronda = armarExamenUnidad(lista, u);
  if (!examenCompleto(ronda, PREGUNTAS_EXAMEN_UNIDAD, [u])) {
    app.replaceChildren(
      h(
        "p",
        { class: "vacio" },
        "Faltan ejercicios para armar el examen completo. Revisá tu conexión y volvé a intentarlo.",
      ),
    );
    return;
  }
  const eu = examenesUnidad()[u];
  app.replaceChildren(
    h(
      "section",
      { class: "card" },
      h("h2", {}, "📝 Examen de la Unidad " + u),
      h(
        "p",
        {},
        ronda.length +
          " preguntas al azar de la Unidad " +
          u +
          " con todos los tipos de ejercicio (incluida lectura).",
      ),
      h(
        "p",
        { class: "aviso-vida" },
        "❤️❤️ Solo se permite 1 fallo: al segundo fallo el examen termina como no aprobado.",
      ),
      h(
        "p",
        { class: "muted" },
        "Si aprobás, la Unidad " +
          u +
          " queda ✔ aprobada" +
          (u < TOTAL_UNIDADES ? " y se abre la Unidad " + (u + 1) : "") +
          ", sin hacer las lecciones.",
      ),
      eu
        ? h(
            "p",
            { class: "muted" },
            "Mejor resultado: " +
              eu.mejor +
              "/" +
              eu.total +
              " (" +
              eu.mejorPct +
              "%) · Intentos: " +
              eu.intentos,
          )
        : null,
      h(
        "button",
        { class: "btn", onclick: () => vistaJuego(ronda, { examenUnidad: u }) },
        "Empezar",
      ),
      h(
        "button",
        { class: "btn sec", onclick: () => aUnidad(u) },
        "Volver a la Unidad " + u,
      ),
    ),
  );
}

function avisoOffline() {
  const aviso = document.getElementById("offline");
  if (aviso) aviso.hidden = navigator.onLine;
}
addEventListener("online", () => {
  avisoOffline();
  cargarDatos();
});
addEventListener("offline", avisoOffline);
avisoOffline();

let preparando = null;
export function preparar() {
  // Si la red falló, la próxima visita reintenta. Si no, un corte de un segundo
  // dejaba el mapa vacío hasta el próximo evento "online".
  if (!preparando) {
    preparando = cargarDatos().then((ok) => {
      if (!ok) {
        preparando = null;
        return;
      }
      precargarTeoria();
    });
  }
  return preparando;
}

export function desmontar() {
  generacion++;
  cerrarTeoria?.();
  if (app) app.replaceChildren();
}

function unidadOk(n) {
  return Number.isInteger(n) && n >= 1 && n <= TOTAL_UNIDADES;
}
function entrar(params) {
  if (!params) return aInicio();
  if (params.vista === "inicio") return vistaInicio();
  if (
    (params.vista === "unidad" ||
      params.vista === "leccion" ||
      params.vista === "practicar" ||
      params.vista === "examen-unidad") &&
    !unidadOk(params.n)
  ) {
    app.replaceChildren(
      h("p", { class: "vacio" }, "Esa unidad no existe."),
      h(
        "button",
        { class: "btn", onclick: () => aInicio() },
        "Volver al recorrido",
      ),
    );
    return;
  }
  if (params.vista === "unidad") return vistaUnidad(params.n, params.tab);
  if (params.vista === "leccion") return practicarLeccion(params.n, params.l);
  if (params.vista === "practicar") return practicarUnidad(params.n);
  if (params.vista === "examen-unidad") return vistaExamenUnidad(params.n);
  if (params.vista === "examen")
    return vistaExamen(EXAMENES.find((x) => x.k === params.k));
  return aInicio();
}

export async function montar(contenedor, ctx) {
  app = contenedor;
  const g = generacion;
  if (!estado.todos.length) {
    app.replaceChildren(h("p", { class: "vacio" }, "Cargando ejercicios…"));
    try {
      await preparar();
    } catch (e) {
      console.warn(e);
    }
    if (g !== generacion) return;
  }
  entrar(ctx);
}
