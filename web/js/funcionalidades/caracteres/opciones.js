// Controles nativos para elegir con el teclado o con el selector del teléfono.
import { escapar } from "/js/funcionalidades/caracteres/texto.js";

const engranaje =
  '<svg class="icono" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#icono-engranaje"></use></svg>';

export function llenarCategorias(selector, { categorias, caracteres }) {
  selector.innerHTML =
    `<option value="todas">Todas las categorías (${caracteres.length})</option>` +
    categorias
      .map((c) => {
        const n = caracteres.filter((d) => d.categoria === c.id).length;
        return `<option value="${escapar(c.id)}">${escapar(c.nombre)} (${n})</option>`;
      })
      .join("");
}

// Cada apertura vuelve a leer la selección vigente. Escape y Atrás descartan el borrador.
export function conectarOpciones(raiz, id, preparar, confirmar) {
  const dlg = raiz.querySelector("#" + id);
  const abrir = raiz.querySelector(`[aria-controls="${id}"]`);
  const cerrar = () => dlg.close();
  abrir.addEventListener("click", () => {
    preparar();
    dlg.showModal();
    dlg.querySelector(".campos").scrollTop = 0;
  });
  dlg.querySelector(".cerrar").addEventListener("click", cerrar);
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) cerrar();
  });
  dlg.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    cerrar();
    confirmar();
  });
  return () => {
    if (dlg.open) cerrar();
  };
}

function cabecera(id, titulo) {
  return `<header><h2 id="${id}">${titulo}</h2><button class="cerrar" type="button" aria-label="Cerrar sin aplicar" title="Cerrar sin aplicar">✕</button></header>`;
}

export function htmlFiltros() {
  return `<div class="tools">
    <input id="q" type="search" placeholder="Buscar 好, hǎo, bueno…" autocomplete="off" aria-label="Buscar carácter">
    <button id="abrir-filtros" class="configurar" type="button" aria-haspopup="dialog" aria-controls="filtros" title="Filtros" aria-label="Filtros">${engranaje} Filtros <span hidden></span></button>
  </div>
  <dialog class="ajustes-practica" id="filtros" aria-labelledby="titulo-filtros">
    <form>
      ${cabecera("titulo-filtros", "Filtros del apunte")}
      <div class="campos">
        <label>Tema<select id="tema-apunte"></select></label>
        <fieldset><legend>Nivel de frescura</legend>
          <div class="eleccion" id="lvfilter">
            <label><input type="radio" name="nivel" data-lv="todos" value="todos" checked>Todos</label>
            <label><input type="radio" name="nivel" data-lv="12" value="12">1–2 · Flojos</label>
            <label><input type="radio" name="nivel" data-lv="34" value="34">3–4</label>
            <label><input type="radio" name="nivel" data-lv="5" value="5">5 · Frescos</label>
          </div>
        </fieldset>
        <label class="toggle"><input type="checkbox" id="repaso">Ocultar el pinyin y el significado</label>
      </div>
      <footer><button id="limpiar" class="ghost" type="reset">↺ Limpiar</button>
        <button class="primary" id="aplicar-filtros" type="submit">Ver resultados</button></footer>
    </form>
  </dialog>`;
}

export function htmlOpcionesJuego() {
  return `<div class="barra-juego">
    <div id="g-stats" class="g-stats"></div>
    <button id="g-sum" class="configurar" type="button" aria-haspopup="dialog" aria-controls="g-opts" aria-label="Opciones de práctica" title="Opciones de práctica">${engranaje} Opciones</button>
  </div>
  <dialog class="ajustes-practica" id="g-opts" aria-labelledby="titulo-juego">
    <form>
      ${cabecera("titulo-juego", "Opciones de práctica")}
      <div class="campos">
        <p id="g-sum-txt"></p>
        <fieldset><legend>Modo</legend>
          <div class="eleccion" id="g-modes">
            <label><input type="radio" name="modo" value="mc" data-mode="mc" checked>Opción múltiple</label>
            <label><input type="radio" name="modo" value="fc" data-mode="fc">Tarjetas</label>
          </div>
        </fieldset>
        <label>Tema<select id="g-cat"></select></label>
        <label>Duración<select id="g-longitud">
          <option value="5">Ronda de 5</option>
          <option value="10" selected>Ronda de 10</option>
          <option value="15">Ronda de 15</option>
          <option value="20">Ronda de 20</option>
          <option value="0">Libre</option>
        </select></label>
        <fieldset id="g-qtype"><legend>Preguntas</legend>
          <div class="eleccion">
            <label><input type="radio" name="tipo" value="mixto" data-q="mixto" checked>Mixtas</label>
            <label><input type="radio" name="tipo" value="dibujo" data-q="dibujo">Por dibujo</label>
            <label><input type="radio" name="tipo" value="caracter" data-q="caracter">Por carácter</label>
            <label><input type="radio" name="tipo" value="audio" data-q="audio">Por audio</label>
          </div>
        </fieldset>
      </div>
      <footer><button type="submit" class="primary" id="aplicar-juego">Continuar</button></footer>
    </form>
  </dialog>`;
}
