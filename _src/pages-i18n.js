// Çekirdek sayfaları (en/ kaynaklı) yeni dillere taşır.
//   node _src/pages-i18n.js extract        → _src/content/_pages.en.json (çevrilecek metinler, sayfa sayfa)
//   build.js apply() ile fr/ ve id/ sayfaları üretilir (_src/content/<dil>/pages.json, aynı sırada çeviriler)
const fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..');
const PAGES=['index','about-us','contact','gallery','references','small-scale-slaughterhouse-facility','industrial-slaughterhouse-facility','what-are-slaughterhouse-systems'];
const RX=/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)|(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<svg[\s\S]*?<\/svg>)|(<[^>]+>)|([^<]+)/g;
const LETTER=/\p{L}{2,}/u;
const SKIP=/^(CEKA|Ceka|Ceka Mezbaha|HACCP|WhatsApp|Instagram|Facebook|LinkedIn|\+?[\d\s]+|info@cekamezbaha\.com|Akdağmadeni|Dereli|Kalfaoğlu|website|en|en_US|tr_TR|summary_large_image|index, follow.*|width=device.*|#ffffff)$/;
const LDKEYS=['name','description','headline','serviceType','text','alternateName','caption','addressCountry_'];
function walk(html,fn){ // fn(text,kind) → yeni metin
 return html.replace(RX,(m,o,ld,c,skip,tag,text)=>{
  if(ld!==undefined){let j;try{j=JSON.parse(ld)}catch(e){return m}
   const go=x=>{if(Array.isArray(x))return x.forEach((v,i)=>{if(typeof v==='string'){if(LETTER.test(v)&&/ /.test(v))x[i]=fn(v,'ld')}else go(v)});if(x&&typeof x==='object')for(const k in x){if(typeof x[k]==='string'){if(LDKEYS.includes(k)&&LETTER.test(x[k])&&!SKIP.test(x[k]))x[k]=fn(x[k],'ld')}else if(k==='knowsAbout'||typeof x[k]==='object')go(x[k])}};go(j);return o+'\n'+JSON.stringify(j,null,2)+'\n'+c}
  if(skip!==undefined){ if(!/^<script(?![^>]*src)/.test(skip))return skip; // galeri verisi
   return skip.replace(/\b(title|alt|name|category|label|desc|description):\s*(["'])((?:(?!\2)[^\\]|\\.)*)\2/g,(q,k,d,v)=>LETTER.test(v)&&/[ A-Z]/.test(v)&&!/^[a-z-]+$/.test(v)?`${k}: ${d}${fn(v,'js')}${d}`:q)}
  if(tag!==undefined)return tag.replace(/\b(alt|title|aria-label|placeholder|content)="([^"]*)"/g,(q,k,v)=>{if(!LETTER.test(v)||SKIP.test(v)||/^(https?:|\.\.?\/)/.test(v))return q;if(k==='content'&&!/name="(description|twitter:title|twitter:description)"|property="og:(title|description|image:alt)"/.test(tag))return q;return `${k}="${fn(v,'attr')}"`});
  const t=text.trim();if(!t||!LETTER.test(t.replace(/&\w+;/g,''))||SKIP.test(t))return text;
  return text.replace(t,()=>fn(t,'text'))})}
module.exports={PAGES,walk};
if(process.argv[2]==='extract'){const out={};const seen=new Set();for(const p of PAGES){const L=[];walk(fs.readFileSync(`${ROOT}/en/${p}.html`,'utf8'),t=>{const k=t.replace(/\s+/g,' ');if(!seen.has(k)){seen.add(k);L.push(k)}return t});out[p]=L;console.log(p,L.length,L.join('').length)}
 fs.writeFileSync(__dirname+'/content/_pages.en.json',JSON.stringify(out,null,1))}
