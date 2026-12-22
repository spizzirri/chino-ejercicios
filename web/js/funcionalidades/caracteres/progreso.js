// Progreso de caracteres. Claves nuevas: no lee ni escribe las de Unidades ni las viejas hsk1_*.
import { crearAlmacen } from "/js/nucleo/almacenamiento.js";
import { avisarCambioProgreso } from "/js/nucleo/aviso-progreso.js";
import {
  nivelEfectivo,
  aplicarRespuesta,
  pasoRacha,
} from "/js/funcionalidades/caracteres/niveles.js";

const almacen = crearAlmacen("chinito.caracteres.");
const NIVELES = "niveles.v1";
const RACHA = "racha.v1";
const DOMINADOS = "dominados.v1";

export function crearProgreso(ahora = () => Date.now()) {
  const niveles = () => almacen.leer(NIVELES, {});
  const guardarNiveles = (v) => almacen.guardar(NIVELES, v);
  return {
    nivelDe(hanzi) {
      return nivelEfectivo(niveles()[hanzi], ahora());
    },
    registro(hanzi) {
      return niveles()[hanzi];
    },
    racha() {
      return { actual: 0, record: 0, ...almacen.leer(RACHA, {}) };
    },
    dominados() {
      return almacen.leer(DOMINADOS, {});
    },
    registrar(hanzi, acierto) {
      const t = ahora();
      const mapa = niveles();
      const antes = nivelEfectivo(mapa[hanzi], t);
      mapa[hanzi] = aplicarRespuesta(mapa[hanzi], acierto, t);
      guardarNiveles(mapa);
      const paso = pasoRacha(this.racha(), acierto);
      almacen.guardar(RACHA, { actual: paso.actual, record: paso.record });
      avisarCambioProgreso("caracteres");
      return {
        antes,
        despues: mapa[hanzi].base,
        nuevoRecord: paso.nuevoRecord,
        racha: paso,
      };
    },
    marcarDominado(hanzi, si) {
      const d = this.dominados();
      if (si) d[hanzi] = 1;
      else delete d[hanzi];
      almacen.guardar(DOMINADOS, d);
      avisarCambioProgreso("caracteres");
    },
    resetear() {
      almacen.borrar(NIVELES);
      almacen.borrar(RACHA);
      almacen.borrar(DOMINADOS);
      avisarCambioProgreso("caracteres", { reset: true });
    },
  };
}
