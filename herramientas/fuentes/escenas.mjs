import { temas } from "./escenas/dibujo.mjs";
import { cualidades } from "./escenas/cualidades.mjs";
import { lugares } from "./escenas/lugares.mjs";
import { frases } from "./escenas/frases.mjs";
import { naturaleza } from "./escenas/naturaleza.mjs";
import { tiempo } from "./escenas/tiempo.mjs";
import { personas } from "./escenas/personas.mjs";
import { acciones } from "./escenas/acciones.mjs";
import { habilidades } from "./escenas/habilidades.mjs";
import { detalles } from "./escenas/detalles.mjs";
// Cada escena especifica el objeto que sostiene cada parte, en el orden de lectura.
export function prepararEscenas({
  CHAR_ILLUSTRATIONS: catalogo,
  HSK_CARACTERES: lista,
}) {
  const fichas = new Map(lista.map((f) => [f.h, f]));
  function escena(h, mnemo, art, tema = "papel") {
    const base = catalogo[h];
    if (!base) return;
    base.art = art;
    base.bg = temas[tema];
    base.defs = "";
    fichas.get(h).mnemo = mnemo;
  }
  function sumar(h, mnemo, art, debajo = "") {
    const base = catalogo[h];
    if (!base) return;
    // No imprimir la solución en la hoja del alumno ni siquiera en miniatura.
    const fondo = h === "字" ? base.art.replace(">字<", ">···<") : base.art;
    base.art = debajo + fondo + art;
    fichas.get(h).mnemo = mnemo;
  }
  const pinceles = { escena, sumar };
  cualidades(pinceles);
  lugares(pinceles);
  frases(pinceles);
  naturaleza(pinceles);
  tiempo(pinceles);
  personas(pinceles);
  acciones(pinceles);
  habilidades(pinceles);
  detalles(pinceles);
}
