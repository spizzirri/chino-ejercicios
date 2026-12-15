// Strategy: la pregunta muestra el dibujo sin los trazos y hay que elegir el carácter.
export const dibujo = {
  id: "dibujo",
  etiqueta: "🎨 Por dibujo",
  preparar(personaje, ctx) {
    return {
      preguntar: "hanzi",
      html: `<p class="q-title">¿Qué carácter representa este dibujo?</p><div class="q-illu">${ctx.svg}</div><p class="q-hint" id="q-hint">Pista: ${ctx.esc(ctx.nombreCategoria)}</p>`,
    };
  },
};
