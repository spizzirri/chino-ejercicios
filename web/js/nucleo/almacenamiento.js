// Fachada de localStorage: prefijo, versión en la clave, y try/catch para que un modo privado no tire la pantalla.
export function crearAlmacen(prefijo) {
  const clave = (nombre) => prefijo + nombre;
  return {
    leer(nombre, defecto) {
      try {
        const crudo = localStorage.getItem(clave(nombre));
        if (crudo == null) return defecto;
        return JSON.parse(crudo);
      } catch {
        return defecto;
      }
    },
    guardar(nombre, valor) {
      try {
        localStorage.setItem(clave(nombre), JSON.stringify(valor));
        return true;
      } catch {
        return false;
      }
    },
    borrar(nombre) {
      try {
        localStorage.removeItem(clave(nombre));
      } catch {
        /* modo privado */
      }
    },
  };
}
