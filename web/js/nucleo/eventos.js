// Observer con EventTarget nativo. Quien responde no conoce a quien anota el progreso, pita o reproduce el audio.
export function crearBus() {
  return new EventTarget();
}

export function emitir(bus, nombre, detalle) {
  const ev = new CustomEvent(nombre, { detail: detalle });
  bus.dispatchEvent(ev);
  return ev;
}
