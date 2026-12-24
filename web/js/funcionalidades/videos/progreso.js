// Progreso de Videos. Puro: no toca localStorage.
// Las estrellas salen de aciertos/intentos, y solo cuando ya se respondió cada ejercicio del video.
// 3 si el porcentaje es >= 90, 2 si es >= 70, 1 si es menor.

export function registrarRespuesta(estado, videoId, ejercicioId, acierto) {
  const base = estado && typeof estado === "object" ? estado : {};
  const previo =
    base[videoId] && typeof base[videoId] === "object" ? base[videoId] : {};
  const ejercicios = { ...(previo.ejercicios || {}) };
  const antes = ejercicios[ejercicioId] || {
    intentos: 0,
    aciertos: 0,
    ultimo: null,
  };
  ejercicios[ejercicioId] = {
    intentos: (antes.intentos || 0) + 1,
    aciertos: (antes.aciertos || 0) + (acierto ? 1 : 0),
    ultimo: acierto ? "ok" : "mal",
  };
  return { ...base, [videoId]: { ...previo, ejercicios } };
}

export function marcarVisto(estado, videoId) {
  const base = estado && typeof estado === "object" ? estado : {};
  const previo =
    base[videoId] && typeof base[videoId] === "object" ? base[videoId] : {};
  return {
    ...base,
    [videoId]: {
      ...previo,
      ejercicios: { ...(previo.ejercicios || {}) },
      visto: true,
    },
  };
}

export function estrellasDe(aciertos, intentos, respondidos, total) {
  const hechos = Number(respondidos) || 0;
  const todos = Number(total) || 0;
  if (!todos || hechos < todos) return 0;
  const n = Number(intentos) || 0;
  if (n <= 0) return 1;
  const pct = (Number(aciertos) || 0) / n;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  return 1;
}

export function resumen(estadoVideo, totalEjercicios, idsEjercicios) {
  const ejercicios = estadoVideo?.ejercicios || {};
  let intentos = 0;
  let aciertos = 0;
  let respondidos = 0;
  for (const id of new Set(idsEjercicios ?? Object.keys(ejercicios))) {
    const item = ejercicios[id];
    if (!item || !item.ultimo) continue;
    respondidos++;
    intentos += item.intentos || 0;
    aciertos += item.aciertos || 0;
  }
  const total = Number(totalEjercicios) || 0;
  return {
    visto: !!estadoVideo?.visto,
    respondidos: Math.min(respondidos, total),
    total,
    aciertos,
    intentos,
    estrellas:
      respondidos > total
        ? 0
        : estrellasDe(aciertos, intentos, respondidos, total),
  };
}
