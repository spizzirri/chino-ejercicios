// Registro de funcionalidades. El menú lee esto; el núcleo no importa ninguna feature.
const funcionalidades = [];

export function registrar(funcionalidad) {
  if (!funcionalidad || !funcionalidad.id)
    throw new Error("La funcionalidad necesita id");
  if (funcionalidades.some((f) => f.id === funcionalidad.id))
    throw new Error("Funcionalidad repetida: " + funcionalidad.id);
  funcionalidades.push(funcionalidad);
}

export function listar() {
  return funcionalidades.slice();
}

export function enMenu() {
  return funcionalidades.filter((f) => f.enMenu);
}

// La primera que reconozca el path gana. El menú conviene registrarlo primero.
export function resolver(path) {
  for (const f of funcionalidades) {
    const params = f.coincidir(path);
    if (params) return { funcionalidad: f, params };
  }
  return null;
}
