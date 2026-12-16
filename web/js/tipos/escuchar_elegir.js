import { h } from "/js/ui.js";
import { hablar, hayTTS } from "/js/tts.js";
import { render as renderOpciones } from "/js/tipos/opcion_multiple.js";

export function render(ej, cont, onResponder) {
  const btn = h(
    "button",
    { class: "audio-btn", onclick: () => hablar(ej.audio) },
    "🔊 Escuchar",
  );
  const lento = h(
    "button",
    {
      class: "btn sec chico",
      onclick: () => hablar(ej.audio, { lento: true }),
    },
    "🐢 Más lento",
  );
  cont.append(
    btn,
    h(
      "div",
      { class: "fila", style: "margin-top:8px" },
      h(
        "span",
        { class: "muted" },
        hayTTS() ? "Tocá para escuchar" : "Tu navegador no tiene audio",
      ),
      lento,
    ),
  );
  setTimeout(() => hablar(ej.audio), 300);
  renderOpciones(ej, cont, onResponder);
}
