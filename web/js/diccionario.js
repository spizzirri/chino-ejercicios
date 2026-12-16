// Diccionario acumulado (unidades 1..N) para las palabras tocables. La fuente es la teoría de cada unidad
// (/unidades/:n, la misma que ya guarda el service worker para leer offline); app.js la registra con usarProveedor().
import { construirDic } from "/js/palabras.js";

let proveedor = async () => null;
const memo = new Map();
export function usarProveedor(fn) {
  proveedor = fn;
  memo.clear();
}

export function diccionarioHasta(n) {
  if (memo.has(n)) return memo.get(n);
  const p = (async () => {
    const unidades = await Promise.all(
      Array.from({ length: n }, (_, i) =>
        Promise.resolve(proveedor(i + 1)).catch(() => null),
      ),
    );
    const vocab = unidades.flatMap((t) => (t && t.vocabulario) || []);
    if (unidades.some((t) => !t)) memo.delete(n); // faltó alguna unidad (sin red y sin caché): se reintenta la próxima vez
    return construirDic(vocab);
  })();
  memo.set(n, p);
  return p;
}
