// Vista Apunte: grilla por categoría, búsqueda, frescura y ficha.
import {
  llenarCategorias,
  conectarOpciones,
} from "/js/funcionalidades/caracteres/opciones.js";
import { abrirDibujo } from "/js/funcionalidades/caracteres/visor.js";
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
    $("#m-illu").disabled = true;
    const svg = await pedirSvg(d.hanzi, false);
    if (estado.idx !== i) return;
    $("#m-h").textContent = d.hanzi;
    $("#m-illu").hidden = !svg;
    $("#m-illu").disabled = !svg;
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

  const alClick = (e) => {
    const decir = e.target.closest && e.target.closest("[data-say]");
    if (decir && raiz.contains(decir)) {
      e.stopPropagation();
      hablar(decir.dataset.say);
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
    if (!modal || !modal.open || $("#lightbox[open]")) return;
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
  const tema = $("#tema-apunte");
  const nivel = $("#filtros form").elements.namedItem("nivel");
  const repaso = $("#repaso");
  llenarCategorias(tema, datos);
  const cerrarFiltros = conectarOpciones(
    raiz,
    "filtros",
    () => {
      tema.value = estado.cat;
      nivel.value = estado.lv;
      repaso.checked = raiz.classList.contains("repaso");
    },
    () => {
      estado.cat = tema.value;
      estado.lv = nivel.value;
      raiz.classList.toggle("repaso", repaso.checked);
      const cantidad = [
        estado.cat !== "todas",
        estado.lv !== "todos",
        repaso.checked,
      ].filter(Boolean).length;
      const contador = $("#abrir-filtros span");
      contador.hidden = cantidad === 0;
      contador.textContent = String(cantidad);
      $("#abrir-filtros").setAttribute(
        "aria-label",
        cantidad ? "Filtros activos, " + cantidad : "Filtros",
      );
      dibujar();
    },
  );
  $("#m-illu").addEventListener("click", (e) =>
    abrirDibujo(raiz, e.currentTarget, estado.lista[estado.idx]),
  );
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
  modal.addEventListener("close", () => {
    estado.idx = -1;
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal && modal.close) modal.close();
  });
  dibujar();
  return () => {
    clearTimeout(espera);
    raiz.removeEventListener("click", alClick);
    document.removeEventListener("keydown", alTecla);
    cerrarFiltros();
    if (modal.close && modal.open) modal.close();
  };
}
