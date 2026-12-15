// Funcionalidad Unidades. El recorrido, las lecciones y los exámenes viven en vistas.js (el comportamiento de antes).
import { montar as montarVistas, desmontar as desmontarVistas, preparar } from "/js/funcionalidades/unidades/vistas.js";
import { coincidir } from "/js/funcionalidades/unidades/rutas.js";

export { coincidir };

export const unidades = {
  id: "unidades",
  titulo: "Unidades y lecciones",
  descripcion: "El libro, lección por lección",
  enMenu: true,
  coincidir,
  montar: montarVistas,
  desmontar: desmontarVistas,
  preparar,
};
