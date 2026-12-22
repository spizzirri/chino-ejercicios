// localStorage de Videos. La clave queda chinito.videos.progreso.v1 y no pisa a las otras secciones.
import { crearAlmacen } from "/js/nucleo/almacenamiento.js";
import { avisarCambioProgreso } from "/js/nucleo/aviso-progreso.js";
import {
  marcarVisto,
  registrarRespuesta,
} from "/js/funcionalidades/videos/progreso.js";

const almacen = crearAlmacen("chinito.videos.");
const NOMBRE = "progreso.v1";

export function leer() {
  const dato = almacen.leer(NOMBRE, {});
  return dato && typeof dato === "object" && !Array.isArray(dato) ? dato : {};
}

export function registrar(videoId, ejercicioId, acierto) {
  const siguiente = registrarRespuesta(leer(), videoId, ejercicioId, acierto);
  almacen.guardar(NOMBRE, siguiente);
  avisarCambioProgreso("videos");
  return siguiente;
}

export function visto(videoId) {
  const siguiente = marcarVisto(leer(), videoId);
  almacen.guardar(NOMBRE, siguiente);
  avisarCambioProgreso("videos");
  return siguiente;
}

export function resetear() {
  almacen.borrar(NOMBRE);
  avisarCambioProgreso("videos", { reset: true });
}
