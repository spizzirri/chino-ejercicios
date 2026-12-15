// Rutas de Unidades. Sin imports para poder probarla sola.
export function coincidir(path) {
  if (path === "/unidades") return { vista: "inicio" };
  let m = path.match(/^\/unidades\/(\d+)$/);
  if (m) return { vista: "unidad", n: Number(m[1]), tab: "lecciones" };
  m = path.match(/^\/unidades\/(\d+)\/teoria$/);
  if (m) return { vista: "unidad", n: Number(m[1]), tab: "teoria" };
  m = path.match(/^\/unidades\/(\d+)\/leccion\/(\d+)$/);
  if (m) return { vista: "leccion", n: Number(m[1]), l: Number(m[2]) };
  m = path.match(/^\/unidades\/(\d+)\/practicar$/);
  if (m) return { vista: "practicar", n: Number(m[1]) };
  m = path.match(/^\/unidades\/(\d+)\/examen$/);
  if (m) return { vista: "examen-unidad", n: Number(m[1]) };
  m = path.match(/^\/unidades\/examen\/(\d+)$/);
  if (m) return { vista: "examen", k: Number(m[1]) };
  return null;
}
