// Grilla de categorías reales (las que trae la API). Un icono propio por id conocido;
// si D1 suma una categoría, cae al icono genérico sin romper la pantalla.
import {
  icono,
  iconoDeCategoria,
  estiloDeCategoria,
  montarSprite,
} from "/js/nucleo/iconos.js";
import { crearMascota } from "/js/nucleo/mascota.js";
import { htmlModos } from "/js/funcionalidades/caracteres/modos.js";

export function montarCategorias(contenedor, { datos }) {
  montarSprite(contenedor.ownerDocument || document);
  const raiz = document.createElement("section");
  raiz.className = "practicar";
  const categorias = datos?.categorias || [];
  const caracteres = datos?.caracteres || [];
  raiz.innerHTML =
    htmlModos("temas") +
    `<header class="practicar-cab">
      <h2>Practicar caracteres</h2>
      <p class="muted">Elegí un tema. El carácter grande es el que representa a la categoría.</p>
    </header>`;
  if (!categorias.length) {
    const vacio = document.createElement("p");
    vacio.className = "vacio";
    vacio.textContent = "Todavía no hay categorías cargadas.";
    raiz.append(vacio);
    contenedor.replaceChildren(raiz);
    return () => {};
  }
  const grilla = document.createElement("div");
  grilla.className = "cat-grilla";
  for (const c of categorias) {
    const est = estiloDeCategoria(c.id);
    const n = caracteres.filter((d) => d.categoria === c.id).length;
    const tarjeta = document.createElement("a");
    tarjeta.className = "cat-card";
    tarjeta.href = "#/caracteres/aprender?cat=" + encodeURIComponent(c.id);
    tarjeta.style.setProperty("--fondo", est.fondo);
    tarjeta.style.setProperty("--tinta-cat", est.tinta);
    tarjeta.setAttribute(
      "aria-label",
      c.nombre + (c.zh ? ", " + c.zh : "") + ", " + n + " caracteres",
    );
    const nombre = document.createElement("span");
    nombre.className = "cat-nombre";
    nombre.textContent = c.nombre;
    const zh = document.createElement("span");
    zh.className = "cat-zh";
    zh.lang = "zh-CN";
    zh.textContent = c.zh || "";
    const dibujo = icono(iconoDeCategoria(c.id));
    dibujo.classList.add("cat-icono");
    const cuenta = document.createElement("span");
    cuenta.className = "cat-cuenta";
    cuenta.textContent = n + (n === 1 ? " carácter" : " caracteres");
    tarjeta.append(nombre, zh, dibujo, cuenta);
    grilla.append(tarjeta);
  }
  const links = document.createElement("p");
  links.className = "practicar-links";
  const apunte = document.createElement("a");
  apunte.href = "#/caracteres/apunte";
  apunte.textContent = "Ver el apunte completo";
  links.append(apunte);
  const mascota = crearMascota({
    animo: "quieto",
    mensaje: "¡加油!\nSeguí así",
  });
  raiz.append(grilla, links, mascota.elemento);
  contenedor.replaceChildren(raiz);
  return () => {};
}
