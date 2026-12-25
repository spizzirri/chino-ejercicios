// Composición: registra las funcionalidades y arranca el router. El núcleo no las importa.
import { registrar, enMenu } from "/js/nucleo/registro.js";
import { iniciar, refrescarTrasSincronizar } from "/js/nucleo/router.js";
import { montarSprite } from "/js/nucleo/iconos.js";
import { pintarBarra, pintarSegmento } from "/js/nucleo/barra.js";
import { menu } from "/js/funcionalidades/menu/inicio.js";
import { centrarProximo } from "/js/funcionalidades/unidades/mapa.js";
import { unidades } from "/js/funcionalidades/unidades/index.js";
import { caracteres } from "/js/funcionalidades/caracteres/index.js";
import { videos } from "/js/funcionalidades/videos/index.js";
import { curiosidades } from "/js/funcionalidades/curiosidades/index.js";
import { iniciarSincronizacion } from "/js/nucleo/sincronizar-progreso.js";

registrar(menu);
registrar(unidades);
registrar(caracteres);
registrar(videos);
registrar(curiosidades);

const ICONOS_BARRA = {
  unidades: "mapa",
  caracteres: "practicar",
  videos: "videos",
  curiosidades: "curiosidades",
};
const NOMBRES_BARRA = {
  unidades: "Mapa",
  caracteres: "Practicar",
  videos: "Videos",
  curiosidades: "Curiosidades",
};

function secciones(ruta) {
  return enMenu().map((f) => ({
    id: f.id,
    titulo: NOMBRES_BARRA[f.id] || f.titulo,
    href: "#/" + f.id,
    icono: ICONOS_BARRA[f.id] || "categoria",
    activo: ruta.path === "/" + f.id || ruta.path.startsWith("/" + f.id + "/"),
  }));
}

function alRuta(ruta) {
  const items = secciones(ruta);
  pintarBarra(document.getElementById("barra"), items);
  pintarSegmento(document.getElementById("menu-superior"), items);
  // Repetir el enlace activo no dispara hashchange. No hace falta reconstruir el mapa.
  if (ruta.path === "/unidades") {
    for (const enlace of document.querySelectorAll(
      '#barra a[href="#/unidades"], #menu-superior a[href="#/unidades"]',
    )) {
      enlace.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
          return;
        e.preventDefault();
        centrarProximo(app);
      });
    }
  }
}

montarSprite();
const app = document.getElementById("app");
iniciar(app, { alRuta });
unidades.preparar();
iniciarSincronizacion({
  alAplicar: refrescarTrasSincronizar,
});

if ("serviceWorker" in navigator) {
  // Si ya había un SW y toma el control uno nuevo (deploy), recargamos una vez para no quedar con módulos viejos.
  const habiaSW = !!navigator.serviceWorker.controller;
  let recargado = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (habiaSW && !recargado) {
      recargado = true;
      location.reload();
    }
  });
  addEventListener("load", () =>
    navigator.serviceWorker.register("/sw.js").catch(console.warn),
  );
}
