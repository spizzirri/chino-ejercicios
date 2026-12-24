// Repositorio de caracteres contra la API. La UI no sabe si vienen de D1.
import { API_BASE } from "/config.js";

function adaptar(data) {
  return {
    categorias: (data.categorias || []).map((c) => ({
      id: c.id,
      zh: c.zh,
      nombre: c.nombre,
      icono: c.icono || "",
      desc: c.descripcion || c.nombre,
    })),
    caracteres: (data.caracteres || []).map((c) => ({
      hanzi: c.hanzi,
      pinyin: c.pinyin,
      categoria: c.categoria,
      significado: c.significado,
      uso: c.uso || "",
      radicales: c.radicales || [],
      mnemotecnia: c.mnemotecnia || "",
      ejemplo: c.ejemplo || ["", "", ""],
      ejemplos: c.ejemplos || [],
    })),
  };
}

export function crearRepositorio({ fetchImpl = fetch, base = API_BASE } = {}) {
  let memoria = null;
  const dibujos = new Map();
  return {
    async listar() {
      if (memoria) return memoria;
      const res = await fetchImpl(base + "/caracteres", {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (data.offline && !(data.caracteres || []).length)
        throw new Error("sin datos");
      memoria = adaptar(data);
      return memoria;
    },
    async ilustracion(hanzi) {
      if (dibujos.has(hanzi)) return dibujos.get(hanzi);
      try {
        const res = await fetchImpl(
          base + "/caracteres/" + encodeURIComponent(hanzi) + "/ilustracion",
          // Validar el ETag al abrir cada sesión. La pista puede cambiar sin cambiar de URL.
          { cache: "no-cache" },
        );
        if (!res.ok) return "";
        const svg = (await res.text()).trim();
        if (!/^<svg(?:\s|\/?>)/i.test(svg) || !/(?:<\/svg>|\/>)$/i.test(svg))
          return "";
        dibujos.set(hanzi, svg);
        return svg;
      } catch {
        // Un fallo transitorio no debe quedar en memoria para el resto de la sesión.
        return "";
      }
    },
  };
}

// Para la pista visual: el dibujo sin los trazos del carácter.
export function svgVisible(svg, ocultarTrazos) {
  if (!svg) return "";
  if (!ocultarTrazos) return svg;
  return svg
    .replace(/<g class="trazos">[\s\S]*?<\/g>/, "")
    .replace(/aria-label="[^"]*"/, 'aria-label="Pista visual"');
}
