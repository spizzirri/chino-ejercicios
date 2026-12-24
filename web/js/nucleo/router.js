// Router por hash. Cada pantalla es una entrada del historial, así el Atrás de Android vuelve adentro de la app.
import { resolver } from "/js/nucleo/registro.js";

let contenedor = null;
let activa = null;
let alCambiar = null;

// Refrescar el mapa o un catálogo es seguro. Remontar una actividad
// descartaría la ronda o la posición del reproductor.
export function refrescarTrasSincronizar() {
  const { path } = leerRuta();
  if (
    ["/", "/unidades", "/caracteres", "/videos"].includes(path) ||
    /^\/unidades\/\d+$/.test(path)
  )
    window.dispatchEvent(new HashChangeEvent("hashchange"));
}

export function leerRuta() {
  let crudo = location.hash.replace(/^#/, "") || "/";
  if (!crudo.startsWith("/")) crudo = "/" + crudo;
  const q = crudo.indexOf("?");
  const path =
    (q === -1 ? crudo : crudo.slice(0, q)).replace(/\/+$/, "") || "/";
  const consulta = new URLSearchParams(q === -1 ? "" : crudo.slice(q + 1));
  return { path, consulta };
}

// reemplazar: true pisa la entrada actual (por ejemplo "Empezar" no debería dejar la intro en el historial).
export function irA(hash, { reemplazar = false } = {}) {
  if (!hash.startsWith("#")) hash = "#" + hash;
  if (location.hash === hash) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    return;
  }
  if (reemplazar) location.replace(hash);
  else location.hash = hash;
}

function marcarInicio(path) {
  document
    .querySelectorAll(".nav-btn")
    .forEach((b) =>
      b.classList.toggle(
        "activo",
        path === "/" && b.getAttribute("href") === "#/",
      ),
    );
}

function pintar() {
  const ruta = leerRuta();
  const hallado = resolver(ruta.path);
  const funcionalidad = hallado ? hallado.funcionalidad : null;
  if (!funcionalidad) {
    irA("#/");
    return;
  }
  if (activa && activa.desmontar) activa.desmontar();
  activa = funcionalidad;
  const aprendizaje =
    typeof funcionalidad.esAprendizaje === "function" &&
    funcionalidad.esAprendizaje(ruta.path);
  document.documentElement.classList.toggle("aprendizaje", !!aprendizaje);
  funcionalidad.montar(contenedor, {
    ...hallado.params,
    path: ruta.path,
    consulta: ruta.consulta,
    irA,
  });
  marcarInicio(ruta.path);
  if (alCambiar) alCambiar(ruta, funcionalidad);
}

export function iniciar(el, { alRuta } = {}) {
  contenedor = el;
  alCambiar = alRuta || null;
  addEventListener("hashchange", pintar);
  if (!location.hash) location.replace("#/");
  else pintar();
}
