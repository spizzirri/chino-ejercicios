// Un video es "Nuevo" si su fecha de calendario tiene menos de 7 días.
// El día se lee en el calendario local (no en UTC) para que "hoy" sea el de quien mira.

const DIAS_NUEVO = 7;

function fechaValida(valor) {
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

export function esNuevo(fecha, ahora = new Date()) {
  if (!fechaValida(fecha)) return false;
  const [anio, mes, dia] = fecha.split("-").map(Number);
  const publicada = new Date(anio, mes - 1, dia);
  const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  const dias = Math.round((hoy.getTime() - publicada.getTime()) / 86400000);
  return dias >= 0 && dias < DIAS_NUEVO;
}
