const RAIZ=require('../raiz.js');
// Renderiza una variante (fixes/*.js) con el mismo motor del sitio sin tocar site/
const fs=require('fs');const path=require('path');const L=require('../lib.js');
const base=RAIZ+'/';
const w={};new Function('window','globalThis',fs.readFileSync(base+'herramientas/fuentes/illustrations.js','utf8'))(w,w);
function prefixIds(s){return s.replace(/id="(?!@@)([^"]+)"/g,'id="@@$1"').replace(/url\(#(?!@@)([^)]+)\)/g,'url(#@@$1)').replace(/href="#(?!@@)([^"]+)"/g,'href="#@@$1"');}
const [,,mod,ch,outBefore,outAfter]=process.argv;
fs.writeFileSync(outBefore,w.renderCharIllustration(ch));
const V=require(path.resolve(mod))[ch];let art=V.art,defs='';art=art.replace(/<defs>([\s\S]*?)<\/defs>/g,(m,d)=>{defs+=d;return '';});
const ink=L.inkData(ch);w.CHAR_ILLUSTRATIONS[ch]={v:6,bg:V.bg,defs:prefixIds(defs),art:prefixIds(art),sw:ink.sw,d:ink.d.join('|')};
fs.writeFileSync(outAfter,w.renderCharIllustration(ch));
fs.writeFileSync(outAfter.replace('.svg','_hide.svg'),w.renderCharIllustration(ch,{hideChar:true}));
console.log('ok');