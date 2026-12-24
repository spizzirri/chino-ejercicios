// Sincroniza el progreso con GET/PUT /progreso. localStorage sigue siendo la copia local.
import { API_BASE } from "/config.js";
import { fusionar, normalizar } from "/js/nucleo/fusion-progreso.js";
import { alCambiarProgreso } from "/js/nucleo/aviso-progreso.js";
import {
  aplicarInstantanea,
  hayPendiente,
  leerInstantanea,
  marcarPendiente,
} from "/js/nucleo/instantanea-progreso.js";

const ESPERA_MS = 800;

function mismaCosa(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function crearSincronizador({
  fetchFn = (...args) => fetch(...args),
  espera = ESPERA_MS,
  ahora = () => Date.now(),
  alAplicar = () => {},
  programar = (fn, ms) => setTimeout(fn, ms),
  cancelar = (id) => clearTimeout(id),
} = {}) {
  let timer = 0;
  let enCurso = null;
  let iniciado = false;
  let revision = 0;

  async function pedir(metodo, cuerpo) {
    const init = {
      method: metodo,
      headers: { Accept: "application/json" },
      cache: "no-store",
    };
    if (cuerpo !== undefined) {
      init.headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(cuerpo);
    }
    const res = await fetchFn(API_BASE + "/progreso", init);
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  }

  async function bajarYFusionar() {
    const data = await pedir("GET");
    const remoto = data && data.progreso != null ? data.progreso : {};
    const local = leerInstantanea();
    const mezclado = fusionar(local, remoto);
    if (!mismaCosa(local, mezclado)) {
      aplicarInstantanea(mezclado);
      alAplicar(mezclado);
    }
    return mezclado;
  }

  async function subir(doc, enviada) {
    const data = await pedir("PUT", doc);
    const remoto = data && data.progreso != null ? data.progreso : doc;
    const local = leerInstantanea();
    const mezclado = fusionar(local, remoto);
    if (!mismaCosa(local, mezclado)) {
      aplicarInstantanea(mezclado);
      alAplicar(mezclado);
    }
    marcarPendiente(enviada !== revision);
    return mezclado;
  }

  async function ciclo() {
    try {
      const inicial = revision;
      const mezclado = await bajarYFusionar();
      await subir(mezclado, inicial);
    } catch {
      marcarPendiente(true);
    }
  }

  function encolar() {
    revision++;
    marcarPendiente(true);
    if (timer) cancelar(timer);
    timer = programar(() => {
      timer = 0;
      disparar();
    }, espera);
  }

  function disparar() {
    if (enCurso) return enCurso;
    enCurso = procesar();
    return enCurso;
  }

  async function procesar() {
    try {
      let inicial;
      do {
        inicial = revision;
        if (timer) cancelar(timer);
        timer = 0;
        await ciclo();
      } while (revision !== inicial && hayPendiente());
    } finally {
      enCurso = null;
    }
  }

  function alVisible() {
    if (
      typeof document !== "undefined" &&
      document.visibilityState === "hidden"
    )
      return;
    disparar();
  }

  function iniciar() {
    if (iniciado) return;
    iniciado = true;
    alCambiarProgreso(() => encolar());
    if (typeof addEventListener === "function") {
      addEventListener("online", () => disparar());
      addEventListener("visibilitychange", alVisible);
      addEventListener("pageshow", () => disparar());
    }
    disparar();
  }

  return {
    iniciar,
    disparar,
    encolar,
    ciclo,
    ahora,
    pendiente: hayPendiente,
    instantanea: () => normalizar(leerInstantanea()),
  };
}

let unico = null;

export function iniciarSincronizacion(opciones) {
  if (!unico) unico = crearSincronizador(opciones);
  unico.iniciar();
  return unico;
}
