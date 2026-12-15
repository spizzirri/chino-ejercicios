// Composición: registra las funcionalidades y arranca el router. El núcleo no las importa.
import { registrar } from "/js/nucleo/registro.js";
import { iniciar } from "/js/nucleo/router.js";
import { menu } from "/js/funcionalidades/menu/inicio.js";
import { unidades } from "/js/funcionalidades/unidades/index.js";
import { caracteres } from "/js/funcionalidades/caracteres/index.js";

registrar(menu);
registrar(unidades);
registrar(caracteres);

const app = document.getElementById("app");
iniciar(app);
unidades.preparar();

if ("serviceWorker" in navigator) {
  // Si ya había un SW y toma el control uno nuevo (deploy), recargamos una vez para no quedar con módulos viejos.
  const habiaSW = !!navigator.serviceWorker.controller;
  let recargado = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (habiaSW && !recargado) { recargado = true; location.reload(); }
  });
  addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(console.warn));
}
