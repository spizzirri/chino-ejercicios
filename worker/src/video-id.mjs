// Ids de video: el slug histórico (unidades-01-07) y el semanal
// (2026-12-16_unidades-01-07). Minúsculas, sin barras ni puntos.
export const PATRON_ID = "[a-z0-9]+(?:[-_][a-z0-9]+)*";
export const ID_VIDEO = new RegExp("^" + PATRON_ID + "$");

export function esIdVideo(id) {
  return typeof id === "string" && ID_VIDEO.test(id);
}

// Día de calendario AAAA-MM-DD. No acepta 2026-02-31 ni una hora pegada.
export function fechaValida(valor) {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor))
    return false;
  const [anio, mes, dia] = valor.split("-").map(Number);
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  return (
    fecha.getUTCFullYear() === anio &&
    fecha.getUTCMonth() === mes - 1 &&
    fecha.getUTCDate() === dia
  );
}
