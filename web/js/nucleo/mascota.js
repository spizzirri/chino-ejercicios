// Panda guía. No conoce a Unidades ni a Caracteres: quien la usa le pasa el ánimo,
// o la engancha al bus de "respuesta-registrada" que ya existe.

export const MENSAJES = {
  quieto: ["¡加油!\nSeguí así"],
  saluda: ["¡Dale, esta es la tuya!"],
  festeja: ["¡Bien ahí!", "¡Eso!", "¡Qué groso!"],
  consuela: [
    "Tranqui, la próxima sale",
    "Casi: no aflojes",
    "No pasa nada, seguí",
  ],
};

const PANDA = `<svg class="panda" viewBox="0 0 120 132" aria-hidden="true" focusable="false">
  <circle cx="28" cy="30" r="16" fill="#1a1a1a"/>
  <circle cx="92" cy="30" r="16" fill="#1a1a1a"/>
  <ellipse cx="60" cy="112" rx="30" ry="16" fill="#fff" stroke="#1a1a1a" stroke-width="3"/>
  <circle cx="60" cy="64" r="40" fill="#fff" stroke="#1a1a1a" stroke-width="3"/>
  <ellipse cx="42" cy="62" rx="14" ry="16" fill="#1a1a1a" transform="rotate(-18 42 62)"/>
  <ellipse cx="78" cy="62" rx="14" ry="16" fill="#1a1a1a" transform="rotate(18 78 62)"/>
  <circle class="ojo ojo-izq" cx="44" cy="64" r="5" fill="#fff"/>
  <circle class="ojo ojo-der" cx="76" cy="64" r="5" fill="#fff"/>
  <circle cx="45.2" cy="65" r="2.2" fill="#1a1a1a"/>
  <circle cx="77.2" cy="65" r="2.2" fill="#1a1a1a"/>
  <ellipse cx="60" cy="78" rx="5" ry="3.6" fill="#1a1a1a"/>
  <path class="boca boca-quieto" d="M50 84q10 10 20 0" fill="none" stroke="#1a1a1a" stroke-width="2.5" stroke-linecap="round"/>
  <path class="boca boca-saluda" d="M50 84q10 10 20 0" fill="none" stroke="#1a1a1a" stroke-width="2.5" stroke-linecap="round"/>
  <path class="boca boca-festeja" d="M48 82q12 16 24 0" fill="#1a1a1a"/>
  <path class="boca boca-consuela" d="M50 90q10-8 20 0" fill="none" stroke="#1a1a1a" stroke-width="2.5" stroke-linecap="round"/>
  <path fill="#D7263D" d="M28 96q32 20 64 0l-4 12q-28 16-56 0Z"/>
  <path fill="#E6B325" d="m78 102 2.2 4.6 5 .4-3.8 3.2 1.2 4.8L78 112l-4.6 2.8 1.2-4.8-3.8-3.2 5-.4Z"/>
  <g class="pata">
    <ellipse cx="102" cy="52" rx="11" ry="9" fill="#1a1a1a"/>
    <ellipse cx="102" cy="50" rx="6" ry="5" fill="#fff"/>
  </g>
</svg>`;

export function elegirMensaje(animo, azar = Math.random) {
  const lista = MENSAJES[animo] || MENSAJES.quieto;
  const i = Math.max(
    0,
    Math.min(lista.length - 1, Math.floor(azar() * lista.length)),
  );
  return lista[i];
}

export function crearMascota({
  animo = "quieto",
  mensaje = "",
  compacta = false,
} = {}) {
  const elemento = document.createElement("div");
  elemento.className = "mascota" + (compacta ? " compacta" : "");
  elemento.dataset.animo = animo;
  elemento.innerHTML = PANDA + '<p class="globo" role="status"></p>';
  const globo = elemento.querySelector(".globo");
  const poner = (texto) => {
    const hay = !!texto;
    globo.hidden = !hay;
    globo.textContent = texto || "";
  };
  poner(mensaje);
  return {
    elemento,
    reaccionar(siguiente, texto) {
      elemento.dataset.animo = siguiente || "quieto";
      poner(texto);
      elemento.classList.remove("reaccion");
      void elemento.offsetWidth;
      elemento.classList.add("reaccion");
    },
  };
}

// Misma duración que el feedback (0,25 s). No espera ni retrasa el pitido: solo escucha.
export function escucharRespuestas(bus, mascota, azar = Math.random) {
  const fn = (ev) => {
    const animo = ev.detail?.acierto ? "festeja" : "consuela";
    mascota.reaccionar(animo, elegirMensaje(animo, azar));
  };
  bus.addEventListener("respuesta-registrada", fn);
  return () => bus.removeEventListener("respuesta-registrada", fn);
}
