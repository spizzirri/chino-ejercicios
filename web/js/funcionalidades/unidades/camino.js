// Estados del mapa. No toca localStorage: la vista le pasa el progreso que ya existe.
//
// Desbloqueo (la regla del libro, no una nueva):
// - Una unidad está abierta si `abierta(unidad)` lo dice. Hoy eso es `unidadDesbloqueada`:
//   la 1 siempre, y la N solo cuando 1..N-1 están aprobadas (examen de unidad o integrador).
// - Una lección completada sigue la regla de siempre: partida terminada (o dominio retrocompatible)
//   en las lecciones 1–3, y dominio total en la lectura (lección 4 o más).
// - Dentro de una unidad abierta se puede jugar cualquier lección, como hasta ahora.
//   El nodo "actual" es solo la primera que falta: ahí se para el panda. No se cierra contenido.
// - Bloqueada: lección no hecha de una unidad cerrada.
// Así no puede quedar una bloqueada antes de la actual, mientras `abierta` sea prefijo
// (si la N está abierta, las anteriores también).
//
// Estrellas, solo en lecciones completadas. No se guardan: salen de aciertos/intentos.
// 3 si el porcentaje es >= 90, 2 si es >= 70, 1 si es menor o si no hay intentos registrados.

export function estrellasPorAciertos(aciertos, intentos) {
  const buenos = Number(aciertos) || 0;
  const total = Number(intentos) || 0;
  if (total <= 0) return 1;
  const pct = buenos / total;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  return 1;
}

function clampEstrellas(n) {
  const x = Math.round(Number(n) || 1);
  return Math.min(3, Math.max(1, x));
}

export function armarNodos(unidades, consultar) {
  const nodos = [];
  let hayActual = false;
  const lista = [...(unidades || [])].sort((a, b) => a.unidad - b.unidad);
  for (const u of lista) {
    const lecciones = [...(u.lecciones || [])].sort((a, b) => a.numero - b.numero);
    const abierta = !!consultar.abierta(u.unidad);
    for (const lec of lecciones) {
      const completa = !!consultar.completada(u.unidad, lec);
      let estado;
      if (completa) estado = "completado";
      else if (!abierta) estado = "bloqueado";
      else if (!hayActual) { estado = "actual"; hayActual = true; }
      else estado = "disponible";
      nodos.push({
        unidad: u.unidad,
        numero: lec.numero,
        titulo: lec.titulo || ("Lección " + lec.numero),
        estado,
        estrellas: estado === "completado" ? clampEstrellas(consultar.estrellas(u.unidad, lec)) : 0,
      });
    }
  }
  return nodos;
}

// Coherente: como mucho un actual, y ninguna bloqueada antes de un nodo que se puede jugar.
export function esCoherente(nodos) {
  const actuales = nodos.filter((n) => n.estado === "actual").length;
  if (actuales > 1) return false;
  const primeroJugable = nodos.findIndex((n) => n.estado === "actual" || n.estado === "disponible");
  if (primeroJugable < 0) return true;
  return nodos.slice(0, primeroJugable).every((n) => n.estado !== "bloqueado");
}

// Dónde se sienta el panda. No inventa otro desbloqueo: si no hay lección actual,
// señala el examen de la última unidad ya recorrida, o el final del camino.
export function dondeVaElPanda(nodos) {
  const actual = (nodos || []).find((n) => n.estado === "actual");
  if (actual) return { tipo: "nodo", unidad: actual.unidad, leccion: actual.numero, mensaje: "¡Dale, esta es la tuya!" };
  const ultima = [...(nodos || [])].reverse().find((n) => n.estado !== "bloqueado");
  if (!ultima) return { tipo: "fin", mensaje: "Cuando se abra el camino, arrancamos por acá." };
  if ((nodos || []).some((n) => n.estado === "bloqueado")) {
    return { tipo: "examen", unidad: ultima.unidad, mensaje: "Aprobá el examen y seguimos." };
  }
  return { tipo: "fin", mensaje: "¡Llegaste al final del camino!" };
}
