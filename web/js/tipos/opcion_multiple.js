import { h, mezclar } from "/js/ui.js";

// Sirve para opcion_multiple y escuchar_elegir: tocás una opción y se corrige al toque.
export function render(ej, cont, onResponder) {
  const lista = h("div", { class: "opciones" });
  const botones = mezclar(ej.opciones).map((op) =>
    h("button", { class: "op", onclick: () => elegir(op) }, op),
  );
  lista.append(...botones);
  cont.append(lista);
  function elegir(op) {
    const ok = op === ej.respuesta;
    for (const b of botones) {
      b.disabled = true;
      if (b.textContent === ej.respuesta) b.classList.add("ok");
      else if (b.textContent === op) b.classList.add("mal");
    }
    onResponder(ok, ok ? null : "La respuesta era: " + ej.respuesta, {
      aciertos: ok ? 1 : 0,
      total: 1,
    });
  }
}
