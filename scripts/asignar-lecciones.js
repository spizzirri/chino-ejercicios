const fs = require("fs");
const T = {
  ...require("./teoria-libro-a.js"),
  ...require("./teoria-libro-b.js"),
};
const ej = JSON.parse(
  fs.readFileSync(__dirname + "/../seed/ejercicios-libro.json", "utf8"),
);
const txt = (e) =>
  [
    e.consigna,
    JSON.stringify(e.opciones),
    JSON.stringify(e.respuesta),
    e.audio || "",
  ].join(" ");
function asignar(lista, u) {
  const claves = T[u].lecciones.map((l) =>
    l.claves.split(/\s+/).filter(Boolean),
  );
  const res = new Map(),
    cnt = [0, 0, 0];
  const sc = lista.map((e) => {
    const t = txt(e);
    return {
      e,
      s: claves.map((ws) =>
        ws.reduce((a, w) => a + (t.includes(w) ? w.length * w.length : 0), 0),
      ),
    };
  });
  for (const x of sc) {
    const m = Math.max(...x.s);
    let best = x.s.indexOf(m);
    if (m === 0) best = cnt.indexOf(Math.min(...cnt));
    x.l = best;
    cnt[best]++;
  }
  // balance: cada lección al menos 5 de los originales
  for (let g = 0; g < 30; g++) {
    const need = cnt.findIndex((c) => c < 5);
    if (need < 0) break;
    let cand = null;
    for (const x of sc)
      if (cnt[x.l] > 5) {
        const d = x.s[x.l] - x.s[need];
        if (!cand || d < cand.d) cand = { x, d };
      }
    if (!cand) break;
    cnt[cand.x.l]--;
    cand.x.l = need;
    cnt[need]++;
  }
  for (const x of sc) res.set(x.e.id, x.l + 1);
  return res;
}
module.exports = { asignar, T };
if (require.main === module) {
  for (let u = 1; u <= 15; u++) {
    const l = ej.filter(
      (e) => e.unidad === u && e.tipo !== "comprension_lectora",
    );
    const m = asignar(l, u);
    const c = [0, 0, 0];
    for (const v of m.values()) c[v - 1]++;
    console.log(
      "U" + u,
      c.join("/"),
      l.map((e) => e.id.slice(4) + ":" + m.get(e.id)).join(" "),
    );
  }
}
