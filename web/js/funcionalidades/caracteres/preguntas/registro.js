// Factory: el modo mixto pide una estrategia sin un if por cada tipo nuevo.
import { dibujo } from "/js/funcionalidades/caracteres/preguntas/dibujo.js";
import { caracter } from "/js/funcionalidades/caracteres/preguntas/caracter.js";
import { audio } from "/js/funcionalidades/caracteres/preguntas/audio.js";

const TODAS = [dibujo, caracter, audio];
const mapa = new Map(TODAS.map((e) => [e.id, e]));

export function estrategia(id) {
  return mapa.get(id) || null;
}
export function ids() {
  return TODAS.map((e) => e.id);
}
export function alAzar(azar) {
  return TODAS[Math.floor(azar() * TODAS.length)];
}
