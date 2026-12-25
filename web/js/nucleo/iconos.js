// Sprite propio: un <symbol> por icono y <use> para pintarlo. Nada de CDN.
// Los de navegación usan currentColor; los hitos y las categorías van en colores planos.

const CAJA = "0 0 64 64";

export const SPRITE = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <symbol id="icono-mapa" viewBox="${CAJA}"><path fill="currentColor" d="M8 14 22 8l16 6 18-6v36l-18 8-16-6-18 6Z"/><path fill="none" stroke="#fff" stroke-width="2" d="M22 8v38M38 14v38"/></symbol>
  <symbol id="icono-practicar" viewBox="${CAJA}"><rect x="10" y="8" width="44" height="48" rx="8" fill="currentColor"/><text x="32" y="44" text-anchor="middle" font-size="28" font-family="serif" fill="#fff">汉</text></symbol>
  <symbol id="icono-estrella" viewBox="${CAJA}"><path fill="currentColor" d="m32 6 7.2 16.2L57 24.6 42.2 36.2 46.6 54 32 44.8 17.4 54l4.4-17.8L7 24.6l17.8-2.4Z"/></symbol>
  <symbol id="icono-candado" viewBox="${CAJA}"><rect x="14" y="28" width="36" height="26" rx="6" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="6" d="M22 28v-6a10 10 0 0 1 20 0v6"/><circle cx="32" cy="40" r="3" fill="#fff"/></symbol>
  <symbol id="icono-categoria" viewBox="${CAJA}"><rect x="8" y="8" width="20" height="20" rx="5" fill="currentColor"/><rect x="36" y="8" width="20" height="20" rx="5" fill="currentColor" opacity=".7"/><rect x="8" y="36" width="20" height="20" rx="5" fill="currentColor" opacity=".7"/><rect x="36" y="36" width="20" height="20" rx="5" fill="currentColor"/></symbol>
  <symbol id="icono-familia" viewBox="${CAJA}"><path fill="#D7263D" d="M8 30 32 10l24 20v2H8Z"/><rect x="14" y="30" width="36" height="24" rx="3" fill="#F6C98B"/><rect x="28" y="38" width="8" height="16" fill="#C4843C"/><path fill="#D7263D" d="M32 28c-3-5-9-4-9 1 0 4 9 9 9 9s9-5 9-9c0-5-6-6-9-1Z"/></symbol>
  <symbol id="icono-pregunta" viewBox="${CAJA}"><circle cx="32" cy="32" r="24" fill="#E7F0FF"/><circle cx="32" cy="32" r="24" fill="none" stroke="#1D4E89" stroke-width="3"/><text x="32" y="42" text-anchor="middle" font-size="32" font-weight="700" fill="#1D4E89">?</text></symbol>
  <symbol id="icono-correr" viewBox="${CAJA}"><circle cx="40" cy="12" r="6" fill="#1F8A70"/><path fill="#1F8A70" d="M22 28c6-2 12-2 16 2l8 6-6 4-6-4-4 8 10 4-3 6-14-6c-4-8-6-14-1-20Z"/><path stroke="#1F8A70" stroke-width="4" stroke-linecap="round" d="M18 46 8 58M36 40l10 8"/></symbol>
  <symbol id="icono-arcoiris" viewBox="${CAJA}"><path fill="none" stroke="#D7263D" stroke-width="5" stroke-linecap="round" d="M10 42a22 22 0 0 1 44 0"/><path fill="none" stroke="#E6B325" stroke-width="5" stroke-linecap="round" d="M16 42a16 16 0 0 1 32 0"/><path fill="none" stroke="#1F8A70" stroke-width="5" stroke-linecap="round" d="M22 42a10 10 0 0 1 20 0"/></symbol>
  <symbol id="icono-puzzle" viewBox="${CAJA}"><path fill="#6C3B9A" d="M14 18h14v-4a6 6 0 1 1 12 0v4h10v16h6a6 6 0 1 1 0 12h-6v8H14V18Z"/></symbol>
  <symbol id="icono-abaco" viewBox="${CAJA}"><rect x="8" y="10" width="48" height="44" rx="6" fill="#C4843C"/><rect x="14" y="16" width="36" height="32" rx="3" fill="#F8E7B0"/><path stroke="#8A5A20" stroke-width="2" d="M22 16v32M32 16v32M42 16v32"/><circle cx="22" cy="24" r="4" fill="#D7263D"/><circle cx="32" cy="22" r="4" fill="#1F8A70"/><circle cx="42" cy="26" r="4" fill="#D7263D"/><circle cx="22" cy="40" r="4" fill="#1F8A70"/><circle cx="32" cy="38" r="4" fill="#D7263D"/><circle cx="42" cy="40" r="4" fill="#E6B325"/></symbol>
  <symbol id="icono-edificio" viewBox="${CAJA}"><rect x="10" y="22" width="44" height="32" rx="2" fill="#F4EFE6" stroke="#1F8A70" stroke-width="3"/><path fill="#1F8A70" d="M8 24 32 8l24 16Z"/><rect x="18" y="32" width="8" height="8" fill="#7EC8E3"/><rect x="38" y="32" width="8" height="8" fill="#7EC8E3"/><rect x="28" y="40" width="8" height="14" fill="#C4843C"/></symbol>
  <symbol id="icono-remera" viewBox="${CAJA}"><path fill="#E7F0FF" stroke="#1D4E89" stroke-width="3" d="M22 14 32 20 42 14l12 8-6 8-6-4v24H22V26l-6 4-6-8Z"/></symbol>
  <symbol id="icono-arroz" viewBox="${CAJA}"><path fill="#F6C98B" stroke="#C4843C" stroke-width="3" d="M12 30h40l-6 20a12 12 0 0 1-28 0Z"/><ellipse cx="32" cy="30" rx="18" ry="6" fill="#fff" stroke="#C4843C" stroke-width="3"/><path stroke="#8A5A20" stroke-width="3" stroke-linecap="round" d="M40 12 50 28M46 12 56 28"/></symbol>
  <symbol id="icono-sol" viewBox="${CAJA}"><circle cx="32" cy="34" r="14" fill="#E6B325"/><path stroke="#E6B325" stroke-width="4" stroke-linecap="round" d="M32 8v6M32 52v6M10 34H16M48 34h6M16 18l4 4M44 44l4 4M48 18l-4 4M20 44l-4 4"/><path stroke="#1F1A17" stroke-width="2" stroke-linecap="round" d="M26 34h.1M38 34h.1M27 40q5 4 10 0"/></symbol>
  <symbol id="icono-globo" viewBox="${CAJA}"><path fill="#F3E8FF" stroke="#6C3B9A" stroke-width="3" d="M10 12h44v28H28L16 52V40h-6Z"/><path stroke="#6C3B9A" stroke-width="3" stroke-linecap="round" d="M20 22h24M20 30h16"/></symbol>
  <symbol id="icono-pagoda" viewBox="${CAJA}"><path fill="#D7263D" d="M18 14h28l-4 8H22Z"/><path fill="#D7263D" d="M12 24h40l-5 10H17Z"/><path fill="#D7263D" d="M6 38h52l-6 10H12Z"/><rect x="26" y="48" width="12" height="12" fill="#F6C98B"/><rect x="30" y="52" width="4" height="8" fill="#5C3A1E"/></symbol>
  <symbol id="icono-muralla" viewBox="${CAJA}"><path fill="#C4A574" d="M6 28h8v-8h8v8h8v-8h8v8h8v-8h8v8h6v22H6Z"/><rect x="24" y="18" width="16" height="14" fill="#A68455"/><rect x="28" y="22" width="4" height="6" fill="#5C3A1E"/><rect x="36" y="22" width="4" height="6" fill="#5C3A1E"/></symbol>
  <symbol id="icono-templo" viewBox="${CAJA}"><path fill="#E6B325" d="M6 28 32 8l26 20Z"/><rect x="14" y="28" width="36" height="24" fill="#F4EFE6"/><rect x="28" y="36" width="8" height="16" fill="#D7263D"/><rect x="18" y="34" width="6" height="8" fill="#7EC8E3"/><rect x="40" y="34" width="6" height="8" fill="#7EC8E3"/></symbol>
  <symbol id="icono-rio" viewBox="${CAJA}"><path fill="#B7D98A" d="M0 20h64v36H0Z"/><path fill="none" stroke="#7EC8E3" stroke-width="8" stroke-linecap="round" d="M0 40c12-10 20 8 32 0s20 8 32 0"/><circle cx="16" cy="28" r="4" fill="#1F8A70"/></symbol>
  <symbol id="icono-puente" viewBox="${CAJA}"><path fill="#7EC8E3" d="M0 40h64v16H0Z"/><path fill="none" stroke="#C4843C" stroke-width="6" d="M8 40c8-16 16-16 24 0s16 16 24 0"/><path stroke="#5C3A1E" stroke-width="3" d="M20 28v8M32 22v10M44 28v8"/></symbol>
  <symbol id="icono-guerreros" viewBox="${CAJA}"><rect x="22" y="8" width="20" height="10" rx="2" fill="#5C3A1E"/><circle cx="32" cy="24" r="8" fill="#E0B090"/><path fill="#C46A3A" d="M16 36h32l-4 22H20Z"/><rect x="28" y="40" width="8" height="10" fill="#E6B325"/></symbol>
  <symbol id="icono-montana" viewBox="${CAJA}"><path fill="#8FBF7A" d="M4 54 24 18l12 16 8-10 16 30Z"/><path fill="#fff" d="M24 18 28 26 20 26Z"/><circle cx="46" cy="16" r="6" fill="#E6B325"/></symbol>
  <symbol id="icono-ciudad" viewBox="${CAJA}"><rect x="8" y="28" width="12" height="26" fill="#5C6B73"/><rect x="22" y="16" width="14" height="38" fill="#3E4C54"/><rect x="38" y="24" width="16" height="30" fill="#5C6B73"/><circle cx="29" cy="14" r="5" fill="#D7263D"/><path fill="#7EC8E3" d="M0 52h64v6H0Z"/></symbol>
  <symbol id="icono-aeropuerto" viewBox="${CAJA}"><path fill="#D7263D" d="M8 36 58 28 36 34 28 52l-6-4 6-12Z"/><path fill="#5C6B73" d="M6 46h52v8H6Z"/><rect x="28" y="46" width="4" height="8" fill="#E6B325"/></symbol>
  <symbol id="icono-casa" viewBox="${CAJA}"><rect x="8" y="26" width="48" height="28" fill="#F4EFE6" stroke="#C4843C" stroke-width="3"/><path fill="#5C3A1E" d="M6 28 32 10l26 18Z"/><rect x="18" y="34" width="10" height="10" fill="#7EC8E3"/><rect x="36" y="34" width="10" height="10" fill="#7EC8E3"/><rect x="28" y="40" width="8" height="14" fill="#D7263D"/></symbol>
  <symbol id="icono-temas" viewBox="${CAJA}"><rect x="8" y="8" width="20" height="20" rx="6" fill="currentColor"/><rect x="36" y="8" width="20" height="20" rx="6" fill="currentColor" opacity=".55"/><rect x="8" y="36" width="20" height="20" rx="6" fill="currentColor" opacity=".55"/><rect x="36" y="36" width="20" height="20" rx="6" fill="currentColor"/></symbol>
  <symbol id="icono-apunte" viewBox="${CAJA}"><path fill="currentColor" fill-rule="evenodd" d="M8 14c7-4 13-1 16 1 3 2 5 2 8 2s5 0 8-2c3-2 9-5 16-1v36c-7-4-13-1-16 1-3 2-5 2-8 2s-5 0-8-2c-3-2-9-5-16-1V14zm22 6h4v30h-4V20z"/></symbol>
  <symbol id="icono-aprender" viewBox="${CAJA}"><path fill="currentColor" d="M40 6 58 24l-6 4-16-16z"/><path fill="currentColor" d="m34 16-18 22c-5 6-8 14-5 18 5 2 12-1 18-6l20-18z"/><path fill="currentColor" d="M10 54c3 5 10 6 14 3-3-5-8-7-14-3z"/></symbol>
  <symbol id="icono-engranaje" viewBox="${CAJA}"><path fill="currentColor" fill-rule="evenodd" d="M26 8h12l2 6 6 2 5-4 8 8-4 5 2 6 6 2v12l-6 2-2 6 4 5-8 8-5-4-6 2-2 6H26l-2-6-6-2-5 4-8-8 4-5-2-6-6-2V26l6-2 2-6-4-5 8-8 5 4 6-2zm6 16a8 8 0 1 0 0 16 8 8 0 0 0 0-16z"/></symbol>
  <symbol id="icono-racha" viewBox="${CAJA}"><path fill="currentColor" d="M32 6c4 12-8 16-8 26a12 12 0 0 0 24 0c0-8-6-12-4-22-6 8-8 10-12-4z"/></symbol>
  <symbol id="icono-record" viewBox="${CAJA}"><path fill="currentColor" d="M18 8h28v10a14 14 0 0 1-28 0zm6 26h16v6H24zm-6 8h28v6H18zM8 10h8v8A12 12 0 0 1 8 10zm40 0h8a12 12 0 0 1-8 8z"/></symbol>
  <symbol id="icono-listo" viewBox="${CAJA}"><path fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M12 34 26 48 52 18"/></symbol>
  <symbol id="icono-videos" viewBox="${CAJA}"><rect x="8" y="14" width="48" height="36" rx="8" fill="currentColor"/><path fill="#E6B325" d="M26 22 46 32 26 42Z"/></symbol>
  <symbol id="icono-campana" viewBox="${CAJA}"><path fill="currentColor" d="M32 6a4 4 0 0 1 4 4v2c8 2 14 10 14 18v6l6 8H8l6-8v-6c0-8 6-16 14-18v-2a4 4 0 0 1 4-4z"/><path fill="currentColor" d="M26 46h12a6 6 0 0 1-12 0z"/></symbol>
  <symbol id="icono-curiosidades" viewBox="${CAJA}"><rect x="30" y="2" width="4" height="6" rx="1" fill="currentColor"/><rect x="22" y="8" width="20" height="6" rx="2" fill="currentColor"/><path fill="currentColor" d="M16 18h32c2 8 2 16 0 24H16c-2-8-2-16 0-24z"/><rect x="30" y="22" width="4" height="14" rx="1" fill="#E6B325"/><path fill="currentColor" d="M24 42h16l-3 6H27z"/><rect x="31" y="48" width="2" height="8" fill="currentColor"/><circle cx="32" cy="58" r="2.5" fill="#E6B325"/></symbol>
