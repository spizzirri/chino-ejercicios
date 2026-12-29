// Estados del mapa. No toca localStorage: la vista le pasa el progreso que ya existe.
//
// Desbloqueo:
// - Una unidad está abierta si `abierta(unidad)` lo dice. Hoy eso es `unidadDesbloqueada`:
//   la 1 siempre, y la N solo cuando 1..N-1 están aprobadas (examen de unidad o integrador).
// - Dentro de una unidad abierta las lecciones se abren de a una. La primera está disponible;
//   la siguiente se abre al completar la anterior. Si la unidad ya tenía un hueco, solo ese
//   hueco (el primero sin completar) queda jugable: las de más adelante siguen cerradas.
// - Si `leccionesLibres(unidad)` es verdadero (la unidad quedó validada por un integrador),
//   todas las lecciones de esa unidad se pueden jugar aunque no estén completadas.
//   La unidad siguiente, si está abierta, sigue abriendo de a una.
// - Una lección ya completada sigue jugable, aunque esté después de un hueco o en una unidad
//   que hoy figure cerrada. Completar no se pierde.
// - El próximo paso recorre las unidades en orden y saltea las validadas: esas lecciones
//   siguen jugables, pero no llevan el marcador. En la unidad en curso el orden es:
//   primera lección pendiente, examen de la unidad, integrador si esa unidad lo tiene,
//   y recién después la unidad siguiente. El integrador no existe en todas: hoy está
//   en 2, 4, 6, 8, 10, 12, 14 y 15.
// - Bloqueada por "unidad": la unidad está cerrada. Por "leccion": falta la anterior.
//
// Estrellas, solo en lecciones completadas. No se guardan: salen de aciertos/intentos.
// 3 si el porcentaje es >= 90, 2 si es >= 70, 1 si es menor o si no hay intentos registrados.

export function estrellasPorAciertos(aciertos, intentos) {
  const buenos = Number(aciertos) || 0;
  const total = Number(intentos) || 0;
  if (total <= 0) return 1;
  const pct = buenos / total;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  return 1;
}

function clampEstrellas(n) {
  const x = Math.round(Number(n) || 1);
  return Math.min(3, Math.max(1, x));
}

function unidadesOrdenadas(unidades) {
  return [...(unidades || [])].sort((a, b) => a.unidad - b.unidad);
}

function leccionesOrdenadas(unidad) {
  return [...(unidad.lecciones || [])].sort((a, b) => a.numero - b.numero);
}

function unidadValidada(consultar, unidad) {
  return (
    typeof consultar.leccionesLibres === "function" &&
    !!consultar.leccionesLibres(unidad)
  );
}

function examenDeUnidadAprobado(consultar, unidad) {
  return (
    typeof consultar.examenUnidadAprobado === "function" &&
    !!consultar.examenUnidadAprobado(unidad)
  );
}

function integradorDe(consultar, unidad) {
  if (typeof consultar.integradorDe !== "function") return null;
  return consultar.integradorDe(unidad) || null;
}

function pasoFin(mensaje) {
  return { tipo: "fin", mensaje };
}

// Próximo paso del recorrido. No marca lecciones salteadas de unidades validadas.
export function proximoPaso(unidades, consultar) {
  const lista = unidadesOrdenadas(unidades);
  if (!lista.length) {
    return pasoFin("Cuando se abra el camino, arrancamos por acá.");
  }
  for (const u of lista) {
    if (unidadValidada(consultar, u.unidad)) continue;
    if (!consultar.abierta(u.unidad)) {
      return pasoFin("Cuando se abra el camino, arrancamos por acá.");
    }
    const pendiente = leccionesOrdenadas(u).find(
      (lec) => !consultar.completada(u.unidad, lec),
    );
    if (pendiente) {
      return {
        tipo: "nodo",
        unidad: u.unidad,
        leccion: pendiente.numero,
        mensaje: "¡Dale, esta es la tuya!",
      };
    }
    if (!examenDeUnidadAprobado(consultar, u.unidad)) {
      return {
        tipo: "examen",
        unidad: u.unidad,
        mensaje: "Aprobá el examen y seguimos.",
      };
    }
    const integrador = integradorDe(consultar, u.unidad);
    if (integrador && !integrador.aprobado) {
      return {
        tipo: "integrador",
        unidad: u.unidad,
        k: integrador.k,
        mensaje: "Aprobá el integrador y seguimos.",
      };
    }
  }
  return pasoFin("¡Llegaste al final del camino!");
}

export function armarNodos(unidades, consultar) {
  const nodos = [];
  const lista = unidadesOrdenadas(unidades);
  for (const u of lista) {
    const lecciones = leccionesOrdenadas(u);
    const abierta = !!consultar.abierta(u.unidad);
    const libres = unidadValidada(consultar, u.unidad);
    // Se cierra al encontrar la primera lección sin completar: las de después esperan.
    // Con lecciones libres (integrador) no se cierra: todas quedan jugables.
    let sigueCerrada = false;
    for (const lec of lecciones) {
      const completa = !!consultar.completada(u.unidad, lec);
      let estado;
      let motivo = "";
      if (completa) estado = "completado";
      else if (!abierta) {
        estado = "bloqueado";
        motivo = "unidad";
      } else if (sigueCerrada) {
        estado = "bloqueado";
        motivo = "leccion";
      } else {
        estado = "disponible";
        if (!libres) sigueCerrada = true;
      }
      nodos.push({
        unidad: u.unidad,
        numero: lec.numero,
        titulo: lec.titulo || "Lección " + lec.numero,
        estado,
        motivo,
        estrellas:
          estado === "completado"
            ? clampEstrellas(consultar.estrellas(u.unidad, lec))
            : 0,
      });
    }
  }
  const paso = proximoPaso(lista, consultar);
  if (paso.tipo === "nodo") {
    const actual = nodos.find(
      (n) => n.unidad === paso.unidad && n.numero === paso.leccion,
    );
    if (actual && actual.estado === "disponible") actual.estado = "actual";
  }
  return nodos;
}

// El orden se verifica hasta la primera jugable. Puede haber varias unidades abiertas.
export function esCoherente(nodos) {
  const actuales = nodos.filter((n) => n.estado === "actual").length;
  if (actuales > 1) return false;
  const primeroJugable = nodos.findIndex(
    (n) => n.estado === "actual" || n.estado === "disponible",
  );
  if (primeroJugable < 0) return true;
  return nodos.slice(0, primeroJugable).every((n) => n.estado !== "bloqueado");
}

// Dónde se sienta el panda. El paso sale de `proximoPaso`: lección, examen,
// integrador o el final del camino.
export function dondeVaElPanda(paso) {
  if (!paso || paso.tipo === "fin") {
    return pasoFin(
      paso?.mensaje || "Cuando se abra el camino, arrancamos por acá.",
    );
  }
  if (paso.tipo === "nodo") {
    return {
      tipo: "nodo",
      unidad: paso.unidad,
      leccion: paso.leccion,
      mensaje: paso.mensaje,
    };
  }
  if (paso.tipo === "examen") {
    return {
      tipo: "examen",
      unidad: paso.unidad,
      mensaje: paso.mensaje,
    };
  }
  return {
    tipo: "integrador",
    unidad: paso.unidad,
    k: paso.k,
    mensaje: paso.mensaje,
  };
}
