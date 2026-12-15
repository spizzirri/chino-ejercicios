const RAIZ=require('../raiz.js');
// node render_set.js out_dir modulo.js [modulo2.js...]  -> out_dir/<hanzi>.svg y <hanzi>_hide.svg (motor del sitio, sin tocar site/)
const fs=require('fs');const path=require('path');const L=require('../lib.js');
const w={};new Function('window','globalThis',fs.readFileSync(RAIZ+'/herramientas/fuentes/illustrations.js','utf8'))(w,w);
function prefixIds(s){return s.replace(/id="(?!@@)([^"]+)"/g,'id="@@$1"').replace(/url\(#(?!@@)([^)]+)\)/g,'url(#@@$1)').replace(/href="#(?!@@)([^"]+)"/g,'href="#@@$1"');}
const [,,out,...mods]=process.argv;fs.mkdirSync(out,{recursive:true});
for(const m of mods){const M=require(path.resolve(m));for(const ch in M){const V=M[ch];let art=V.art,defs='';art=art.replace(/<defs>([\s\S]*?)<\/defs>/g,(x,d)=>{defs+=d;return '';});
 const ink=L.inkData(ch);w.CHAR_ILLUSTRATIONS[ch]={v:6,bg:V.bg,defs:prefixIds(defs),art:prefixIds(art),sw:ink.sw,d:ink.d.join('|')};
 fs.writeFileSync(path.join(out,ch+'.svg'),w.renderCharIllustration(ch));fs.writeFileSync(path.join(out,ch+'_hide.svg'),w.renderCharIllustration(ch,{hideChar:true}));console.log('ok',ch);}}