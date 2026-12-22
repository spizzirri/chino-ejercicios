import { h, mezclar } from "/js/ui.js";
import { hablar } from "/js/tts.js";
import { resultadoDe } from "/js/nucleo/aciertos.js";

// Tocás un hanzi y después su pinyin. Si está bien, quedan en verde.
// Cada par cuenta como acierto solo si el primer intento de ese hanzi fue el pinyin correcto.
export function render(ej, cont, onResponder) {
  const pares = ej.opciones;
  const colH = h("div", { class: "col" }),
    colP = h("div", { class: "col" });
  const primerIntento = new Map();
  let selHz = null,
    hechos = 0;
  const btnsH = mezclar(pares).map((p) => {
    const b = h(
      "button",
      {
        class: "op hz",
        onclick: () => {
          if (b.disabled) return;
          btnsH.forEach((x) => x.classList.remove("sel"));
          b.classList.add("sel");
          selHz = p.hanzi;
          hablar(p.hanzi, { pinyin: p.pinyin });
        },
      },
      p.hanzi,
    );
    b.dataset.hanzi = p.hanzi;
    return b;
  });
  const btnsP = mezclar(pares).map((p) => {
    const b = h(
      "button",
      { class: "op", onclick: () => elegirP(b, p.pinyin) },
      p.pinyin,
    );
    return b;
  });
  colH.append(...btnsH);
  colP.append(...btnsP);
  cont.append(
    h("p", { class: "muted" }, "Tocá un hanzi y después su pinyin."),
    h("div", { class: "unir" }, colH, colP),
  );
  function elegirP(b, pinyin) {
    if (!selHz || b.disabled) return;
    const bh = btnsH.find((x) => x.dataset.hanzi === selHz);
    const acerto = ej.respuesta[selHz] === pinyin;
    if (!primerIntento.has(selHz)) primerIntento.set(selHz, acerto);
    if (acerto) {
      bh.classList.replace("sel", "ok");
      b.classList.add("ok");
      bh.disabled = b.disabled = true;
      hechos++;
      selHz = null;
      if (hechos === pares.length) {
        let aciertos = 0;
        for (const par of pares) if (primerIntento.get(par.hanzi)) aciertos++;
        const resultado = resultadoDe(aciertos, pares.length);
        onResponder(
          resultado.aprobado,
          resultado.perfecto
            ? null
            : "Acertaste " +
                aciertos +
                " de " +
                pares.length +
                " al primer intento.",
          { aciertos, total: pares.length },
        );
      }
    } else {
      b.classList.add("mal");
      setTimeout(() => b.classList.remove("mal"), 500);
    }
  }
}
