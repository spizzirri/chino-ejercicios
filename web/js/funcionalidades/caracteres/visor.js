// Compartimos el visor entre la ficha, las preguntas y las tarjetas.
// Solo se copia el SVG visible. La pista de una pregunta no incluye la solución.
import { h } from "/js/ui.js";

export function hacerZoomable(el) {
  el.classList.add("zoomable");
  el.setAttribute("role", "button");
  el.setAttribute("tabindex", "0");
  el.setAttribute("aria-label", "Ampliar ilustración");
  el.setAttribute("aria-haspopup", "dialog");
  el.title = "Ampliar ilustración";
}

function control(texto, nombre, accion) {
  return h(
    "button",
    { type: "button", "aria-label": nombre, title: nombre, onclick: accion },
    texto,
  );
}

function capas(visor) {
  const grupo = h("div", {
    class: "lb-capas",
    role: "group",
    "aria-label": "Qué mostrar",
  });
  for (const [valor, texto] of [
    ["dibujo", "Dibujo"],
    ["ambos", "Ambos"],
    ["trazos", "Trazos"],
  ]) {
    const boton = control(texto, texto, () => {
      visor.dataset.capa = valor;
      for (const b of grupo.children)
        b.setAttribute("aria-pressed", String(b === boton));
    });
    boton.setAttribute("aria-pressed", String(valor === "ambos"));
    grupo.append(boton);
  }
  return grupo;
}

function configurarZoom(ventana, dibujo) {
  const escalas = [1, 1.5, 2, 3];
  let indice = 0;
  function cambiar(i) {
    const anterior = escalas[indice];
    indice = Math.max(0, Math.min(i, escalas.length - 1));
    const escala = escalas[indice];
    const ancho = ventana.clientWidth,
      alto = ventana.clientHeight;
    const lado = Math.min(ancho, alto);
    // Conserva el centro visible incluso si una dimensión todavía cabe completa.
    const desplazar = (pos, medida) =>
      ((pos - Math.max(0, lado * anterior - medida) / 2) * escala) / anterior +
      Math.max(0, lado * escala - medida) / 2;
    const x = desplazar(ventana.scrollLeft, ancho),
      y = desplazar(ventana.scrollTop, alto);
    dibujo.style.setProperty("--escala", escala);
    ventana.classList.toggle("ampliada", indice > 0);
    ventana.scrollLeft = x;
    ventana.scrollTop = y;
    menos.disabled = indice === 0;
    mas.disabled = indice === escalas.length - 1;
    ajustar.textContent = escala * 100 + " %";
  }
  const menos = control("−", "Reducir", () => cambiar(indice - 1));
  const mas = control("+", "Ampliar", () => cambiar(indice + 1));
  const ajustar = control("100 %", "Ajustar a la pantalla", () => cambiar(0));
  ajustar.setAttribute("aria-live", "polite");
  cambiar(0);
  let arrastre;
  ventana.addEventListener("pointerdown", (e) => {
    if (!indice || e.pointerType !== "mouse" || e.button !== 0) return;
    ventana.setPointerCapture(e.pointerId);
    arrastre = {
      x: e.clientX + ventana.scrollLeft,
      y: e.clientY + ventana.scrollTop,
    };
  });
  ventana.addEventListener("pointermove", (e) => {
    if (!arrastre) return;
    ventana.scrollLeft = arrastre.x - e.clientX;
    ventana.scrollTop = arrastre.y - e.clientY;
  });
  ventana.addEventListener("lostpointercapture", () => {
    arrastre = null;
  });
  return h(
    "div",
    { class: "lb-zoom", role: "group", "aria-label": "Ampliación" },
    menos,
    ajustar,
    mas,
  );
}

export function abrirDibujo(raiz, origen, datos) {
  const svg = origen.querySelector("svg")?.cloneNode(true);
  if (!svg || raiz.querySelector("#lightbox[open]")) return;
  if (!datos) svg.setAttribute("aria-label", "Pista visual");
  raiz.querySelector("#lightbox")?.remove();
  const visor = h("dialog", {
    id: "lightbox",
    class: "lb",
    "aria-label": "Ilustración ampliada",
    "data-capa": "ambos",
  });
  const cerrar = control("✕", "Cerrar ilustración", () => visor.close());
  cerrar.className = "lb-x";
  cerrar.autofocus = true;
  const dibujo = h("div", { class: "lb-illu" }, svg);
  const ventana = h(
    "div",
    {
      class: "lb-ventana",
      tabindex: "0",
      role: "region",
      "aria-label": "Ilustración desplazable",
    },
    dibujo,
  );
  const descripcion = datos
    ? h(
        "p",
        { class: "lb-cap" },
        h("b", { lang: "zh-CN" }, datos.hanzi),
        " " + datos.pinyin + " · " + datos.significado,
      )
    : h("p", { class: "lb-cap" }, "Pista visual");
  visor.append(
    ventana,
    h(
      "div",
      { class: "lb-panel" },
      h("header", {}, descripcion, cerrar),
      datos && svg.querySelector("g.trazos") ? capas(visor) : null,
      configurarZoom(ventana, dibujo),
    ),
  );
  visor.addEventListener("close", () => visor.remove(), { once: true });
  raiz.append(visor);
  visor.showModal();
}
