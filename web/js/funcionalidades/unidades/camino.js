// Estados del mapa. No toca localStorage: la vista le pasa el progreso que ya existe.
//
// Desbloqueo:
// - Una unidad está abierta si `abierta(unidad)` lo dice. Hoy eso es `unidadDesbloqueada`:
//   la 1 siempre, y la N solo cuando 1..N-1 están aprobadas (examen de unidad o integrador).
// - Dentro de una unidad abierta las lecciones se abren de a una. La primera está disponible;
//   la siguiente se abre al completar la anterior. Si la unidad ya tenía un hueco, solo ese
//   hueco (el primero sin completar) queda jugable: las de más adelante siguen cerradas.
// - Si `leccionesLibres(unidad)` es verdadero (la unidad quedó validada por un integrador),
//   todas las lecciones de esa unidad se pueden jugar aunque no estén completadas.
//   La unidad siguiente, si está abierta, sigue abriendo de a una.
// - Una lección ya completada sigue jugable, aunque esté después de un hueco o en una unidad
//   que hoy figure cerrada. Completar no se pierde.
// - El nodo "actual" es la primera pendiente jugable del camino: ahí se para el panda.
//   Otra primera pendiente de una unidad abierta más adelante queda "disponible".
// - Bloqueada por "unidad": la unidad está cerrada. Por "leccion": falta la anterior.
// Así no queda una bloqueada antes de la actual.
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
    const lecciones = [...(u.lecciones || [])].sort(
      (a, b) => a.numero - b.numero,
    );
    const abierta = !!consultar.abierta(u.unidad);
    const libres =
      typeof consultar.leccionesLibres === "function" &&
      !!consultar.leccionesLibres(u.unidad);
    // Se cierra al encontrar la primera lección sin completar: las de después esperan.
    // Con lecciones libres (integrador) no se cierra: todas quedan jugables.
    let sigueCerrada = false;
    for (const lec of lecciones) {
      const completa = !!consultar.completada(u.unidad, lec);
      let estado;
      let motivo = "";
      if (completa) estado = "completado";
      else if (!abierta) {
        estado = "bloqueado";
        motivo = "unidad";
      } else if (sigueCerrada) {
        estado = "bloqueado";
        motivo = "leccion";
      } else if (!hayActual) {
        estado = "actual";
        hayActual = true;
        if (!libres) sigueCerrada = true;
      } else {
        estado = "disponible";
        if (!libres) sigueCerrada = true;
      }
      nodos.push({
        unidad: u.unidad,
        numero: lec.numero,
        titulo: lec.titulo || "Lección " + lec.numero,
        estado,
        motivo,
        estrellas:
          estado === "completado"
            ? clampEstrellas(consultar.estrellas(u.unidad, lec))
            : 0,
      });
    }
  }
  return nodos;
}

// Coherente: como mucho un actual, y ninguna bloqueada antes de un nodo que se puede jugar.
export function esCoherente(nodos) {
  const actuales = nodos.filter((n) => n.estado === "actual").length;
  if (actuales > 1) return false;
  const primeroJugable = nodos.findIndex(
    (n) => n.estado === "actual" || n.estado === "disponible",
  );
  if (primeroJugable < 0) return true;
  return nodos.slice(0, primeroJugable).every((n) => n.estado !== "bloqueado");
}

// Dónde se sienta el panda. No inventa otro desbloqueo: si no hay lección actual,
// señala el examen de la última unidad ya recorrida, o el final del camino.
export function dondeVaElPanda(nodos) {
  const actual = (nodos || []).find((n) => n.estado === "actual");
  if (actual)
    return {
      tipo: "nodo",
      unidad: actual.unidad,
      leccion: actual.numero,
      mensaje: "¡Dale, esta es la tuya!",
    };
  const ultima = [...(nodos || [])]
    .reverse()
    .find((n) => n.estado !== "bloqueado");
  if (!ultima)
    return {
      tipo: "fin",
      mensaje: "Cuando se abra el camino, arrancamos por acá.",
    };
  if ((nodos || []).some((n) => n.estado === "bloqueado")) {
    return {
      tipo: "examen",
      unidad: ultima.unidad,
      mensaje: "Aprobá el examen y seguimos.",
    };
  }
  return { tipo: "fin", mensaje: "¡Llegaste al final del camino!" };
}
