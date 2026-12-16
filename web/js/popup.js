// Palabras tocables: al tocar un tramo de chino aparece un globito con hanzi, pinyin, significado y 🔊 (Web Speech zh-CN).
// Se cierra tocando afuera o con Escape. Sin librerías; funciona con touch (usa click, que Android dispara en cada toque).
import { hablar } from "/js/tts.js";
import { segmentar } from "/js/palabras.js";

let pop = null,
  actual = null;

export function cerrarPopup() {
  if (pop) {
    pop.remove();
    pop = null;
  }
  if (actual) {
    actual.classList.remove("pal-activa");
    actual = null;
  }
}

function escuchar() {
  if (escuchar.hecho) return;
  escuchar.hecho = true;
  document.addEventListener("pointerdown", (e) => {
    if (pop && !pop.contains(e.target) && !e.target.closest?.(".pal"))
      cerrarPopup();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarPopup();
  });
}

function mostrar(el, entrada) {
  cerrarPopup();
  actual = el;
  el.classList.add("pal-activa");
  const sig = entrada.significado
    ? el2("div", "pop-sig", entrada.significado)
    : entrada.parteDe
      ? el2("div", "pop-sig pop-parte", "parte de " + entrada.parteDe)
      : el2(
          "div",
          "pop-sig pop-parte",
          entrada.pinyin
            ? "(sin significado en tu vocabulario)"
            : "(sin datos de esta palabra)",
        );
  const boton = el2("button", "pop-audio", "🔊 Escuchar");
  boton.type = "button";
  boton.addEventListener("click", (e) => {
    e.stopPropagation();
    hablar(entrada.hanzi, { silencioso: true, pinyin: entrada.pinyin });
  });
  pop = el2("div", "popup-palabra");
  pop.setAttribute("role", "dialog");
  pop.setAttribute(
    "aria-label",
    entrada.hanzi + (entrada.pinyin ? ", " + entrada.pinyin : ""),
  );
  const hz = el2("div", "pop-hz", entrada.hanzi);
  hz.lang = "zh-CN";
  pop.append(
    hz,
    ...(entrada.pinyin ? [el2("div", "pop-py", entrada.pinyin)] : []),
    sig,
    boton,
  );
  document.body.append(pop);
  // Posición absoluta en coordenadas del documento: acompaña al scroll sin recalcular.
  const r = el.getBoundingClientRect(),
    w = pop.offsetWidth || 200,
    hh = pop.offsetHeight || 120;
  const ancho = document.documentElement.clientWidth || 360;
  let left = r.left + r.width / 2 - w / 2 + window.scrollX;
  left = Math.max(
    8 + window.scrollX,
    Math.min(left, window.scrollX + ancho - w - 8),
  );
  const arriba = r.top - hh - 8 >= 0,
    top = (arriba ? r.top - hh - 8 : r.bottom + 8) + window.scrollY;
  pop.style.left = left + "px";
  pop.style.top = top + "px";
  hablar(entrada.hanzi, { silencioso: true, pinyin: entrada.pinyin });
}
function el2(tag, cls, texto) {
  const e = document.createElement(tag);
  e.className = cls;
  if (texto !== undefined) e.textContent = texto;
  return e;
}

// Reemplaza el contenido de `el` por el texto segmentado en palabras tocables.
export function hacerTocable(el, texto, dic) {
  escuchar();
  const partes = segmentar(texto, dic).map((s) => {
    if (!s.han) return document.createTextNode(s.t);
    const b = el2("span", "pal", s.t);
    b.setAttribute("role", "button");
    b.tabIndex = 0;
    b.setAttribute(
      "aria-label",
      s.t + (s.entrada.pinyin ? " " + s.entrada.pinyin : ""),
    );
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      mostrar(b, s.entrada);
    });
    b.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        mostrar(b, s.entrada);
      }
    });
    return b;
  });
  el.replaceChildren(...partes);
  el.classList.add("tocable");
}
