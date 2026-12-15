const RAIZ=require('../raiz.js');
// node strokes.js 字字… -> puntos clave de cada trazo en coords 400
const fs=require('fs');const G={};for(const l of fs.readFileSync(RAIZ+'/herramientas/ilustraciones/mmah/graphics.txt','utf8').split('\n')){if(!l)continue;const o=JSON.parse(l);G[o.character]=o;}
const T=([x,y])=>[Math.round(48+x*304/1024),Math.round(48+(900-y)*304/1024)];
for(const ch of [...process.argv[2]]){const m=G[ch].medians;console.log(ch+': '+m.map((s,i)=>{const p=s.map(T);const k=p.length<=3?p:[p[0],p[Math.floor(p.length/2)],p[p.length-1]];return i+'['+k.map(q=>q.join(',')).join(' ')+']';}).join(' '));}
