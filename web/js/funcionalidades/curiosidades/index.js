// Funcionalidad Curiosidades. No importa a Videos ni al resto.
import { coincidir } from "/js/funcionalidades/curiosidades/rutas.js";
import { montarLista } from "/js/funcionalidades/curiosidades/lista.js";
import { montarDetalle } from "/js/funcionalidades/curiosidades/detalle.js";

let generacion = 0;

export const curiosidades = {
  id: "curiosidades",
  titulo: "Curiosidades",
  descripcion: "Píldoras de cultura china",
  enMenu: true,
  coincidir,
  montar(contenedor, ctx) {
    const g = generacion;
    const vigente = () => generacion === g;
    if (ctx.vista === "detalle")
      return montarDetalle(contenedor, { ...ctx, vigente });
    return montarLista(contenedor, { ...ctx, vigente });
  },
  desmontar() {
    generacion++;
  },
};
