// Un ejercicio se aprueba (y no pierde vida) si acierta al menos la mitad de los ítems.
// Con un solo ítem, fallar es 0 de 1: menos del 50 %.
export function pierdeVida(aciertos, total) {
  if (!Number.isInteger(aciertos) || !Number.isInteger(total) || total <= 0)
    return true;
  return aciertos * 2 < total;
}

export function resultadoDe(aciertos, total) {
  const pierde = pierdeVida(aciertos, total);
  return {
    aciertos,
    total,
    pierdeVida: pierde,
    aprobado: !pierde,
    perfecto: total > 0 && aciertos === total,
  };
}

export function leerResultado(ok, extra) {
  if (
    extra &&
    Number.isInteger(extra.aciertos) &&
    Number.isInteger(extra.total)
  )
    return resultadoDe(extra.aciertos, extra.total);
  return resultadoDe(ok ? 1 : 0, 1);
}

export function avisoParcial(resultado, { conVidas } = {}) {
  if (resultado.perfecto || resultado.pierdeVida) return null;
  const cuenta =
    "Acertaste " + resultado.aciertos + " de " + resultado.total + ".";
  return conVidas ? cuenta + " No perdés vida." : cuenta;
}
