const RAIZ=require('./raiz.js');
// Build v6: regenera herramientas/fuentes/illustrations.js (hace falta mmah/graphics.txt).
// - escenas v6 (viewBox 400) para approved10 + batchN.js existentes
// - fallback temporal: escenas v4 (viewBox 220 escaladas) para lo que aún no migró
const fs=require('fs');const path=require('path');const L=require('./lib.js');
const base=RAIZ+'/';
global.window={};require(base+'herramientas/fuentes/data.js');const DATA=window.HSK_CARACTERES;
// v4 desde backup, si está. No se commitea: el set actual es v6.
const V4=(function(){
  const bak=base+'herramientas/fuentes/illustrations.v4.bak.js';
  if(!fs.existsSync(bak)) return {};
  const w={};const fn=new Function('window','globalThis',fs.readFileSync(bak,'utf8'));fn(w,w);return w.CHAR_ILLUSTRATIONS||{};
})();
const SC=Object.assign({},require('./approved10.js'));const src={};for(const k in SC)src[k]='approved10';
for(let b=1;b<=4;b++){const p=path.join(__dirname,'batch'+b+'.js');if(fs.existsSync(p)){const B=require(p);for(const k in B){SC[k]=B[k];src[k]='batch'+b;}}}
// v7: overrides limpios (fixes/v7_all.js) por encima de los batches
{const V7=require('./fixes/v7_all.js');for(const k in V7){SC[k]=V7[k];src[k]='v7';}}
function prefixIds(s){return s.replace(/id="(?!@@)([^"]+)"/g,'id="@@$1"').replace(/url\(#(?!@@)([^)]+)\)/g,'url(#@@$1)').replace(/href="#(?!@@)([^"]+)"/g,'href="#@@$1"');}
const OUT={};let n6=0,n4=0;const miss=[];
for(const c of DATA){const h=c.h;const s=SC[h];
 if(s){let art=s.art,defs=s.defs||'';art=art.replace(/<defs>([\s\S]*?)<\/defs>/g,(m,d)=>{defs+=d;return '';});
  const ink=L.inkData(h);OUT[h]={v:6,bg:s.bg,defs:prefixIds(defs),art:prefixIds(art),sw:ink.sw,d:ink.d.join('|')};n6++;}
 else if(V4[h]){OUT[h]=V4[h];n4++;} else miss.push(h);}
if(miss.length){console.error('FALTAN',miss.join(''));process.exit(1);}
const js='/* Ilustraciones HSK 1 v6 – un único dibujo por carácter construido sobre sus trazos (viewBox 400, trazos Bézier suaves).\n   API: renderCharIllustration(charObj|hanzi, {hideChar, size, className}) -> string <svg>. hideChar:true omite <g class="trazos">.\n   Generado por herramientas/ilustraciones/build.js (no editar a mano). */\n(function(){"use strict";\nvar S='+JSON.stringify(OUT)+';\nvar K=0;\n'+
'function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;"}[c];});}\n'+
'function renderCharIllustration(d,opts){opts=opts||{};var h=typeof d==="string"?d:d.h;var e=S[h];var px=opts.size?\' width="\'+opts.size+\'" height="\'+opts.size+\'"\':"";var label=(d&&d.es)?d.es:h;\n'+
'var head=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"\'+px+\' class="\'+(opts.className||"illu")+\'" role="img" aria-label="\'+esc(opts.hideChar?"Pista visual":h+" – "+label)+\'">\';\n'+
'if(!e)return head+\'<rect width="400" height="400" rx="32" fill="#C0B3A7"/></svg>\';\n'+
'var u="i"+h.charCodeAt(0).toString(36)+"x"+(++K)+"_";var out;\n'+
'if(e.v===6){var ink="";if(!opts.hideChar){var ds=e.d.split("|");for(var i=0;i<ds.length;i++)ink+=\'<path d="\'+ds[i]+\'" fill="none" stroke="#171717" stroke-width="\'+e.sw+\'" stroke-linecap="round" stroke-linejoin="round"/>\';ink=\'<g class="trazos">\'+ink+"</g>";}\n'+
' out=head+\'<defs><linearGradient id="@@bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="\'+e.bg[0]+\'"/><stop offset="1" stop-color="\'+e.bg[1]+\'"/></linearGradient><clipPath id="@@clip"><rect width="400" height="400" rx="32"/></clipPath>\'+e.defs+\'</defs><rect width="400" height="400" rx="32" fill="url(#@@bg)"/><g clip-path="url(#@@clip)">\'+e.art+"</g>"+ink+"</svg>";}\n'+
'else out=head+\'<rect width="400" height="400" rx="32" fill="\'+e.bg+\'"/><g transform="scale(1.81818) translate(10 10)">\'+e.art+(opts.hideChar?"":\'<g class="trazos">\'+e.ink+"</g>")+"</g></svg>";\n'+
'return out.replace(/@@/g,u);}\n'+
'function hasIllustration(h){return !!S[h];}\nfunction illustrationVersion(h){return S[h]?(S[h].v||4):0;}\nvar root=typeof window!=="undefined"?window:globalThis;root.renderCharIllustration=renderCharIllustration;root.hasCharIllustration=hasIllustration;root.charIllustrationVersion=illustrationVersion;root.CHAR_ILLUSTRATIONS=S;\n})();\n';
const outp=process.argv[2]||path.join(RAIZ,'herramientas','fuentes','illustrations.js');fs.writeFileSync(outp,js);
console.log('ok total',Object.keys(OUT).length,'v6',n6,'v4(fallback)',n4,'bytes',js.length);
