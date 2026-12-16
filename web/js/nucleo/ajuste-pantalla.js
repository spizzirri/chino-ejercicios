// Encoje (zoom) un bloque para que entre en el alto libre, descontando lo que ya ocupa el shell (el top del elemento).
// La cuenta es la misma en cualquier viewport: si el contenido es más alto que el hueco, el zoom baja hasta que cabe.

export function calcularZoom({ altoVista, anchoHost, top, medirAlto }) {
  const altoDisp = altoVista - top - 6;
  const anchoDisp = anchoHost;
  if (!(altoDisp > 0) || !anchoDisp)
    return {
      zoom: 1,
      ancho: anchoDisp || 0,
      wide: false,
      apretado: false,
      altoDisp,
    };
  if (altoDisp < 110)
    return { zoom: 1, ancho: anchoDisp, wide: false, apretado: true, altoDisp };
  const wide = anchoDisp >= 600 && anchoDisp / altoDisp >= 1.15;
  const diseno = Math.min(anchoDisp, wide ? 960 : 560);
  let ancho = diseno;
  let alto = medirAlto(ancho) || 1;
  let zoom = Math.min(altoDisp / alto, anchoDisp / ancho, 1.9);
  for (let i = 0; i < 4 && zoom < 1; i++) {
    ancho = Math.max(
      diseno,
      Math.min(anchoDisp / zoom, diseno * (wide ? 1.25 : 1.5)),
    );
    alto = medirAlto(ancho) || 1;
    zoom = Math.min(altoDisp / alto, anchoDisp / ancho, 1.9);
  }
  zoom = Math.max(0.3, zoom * 0.985);
  // El piso 0,3 puede seguir pasándose en pantallas muy bajas: se achica con el alto real ya escalado.
  for (let k = 0; k < 4; k++) {
    const visual = (medirAlto(ancho) || 1) * zoom;
    if (visual <= altoDisp) break;
    zoom *= Math.min(0.99, altoDisp / visual);
  }
  return { zoom, ancho, wide, apretado: false, altoDisp, anchoDisp };
}

export function calzar(el, { medir, wideCls = false } = {}) {
  if (!el || !el.getBoundingClientRect) return 1;
  const host = el.parentElement;
  const altoVista = window.innerHeight || 0;
  if (!altoVista || !host) return 1;
  el.classList.remove("squeezed");
  el.style.zoom = "1";
  el.style.width = "";
  el.style.paddingLeft = el.style.paddingRight = "";
  el.style.flex = "";
  const top = el.getBoundingClientRect().top;
  const anchoHost = host.clientWidth || el.clientWidth || 320;
  const sonda = medir ? medir(el) : el;
  const cuenta = calcularZoom({
    altoVista,
    anchoHost,
    top,
    medirAlto: (ancho) => {
      sonda.style.width = ancho + "px";
      return sonda.offsetHeight || sonda.getBoundingClientRect().height || 1;
    },
  });
  if (sonda !== el && sonda.parentNode) sonda.parentNode.removeChild(sonda);
  if (wideCls) el.classList.toggle("wide", cuenta.wide);
  if (cuenta.apretado) {
    el.classList.add("squeezed");
    return 1;
  }
  const zoom = cuenta.zoom;
  const full = anchoHost / zoom;
  const pad = Math.max(0, (full - cuenta.ancho) / 2);
  el.style.flex = "0 0 auto";
  el.style.boxSizing = "border-box";
  el.style.width = full + "px";
  el.style.paddingLeft = el.style.paddingRight = pad + "px";
  el.style.zoom = zoom.toFixed(4);
  el.dataset.z = zoom.toFixed(3);
  return zoom;
}

export function calzarDialogo(dlg) {
  const cuerpo = dlg.querySelector(".lb-body");
  if (!cuerpo) return;
  cuerpo.style.zoom = "1";
  const altoVista = window.innerHeight || 0;
  const anchoVista = window.innerWidth || 0;
  if (!altoVista) return;
  const alto = dlg.scrollHeight || cuerpo.scrollHeight || 0;
  const ancho = dlg.scrollWidth || cuerpo.scrollWidth || 0;
  if (!alto || !ancho) return;
  const z = Math.min(1, (altoVista * 0.94) / alto, (anchoVista * 0.96) / ancho);
  if (z < 1) cuerpo.style.zoom = String(Math.max(0.4, z));
}
