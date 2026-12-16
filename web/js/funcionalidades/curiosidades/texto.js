// Texto de una píldora: fecha, párrafos con marcas simples y fuentes con link.
const MESES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

export function esUrlHttp(valor) {
  if (typeof valor !== "string") return false;
  const texto = valor.trim();
  if (!texto || texto.length > 2000) return false;
  let url;
  try {
    url = new URL(texto);
  } catch {
    return false;
  }
  return url.protocol === "http:" || url.protocol === "https:";
}

export function formatearFecha(iso) {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
  if (!partes) return String(iso || "");
  const mes = MESES[Number(partes[2]) - 1];
  if (!mes) return String(iso);
  return Number(partes[3]) + " de " + mes + " de " + partes[1];
}

export function partesDe(linea) {
  const partes = [];
  let texto = "";
  let i = 0;
  const soltar = () => {
    if (texto) partes.push({ tipo: "texto", texto });
    texto = "";
  };
  while (i < linea.length) {
    if (linea.startsWith("**", i)) {
      const fin = linea.indexOf("**", i + 2);
      if (fin !== -1) {
        soltar();
        partes.push({ tipo: "fuerte", texto: linea.slice(i + 2, fin) });
        i = fin + 2;
        continue;
      }
    }
    if (linea[i] === "*") {
      const fin = linea.indexOf("*", i + 1);
      if (fin > i + 1) {
        soltar();
        partes.push({ tipo: "enfasis", texto: linea.slice(i + 1, fin) });
        i = fin + 1;
        continue;
      }
    }
    texto += linea[i];
    i += 1;
  }
  soltar();
  return partes;
}

export function bloquesDe(cuerpo) {
  const texto = String(cuerpo ?? "")
    .replace(/\r\n/g, "\n")
    .trim();
  if (!texto) return [];
  return texto.split(/\n{2,}/).map((bloque) => {
    const lineas = bloque.split("\n");
    if (lineas.every((linea) => /^\s*[-*]\s+\S/.test(linea))) {
      return {
        tipo: "lista",
        items: lineas.map((linea) =>
          partesDe(linea.replace(/^\s*[-*]\s+/, "")),
        ),
      };
    }
    return { tipo: "parrafo", lineas: lineas.map(partesDe) };
  });
}

export function vistaDeFuente(fuente) {
  if (typeof fuente === "string") {
    const texto = fuente.trim();
    if (!texto) return null;
    return { texto, href: esUrlHttp(texto) ? texto.trim() : null };
  }
  if (!fuente || typeof fuente !== "object" || Array.isArray(fuente))
    return null;
  const titulo = typeof fuente.titulo === "string" ? fuente.titulo.trim() : "";
  const href = esUrlHttp(fuente.url) ? fuente.url.trim() : null;
  const texto = titulo || (href ? fuente.url.trim() : "");
  if (!texto) return null;
  return { texto, href };
}
