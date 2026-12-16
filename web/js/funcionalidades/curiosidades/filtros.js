// Filtro de la grilla. Puro: la vista solo pinta lo que esto devuelve.

export function categoriasDe(items) {
  const vistas = new Set();
  for (const item of items) {
    const nombre = String(item.categoria || "").trim();
    if (nombre) vistas.add(nombre);
  }
  return [...vistas].sort((a, b) => a.localeCompare(b, "es"));
}

export function filtrarCuriosidades(items, categoria) {
  if (!categoria || categoria === "todas") return items;
  return items.filter((item) => item.categoria === categoria);
}

export function hayFiltros(categorias) {
  return categorias.length > 1;
}
