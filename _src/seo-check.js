// Üretilmiş sayfaların SEO denetimi: node _src/seo-check.js
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..'),S='https://cekamezbaha.com';const P={};
(function w(d){for(const f of fs.readdirSync(d,{withFileTypes:true})){if(/^(\.|_|assets|api|node_modules)/.test(f.name))continue;const q=path.join(d,f.name);f.isDirectory()?w(q):f.name.endsWith('.html')&&f.name!=='404.html'&&(P['/'+path.relative(R,q).replace(/\.html$/,'').replace(/(^|\/)index$/,'$1')]=fs.readFileSync(q,'utf8'))}})(R);
const c={};const err=(k,m)=>{(c[k]??=[]).push(m)};const T={},M={};
for(const u in P){const h=P[u];if(/content="noindex/.test(h))continue;const g=(r)=>(h.match(r)||[])[1];const t=g(/<title>([\s\S]*?)<\/title>/)?.replace(/&amp;/g,'&').trim(),d=g(/<meta name="description" content="([^"]*)"/);
 if(!t)err('başlık yok',u);else{if(t.length>70)err('başlık > 70',u+' '+t.length);(T[t]??=[]).push(u)}
 if(!d)err('açıklama yok',u);else{if(d.length>170)err('açıklama > 170',u+' '+d.length);if(d.length<50)err('açıklama < 50',u);(M[d]??=[]).push(u)}
 if(g(/<link rel="canonical" href="([^"]*)"/)!==S+u)err('canonical',u);
 for(const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))try{JSON.parse(m[1])}catch(e){err('JSON-LD bozuk',u)}
 const A=[...h.matchAll(/<link rel="alternate" href="([^"]*)" hreflang="([^"]*)"/g)];const L=A.map(x=>x[2]);if(new Set(L).size!==L.length)err('hreflang tekrar',u);
 for(const[,x,l]of A){const v=x.replace(S,'');if(!P[v])err('hreflang hedefi yok',u+' → '+v);else if(l!=='x-default'&&!P[v].includes(`href="${S+u}" hreflang`))err('hreflang karşılıksız',u+' → '+v)}
 if(A.length&&!A.some(x=>x[1]===S+u))err('hreflang kendini içermiyor',u);if(/\n(tr|undefined)|\bundefined\b|\{R\}/.test(h.replace(/<script(?! type)[\s\S]*?<\/script>/g,'')))err('undefined',u)}
for(const t in T)if(T[t].length>1)err('aynı başlık',T[t].join(' '));for(const t in M)if(M[t].length>1)err('aynı açıklama',M[t].join(' '));
for(const k in c)console.log(k,c[k].length,'\n   ',c[k].slice(0,8).join('\n    '));console.log('sayfa',Object.keys(P).length);