</svg>`;

const CATEGORIAS = {
  personas: { icono: "familia", fondo: "#FDECEC", tinta: "#9E1228" },
  pronombres: { icono: "pregunta", fondo: "#E7F0FF", tinta: "#1D4E89" },
  verbos: { icono: "correr", fondo: "#E5F6EE", tinta: "#146454" },
  adjetivos: { icono: "arcoiris", fondo: "#FFF4D6", tinta: "#8A5A00" },
  particulas: { icono: "puzzle", fondo: "#F3E8FF", tinta: "#5B2E86" },
  numeros: { icono: "abaco", fondo: "#FDECEC", tinta: "#9E1228" },
  lugares: { icono: "edificio", fondo: "#E5F6EE", tinta: "#146454" },
  objetos: { icono: "remera", fondo: "#FFF1E4", tinta: "#8A4B12" },
  comida: { icono: "arroz", fondo: "#FFF6E4", tinta: "#8A4B12" },
  naturaleza: { icono: "sol", fondo: "#E7F4FF", tinta: "#1D4E89" },
  expresiones: { icono: "globo", fondo: "#F3E8FF", tinta: "#5B2E86" },
};

const GENERICA = { icono: "categoria", fondo: "#F4EFE6", tinta: "#1F1A17" };

const SECCIONES = {
  unidades: "mapa",
  caracteres: "practicar",
  videos: "videos",
  curiosidades: "curiosidades",
};
export function iconoDeSeccion(id) {
  return SECCIONES[id] || "categoria";
}

export function iconoDeCategoria(id) {
  return (CATEGORIAS[id] || GENERICA).icono;
}

export function estiloDeCategoria(id) {
  const c = CATEGORIAS[id] || GENERICA;
  return { fondo: c.fondo, tinta: c.tinta };
}

export function categoriasConIcono() {
  return Object.keys(CATEGORIAS);
}

export function montarSprite(doc = document) {
  if (!doc?.body || doc.getElementById("iconos-sprite")) return;
  const holder = doc.createElement("div");
  holder.id = "iconos-sprite";
  holder.innerHTML = SPRITE;
  const svg = holder.querySelector("svg");
  if (svg) {
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
  }
  doc.body.prepend(holder);
}

export function icono(nombre) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "icono");
  svg.setAttribute("viewBox", CAJA);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", "#icono-" + nombre);
  svg.append(use);
  return svg;
}
