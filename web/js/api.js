import { API_BASE } from "/config.js";

async function getJSON(path) {
  const res = await fetch(API_BASE + path, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}

// Filtros: tema, tipo, unidad (exacta), leccion y unidad_hasta (todas las unidades <= K, para exámenes).
// Pagina de a 500 hasta traer todo, así el banco puede crecer sin cortar.
export async function traerEjercicios({
  tema = "",
  tipo = "",
  unidad = null,
  leccion = null,
  unidad_hasta = null,
} = {}) {
  const todos = [];
  let total;
  for (let offset = 0; offset < 20000; offset += 500) {
    const p = new URLSearchParams({ limit: "500", offset: String(offset) });
    if (tema) p.set("tema", tema);
    if (tipo) p.set("tipo", tipo);
    if (unidad) p.set("unidad", String(unidad));
    if (leccion) p.set("leccion", String(leccion));
    if (unidad_hasta) p.set("unidad_hasta", String(unidad_hasta));
    const data = await getJSON("/ejercicios?" + p.toString());
    const lote = data.ejercicios;
    if (data.offline || !Array.isArray(lote))
      throw new Error("Banco no disponible");
    total ??= data.total;
    if (data.total !== total)
      throw new Error("El banco cambió durante la carga");
    todos.push(...lote);
    if (todos.length === total || (total == null && lote.length < 500))
      return todos;
    if (lote.length !== 500 || todos.length > total) break;
  }
  throw new Error("Banco incompleto");
}

export async function traerTemas() {
  const data = await getJSON("/temas");
  return data.temas || [];
}

export async function traerUnidades() {
  const data = await getJSON("/unidades");
  return data.unidades || [];
}

// Teoría + lecciones (con cantidad de ejercicios) de una unidad.
export async function traerUnidad(n) {
  const data = await getJSON("/unidades/" + n);
  if (!data || data.offline || !data.unidad) throw new Error("sin teoría");
  return data;
}
