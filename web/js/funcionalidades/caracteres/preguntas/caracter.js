// Strategy: se muestra el carácter y se pregunta el significado o el pinyin.
export const caracter = {
  id: "caracter",
  etiqueta: "字 Por carácter",
  preparar(personaje, ctx) {
    const preguntar =
      ctx.preguntar ?? (ctx.azar() < 0.6 ? "significado" : "pinyin");
    const titulo =
      preguntar === "significado" ? "¿Qué significa?" : "¿Cómo se pronuncia?";
    return {
      preguntar,
      html: `<p class="q-title">${titulo}</p><div class="q-hanzi">${ctx.esc(personaje.hanzi)}</div>`,
    };
  },
};
