// İçerik denetimi: node _src/check.js <dil>   (dil: tr en ru ar ben fr id)
const fs=require('fs'),path=require('path');const D=__dirname+'/content/';const l=process.argv[2];let bad=0;const err=m=>{bad++;if(bad<60)console.log('HATA',m)};
const TR={...require(D+'tr/products-a.js'),...require(D+'tr/products-b.js')},TS=require(D+'tr/site.js');
const MACH=Object.keys(TR).filter(k=>TR[k].legacy);
const same=(a,b,p)=>{if(Array.isArray(a)){if(!Array.isArray(b))return err(p+' dizi değil');if(a.length!==b.length&&!/sections\.\d+\.1$/.test(p))err(`${p} uzunluk ${b.length}, beklenen ${a.length}`);a.forEach((x,i)=>b[i]!==undefined&&same(x,b[i],p+'.'+i))}else if(a&&typeof a==='object'){for(const k in a)b&&b[k]!==undefined?same(a[k],b[k],p+'.'+k):err(p+'.'+k+' eksik')}else{if(typeof b!=='string')err(p+' metin değil');else{if(a&&!b)err(p+' boş');for(const v of a.match(/\{\w+\}/g)||[])if(!b.includes(v))err(p+' değişken eksik '+v);if(a.includes('<a>')&&!/<a>.*<\/a>/.test(b))err(p+' <a> eksik')}}};
if(l!=='tr'){
 let P={};for(const f of ['products-a.js','products-b.js'])if(fs.existsSync(D+l+'/'+f))Object.assign(P,require(D+l+'/'+f));else err(f+' yok');
 const slugs={};for(const k in TR){const p=P[k];if(!p){err('ürün eksik '+k);continue}
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug||''))err(k+' slug '+p.slug);if(slugs[p.slug])err('aynı slug '+p.slug);slugs[p.slug]=1;
  for(const f of ['name','badge','desc','place'])if(!p[f])err(k+'.'+f);
  if(!Array.isArray(p.features)||p.features.length!==5)err(k+'.features 5 olmalı');if(!Array.isArray(p.faq)||p.faq.length!==2)err(k+'.faq 2 olmalı');
  if(!MACH.includes(k)){if(!Array.isArray(p.intro)||p.intro.length!==2)err(k+'.intro 2 olmalı');if(!p.specs||p.specs.length!==TR[k].specs.length)err(k+'.specs')}
  if(/[ğışİĞŞ]/.test(JSON.stringify(p)))err(k+' içinde Türkçe karakter var')}
 for(const k in P)if(!TR[k])err('bilinmeyen ürün '+k);
 if(fs.existsSync(D+l+'/site.js'))same(TS,require(D+l+'/site.js'),'site');else err('site.js yok');
 const LG=JSON.parse(fs.readFileSync(D+l+'/legacy.json','utf8')),LT=JSON.parse(fs.readFileSync(D+'tr/legacy.json','utf8'));
 for(const c in LT.cats){const x=LG.cats[c];if(!x)err('legacy.cats.'+c+' eksik');else{for(const f of ['url','title','meta','h1','crumb','lead'])if(!x[f])err('legacy.cats.'+c+'.'+f);if(!Array.isArray(x.blocks))err('legacy.cats.'+c+'.blocks')}}
 for(const c in LT.machines){const x=LG.machines[c];if(!x)err('legacy.machines.'+c+' eksik');else{for(const f of ['url','title','meta','h1','eyebrow'])if(!x[f])err('legacy.machines.'+c+'.'+f);if((x.paras||[]).length<3)err(c+' paras');if((x.specs||[]).length<5)err(c+' specs')}}
}
if(['fr','id'].includes(l)){const S=JSON.parse(fs.readFileSync(D+'_pages.en.json')),f=D+l+'/pages.json';if(!fs.existsSync(f))err('pages.json yok');else{const T=JSON.parse(fs.readFileSync(f));for(const p in S){if(!T[p])err('pages '+p);else if(T[p].length!==S[p].length)err(`pages.${p} ${T[p].length} / ${S[p].length}`);else T[p].forEach((t,i)=>{if(typeof t!=='string'||!t.trim())err(`pages.${p}.${i} boş`)})}}}
let w=0;for(const d of ['posts','markets']){const q=D+l+'/'+d;if(!fs.existsSync(q)){err(d+' yok');continue}const L=fs.readdirSync(q).filter(x=>x.endsWith('.html'));console.log(d,L.length);for(const f of L){const s=fs.readFileSync(q+'/'+f,'utf8'),m=s.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);if(!m){err(f+' ön bilgi yok');continue}const h={};m[1].split('\n').forEach(x=>{const i=x.indexOf(':');h[x.slice(0,i).trim()]=x.slice(i+1).trim()});
 for(const k of ['title','meta','h1','tag','read','img','imgAlt','card','tags'].concat(d==='markets'?['country','iso']:[]))if(!h[k])err(f+' '+k);if(h.title&&h.title.length>65)err(f+' title '+h.title.length+' > 65');if(h.meta&&(h.meta.length>160||h.meta.length<80))err(f+' meta '+h.meta.length+' (80-160)');if(h.img&&!fs.existsSync(__dirname+'/../assets/img/'+h.img))err(f+' görsel yok '+h.img);
 const b=m[2];if(!/<h2 id="faq">/.test(b))err(f+' faq yok');if((b.match(/<h2 id=/g)||[]).length<4)err(f+' en az 4 h2 id');if(/<h1|<script|<style|<section/i.test(b))err(f+' yasak etiket');const n=b.replace(/<[^>]+>/g,' ').split(/\s+/).length;w+=n;if(n<550)err(f+' kısa '+n+' kelime');
 for(const t of ['p','ul','ol','li','h2','h3','table','div','a','strong','tr','td','th']){const o=(b.match(new RegExp(`<${t}[ >]`,'g'))||[]).length,c=(b.match(new RegExp(`</${t}>`,'g'))||[]).length;if(o!==c)err(`${f} <${t}> ${o}/${c}`)}
 for(const [,u] of b.matchAll(/href="([^"]+)"/g))if(u.startsWith('product:')){if(!TR[u.slice(8)])err(f+' '+u)}else if(u.startsWith('cat:')){if(!TS.cats[u.slice(4)])err(f+' '+u)}else if(!/^(https:\/\/|\/|post:|market:)/.test(u))err(f+' bağlantı '+u)}}
console.log(l,'kelime(yazı+ülke):',w,bad?bad+' HATA':'TAMAM');process.exit(bad?1:0);
