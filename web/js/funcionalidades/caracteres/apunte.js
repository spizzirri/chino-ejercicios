// Vista Apunte: grilla por categoría, carrusel, búsqueda, frescura y ficha.
import { claseTono, sinTildes } from "/js/nucleo/pinyin.js";
import { ETIQUETAS, DIA } from "/js/funcionalidades/caracteres/niveles.js";
import { escapar } from "/js/funcionalidades/caracteres/texto.js";
import { svgVisible } from "/js/funcionalidades/caracteres/repositorio.js";

export function montarApunte(raiz, deps) {
  const { datos, progreso, hablar, pedirSvg, ahora } = deps;
  const categorias = datos.categorias;
  const caracteres = datos.caracteres;
  const estado = { cat: "todas", q: "", lv: "todos", lista: [], idx: -1 };
  const $ = (s) => raiz.querySelector(s);
  const porId = (id) =>
    categorias.find((c) => c.id === id) || { nombre: id, icono: "", desc: "" };

  function puntitos(n, clase) {
    let s = `<span class="${clase || "lv"} l${n}" role="img" aria-label="Nivel ${n} de 5" title="Nivel ${n}/5 · ${ETIQUETAS[n]}">`;
    for (let i = 1; i <= 5; i++) s += `<i${i <= n ? ' class="on"' : ""}></i>`;
    return s + "</span>";
  }
  function hace(reg) {
    if (!reg) return "Todavía sin practicar";
    const n = Math.floor((ahora() - reg.cuando) / DIA);
    return n <= 0
      ? "Practicado hoy"
      : "Última práctica: hace " + n + (n === 1 ? " día" : " días");
  }
  function coincide(d, q) {
    if (!q) return true;
    const sq = sinTildes(q).replace(/\s+/g, "");
    return (
      d.hanzi.includes(q) ||
      sinTildes(d.pinyin).replace(/\s+/g, "").startsWith(sq) ||
      sinTildes(d.significado).includes(sinTildes(q))
    );
  }
  function nivelOk(d) {
    if (estado.lv === "todos") return true;
    const n = progreso.nivelDe(d.hanzi);
    if (estado.lv === "12") return n <= 2;
    if (estado.lv === "34") return n >= 3 && n <= 4;
    return n === 5;
  }
  function oraciones(d) {
    if (!d.ejemplos.length) return "";
    return `<ul class="ej3">${d.ejemplos
      .map(
        (e) =>
          `<li><button class="ej-say" type="button" data-say="${escapar(e[0])}" aria-label="Escuchar: ${escapar(e[0])}">🔊</button><span class="ej-txt"><span class="ej-h">${escapar(e[0])}</span> <span class="ej-p">${escapar(e[1])}</span> <span class="ej-es">${escapar(e[2])}</span></span></li>`,
      )
      .join("")}</ul>`;
  }

  function dibujarChips() {
    const chips = $("#chips");
    let html = `<button class="chip on" data-cat="todas" type="button">Todas<small>${caracteres.length}</small></button>`;
    for (const c of categorias) {
      const n = caracteres.filter((d) => d.categoria === c.id).length;
      html += `<button class="chip" data-cat="${escapar(c.id)}" type="button">${escapar(c.icono + " " + c.nombre)}<small>${n}</small></button>`;
    }
    chips.innerHTML = html;
  }
  function dibujar() {
    const q = estado.q.trim();
    estado.lista = [];
    let html = "";
    for (const c of categorias) {
      if (estado.cat !== "todas" && estado.cat !== c.id) continue;
      const items = caracteres.filter(
        (d) => d.categoria === c.id && coincide(d, q) && nivelOk(d),
      );
      if (!items.length) continue;
      html += `<section class="group"><h2><span class="zh">${escapar(c.zh)}</span>${escapar(c.nombre)} <small>(${items.length})</small></h2><p class="desc">${escapar(c.desc)}</p><div class="grid">`;
      for (const d of items) {
        const i = estado.lista.push(d) - 1;
        const part = d.categoria === "particulas" ? " part" : "";
        html += `<button class="card${part}" data-i="${i}" type="button" aria-label="${escapar(d.hanzi + " " + d.pinyin)}"><div class="hz">${escapar(d.hanzi)}</div><div class="py ${claseTono(d.pinyin)}">${escapar(d.pinyin)}</div><div class="es">${escapar(d.significado)}</div>${puntitos(progreso.nivelDe(d.hanzi), "lvd")}</button>`;
      }
      html += "</div></section>";
    }
    $("#groups").innerHTML =
      html ||
      `<p class="empty">No encontré caracteres con ese filtro. Probá con el pinyin sin tonos (ej. "xie"), una palabra en español u otro nivel.</p>`;
    $("#count").textContent =
      estado.lista.length + " de " + caracteres.length + " caracteres";
  }

  async function abrir(i) {
    const d = estado.lista[i];
    if (!d) return;
    estado.idx = i;
    $("#m-h").textContent = d.hanzi;
    const svg = await pedirSvg(d.hanzi, false);
    if (estado.idx !== i) return;
    $("#m-illu").innerHTML = svgVisible(svg, false);
    const p = $("#m-p");
    p.textContent = d.pinyin;
    p.className = "m-pinyin " + claseTono(d.pinyin);
    const c = porId(d.categoria);
    $("#m-cat").textContent = c.icono + " " + c.nombre;
    const esPart = d.categoria === "particulas" || !!d.uso;
    $("#m-mean-title").textContent = esPart
      ? "Uso y función"
      : "Significado en español";
    $("#m-mean").innerHTML =
      "<b>" +
      escapar(d.significado) +
      "</b>" +
      (d.uso ? "<br>" + escapar(d.uso) : "");
    const n = progreso.nivelDe(d.hanzi);
    const reg = progreso.registro(d.hanzi);
    const nota = reg && n < reg.base ? " · bajó por inactividad" : "";
    $("#m-lv").innerHTML =
      puntitos(n) +
      `<b class="lvt">Nivel ${n}/5 · ${ETIQUETAS[n]}</b><small>${escapar(hace(reg) + nota)}</small>`;
    $("#m-rad").innerHTML = d.radicales
      .map(
        (r) =>
          `<li><span class="sym">${escapar(r[0])}</span><span><b>${escapar(r[1])}</b></span></li>`,
      )
      .join("");
    $("#m-mnemo").textContent = "💡 " + d.mnemotecnia;
    const ex = d.ejemplo;
    $("#m-ex").innerHTML =
      `<button type="button" aria-label="Escuchar ejemplo" data-say="${escapar(ex[0])}">🔊</button><div class="exh">${escapar(ex[0])}</div><div class="exp">${escapar(ex[1])}</div><div class="exs">${escapar(ex[2])}</div>` +
      oraciones(d);
    const modal = $("#modal");
    if (modal.showModal) {
      if (!modal.open) modal.showModal();
    } else modal.setAttribute("open", "");
    modal.scrollTop = 0;
  }

  function armarCarrusel() {
    const el = $("#chips");
    const prev = $("#chips-prev");
    const next = $("#chips-next");
    const wrap = $("#chips-wrap");
    const ir = (x) => {
      const max = el.scrollWidth - el.clientWidth;
      const destino = Math.max(0, Math.min(max, x));
      if (el.scroll) el.scroll({ left: destino, behavior: "smooth" });
      else el.scrollLeft = destino;
    };
    const ver = (b) => {
      const l = b.offsetLeft - el.offsetLeft;
      const r = l + b.offsetWidth;
      const pad = 40;
      if (l < el.scrollLeft + pad) ir(l - pad);
      else if (r > el.scrollLeft + el.clientWidth - pad)
        ir(r - el.clientWidth + pad);
    };
    const actualizar = () => {
      const max = el.scrollWidth - el.clientWidth;
      const izq = el.scrollLeft > 2;
      const der = el.scrollLeft < max - 2;
      prev.hidden = !izq;
      next.hidden = !der;
      wrap.classList.toggle("fade-l", izq);
      wrap.classList.toggle("fade-r", der);
    };
    const pagina = (dir) =>
      ir(el.scrollLeft + dir * Math.max(120, el.clientWidth * 0.75));
    prev.addEventListener("click", () => pagina(-1));
    next.addEventListener("click", () => pagina(1));
    el.addEventListener("scroll", actualizar, { passive: true });
    const alRedimension = () => actualizar();
    window.addEventListener("resize", alRedimension);
    el.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey) return;
        let d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (!d) return;
        if (e.deltaMode === 1) d *= 32;
        else if (e.deltaMode === 2) d *= el.clientWidth;
        const max = el.scrollWidth - el.clientWidth;
        if (
          (d < 0 && el.scrollLeft <= 0) ||
          (d > 0 && el.scrollLeft >= max - 1)
        )
          return;
        e.preventDefault();
        el.scrollLeft = Math.max(0, Math.min(max, el.scrollLeft + d));
      },
      { passive: false },
    );
    let arrastre = null;
    let tragar = false;
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      arrastre = {
        x: e.clientX,
        left: el.scrollLeft,
        id: e.pointerId,
        moved: false,
      };
    });
    el.addEventListener("pointermove", (e) => {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      const dx = e.clientX - arrastre.x;
      if (!arrastre.moved && Math.abs(dx) > 5) {
        arrastre.moved = true;
        el.classList.add("dragging");
        try {
          el.setPointerCapture(arrastre.id);
        } catch {
          /* el navegador no lo permite */
        }
      }
      if (arrastre.moved) {
        el.scrollLeft = arrastre.left - dx;
        e.preventDefault();
      }
    });
    const fin = (e) => {
      if (!arrastre || (e && e.pointerId !== arrastre.id)) return;
      if (arrastre.moved) {
        tragar = true;
        setTimeout(() => {
          tragar = false;
        }, 0);
      }
      el.classList.remove("dragging");
      arrastre = null;
    };
    el.addEventListener("pointerup", fin);
    el.addEventListener("pointercancel", fin);
    el.addEventListener(
      "click",
      (e) => {
        if (tragar) {
          e.preventDefault();
          e.stopPropagation();
          tragar = false;
        }
      },
      true,
    );
    el.addEventListener("keydown", (e) => {
      const chips = [...el.querySelectorAll(".chip")];
      const i = chips.indexOf(document.activeElement);
      let j = -1;
      if (e.key === "ArrowRight")
        j = i < 0 ? 0 : Math.min(chips.length - 1, i + 1);
      else if (e.key === "ArrowLeft") j = i < 0 ? 0 : Math.max(0, i - 1);
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = chips.length - 1;
      if (j < 0) return;
      e.preventDefault();
      chips[j].focus({ preventScroll: true });
    });
    el.addEventListener("focusin", (e) => {
      const b = e.target.closest && e.target.closest(".chip");
      if (b) ver(b);
    });
    actualizar();
    return () => window.removeEventListener("resize", alRedimension);
  }

  const alClick = (e) => {
    const decir = e.target.closest && e.target.closest("[data-say]");
    if (decir && raiz.contains(decir)) {
      e.stopPropagation();
      hablar(decir.dataset.say);
      return;
    }
    const chip = e.target.closest && e.target.closest("#chips .chip");
    if (chip && raiz.contains(chip)) {
      estado.cat = chip.dataset.cat;
      $("#chips")
        .querySelectorAll(".chip")
        .forEach((x) => {
          x.classList.toggle("on", x === chip);
          x.setAttribute("aria-pressed", x === chip ? "true" : "false");
        });
      dibujar();
      return;
    }
    const card = e.target.closest && e.target.closest("#groups .card");
    if (card && raiz.contains(card)) {
      if (
        raiz.classList.contains("repaso") &&
        !card.classList.contains("peek")
      ) {
        card.classList.add("peek");
        return;
      }
      abrir(+card.dataset.i);
    }
  };
  raiz.addEventListener("click", alClick);
  const alTecla = (e) => {
    const modal = $("#modal");
    if (!modal || !modal.open) return;
    if (e.key === "ArrowRight") $("#m-next").click();
    if (e.key === "ArrowLeft") $("#m-prev").click();
  };
  document.addEventListener("keydown", alTecla);
  let espera;
  $("#q").addEventListener("input", (e) => {
    clearTimeout(espera);
    const v = e.target.value;
    espera = setTimeout(() => {
      estado.q = v;
      dibujar();
    }, 120);
  });
  $("#lvfilter").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lv]");
    if (!b) return;
    estado.lv = b.dataset.lv;
    $("#lvfilter")
      .querySelectorAll("[data-lv]")
      .forEach((x) => x.classList.toggle("on", x === b));
    dibujar();
  });
  $("#repaso").addEventListener("change", (e) => {
    raiz.classList.toggle("repaso", e.target.checked);
    raiz
      .querySelectorAll(".card.peek")
      .forEach((x) => x.classList.remove("peek"));
  });
  $("#m-say").addEventListener("click", () => {
    const d = estado.lista[estado.idx];
    if (d) hablar(d.hanzi);
  });
  $("#m-prev").addEventListener("click", () => {
    if (estado.idx > 0) abrir(estado.idx - 1);
  });
  $("#m-next").addEventListener("click", () => {
    if (estado.idx < estado.lista.length - 1) abrir(estado.idx + 1);
  });
  const modal = $("#modal");
  modal.addEventListener("click", (e) => {
    if (e.target === modal && modal.close) modal.close();
  });
  const soltarResize = armarCarrusel();
  dibujarChips();
  dibujar();
  return () => {
    clearTimeout(espera);
    raiz.removeEventListener("click", alClick);
    document.removeEventListener("keydown", alTecla);
    soltarResize();
    if (modal.close && modal.open) modal.close();
  };
}
