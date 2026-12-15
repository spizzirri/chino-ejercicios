const RAIZ=require('./raiz.js');
// check: 243 caracteres, hideChar true/false, ids únicos, svg bien formado; vuelca svgs para hojas
const fs=require('fs');const base=RAIZ+'/';global.window={};require(base+'herramientas/fuentes/data.js');
const file=process.argv[2]||base+'herramientas/fuentes/illustrations.js';new Function('window','globalThis',fs.readFileSync(file,'utf8'))(window,window);
const sdir=process.argv[3]||'sheets_v6';const outd=base+'herramientas/ilustraciones/salida/'+sdir+'/svg/';fs.mkdirSync(outd,{recursive:true});const bad=[];let v6=0;
window.HSK_CARACTERES.forEach((c,i)=>{const a=window.renderCharIllustration(c,{}),b=window.renderCharIllustration(c,{hideChar:true}),a2=window.renderCharIllustration(c,{size:120});
 const why=[];if(!window.hasCharIllustration(c.h))why.push('noillu');if(/NaN|undefined|@@/.test(a+b))why.push('text/NaN/undef');
 if(/class="trazos"/.test(b))why.push('hide fail');if(!/class="trazos"/.test(a))why.push('no trazos');if(!/^<svg[\s\S]*<\/svg>$/.test(a))why.push('svg');
 const ids=s=>(s.match(/id="([^"]+)"/g)||[]).map(x=>x.slice(4,-1));const ia=ids(a),ib=ids(a2);if(new Set(ia).size!==ia.length)why.push('dup id');if(ia.some(x=>ib.includes(x)))why.push('ids collide between instances');
 const refs=(a.match(/url\(#([^)]+)\)/g)||[]).map(x=>x.slice(5,-1));if(refs.some(r=>!ia.includes(r)))why.push('dangling ref');
 if(!/width="120" height="120"/.test(a2))why.push('size');
 if(window.charIllustrationVersion(c.h)===6)v6++;
 if(why.length)bad.push(c.h+':'+why.join(','));
 fs.writeFileSync(outd+String(i).padStart(3,'0')+'.svg',a);fs.writeFileSync(outd+String(i).padStart(3,'0')+'_hide.svg',b);});
fs.writeFileSync(base+'herramientas/ilustraciones/salida/'+sdir+'/labels.json',JSON.stringify(window.HSK_CARACTERES.map(c=>[c.h,c.p,c.es])));
console.log('chars',window.HSK_CARACTERES.length,'v6',v6,'bad',bad.length?bad.join(' | '):'none');
