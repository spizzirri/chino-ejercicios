import { h, mezclar } from "/js/ui.js";
import { hablar } from "/js/tts.js";
import { juzgarOrden, mismasFichas } from "/js/nucleo/orden-alternativo.js";

// Ordenar la oración. La consigna es solo en español: la oración en chino y su pinyin NUNCA se muestran
// antes de comprobar. Hay fichas distractoras (sobran 2–3). Tocar una ficha del banco la coloca y suena en zh-CN.
// Las fichas colocadas se reordenan arrastrando (Pointer Events: mouse y touch) o se sacan con un toque corto.
const UMBRAL = 8; // px: más que esto es arrastre, menos es toque

// El audio y la lectura siguen el orden que eligió el alumno si su respuesta fue válida.
export function corregirOrden(ej, fichas) {
  const { ok, porAlternativa } = juzgarOrden(ej, fichas);
  if (!ok)
    return {
      ok: false,
      oracion: ej.respuesta.join(""),
      pinyin: ej.pinyin,
      porAlternativa: false,
    };
  const canonico = mismasFichas(fichas, ej.respuesta);
  return {
    ok: true,
    oracion: fichas.join(""),
    pinyin: canonico ? ej.pinyin : null,
    porAlternativa,
  };
}

export function render(ej, cont, onResponder, opts = {}) {
  const n = ej.respuesta.length,
    sobran = ej.opciones.length - n;
  const zona = h("div", { class: "zona", "aria-label": "Tu oración" }),
    banco = h("div", { class: "banco" });
  const colocadas = []; // { t, chip, origen }
  let listo = false;
  let base = mezclar(ej.opciones);
  if (
    base.slice(0, n).join("\u0000") === ej.respuesta.join("\u0000") &&
    base.length > 1
  )
    base = [...base.slice(1), base[0]];
  const fichas = base.map((t) => {
    const b = h(
      "button",
      {
        class: "token",
        type: "button",
        onclick: () => {
          if (listo || b.classList.contains("usado")) return;
          decir(t); // suena al toque
          b.classList.add("usado");
          agregar(t, b);
        },
      },
      t,
    );
    return b;
  });
  banco.append(...fichas);
  const comprobar = h(
    "button",
    { class: "btn", disabled: true, onclick: verificar },
    "Comprobar",
  );
  const final = h("div", { class: "ordenar-final", hidden: true });
  cont.append(
    h(
      "p",
      { class: "muted" },
      "Tocá las fichas en orden (usá " +
        n +
        ")." +
        (sobran > 0 ? " Ojo: sobran " + sobran + "." : ""),
    ),
    zona,
    h(
      "p",
      { class: "muted chico hint-ordenar" },
      "Arrastrá las fichas para reordenar o tocalas para sacarlas.",
    ),
    banco,
    final,
    comprobar,
  );

  function decir(t) {
    hablar(t, { silencioso: true });
  } // hablar() cancela lo anterior: taps rápidos suenan nítidos
  function actualizar() {
    comprobar.disabled = colocadas.length !== n;
  }
  function agregar(t, origen) {
    const chip = h(
      "button",
      {
        class: "token colocada",
        type: "button",
        "aria-label": t + " (arrastrá para mover, tocá para sacar)",
      },
      t,
    );
    const item = { t, chip, origen };
    colocadas.push(item);
    zona.append(chip);
    arrastrable(item);
    actualizar();
  }
  function sacar(item) {
    if (listo) return;
    decir(item.t);
    item.chip.remove();
    item.origen.classList.remove("usado");
    colocadas.splice(colocadas.indexOf(item), 1);
    actualizar();
  }
  // Índice donde iría la ficha según la posición del puntero (soporta varias filas con flex-wrap).
  function destino(x, y, item) {
    const otras = colocadas.filter((c) => c !== item);
    for (let k = 0; k < otras.length; k++) {
      const r = otras[k].chip.getBoundingClientRect();
      if (
        r.top > y ||
        (y >= r.top && y <= r.bottom && x < r.left + r.width / 2)
      )
        return k;
    }
    return otras.length;
  }
  function arrastrable(item) {
    const chip = item.chip;
    let ini = null,
      arrastrando = false,
      agarre = null,
      pid = null;
    const ubicar = (e) => {
      // la ficha sigue al puntero aunque cambie de lugar en el DOM
      const zr = zona.getBoundingClientRect();
      chip.style.transform =
        "translate(" +
        (e.clientX - zr.left - agarre.x - chip.offsetLeft - zona.clientLeft) +
        "px," +
        (e.clientY - zr.top - agarre.y - chip.offsetTop - zona.clientTop) +
        "px)";
    };
    const terminar = () => {
      chip.classList.remove("arrastrando");
      chip.style.transform = "";
      zona.classList.remove("ordenando");
      ini = null;
    };
    chip.addEventListener("pointerdown", (e) => {
      if (listo || (e.pointerType === "mouse" && e.button !== 0)) return;
      ini = { x: e.clientX, y: e.clientY };
      arrastrando = false;
      pid = e.pointerId;
      const r = chip.getBoundingClientRect();
      agarre = { x: e.clientX - r.left, y: e.clientY - r.top };
      try {
        chip.setPointerCapture(pid);
      } catch {}
      e.preventDefault();
    });
    chip.addEventListener("pointermove", (e) => {
      if (!ini || e.pointerId !== pid) return;
      if (
        !arrastrando &&
        Math.hypot(e.clientX - ini.x, e.clientY - ini.y) > UMBRAL
      ) {
        arrastrando = true;
        chip.classList.add("arrastrando");
        zona.classList.add("ordenando");
      }
      if (!arrastrando) return;
      const k = destino(e.clientX, e.clientY, item),
        actual = colocadas.indexOf(item);
      if (k !== actual) {
        colocadas.splice(actual, 1);
        colocadas.splice(k, 0, item);
        const sig = colocadas[k + 1];
        zona.insertBefore(chip, sig ? sig.chip : null);
      }
      ubicar(e);
    });
    chip.addEventListener("pointerup", (e) => {
      if (!ini || e.pointerId !== pid) return;
      const fueArrastre = arrastrando;
      terminar();
      if (!fueArrastre) sacar(item); // toque corto: suena y vuelve al banco
    });
    chip.addEventListener("pointercancel", terminar);
    chip.addEventListener("lostpointercapture", () => {
      if (ini && arrastrando) terminar();
    });
    chip.addEventListener("click", (e) => {
      if (e.detail === 0) sacar(item);
    }); // teclado (Enter/Espacio)
  }
  function verificar() {
    if (listo) return;
    listo = true;
    comprobar.remove();
    zona.classList.add("cerrada");
    const { ok, oracion, pinyin, porAlternativa } = corregirOrden(
      ej,
      colocadas.map((x) => x.t),
    );
    zona.style.borderColor = ok ? "var(--ok)" : "var(--mal)";
    for (const f of fichas) f.disabled = true;

    // Recién ahora: oración completa + pinyin + volver a escuchar.
    const hzFinal = h("p", { class: "ordenar-hz", lang: "zh-CN" }, oracion);
    if (opts.glosas && opts.tocable) opts.tocable(hzFinal, oracion, ej.unidad); // palabras tocables SOLO después de comprobar
    final.append(
      ...[
        hzFinal,
        pinyin ? h("p", { class: "ordenar-pinyin" }, pinyin) : null,
        h(
          "button",
          {
            class: "btn sec chico",
            type: "button",
            onclick: () => hablar(oracion),
          },
          "🔊 Escuchar de nuevo",
        ),
      ].filter(Boolean),
    ); // append() nativo escribiría "null"
    final.hidden = false;
    hablar(oracion);
    onResponder(
      ok,
      ok
        ? porAlternativa
          ? "También se dice: " + ej.respuesta.join(" ")
          : null
        : "El orden correcto es: " + ej.respuesta.join(" "),
      { aciertos: ok ? 1 : 0, total: 1 },
    );
  }
}
