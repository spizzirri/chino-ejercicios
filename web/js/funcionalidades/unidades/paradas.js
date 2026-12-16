// Piel del recorrido: un lugar de China por unidad, para que el mapa se lea como un viaje.
// La cantidad de paradas la pone la API. Si aparece una unidad nueva, usa su título y un hito genérico.

const TEMAS = {
  1: { lugar: "Beijing", hito: "pagoda", zh: "北京" },
  2: { lugar: "La Gran Muralla", hito: "muralla", zh: "长城" },
  3: { lugar: "Ciudad Prohibida", hito: "templo", zh: "故宫" },
  4: { lugar: "Hutong", hito: "casa", zh: "胡同" },
  5: { lugar: "Templo del Cielo", hito: "templo", zh: "天坛" },
  6: { lugar: "Beihai", hito: "rio", zh: "北海" },
  7: { lugar: "Tianjin", hito: "puente", zh: "天津" },
  8: { lugar: "Xi'an", hito: "guerreros", zh: "西安" },
  9: { lugar: "Guilin", hito: "montana", zh: "桂林" },
  10: { lugar: "Chengdu", hito: "casa", zh: "成都" },
  11: { lugar: "Chongqing", hito: "ciudad", zh: "重庆" },
  12: { lugar: "Hangzhou", hito: "rio", zh: "杭州" },
  13: { lugar: "Suzhou", hito: "puente", zh: "苏州" },
  14: { lugar: "Shanghái", hito: "ciudad", zh: "上海" },
  15: { lugar: "Aeropuerto Daxing", hito: "aeropuerto", zh: "大兴" },
};

export function temaDe(unidad) {
  const n = Number(unidad?.unidad);
  const conocido = TEMAS[n] || {};
  const titulo = (unidad?.titulo_es || unidad?.titulo || "").replace(
    /^Unidad \d+ · /,
    "",
  );
  return {
    unidad: n,
    lugar: conocido.lugar || titulo || "Unidad " + n,
    hito: conocido.hito || "pagoda",
    zh: conocido.zh || "",
    tituloLibro: titulo,
    lecciones: [...(unidad?.lecciones || [])].sort(
      (a, b) => a.numero - b.numero,
    ),
  };
}

export function temasDe(unidades) {
  return [...(unidades || [])].sort((a, b) => a.unidad - b.unidad).map(temaDe);
}
