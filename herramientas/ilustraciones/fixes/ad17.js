const RAIZ=require('../raiz.js');
// antes/después pase 13: genera svgs (antes con/sin trazos, después con/sin trazos) para una lista de caracteres
const fs=require('fs');const path=require('path');const L=require('../lib.js');const base=RAIZ+'/';
const old={};new Function('window','globalThis',fs.readFileSync(base+'illustrations.v7p17pre.bak.js','utf8'))(old,old);
const w={};new Function('window','globalThis',fs.readFileSync(base+'illustrations.v7p17pre.bak.js','utf8'))(w,w);
function prefixIds(s){return s.replace(/id="(?!@@)([^"]+)"/g,'id="@@$1"').replace(/url\(#(?!@@)([^)]+)\)/g,'url(#@@$1)').replace(/href="#(?!@@)([^"]+)"/g,'href="#@@$1"');}
delete require.cache[require.resolve('./v7_pase17.js')];const V=require('./v7_pase17.js');
const out=base+'samples_v7/svg_p17/';fs.mkdirSync(out,{recursive:true});
for(const ch of process.argv[2]){const n=[...ch].map(c=>c.codePointAt(0).toString(16)).join('');
 fs.writeFileSync(out+n+'_a.svg',old.renderCharIllustration(ch));fs.writeFileSync(out+n+'_ah.svg',old.renderCharIllustration(ch,{hideChar:true}));
 if(V[ch]){let art=V[ch].art,defs='';art=art.replace(/<defs>([\s\S]*?)<\/defs>/g,(m,d)=>{defs+=d;return '';});const ink=L.inkData(ch);
  w.CHAR_ILLUSTRATIONS[ch]={v:6,bg:V[ch].bg,defs:prefixIds(defs),art:prefixIds(art),sw:ink.sw,d:ink.d.join('|')};}
 fs.writeFileSync(out+n+'_d.svg',w.renderCharIllustration(ch));fs.writeFileSync(out+n+'_dh.svg',w.renderCharIllustration(ch,{hideChar:true}));}
console.log('ok');