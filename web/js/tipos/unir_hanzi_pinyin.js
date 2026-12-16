import { h, mezclar } from "/js/ui.js";
import { hablar } from "/js/tts.js";

// Tocás un hanzi y después su pinyin. Si está bien, quedan en verde.
export function render(ej, cont, onResponder) {
  const pares = ej.opciones;
  const colH = h("div", { class: "col" }),
    colP = h("div", { class: "col" });
  let selHz = null,
    errores = 0,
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
    if (ej.respuesta[selHz] === pinyin) {
      bh.classList.replace("sel", "ok");
      b.classList.add("ok");
      bh.disabled = b.disabled = true;
      hechos++;
      selHz = null;
      if (hechos === pares.length)
        onResponder(
          errores === 0,
          errores ? "Completaste con " + errores + " error(es)." : null,
        );
    } else {
      errores++;
      b.classList.add("mal");
      setTimeout(() => b.classList.remove("mal"), 500);
    }
  }
}
