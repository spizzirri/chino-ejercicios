import { h, mezclar } from "/js/ui.js";
import { hablar, hayTTS } from "/js/tts.js";
import { lineasDe, colorear } from "/js/lineas.js";
import { resultadoDe } from "/js/nucleo/aciertos.js";

// Comprensión lectora: párrafo en hanzi grande, un turno por línea y un color por hablante (la narración va en el color normal),
// pinyin oculto (se muestra a pedido, también por línea), audio normal y lento, y preguntas con corrección inmediata.
// Cuenta como bien si acertás todas. Al terminar se muestra la traducción de cada línea (si el ejercicio la trae).
// opts.glosas + opts.tocable: en lecciones (no en exámenes) cada palabra del párrafo es tocable (pinyin, significado y sonido).
export function render(ej, cont, onResponder, opts = {}) {
  const { texto, pinyin, preguntas } = ej.opciones;
  const lineas = lineasDe(ej.opciones);
  const colorDe = colorear(lineas);
  const pys = [],
    traducciones = [];
  const filas = lineas.map((l) => {
    const c = colorDe(l.hablante);
    const hz = h("span", { class: "linea-hz", lang: "zh-CN" }, l.hanzi);
    const py = l.pinyin
      ? h("span", { class: "linea-py", hidden: true }, l.pinyin)
      : null;
    const es = l.es
      ? h("span", { class: "linea-es", hidden: true }, l.es)
      : null;
    if (py) pys.push(py);
    if (es) traducciones.push(es);
    if (opts.glosas && opts.tocable) opts.tocable(hz, l.hanzi, ej.unidad);
    return h(
      "p",
      {
        class: "linea-lectura" + (c ? " habla" : ""),
        style: c ? "--hab:" + c.color : null,
        "data-hablante": l.hablante || null,
      },
      hz,
      py,
      es,
    );
  });
  // Si el ejercicio no trae pinyin por línea, queda el pinyin del párrafo completo (formato anterior).
  const pyTodo =
    !pys.length && pinyin
      ? h("p", { class: "lectura-py", hidden: true }, pinyin)
      : null;
  const hayPy = pys.length || pyTodo;
  const verPy = hayPy
    ? h(
        "button",
        {
          class: "btn sec chico",
          onclick: () => {
            const ocultar = pyTodo ? !pyTodo.hidden : !pys[0].hidden;
            for (const p of pys) p.hidden = ocultar;
            if (pyTodo) pyTodo.hidden = ocultar;
            verPy.textContent = ocultar ? "Ver pinyin" : "Ocultar pinyin";
          },
        },
        "Ver pinyin",
      )
    : null;
  cont.append(
    ...[
      h("div", { class: "lectura" }, ...filas, pyTodo),
      opts.glosas && opts.tocable
        ? h(
            "p",
            { class: "muted chico" },
            "👆 Tocá una palabra para ver su pinyin y significado, y escucharla.",
          )
        : null,
      h(
        "div",
        { class: "fila-btns" },
        h(
          "button",
          { class: "btn sec chico", onclick: () => hablar(ej.audio || texto) },
          "🔊 Escuchar párrafo",
        ),
        h(
          "button",
          {
            class: "btn sec chico",
            onclick: () => hablar(ej.audio || texto, { lento: true }),
          },
          "🐢 Más lento",
        ),
        verPy,
      ),
      hayTTS()
        ? null
        : h("p", { class: "muted" }, "Tu navegador no tiene audio."),
    ].filter(Boolean),
  );
  let respondidas = 0,
    buenas = 0;
  preguntas.forEach((p, i) => {
    const fb = h("p", { class: "muted" });
    const botones = mezclar(p.opciones).map((op) =>
      h("button", { class: "op", onclick: () => elegir(op) }, op),
    );
    cont.append(
      h(
        "div",
        { class: "pregunta" },
        h("p", { class: "consigna-chica" }, i + 1 + ". " + p.pregunta),
        h("div", { class: "opciones" }, botones),
        fb,
      ),
    );
    function elegir(op) {
      const ok = op === ej.respuesta[i];
      for (const b of botones) {
        b.disabled = true;
        if (b.textContent === ej.respuesta[i]) b.classList.add("ok");
        else if (b.textContent === op) b.classList.add("mal");
      }
      fb.textContent = ok ? "✔ ¡Bien!" : "✘ Era: " + ej.respuesta[i];
      respondidas++;
      if (ok) buenas++;
      if (respondidas === preguntas.length) {
        for (const t of traducciones) t.hidden = false; // recién ahora: la traducción línea por línea
        const resultado = resultadoDe(buenas, preguntas.length);
        onResponder(
          resultado.aprobado,
          buenas + " de " + preguntas.length + " preguntas bien.",
          { aciertos: buenas, total: preguntas.length },
        );
      }
    }
  });
}
