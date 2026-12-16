// Pitido de respuesta: seno si acierta (dos notas), cuadrada si erra (baja). Dura ~0,25 s.
let contexto = null;

export function pitido(acierto, fabrica) {
  try {
    const AC =
      fabrica ||
      (typeof window !== "undefined" &&
        (window.AudioContext || window.webkitAudioContext));
    if (!AC) return false;
    contexto = contexto || new AC();
    if (contexto.state === "suspended" && contexto.resume) contexto.resume();
    const t = contexto.currentTime;
    const salida = contexto.createGain();
    salida.connect(contexto.destination);
    const notas = acierto
      ? [
          [880, 0, 0.11],
          [1318.5, 0.11, 0.14],
        ]
      : [[220, 0, 0.25]];
    for (const n of notas) {
      const osc = contexto.createOscillator();
      osc.type = acierto ? "sine" : "square";
      osc.frequency.setValueAtTime(n[0], t + n[1]);
      if (!acierto) osc.frequency.linearRampToValueAtTime(150, t + n[1] + n[2]);
      const g = contexto.createGain();
      g.gain.setValueAtTime(0.0001, t + n[1]);
      g.gain.exponentialRampToValueAtTime(
        acierto ? 0.25 : 0.12,
        t + n[1] + 0.015,
      );
      g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + n[2]);
      osc.connect(g);
      g.connect(salida);
      osc.start(t + n[1]);
      osc.stop(t + n[1] + n[2] + 0.02);
    }
    return true;
  } catch {
    return false;
  }
}

// Solo para pruebas: olvida el AudioContext compartido.
export function reiniciarPitido() {
  contexto = null;
}
