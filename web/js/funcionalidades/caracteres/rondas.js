import { elegirPonderado } from "/js/funcionalidades/caracteres/niveles.js";
import { mezclar } from "/js/funcionalidades/caracteres/texto.js";

const FORMATOS = ["significado", "dibujo", "pinyin", "audio"];

// Leemos cada nivel una sola vez para no consultar el almacenamiento en cada sorteo.
export function crearRonda(
  lista,
  cantidad,
  tipo,
  nivelDe,
  azar = Math.random,
  anterior = null,
) {
  if (cantidad === 0) return null; // Modo libre.
  const bolsa = [...new Map(lista.map((d) => [d.hanzi, d])).values()];
  const niveles = new Map(bolsa.map((d) => [d, nivelDe(d)]));
  const n = Math.min(cantidad, bolsa.length);
  const formatos = mezclar(
    Array.from({ length: n }, (_, i) => FORMATOS[i % FORMATOS.length]),
    azar,
  );
  return formatos.map((formato, i) => {
    const d = elegirPonderado(
      bolsa,
      (x) => niveles.get(x),
      i === 0 ? anterior : null,
      azar,
    );
    bolsa.splice(bolsa.indexOf(d), 1);
    return { d, formato: tipo === "mixto" ? formato : tipo };
  });
}

export function repasarErrores(errores, azar = Math.random) {
  return mezclar(errores, azar).map(({ d, formato }) => ({
    d,
    formato: formato === "significado" ? "pinyin" : "significado",
  }));
}

// Conservamos tonos y diéresis. Dos grafías de tā suenan igual.
export function lectura(d) {
  return d.pinyin.normalize("NFC").toLowerCase().replace(/\s+/g, "");
}
