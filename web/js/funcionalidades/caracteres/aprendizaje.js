// Modo aprendizaje: múltiple opción (tres estrategias) y flashcards. Sin scroll.
import {
  crearRonda,
  repasarErrores,
  lectura,
} from "/js/funcionalidades/caracteres/rondas.js";
import { claseTono } from "/js/nucleo/pinyin.js";
import { emitir } from "/js/nucleo/eventos.js";
import { calzar, calzarDialogo } from "/js/nucleo/ajuste-pantalla.js";
import { elegirPonderado } from "/js/funcionalidades/caracteres/niveles.js";
import { escapar, mezclar } from "/js/funcionalidades/caracteres/texto.js";
import { svgVisible } from "/js/funcionalidades/caracteres/repositorio.js";
import {
  estrategia,
  alAzar,
} from "/js/funcionalidades/caracteres/preguntas/registro.js";

export function montarAprendizaje(raiz, deps) {
  const { datos, progreso, pedirSvg, bus, hablar, azar = Math.random } = deps;
  const categorias = datos.categorias;
  const caracteres = datos.caracteres;
  const $ = (s) => raiz.querySelector(s);
  const porId = (id) =>
    categorias.find((c) => c.id === id) || { nombre: id, icono: "" };
  const juego = {
    modo: "mc",
    cat:
      deps.categoriaInicial &&
      categorias.some((c) => c.id === deps.categoriaInicial)
        ? deps.categoriaInicial
        : "todas",
    tipo: "mixto",
    ronda: null,
    errores: [],
    original: null,
    puntaje: 0,
    total: 0,
    actual: null,
    respondido: false,
    festejo: false,
    mazo: [],
    hechas: 0,
    mazoTotal: 0,
    tarjeta: null,
    token: 0,
    preguntar: "hanzi",
  };
  let ajusteTimer = 0;

  function puntitos(n, clase) {
    let s = `<span class="${clase || "lv"} l${n}" role="img" aria-label="Nivel ${n} de 5">`;
    for (let i = 1; i <= 5; i++) s += `<i${i <= n ? ' class="on"' : ""}></i>`;
    return s + "</span>";
  }
  function insignia(d) {
    const n = progreso.nivelDe(d.hanzi);
    return `<span class="lvb">${puntitos(n)}<span class="lvt">Nivel ${n}/5</span></span>`;
  }
  function oraciones(d) {
    if (!d.ejemplos.length) return "";
    return `<ul class="ej3">${d.ejemplos
      .map(
        (e) =>
          `<li><button class="ej-say" type="button" data-say="${escapar(e[0])}" aria-label="Escuchar">🔊</button><span class="ej-txt"><span class="ej-h">${escapar(e[0])}</span> <span class="ej-p">${escapar(e[1])}</span> <span class="ej-es">${escapar(e[2])}</span></span></li>`,
      )
      .join("")}</ul>`;
  }
  function ayuda(d) {
    return `<div class="mnemo help"><p class="mn-t">💡 ${escapar(d.mnemotecnia)}</p>${oraciones(d)}</div>`;
  }
  function nivelDe(d) {
    return progreso.nivelDe(d.hanzi);
  }
  function pool() {
    return juego.cat === "todas"
      ? caracteres
      : caracteres.filter((d) => d.categoria === juego.cat);
  }
  function campo(d, preguntar) {
    if (preguntar === "pinyin") return d.pinyin;
    if (preguntar === "significado") return d.significado;
    return d.hanzi;
  }
  function extra(d, preguntar) {
    const hz = `<span class="x-hz">${escapar(d.hanzi)}</span>`;
    const py = `<span class="x-py ${claseTono(d.pinyin)}">${escapar(d.pinyin)}</span>`;
    const es = `<span class="x-es">${escapar(d.significado)}</span>`;
    if (preguntar === "hanzi") return `<span class="o-x">${py}${es}</span>`;
    if (preguntar === "pinyin") return `<span class="o-x">${hz}${es}</span>`;
    return `<span class="o-x">${hz}${py}</span>`;
  }

  const CORTO = {
    dibujo: "Dibujo",
    caracter: "Carácter",
    audio: "Audio",
    mixto: "Mixto",
  };
  const ico = (nombre) =>
    `<svg class="icono" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#icono-${nombre}"></use></svg>`;
  function resumen() {
    const cn = juego.cat === "todas" ? "Todas" : porId(juego.cat).nombre;
    const disponibles = pool().length;
    const recorte =
      juego.modo === "mc" && Number(longitud?.value || 10) > disponibles
        ? " · " + disponibles + " disponibles"
        : "";
    const modo =
      juego.modo === "mc" ? CORTO[juego.tipo] || juego.tipo : "Tarjetas";
    const txt = $("#g-sum-txt");
    if (txt) txt.textContent = modo + " · " + cn + recorte;
  }
  function stats() {
    const festejo = juego.festejo;
    juego.festejo = false;
    const r = progreso.racha();
    let html = `<span class="s-streak">${ico("racha")} Racha <b>${r.actual}</b></span><span class="s-rec${festejo ? " pulse" : ""}">${ico("record")} Récord <b>${r.record}</b></span>`;
    if (festejo) html += `<span class="s-new">¡Nuevo récord!</span>`;
    if (juego.modo === "mc")
      html += `<span class="s-score">${ico("listo")} <b>${juego.puntaje}/${juego.total}</b></span>`;
    else {
      const m = caracteres.filter((d) => progreso.dominados()[d.hanzi]).length;
      html += `<span class="s-score">${ico("aprender")} <b>${juego.hechas}/${juego.mazoTotal}</b></span><span class="s-score">${ico("estrella")} <b>${m}</b></span>`;
    }
    $("#g-stats").innerHTML = html;
  }

  function animar(acierto, origen) {
    document.getElementById("fx")?.remove();
    const reducido = !!(
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const f = document.createElement("div");
    f.id = "fx";
    f.className =
      "fx " + (acierto ? "fx-ok" : "fx-ko") + (reducido ? " fx-rm" : "");
    f.setAttribute("aria-hidden", "true");
    if (acierto && !reducido) {
      const r =
        origen && origen.getBoundingClientRect
          ? origen.getBoundingClientRect()
          : null;
      const cx =
        r && r.width ? r.left + r.width / 2 : (window.innerWidth || 400) / 2;
      const cy =
        r && r.height ? r.top + r.height / 2 : (window.innerHeight || 600) / 2;
      const cols = [
        "#e63946",
        "#f4a261",
        "#e9c46a",
        "#2a9d8f",
        "#457b9d",
        "#b23a2b",
        "#8ac926",
      ];
      let html = "";
      for (let i = 0; i < 26; i++) {
        const a = azar() * Math.PI * 2;
        const dist = 60 + azar() * 110;
        html += `<i style="left:${Math.round(cx)}px;top:${Math.round(cy)}px;background:${cols[i % cols.length]};--dx:${Math.round(Math.cos(a) * dist)}px;--dy:${Math.round(Math.sin(a) * dist - 30)}px;--r:${Math.round(azar() * 720 - 360)}deg"></i>`;
      }
      f.innerHTML = html;
    }
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 320);
  }

  function registrarRespuesta(d, acierto, origen, sonar) {
    juego.token++;
    const token = juego.token;
    if (sonar) animar(acierto, origen);
    const ev = emitir(bus, "respuesta-registrada", {
      hanzi: d.hanzi,
      acierto,
      token,
      sonar,
      vigente: (t) => juego.token === t,
    });
    if (ev.detail.resultado?.nuevoRecord) juego.festejo = true;
    return ev.detail.resultado || { antes: 1, despues: 1 };
  }

  function hacerZoomable(el) {
    el.classList.add("zoomable");
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", "Ver el dibujo en grande");
  }
  function dialogo(id, clase) {
    let dlg = document.getElementById(id);
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.id = id;
    dlg.className = clase;
    dlg.innerHTML = `<button class="lb-x" type="button" aria-label="Cerrar">✕</button><div class="lb-body"></div>`;
    document.body.appendChild(dlg);
    dlg.addEventListener("click", (e) => {
      const decir = e.target.closest("[data-say]");
      if (decir) {
        e.stopPropagation();
        hablar(decir.dataset.say);
        return;
      }
      if (clase === "lb" || e.target === dlg || e.target.closest(".lb-x"))
        dlg.close?.();
    });
    return dlg;
  }
  async function abrirDibujo(d, volver) {
    const svg = svgVisible(await pedirSvg(d.hanzi, false), false);
    const dlg = dialogo("lightbox", "lb");
    dlg.querySelector(".lb-body").innerHTML =
      `<div class="lb-illu">${svg}</div><p class="lb-cap"><b>${escapar(d.hanzi)}</b> ${escapar(d.pinyin)} · ${escapar(d.significado)}</p>`;
    dlg._volver = volver;
    if (dlg.showModal && !dlg.open) dlg.showModal();
    calzarDialogo(dlg);
  }
  function abrirAyuda(d, volver) {
    const dlg = dialogo("helpsheet", "hs");
    dlg.querySelector(".lb-body").innerHTML = ayuda(d);
    dlg._volver = volver;
    if (dlg.showModal && !dlg.open) dlg.showModal();
    calzarDialogo(dlg);
  }

  function marcarRespondidas(root, d, boton, acierto, cambio, compacto) {
    const porHanzi = new Map(caracteres.map((x) => [x.hanzi, x]));
    root.classList.add("answered");
    root.querySelectorAll(".opt").forEach((x) => {
      x.disabled = true;
      if (x.dataset.h === d.hanzi) x.classList.add("right");
      else if (x === boton) x.classList.add("wrong");
      const o = porHanzi.get(x.dataset.h);
      if (o && !x.querySelector(".o-x")) {
        x.classList.add("done");
        x.insertAdjacentHTML("beforeend", extra(o, juego.preguntar));
      }
    });
    const qi = root.querySelector(".q-illu");
    if (qi && qi.dataset.svg) {
      qi.innerHTML = qi.dataset.svg;
      hacerZoomable(qi);
    }
    const pista = root.querySelector(".q-hint");
    if (pista) pista.hidden = true;
    const mini =
      juego.tipoPregunta === "dibujo"
        ? ""
        : `<div class="rv-illu">${qi ? "" : root.dataset.mini || ""}</div>`;
    const sube =
      cambio.despues > cambio.antes
        ? "up"
        : cambio.despues < cambio.antes
          ? "down"
          : "same";
    const textoNivel =
      cambio.despues > cambio.antes
        ? "▲ subió"
        : cambio.despues < cambio.antes
          ? "▼ bajó"
          : acierto
            ? "(máximo)"
            : "(mínimo)";
    const botonAyuda = `<button class="help-open" type="button" aria-label="Ver ayuda y 3 oraciones de ejemplo"><span>💡 ${escapar(d.mnemotecnia)}</span> <b>+3 ejemplos ›</b></button>`;
    const slot = root.querySelector(".reveal-slot, #mc-reveal");
    if (!slot) return;
    slot.innerHTML =
      `<div class="reveal ${acierto ? "ok" : "ko"}"><div class="rv-row">${mini}<div class="rv-info">` +
      `<p class="verdict">${acierto ? "¡Bien! 🎉" : "Casi… era la verde ✔"}</p>` +
      `<p class="lvchg ${sube}"><span class="lv-before">${puntitos(cambio.antes)} → </span>${puntitos(cambio.despues)} <b>Nivel ${cambio.despues}/5</b> ${textoNivel}</p>` +
      (compacto ? botonAyuda : "") +
      `</div></div>` +
      (compacto ? "" : ayuda(d)) +
      `<div class="rv-btns"><button class="say" type="button" data-say="${escapar(d.hanzi)}" aria-label="Escuchar ${escapar(d.hanzi)}">🔊</button>` +
      `<button ${root.id === "mc" ? 'id="mc-next" ' : ""}class="primary" type="button">${juego.ronda && juego.total === juego.ronda.length ? "Ver resultado" : "Siguiente →"}</button></div></div>`;
    const rv = root.querySelector(".rv-illu");
    if (rv && rv.innerHTML) hacerZoomable(rv);
  }

  function ajustar() {
    clearTimeout(ajusteTimer);
    ajusteTimer = setTimeout(() => {
      if (!document.documentElement.classList.contains("aprendizaje")) return;
      if (juego.modo === "fc") ajustarFC();
      else ajustarMC();
      for (const id of ["lightbox", "helpsheet"]) {
        const dlg = document.getElementById(id);
        if (dlg && dlg.open) calzarDialogo(dlg);
      }
    }, 30);
  }
  function ajustarMC() {
    const mc = $("#mc");
    const d = juego.actual;
    if (!mc || juego.modo !== "mc") return;
    if (!d) {
      mc.classList.remove("wide");
      calzar(mc);
      return;
    }
    const sondaDe = (compacto) => (el) => {
      const cl = el.cloneNode(true);
      cl.removeAttribute("id");
      cl.classList.add("mc-probe");
      cl.classList.toggle("help-compact", compacto);
      const slot = cl.querySelector("#mc-reveal");
      if (slot) {
        slot.removeAttribute("id");
        slot.classList.add("reveal-slot");
      }
      cl.style.position = "absolute";
      cl.style.visibility = "hidden";
      cl.style.left = "0";
      cl.style.top = "0";
      cl.style.zoom = "1";
      el.parentNode.appendChild(cl);
      if (!juego.respondido)
        marcarRespondidas(
          cl,
          d,
          cl.querySelector(".opt"),
          false,
          { antes: 3, despues: 2 },
          compacto,
        );
      return cl;
    };
    mc.classList.remove("help-compact");
    const z = calzar(mc, { wideCls: true, medir: sondaDe(false) });
    if (z < 0.9) {
      mc.classList.add("help-compact");
      calzar(mc, { wideCls: true, medir: sondaDe(true) });
    }
  }
  function ajustarFC() {
    const f = $("#fc");
    if (f) calzar(f, {});
  }

  function terminarRonda() {
    juego.actual = null;
    const mc = $("#mc");
    mc.classList.remove("answered", "help-compact");
    const { puntaje, total, errores, original } = juego;
    const pendientes = errores.map(({ d }) => escapar(d.hanzi)).join(" ");
    mc.innerHTML = `<section class="fin-ronda" role="status">
      <h2 tabindex="-1">${original ? "Repaso terminado" : "¡Ronda terminada!"}</h2>
      <p>${original ? "Primera vuelta · " + original + "<br>Repaso · " : ""}<b>${puntaje}/${total}</b> aciertos</p>
      ${pendientes ? `<p>Para seguir practicando</p><p class="fallos" lang="zh-CN">${pendientes}</p>` : "<p>¡Acertaste todas!</p>"}
      ${pendientes && !original ? '<button type="button" id="mc-repasar" class="primary">↻ Repasar errores</button>' : ""}
      <button type="button" id="mc-otra" class="primary">🔀 Otra ronda</button>
      <a class="ghost" href="#/caracteres">✓ Terminar</a>
    </section>`;
    ajustarMC();
    mc.querySelector("h2")?.focus();
  }

  async function siguienteMC() {
    if (juego.modo !== "mc") return;
    const token = ++juego.token;
    const P = pool();
    if (!P.length) {
      $("#mc").textContent = "No hay caracteres en esta categoría.";
      return;
    }
    if (juego.ronda && juego.total >= juego.ronda.length)
      return terminarRonda();
    const turno = juego.ronda?.[juego.total];
    const d = turno?.d ?? elegirPonderado(P, nivelDe, juego.actual, azar);
    const formato = turno?.formato ?? juego.tipo;
    juego.respondido = true;
    $("#mc").textContent = "Preparando pregunta…";
    const svgEntero = await pedirSvg(d.hanzi, false);
    if (token !== juego.token || juego.modo !== "mc") return;
    const svgPista = svgVisible(svgEntero, true);
    const porLectura = formato === "pinyin" || formato === "significado";
    let est =
      formato === "mixto"
        ? alAzar(azar)
        : estrategia(porLectura ? "caracter" : formato);
    if (
      (est.id === "dibujo" && !svgPista) ||
      (est.id === "audio" && !caracteres.some((x) => lectura(x) !== lectura(d)))
    )
      est = estrategia("caracter");
    const prep = est.preparar(d, {
      esc: escapar,
      azar,
      preguntar: porLectura ? formato : undefined,
      svg: svgPista,
      nombreCategoria: porId(d.categoria).nombre,
    });
    juego.actual = d;
    juego.respondido = false;
    juego.preguntar = prep.preguntar;
    juego.tipoPregunta = est.id;
    const clave = prep.preguntar;
    const valido = (x) =>
      x.hanzi !== d.hanzi &&
      campo(x, clave) !== campo(d, clave) &&
      (est.id !== "audio" || lectura(x) !== lectura(d));
    const mismos = mezclar(P.filter(valido), azar);
    const otros = mezclar(
      caracteres.filter((x) => valido(x) && !mismos.includes(x)),
      azar,
    );
    const opts = [d];
    const vistos = new Set([campo(d, clave)]);
    for (const x of mismos.concat(otros)) {
      if (opts.length >= 4) break;
      if (!vistos.has(campo(x, clave))) {
        vistos.add(campo(x, clave));
        opts.push(x);
      }
    }
    const ordenadas = mezclar(opts, azar);
    const botones = ordenadas
      .map((o) => {
        const etiqueta =
          clave === "hanzi"
            ? `<span class="o-hz">${escapar(o.hanzi)}</span>`
            : clave === "pinyin"
              ? `<span class="o-py ${claseTono(o.pinyin)}">${escapar(o.pinyin)}</span>`
              : `<span class="o-es">${escapar(o.significado)}</span>`;
        return `<button class="opt${clave === "hanzi" ? " opt-hz" : ""}" type="button" data-h="${escapar(o.hanzi)}">${etiqueta}</button>`;
      })
      .join("");
    const mc = $("#mc");
    mc.dataset.qt = est.id;
    mc.dataset.mini = svgVisible(svgEntero, false);
    mc.classList.remove("answered");
    const paso = juego.ronda
      ? (juego.original ? "Repaso " : "Pregunta ") +
        (juego.total + 1) +
        "/" +
        juego.ronda.length
      : "Libre";
    mc.innerHTML = `<div class="q-side"><div class="q-type" aria-live="polite">${paso} · ${est.etiqueta}</div>${prep.html}</div><div class="a-side"><div class="opts">${botones}</div><div id="mc-reveal"></div></div>`;
    const qi = mc.querySelector(".q-illu");
    if (qi) qi.dataset.svg = svgVisible(svgEntero, false);
    stats();
    ajustarMC();
    if (est.id === "audio")
      setTimeout(() => {
        if (token === juego.token) deps.hablar(d.hanzi);
      }, 250);
  }

  function mostrarTarjeta() {
    stats();
    const d = elegirPonderado(juego.mazo, nivelDe, juego.tarjeta, azar);
    const fc = $("#fc");
    if (!d) {
      fc.innerHTML = `<div class="fc-end"><p>🎉 ¡Terminaste el mazo!</p><p>Dominaste las ${juego.mazoTotal} tarjetas de esta selección.</p><button class="primary" id="fc-restart" type="button">Volver a empezar</button></div>`;
      $("#fc-restart").addEventListener("click", () => {
        progreso.cambiarDominio(
          pool().map((x) => x.hanzi),
          false,
        );
        empezarMazo();
      });
      return;
    }
    const esPart = d.categoria === "particulas" || !!d.uso;
    const dom = progreso.dominados()[d.hanzi]
      ? `<span class="badge">⭐ dominado</span>`
      : "";
    fc.innerHTML =
      `<div class="flip" id="fc-card" tabindex="0" role="button" aria-label="Tocá para dar vuelta"><div class="flip-in">` +
      `<div class="face front"><div class="fc-top">${insignia(d)}${dom}</div><div class="fc-hz">${escapar(d.hanzi)}</div><div class="fc-hint" hidden></div>` +
      `<div class="fc-actions"><button class="say" type="button" data-say="${escapar(d.hanzi)}">🔊</button><button class="ghost" type="button" id="fc-hintbtn">👁 Ver pista visual</button></div>` +
      `<p class="tap">Tocá la tarjeta para darla vuelta</p></div>` +
      `<div class="face back"><div class="fc-lvrow">${insignia(d)}</div><div class="fc-back-top"><div class="fc-illu"></div><div><div class="fc-py ${claseTono(d.pinyin)}">${escapar(d.pinyin)}</div><button class="say" type="button" data-say="${escapar(d.hanzi)}">🔊 Escuchar</button></div></div>` +
      `<p class="fc-es"><b>${esPart ? "Uso: " : ""}${escapar(d.significado)}</b>${d.uso ? `<br><small>${escapar(d.uso)}</small>` : ""}</p>` +
      `<ul class="rad mini">${d.radicales.map((r) => `<li><span class="sym">${escapar(r[0])}</span><span><b>${escapar(r[1])}</b></span></li>`).join("")}</ul>${ayuda(d)}</div></div></div>` +
      `<div class="fc-btns"><button class="again" type="button" id="fc-again">Repasar ↻</button><button class="know" type="button" id="fc-know">Lo sé ✓</button></div>`;
    juego.mostrada = d;
    pedirSvg(d.hanzi, false).then((svg) => {
      if (juego.mostrada !== d) return;
      const pista = fc.querySelector(".fc-hint");
      const illu = fc.querySelector(".fc-illu");
      if (pista) pista.innerHTML = svgVisible(svg, false);
      if (illu) {
        illu.innerHTML = svgVisible(svg, false);
        hacerZoomable(illu);
      }
    });
    const card = $("#fc-card");
    card.addEventListener("click", (e) => {
      if (e.target.closest("button") || e.target.closest(".zoomable")) return;
      card.classList.toggle("flipped");
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        card.classList.toggle("flipped");
      }
    });
    $("#fc-hintbtn").addEventListener("click", (e) => {
      e.stopPropagation();
      const h = card.querySelector(".fc-hint");
      h.hidden = !h.hidden;
      e.currentTarget.textContent = h.hidden
        ? "👁 Ver pista visual"
        : "🙈 Ocultar pista";
    });
    $("#fc-know").addEventListener("click", () => {
      progreso.marcarDominado(d.hanzi, true);
      registrarRespuesta(d, true, card, false);
      const k = juego.mazo.indexOf(d);
      if (k >= 0) juego.mazo.splice(k, 1);
      juego.hechas++;
      juego.tarjeta = d;
      mostrarTarjeta();
    });
    $("#fc-again").addEventListener("click", () => {
      registrarRespuesta(d, false, card, false);
      juego.tarjeta = d;
      mostrarTarjeta();
    });
    ajustarFC();
  }
  function empezarMazo() {
    const P = pool();
    const pendientes = mezclar(
      P.filter((d) => !progreso.dominados()[d.hanzi]),
      azar,
    );
    const listas = mezclar(
      P.filter((d) => progreso.dominados()[d.hanzi]),
      azar,
    );
    juego.mazo = pendientes.length ? pendientes : listas;
    juego.mazoTotal = juego.mazo.length;
    juego.hechas = 0;
    juego.tarjeta = null;
    mostrarTarjeta();
  }
  const longitud = $("#g-longitud");
  function empezar(repaso = false) {
    juego.token++;
    resumen();
    raiz.dataset.modo = juego.modo;
    if (juego.modo === "mc") {
      juego.original = repaso ? juego.puntaje + "/" + juego.total : null;
      juego.ronda = repaso
        ? repasarErrores(juego.errores, azar)
        : crearRonda(
            pool(),
            Number(longitud?.value || 10),
            juego.tipo,
            nivelDe,
            azar,
            juego.actual,
          );
      juego.errores = [];
      juego.puntaje = 0;
      juego.total = 0;
      siguienteMC();
    } else empezarMazo();
  }

  longitud?.addEventListener("change", () => {
    $("#g-opts").open = false;
    empezar();
  });
  const cat = $("#g-cat");
  cat.innerHTML =
    `<option value="todas">Todas las categorías (${caracteres.length})</option>` +
    categorias
      .map((c) => {
        const n = caracteres.filter((d) => d.categoria === c.id).length;
        return `<option value="${escapar(c.id)}">${escapar(c.icono + " " + c.nombre)} (${n})</option>`;
      })
      .join("");
  cat.value = juego.cat;
  cat.addEventListener("change", () => {
    juego.cat = cat.value;
    $("#g-opts").open = false;
    empezar();
  });
  $("#g-modes").addEventListener("click", (e) => {
    const b = e.target.closest("[data-mode]");
    if (!b) return;
    juego.modo = b.dataset.mode;
    $("#g-modes")
      .querySelectorAll("[data-mode]")
      .forEach((x) => x.classList.toggle("on", x === b));
    $("#g-opts").open = false;
    empezar();
  });
  $("#g-qtype").addEventListener("click", (e) => {
    const b = e.target.closest("[data-q]");
    if (!b) return;
    juego.tipo = b.dataset.q;
    $("#g-qtype")
      .querySelectorAll("[data-q]")
      .forEach((x) => x.classList.toggle("on", x === b));
    $("#g-opts").open = false;
    empezar();
  });
  const alDecir = (e) => {
    const boton = e.target.closest && e.target.closest("[data-say]");
    if (!boton || !raiz.contains(boton)) return;
    e.stopPropagation();
    hablar(boton.dataset.say);
  };
  raiz.addEventListener("click", alDecir);
  $("#mc").addEventListener("click", (e) => {
    if (e.target.closest("#mc-otra")) return empezar();
    if (e.target.closest("#mc-repasar")) return empezar(true);
    const ayudaBtn = e.target.closest(".help-open");
    if (ayudaBtn) {
      e.stopPropagation();
      abrirAyuda(juego.actual, ayudaBtn);
      return;
    }
    if (e.target.closest("#mc-next")) {
      siguienteMC();
      return;
    }
    const b = e.target.closest(".opt");
    if (!b || juego.respondido || juego.modo !== "mc") return;
    juego.respondido = true;
    const d = juego.actual;
    const acierto = b.dataset.h === d.hanzi;
    juego.total++;
    if (acierto) juego.puntaje++;
    else if (juego.ronda) juego.errores.push({ d, formato: juego.preguntar });
    $("#g-opts").open = false;
    const cambio = registrarRespuesta(d, acierto, b, true);
    const mc = $("#mc");
    marcarRespondidas(
      mc,
      d,
      b,
      acierto,
      cambio,
      mc.classList.contains("help-compact"),
    );
    stats();
    ajustarMC();
  });
  const alZoom = (e) => {
    const z =
      e.target.closest && e.target.closest("#mc .zoomable, #fc .zoomable");
    if (!z || !raiz.contains(z)) return;
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    const enMC = !!z.closest("#mc");
    if (enMC && !juego.respondido) return;
    e.preventDefault();
    e.stopPropagation();
    abrirDibujo(enMC ? juego.actual : juego.mostrada || juego.tarjeta, z);
  };
  document.addEventListener("click", alZoom, true);
  document.addEventListener("keydown", alZoom, true);
  const alResize = () => ajustar();
  window.addEventListener("resize", alResize);
  $("#g-opts").addEventListener("toggle", ajustar);
  empezar();

  return () => {
    clearTimeout(ajusteTimer);
    juego.token++;
    raiz.removeEventListener("click", alDecir);
    document.removeEventListener("click", alZoom, true);
    document.removeEventListener("keydown", alZoom, true);
    window.removeEventListener("resize", alResize);
    document.getElementById("fx")?.remove();
    document.getElementById("lightbox")?.remove();
    document.getElementById("helpsheet")?.remove();
  };
}
