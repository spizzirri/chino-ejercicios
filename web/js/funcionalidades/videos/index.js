// Funcionalidad Videos. No importa a Unidades ni a Caracteres.
import { coincidir } from "/js/funcionalidades/videos/rutas.js";
import { montarLista } from "/js/funcionalidades/videos/lista.js";
import { montarReproductor } from "/js/funcionalidades/videos/reproductor.js";
import { montarEjercicios } from "/js/funcionalidades/videos/ejercicios.js";

let generacion = 0;

export const videos = {
  id: "videos",
  titulo: "Videos",
  descripcion: "Mirá la historia y respondé",
  enMenu: true,
  coincidir,
  montar(contenedor, ctx) {
    const g = generacion;
    const vigente = () => generacion === g;
    const vista = ctx?.vista;
    if (vista === "ver")
      return montarReproductor(contenedor, { ...ctx, vigente });
    if (vista === "ejercicios")
      return montarEjercicios(contenedor, { ...ctx, vigente });
    return montarLista(contenedor, { ...ctx, vigente });
  },
  desmontar() {
    generacion++;
  },
};
