// Strategy: se escucha el carácter y hay que elegirlo.
export const audio = {
  id: "audio",
  etiqueta: "🔊 Por audio",
  preparar(personaje, ctx) {
    return {
      preguntar: "hanzi",
      html: `<p class="q-title">Escuchá y elegí el carácter</p><button class="big-say" type="button" data-say="${ctx.esc(personaje.hanzi)}">🔊 Reproducir</button>`,
    };
  },
};
