#!/usr/bin/env node
/* Ceka Mezbaha site üretici — node _src/build.js
 *   İçerik: _src/content/<dil>/ (ürünler, site.js, legacy.json, index.json, posts/, markets/, pages.json)
 *   Adresler: _src/pages.json (çok dilli sayfa eşleşmeleri), menü/footer: _src/i18n-nav.js
 *   Üretilenler: ürün, kategori, ürün dizini, teklif listesi, gizlilik, yeni blog yazıları, ülke/bölge sayfaları,
 *   fr/ ve id/ çekirdek sayfaları, assets/js/i18n/*.js, api/urunler.json, sitemap.xml
 *   Elle yazılan sayfalarda yalnızca hreflang, betik etiketleri ve sürüm numarası güncellenir. Tekrar çalıştırılabilir. */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), C = path.join(__dirname, "content");
const SITE = "https://cekamezbaha.com", V = "2026122804", TODAY = "2026-12-27";
const { LANGS, LANG, NAV, CATS, FOOT, PDF } = require("./i18n-nav.js");
const PAGES = JSON.parse(fs.readFileSync(__dirname + "/pages.json", "utf8"));
const IMGS = JSON.parse(fs.readFileSync(C + "/images.json", "utf8"));
const P0 = { ...require("./content/tr/products-a.js"), ...require("./content/tr/products-b.js") };
const PDIR = { tr: "/urunler/", en: "/en/products/", ru: "/ru/produkty/", ar: "/ar/products/", ben: "/ben/products/", fr: "/fr/produits/", id: "/id/produk/" };
const TR_SLUG = { "kesim-hucresi": "klasik-kesim-hucresi", "kaldirma-vinci": "mezbaha-kaldirma-vinci", "aktarma-vinci": "karkas-aktarma-vinci", "kanama-hatti": "buyukbas-kanama-hatti", "isleme-hatti": "buyukbas-isleme-hatti", "aktarma-platformu": "karkas-aktarma-platformu", "deri-yuzme-makinesi": "buyukbas-deri-yuzme-makinesi", "deri-yuzme-platformu": "buyukbas-deri-yuzme-platformu", "iskembe-konveyoru": "iskembe-platformu-konveyoru", "kanama-kancasi": "buyukbas-kanama-kancasi", "ic-organ-arabasi": "ic-organ-tasima-arabasi", "karkas-kantari": "karkas-tartim-kantari", "kelle-ciger-kancalari": "kelle-ciger-asma-kancalari", "kelle-ciger-konveyor": "kelle-ciger-konveyor-hatti", "kanca-indirme-makinesi": "kanama-kancasi-indirme-makinesi", "kucukbas-isleme-hatti": "kucukbas-otomatik-isleme-hatti", "kucukbas-deri-yuzme": "kucukbas-deri-yuzme-makinesi", "kucukbas-kelle-ciger-arabasi": "kucukbas-kelle-ciger-arabasi", "kucukbas-aktarma-platformu": "kucukbas-isleme-aktarma-platformu", "el-yikama-lavabo": "el-yikama-lavabosu", "hijyenik-turnike": "hijyenik-gecis-turnikesi", "dizden-vurmali-lavabo": "dizden-vurmali-lavabo-ve-sterilizator", "kesim-tezgahi": "paslanmaz-kesim-tezgahi", "ayak-boynuz-kesme": "ayak-boynuz-kesme-makinasi", "cift-rayli-konveyor": "cift-rayli-soguk-oda-konveyoru" };
const FEATURED = ["dairesel-kesim-makinesi", "dos-acma-testeresi", "koyun-sabitleme-kaldirma", "kucukbas-kaldirma-makinesi", "kucukbas-kaldirma-elevatoru"];
const CAT_IMG = { buyukbas: "kanama-hatti-3", kucukbas: "kucukbas-isleme-hatti-2", hijyen: "el-yikama-lavabo-3", parcalama: "kesim-tezgahi-2", soguk: "et-bekleme-odasi-2" };

const esc = (s) => String(s).replace(/&(?!#?\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (s) => String(s).replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const plainText = (s) => strip(s).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
const read = (f) => fs.readFileSync(f, "utf8");
const json = (f) => JSON.parse(read(f));
const fileOf = (url) => path.join(ROOT, (url.endsWith("/") ? url + "index" : url) + ".html");
const write = (url, html) => { const f = fileOf(url); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
const relRoot = (url) => { const d = url.split("/").length - 2; return d ? "../".repeat(d) : "./"; };
const cut = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/[\s,;:–-]+\S*$/, "") + "…");

/* ---------- İçeriği yükle ---------- */
const ONLY = process.env.LANGS && process.env.LANGS.split(","); // deneme: LANGS=tr,en node _src/build.js
const ready = LANGS.filter((l) => (!ONLY || ONLY.includes(l)) && (l === "tr" || fs.existsSync(`${C}/${l}/products-a.js`) && fs.existsSync(`${C}/${l}/products-b.js`) && fs.existsSync(`${C}/${l}/site.js`)));
if (ready.length < LANGS.length) console.log("UYARI içerik bekleyen diller:", LANGS.filter((l) => !ready.includes(l)).join(" "));
const D = {};
for (const l of ready) {
  const own = l === "tr" ? P0 : { ...require(`./content/${l}/products-a.js`), ...require(`./content/${l}/products-b.js`) };
  const legacy = json(`${C}/${l}/legacy.json`), site = require(`./content/${l}/site.js`);
  const products = {};
  for (const k in P0) {
    const b = P0[k], p = { key: k, cat: b.cat, also: b.also || [], ...own[k], stage: b.stage, legacy: b.legacy ? legacy.machines[k] : null };
    p.url = p.legacy ? (PAGES[k][l] || p.legacy.url) : PDIR[l] + (l === "tr" ? TR_SLUG[k] || k : p.slug);
    if (b.legacy) PAGES[k][l] = p.url;
    products[k] = p;
  }
  for (const c of CATS) PAGES[c.key][l] = PAGES[c.key][l] || legacy.cats[c.key].url;
  const load = (dir) => (fs.existsSync(`${C}/${l}/${dir}`) ? fs.readdirSync(`${C}/${l}/${dir}`).filter((f) => f.endsWith(".html")).sort().map((f) => {
    const m = read(`${C}/${l}/${dir}/${f}`).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/), h = {};
    m[1].split("\n").forEach((x) => { const i = x.indexOf(":"); h[x.slice(0, i).trim()] = x.slice(i + 1).trim(); });
    return { slug: f.replace(".html", ""), url: LANG[l].base + f.replace(".html", ""), ...h, body: m[2].trim() };
  }) : []);
  D[l] = { products, legacy, site, index: json(`${C}/${l}/index.json`), posts: load("posts"), markets: load("markets") };
}
// Ürün sayfaları da dil eşleşme grubudur
const GROUPS = { ...PAGES };
for (const k in P0) { GROUPS[k] = {}; for (const l of ready) GROUPS[k][l] = D[l].products[k].url; }
const urlKey = {}; for (const g in GROUPS) for (const l of LANGS) if (GROUPS[g][l] && ready.includes(l)) urlKey[GROUPS[g][l]] = g;

/* ---------- Ortak parçalar ---------- */
const alternates = (url) => {
  const g = GROUPS[urlKey[url]]; if (!g) return "";
  const list = LANGS.filter((l) => g[l] && ready.includes(l));
  if (list.length < 2) return "";
  return list.map((l) => `<link rel="alternate" href="${SITE}${g[l]}" hreflang="${LANG[l].hreflang}">`).join("\n") + `\n<link rel="alternate" href="${SITE}${g.tr || g.en || g[list[0]]}" hreflang="x-default">`;
};
const ORG = { "@type": "Organization", "@id": SITE + "/#organization", name: "Ceka Mezbaha", url: SITE + "/", logo: { "@type": "ImageObject", url: SITE + "/assets/img/logo/ceka-bull.png" } };
const crumbsLd = (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name: plainText(name), item: SITE + u })) });
const faqLd = (faq) => ({ "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: plainText(q), acceptedAnswer: { "@type": "Answer", text: plainText(a) } })) });
const scripts = (l, R) => `<script src="${R}assets/js/bootstrap.min.js?v=${V}" defer></script>
<script src="${R}assets/js/i18n/${l}.js?v=${V}" defer></script>
<script src="${R}assets/js/nav.js?v=${V}" defer></script>
<script src="${R}assets/js/footer.js?v=${V}" defer></script>`;
function page({ l, url, title, meta, img, imgAlt, ld, body, robots, type = "website", section = "", preload = "", dates = "" }) {
  const R = relRoot(url), L = LANG[l];
  return `<!DOCTYPE html>
<html lang="${L.html}"${L.rtl ? ' dir="rtl"' : ""}>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(meta)}">
<meta name="robots" content="${robots || "index, follow, max-image-preview:large, max-snippet:-1"}">
<link rel="canonical" href="${SITE}${url}">
${alternates(url)}
<meta property="og:site_name" content="Ceka Mezbaha">
<meta property="og:type" content="${type}">
<meta property="og:locale" content="${L.og}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:image" content="${SITE}/assets/img/${img}">
<meta property="og:image:alt" content="${esc(imgAlt || title)}">
${dates}<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(meta)}">
<meta name="twitter:image" content="${SITE}/assets/img/${img}">
<link rel="apple-touch-icon" sizes="180x180" href="${R}assets/favicon/apple-icon-180x180.png">
<link rel="icon" type="image/png" sizes="32x32" href="${R}assets/favicon/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="${R}assets/favicon/favicon-16x16.png">
<link rel="shortcut icon" href="${R}assets/favicon/favicon.ico">
<link rel="manifest" href="${R}assets/favicon/manifest.json">
<meta name="theme-color" content="#0b1020">
${preload.replace(/\{R\}/g, R)}<link rel="preload" href="${R}assets/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${R}assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${R}assets/css/bootstrap.site.min.css?v=${V}">
<link rel="stylesheet" href="${R}assets/css/fonts.css?v=${V}">
<link rel="stylesheet" href="${R}assets/css/main.css?v=${V}">
<link rel="stylesheet" href="${R}assets/css/urun.css?v=${V}">
<script type="application/ld+json">
${JSON.stringify({ "@context": "https://schema.org", "@graph": ld })}
</script>
</head>
<body class="theme-light-1"${section ? ` data-section="${section}"` : ""}>
${body.replace(/\{R\}/g, R)}
${scripts(l, R)}
</body>
</html>
`.replace(/\n\n+/g, "\n");
}
const ARROW = '<svg class="hm-arrow" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>';
const PLUS = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M20 6 9 17l-5-5"/></svg>';
const WA = read(ROOT + "/assets/js/footer.js").match(/<svg viewBox="0 0 32 32".*?<\/svg>/)[0];
const picture = (id, sizes, alt, attrs = 'loading="lazy"') => {
  const i = id.lastIndexOf("-"), k = id.slice(0, i), d = IMGS[k][+id.slice(i + 1) - 1], [w, h] = d["1000"], w0 = d["480"][0];
  const set = w > w0 ? ` srcset="{R}assets/img/urun/${id}-480.webp ${w0}w, {R}assets/img/urun/${id}-1000.webp ${w}w" sizes="${sizes}"` : "";
  return `<img src="{R}assets/img/urun/${id}-${w > w0 ? 1000 : 480}.webp"${set} width="${w}" height="${h}" alt="${esc(alt)}" ${attrs} decoding="async">`;
};
const addBtn = (p, ui, cls = "hm-btn-red") => `<button type="button" class="hm-btn ${cls}" data-cart-add data-id="${p.key}" data-name="${esc(p.name)}">${PLUS}<span data-label>${ui.add}</span></button>`;
const crumbs = (l, items, last) => `<nav class="bc7m3x pr-crumbs" aria-label="${esc(D[l].site.ui.home)}"><a href="${PAGES.home[l]}">${D[l].site.ui.home}</a>${items.map(([t, u]) => `<i class="bi bi-chevron-right" aria-hidden="true"></i><a href="${u}">${t}</a>`).join("")}<i class="bi bi-chevron-right" aria-hidden="true"></i><span aria-current="page">${last}</span></nav>`;
const faqHtml = (faq, ui) => `<section class="pr-sec pr-faq" id="sss"><div class="container"><h2>${ui.faq}</h2><div class="pr-faq-list">${faq.map(([q, a], i) => `<details${i ? "" : " open"}><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join("")}</div></div></section>`;
const card = (l, p, h = "h3") => `<article class="pr-card">
<a class="pr-card-img" href="${p.url}" tabindex="-1" aria-hidden="true">${picture(p.key + "-1", "(max-width: 575px) 92vw, (max-width: 991px) 46vw, 380px", p.name)}<span class="pr-badge">${p.badge}</span></a>
<div class="pr-card-body"><${h}><a href="${p.url}">${p.name}</a></${h}><p>${p.desc}</p>
<div class="pr-card-act">${addBtn(p, D[l].site.ui)}<a class="hm-btn hm-btn-ghost" href="${p.url}" aria-label="${esc(D[l].site.ui.inspect + ": " + p.name)}">${ARROW}</a></div></div>
</article>`;
/* PDF kartı. Dosya: assets/pdf/<dil>/<ad>.pdf (ek dosyalar <ad>-2.pdf …). Ad her dilde aynıdır: sayfanın Türkçe adresinin son parçası.
 * Kendi dilinde yoksa İngilizce, sonra Türkçe dosya gösterilir; hiçbiri yoksa düğme yine "PDF indir" olur.
 * Kendi dilinde PDF yokken düğmeye basılınca assets/js/footer.js dosyayı sunucuda arar (derlemeden sonra yüklenmiş olabilir);
 * bulamazsa veya dosya boşsa "Şu anda indirilemiyor" penceresini açar. */
const PDFS = {}; // ad → sayfa (liste dosyası için)
const pdfFiles = (l, name) => ["", "-2", "-3", "-4", "-5"].map((n) => `assets/pdf/${l}/${name}${n}.pdf`).filter((f) => fs.existsSync(`${ROOT}/${f}`) && fs.statSync(`${ROOT}/${f}`).size > 100); // boş dosya yok sayılır
const pdfName = (url) => url.replace(/\/$/, "").split("/").pop();
const PDF_ICON = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M12 11.5v6m0 0 2.5-2.5M12 17.5 9.5 15"/></svg>';
function pdfCard(l, name, label, title) {
  PDFS[name] = PDFS[name] || label;
  const src = [l, "en", "tr"].find((x) => pdfFiles(x, name).length), files = src ? pdfFiles(src, name) : [];
  const size = (f) => { const b = fs.statSync(`${ROOT}/${f}`).size; return b < 1e6 ? `${Math.max(1, Math.round(b / 1e3))} KB` : `${(b / 1e6).toFixed(1)} MB`; };
  const own = src === l ? "" : ` data-pdf="${name}"`;
  const btn = files.map((f, i) => `<a class="hm-btn hm-btn-red" href="{R}${f}?v=${fs.statSync(`${ROOT}/${f}`).size}" download target="_blank" rel="noopener">${PDF.download[l]}${files.length > 1 ? ` ${i + 1}` : ""}</a>`).join("");
  return `<div class="pdf-card"${own}><span class="pdf-ico">${PDF_ICON}</span><div class="pdf-txt"><h2>${title || PDF.title[l]}</h2><p>${label}${files.length ? `<span class="pdf-meta" dir="ltr">PDF · <bdi>${LANG[src].name}</bdi> · ${files.map(size).join(" + ")}</span>` : ""}</p></div><div class="pdf-act">${btn || `<button type="button" class="hm-btn hm-btn-red">${PDF.download[l]}</button>`}</div></div>`;
}
const quoteBox = (l, name, p) => { const { ui, cart } = D[l].site; return `<section class="pr-sec pr-quote"><div class="container"><div class="pr-quote-box">
<div><h2>${ui.quoteTitle}</h2><p>${ui.quoteText}</p><div class="hm-actions">${p ? addBtn(p, ui, "hm-btn-white") : `<a class="hm-btn hm-btn-white" href="${PAGES.cart[l]}">${ui.goList}${ARROW}</a>`}<button type="button" class="hm-btn hm-btn-line" data-wa-open data-wa-topic="${esc(name)}">${WA}<span>${ui.waAsk}</span></button></div></div>
<div class="pr-quote-info"><h3>${ui.infoNeeded}</h3><ul>${ui.infoList.map((x) => `<li>${CHECK}${x}</li>`).join("")}</ul></div>
</div></div></section>`; };
const catList = (l, c) => Object.values(D[l].products).filter((p) => p.cat === c || p.also.includes(c)).sort((a, b) => stageOf(a, c) - stageOf(b, c));
const stageOf = (p, c) => (p.cat === c ? p.stage : { "kanama-kanali": 2, "ic-organ-arabasi": 4 }[p.key]);
const stagesOf = (l, c) => D[l].site.cats[c].stages.map((s, i) => ({ n: i + 1, t: s[0], d: s[1] })).filter((s) => s.t);

/* ---------- Ürün sayfası ---------- */
function productPage(l, p) {
  const { site, products } = D[l], ui = site.ui, cat = site.cats[p.cat], lg = p.legacy, list = catList(l, p.cat);
  const imgs = IMGS[p.key], h1 = lg ? lg.h1 : p.name;
  const title = lg ? plainText(lg.title) : [ui.titleProduct.replace("{name}", p.name), `${p.name} | Ceka Mezbaha`, `${p.name} | Ceka`].find((t) => t.length <= 65) || p.name;
  const meta = lg ? plainText(lg.meta) : [ui.metaProduct.replace("{name}", p.name), plainText(p.desc)].map((m) => cut(m, 158))[ui.metaProduct.replace("{name}", p.name).length <= 165 ? 0 : 1];
  const paras = lg ? lg.paras : p.intro, specs = lg ? lg.specs : p.specs;
  const same = list.filter((x) => x.key !== p.key), near = same.sort((a, b) => Math.abs(a.stage - p.stage) - Math.abs(b.stage - p.stage)).slice(0, 3);
  const stages = stagesOf(l, p.cat);
  const extra = lg ? (lg.gallery || []).filter((g) => fs.existsSync(ROOT + "/assets/img/" + g[0])) : [];
  const body = `<main id="main" class="hm pr">
<section class="pr-hero"><div class="container">
${crumbs(l, [[ui.products, PAGES.products[l]], [cat.title, PAGES[p.cat][l]]], p.name)}
<h1>${h1}</h1>
<p class="pr-lead">${p.desc}</p>
</div></section>
<section class="pr-top"><div class="container pr-top-grid">
<div class="pr-gallery"><div class="pr-main-img">${picture(p.key + "-1", "(max-width: 991px) 94vw, 720px", `${p.name}, Ceka`, 'fetchpriority="high"')}</div>
${imgs.length > 1 ? `<div class="pr-thumbs" role="group" aria-label="${esc(ui.gallery)}">${imgs.map((_, i) => `<button type="button" aria-pressed="${!i}" aria-label="${esc(p.name)} ${i + 1}">${picture(`${p.key}-${i + 1}`, "110px", "")}</button>`).join("")}</div>` : ""}</div>
<aside class="pr-info" aria-label="${esc(ui.productInfo)}">
<span class="pr-badge pr-badge-red">${p.badge}</span>
<dl><div><dt>${ui.category}</dt><dd><a href="${PAGES[p.cat][l]}">${cat.title}</a></dd></div>${specs.slice(0, 3).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
${addBtn(p, ui)}
<a class="hm-btn hm-btn-ghost" href="${PAGES.cart[l]}">${ui.goList}</a>
<button type="button" class="pr-wa" data-wa-open data-wa-topic="${esc(p.name)}">${WA}<span>${ui.waAsk}</span></button>
</aside></div></section>
<section class="pr-sec"><div class="container pr-about-grid">
<div class="pr-text"><h2>${ui.about}</h2>${paras.map((x) => `<p>${x}</p>`).join("")}</div>
<div class="pr-feat"><h2>${ui.features}</h2><ul>${p.features.map((f) => `<li>${CHECK}${f}</li>`).join("")}</ul></div>
</div></section>
<section class="pr-sec pr-place"><div class="hm-panel"><div class="container">
<h2>${ui.place}</h2><p>${p.place}</p>
<ol class="hm-steps pr-steps">${stages.map((s, i) => `<li${s.n === p.stage ? ' class="is-here" aria-current="step"' : ""}><a href="${PAGES[p.cat][l]}#asama-${s.n}">${s.t}</a></li>`).join("")}</ol>
</div></div></section>
<section class="pr-sec"><div class="container pr-spec-grid">
<div><h2>${ui.specs}</h2><div class="t4n7q9"><table><thead><tr><th scope="col">${ui.specName}</th><th scope="col">${ui.specValue}</th></tr></thead><tbody>${specs.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</tbody></table></div>${pdfCard(l, pdfName(products === D.tr.products ? p.url : D.tr.products[p.key].url), p.name)}</div>
<div class="pr-material"><h2>${ui.material}</h2><p>${ui.materialText}</p><h3>${ui.processTitle}</h3><ol class="pr-process">${ui.process.map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join("")}</ol></div>
</div></section>
${extra.length ? `<section class="pr-sec pr-extra"><div class="container"><h2>${ui.gallery}</h2><div class="pr-extra-grid">${extra.map(([f, c]) => { const s = f.replace(".webp", "-600.webp"), src = fs.existsSync(ROOT + "/assets/img/" + s) ? s : f; return `<figure><img src="{R}assets/img/${src}" alt="${esc(c)}" width="600" height="450" loading="lazy" decoding="async"><figcaption>${c}</figcaption></figure>`; }).join("")}</div></div></section>` : ""}
${faqHtml(p.faq, ui)}
${quoteBox(l, p.name, p)}
<section class="pr-sec pr-related"><div class="container"><div class="hm-head hm-head-split"><div><h2>${ui.related}</h2></div><div class="hm-actions"><a class="hm-btn hm-btn-ghost" href="${PAGES[p.cat][l]}">${cat.title}${ARROW}</a></div></div><div class="pr-grid">${near.map((x) => card(l, x)).join("\n")}</div></div></section>
</main>`;
  const cr = [[ui.home, PAGES.home[l]], [ui.products, PAGES.products[l]], [cat.title, PAGES[p.cat][l]], [p.name, p.url]];
  return page({ l, url: p.url, title, meta, img: `urun/${p.key}-1-1000.webp`, imgAlt: p.name, section: "products", body,
    preload: IMGS[p.key][0]["1000"][0] > 480 ? `<link rel="preload" as="image" href="{R}assets/img/urun/${p.key}-1-1000.webp" imagesrcset="{R}assets/img/urun/${p.key}-1-480.webp 480w, {R}assets/img/urun/${p.key}-1-1000.webp ${IMGS[p.key][0]["1000"][0]}w" imagesizes="(max-width: 991px) 94vw, 720px" fetchpriority="high">\n` : "",
    ld: [{ "@type": "WebPage", "@id": SITE + p.url + "#webpage", url: SITE + p.url, name: title, description: meta, inLanguage: LANG[l].html, isPartOf: { "@id": SITE + "/#website" }, about: { "@id": SITE + "/#organization" }, primaryImageOfPage: { "@type": "ImageObject", url: `${SITE}/assets/img/urun/${p.key}-1-1000.webp` } }, ORG, crumbsLd(cr), faqLd(p.faq)] });
}

/* ---------- Kategori sayfası ---------- */
function categoryPage(l, c) {
  const { site, legacy } = D[l], ui = site.ui, cat = site.cats[c], lg = legacy.cats[c], url = PAGES[c][l], list = catList(l, c);
  const stages = stagesOf(l, c).map((s) => ({ ...s, items: list.filter((p) => stageOf(p, c) === s.n) })).filter((s) => s.items.length);
  const blocks = lg.blocks || [];
  const body = `<main id="main" class="hm pr">
<section class="pr-hero pr-hero-cat"><div class="container">
${crumbs(l, [[ui.products, PAGES.products[l]]], lg.crumb)}
<h1>${lg.h1}</h1><p class="pr-lead">${lg.lead}</p>
<nav class="pr-stage-nav" aria-label="${esc(ui.stageNav)}">${stages.map((s, i) => `<a href="#asama-${s.n}"><b>${i + 1}</b>${s.t}</a>`).join("")}</nav>
</div></section>
<div class="pr-stages"><div class="container"><h2 class="visually-hidden">${ui.stagesTitle}</h2>
${stages.map((s, i) => `<section class="pr-stage" id="asama-${s.n}"><header><span class="pr-num" aria-hidden="true">${i + 1}</span><div><h2>${s.t}</h2><p>${s.d}</p></div></header><div class="pr-grid">${s.items.map((p) => card(l, p)).join("\n")}</div></section>`).join("\n")}
</div></div>
<section class="pr-sec pdf-sec"><div class="container">${pdfCard(l, pdfName(PAGES[c].tr), cat.title)}</div></section>
<section class="pr-sec pr-guide"><div class="container"><h2>${ui.guideTitle}</h2><div class="t4n7q9 pr-guide-table"><table><thead><tr>${ui.guideCols.map((x) => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${cat.guide.map((r) => `<tr>${r.map((x, i) => `<td data-label="${esc(ui.guideCols[i])}">${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div></section>
${blocks.length ? `<section class="pr-sec pr-blocks"><div class="container"><div class="pr-blocks-in">${blocks.map(([t, x]) => (t === "li" ? `<p>${x}</p>` : `<${t}>${x}</${t}>`)).join("\n")}</div></div></section>` : ""}
${faqHtml(cat.faq, ui)}
${quoteBox(l, cat.title)}
<section class="pr-sec pr-related"><div class="container"><h2>${ui.viewAll}</h2>${catCards(l, c)}</div></section>
</main>`;
  const cr = [[ui.home, PAGES.home[l]], [ui.products, PAGES.products[l]], [lg.crumb, url]];
  return page({ l, url, title: plainText(lg.title), meta: plainText(lg.meta), img: `urun/${CAT_IMG[c]}-1000.webp`, imgAlt: cat.title, section: "products", body,
    ld: [{ "@type": "CollectionPage", "@id": SITE + url + "#webpage", url: SITE + url, name: plainText(lg.title), description: plainText(lg.meta), inLanguage: LANG[l].html, isPartOf: { "@id": SITE + "/#website" }, about: { "@id": SITE + "/#organization" } }, ORG, crumbsLd(cr), { "@type": "ItemList", name: plainText(cat.title), itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: plainText(p.name), url: SITE + p.url })) }, faqLd(cat.faq)] });
}
function catCards(l, skip, texts) {
  return `<div class="pr-cats">${CATS.filter((c) => c.key !== skip).map((c) => { const t = texts && texts[c.key], n = catList(l, c.key).length; return `<a class="pr-cat" href="${PAGES[c.key][l]}"><span class="pr-cat-img">${picture(CAT_IMG[c.key], "(max-width: 767px) 92vw, 420px", "")}</span><span class="pr-cat-txt"><h3>${t ? t[0] : c.title[l]}</h3><p>${t ? t[1] : c.desc[l]}</p></span><span class="pr-count">${D[l].site.cartJs.items.replace("{n}", n)}</span></a>`; }).join("")}</div>`;
}

/* ---------- Ürün dizini ---------- */
function indexPage(l) {
  const { site, index: ix, legacy } = D[l], ui = site.ui, url = PAGES.products[l], T = {};
  ["buyukbas", "kucukbas", "parcalama", "hijyen"].forEach((k, i) => { if (ix.cards[i]) T[k] = ix.cards[i]; });
  T.soguk = [site.cats.soguk.title, legacy.cats.soguk.lead];
  const body = `<main id="main" class="hm pr">
<section class="pr-hero pr-hero-cat"><div class="container">${crumbs(l, [], ix.crumb)}<h1>${ix.h1}</h1><p class="pr-lead">${ix.lead}</p></div></section>
<section class="pr-sec pr-index"><div class="container">${catCards(l, "", T)}</div></section>
${CATS.map((c) => `<section class="pr-sec pr-list" id="${c.key}"><div class="container"><div class="hm-head hm-head-split"><div><h2>${site.cats[c.key].title}</h2></div><div class="hm-actions"><a class="hm-btn hm-btn-ghost" href="${PAGES[c.key][l]}">${ui.inspect.length < 40 ? site.cats[c.key].title : ui.viewAll}${ARROW}</a></div></div><ul class="pr-rows">${catList(l, c.key).filter((p) => p.cat === c.key).map((p) => `<li><a href="${p.url}">${picture(p.key + "-1", "72px", "")}<span>${p.name}</span></a><button type="button" class="pr-plus" data-cart-add data-id="${p.key}" data-name="${esc(p.name)}" aria-label="${esc(ui.add + ": " + p.name)}">${PLUS}<span data-label class="visually-hidden">${ui.add}</span></button></li>`).join("")}</ul></div></section>`).join("\n")}
<section class="pr-sec pdf-sec"><div class="container">${pdfCard(l, "genel-katalog", "Ceka Mezbaha", PDF.general[l])}</div></section>
${quoteBox(l, ix.crumb)}
</main>`;
  const all = Object.values(D[l].products);
  return page({ l, url, title: plainText(ix.title), meta: plainText(ix.meta), img: "urun/kanama-hatti-3-1000.webp", section: "products", body,
    ld: [{ "@type": "CollectionPage", "@id": SITE + url + "#webpage", url: SITE + url, name: plainText(ix.title), description: plainText(ix.meta), inLanguage: LANG[l].html, isPartOf: { "@id": SITE + "/#website" } }, ORG, crumbsLd([[ui.home, PAGES.home[l]], [ix.crumb, url]]), { "@type": "ItemList", itemListElement: all.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: plainText(p.name), url: SITE + p.url })) }] });
}

/* ---------- Teklif listesi ve gizlilik ---------- */
function cartPage(l) {
  const { site, products } = D[l], q = site.cart, ui = site.ui, url = PAGES.cart[l];
  const cat = Object.fromEntries(Object.values(products).map((p) => [p.key, { name: plainText(p.name), href: p.url, img: `assets/img/urun/${p.key}-1-480.webp` }]));
  const field = (n, label, attrs, req) => `<label class="field"><span>${label}${req ? ' <b aria-hidden="true">*</b>' : ""}</span><input name="${n}" ${attrs}${req ? " required" : ""}></label>`;
  const body = `<main id="main" class="hm pr">
<section class="pr-hero pr-hero-cat"><div class="container">${crumbs(l, [[ui.products, PAGES.products[l]]], q.title)}<h1>${q.h1a} <span class="fy8k2p">${q.h1b}</span></h1><p class="pr-lead">${q.lead}</p></div></section>
<section class="pr-sec quote-sec"><div class="container quote-layout">
<div class="quote-panel"><div class="quote-head"><h2 data-cart-total>${site.cartJs.items.replace("{n}", 0)}</h2><button type="button" class="quote-clear" data-cart-clear hidden>${q.clear}</button></div>
<ul class="quote-list" data-cart-list></ul>
<script type="application/json" data-cart-catalog>${JSON.stringify(cat).replace(/</g, "\\u003c")}</script>
<noscript><p>${q.noscript}</p></noscript><p class="quote-note">${q.note}</p></div>
<form class="quote-form" action="/api/teklif.php" method="post" data-quote-form data-enabled="true" novalidate>
<h2>${q.formTitle}</h2>
${field("name", q.name, `type="text" autocomplete="name" maxlength="100" minlength="2" placeholder="${esc(q.namePh)}"`, 1)}
${field("company", q.company, `type="text" autocomplete="organization" maxlength="150" placeholder="${esc(q.companyPh)}"`)}
<div class="field-row">${field("email", q.email, 'type="email" autocomplete="email" maxlength="150" dir="ltr"', 1)}${field("phone", q.phone, `type="tel" autocomplete="tel" maxlength="30" pattern="[0-9+()\\s.\\-]{7,30}" dir="ltr" placeholder="${esc(q.phonePh)}"`)}</div>
<label class="field"><span>${q.noteLabel}</span><textarea name="note" rows="4" maxlength="2000" placeholder="${esc(q.notePh)}"></textarea></label>
<label class="field-hp" aria-hidden="true">${q.hp}<input name="website" type="text" tabindex="-1" autocomplete="off"></label>
<label class="field-check"><input name="consent" type="checkbox" value="1" required><span>${q.consent.replace("<a>", `<a href="${PAGES.privacy[l]}" target="_blank" rel="noopener">`)}</span></label>
<p class="quote-status" data-quote-status role="status" hidden></p>
<button class="hm-btn hm-btn-red" type="submit">${q.submit}</button>
<p class="quote-or" aria-hidden="true"><span>${q.or}</span></p>
<button class="hm-btn quote-wa" type="button" data-wa-quote>${WA}<span>${q.wa}</span></button>
</form></div></section></main>`;
  return page({ l, url, title: q.metaTitle, meta: q.metaDesc, img: "urun/dairesel-kesim-makinesi-1-1000.webp", robots: "noindex, follow", body, ld: [{ "@type": "WebPage", url: SITE + url, name: q.metaTitle, inLanguage: LANG[l].html }] });
}
function privacyPage(l) {
  const { site } = D[l], p = site.privacy, url = PAGES.privacy[l];
  const body = `<main id="main" class="hm pr"><section class="pr-hero pr-hero-cat"><div class="container">${crumbs(l, [], p.title)}<h1>${p.title}</h1><p class="pr-lead">${p.lead}</p></div></section>
<section class="pr-sec"><div class="rmk5p"><article class="xln8w">${p.sections.map(([h, x]) => `<h2>${h}</h2>${x.map((t) => `<p>${t}</p>`).join("")}`).join("\n")}</article></div></section></main>`;
  return page({ l, url, title: `${p.title} | Ceka`, meta: p.metaDesc, img: "logo/ceka-bull.png", body, ld: [{ "@type": "WebPage", url: SITE + url, name: p.title, inLanguage: LANG[l].html }, crumbsLd([[site.ui.home, PAGES.home[l]], [p.title, url]])] });
}

/* ---------- Blog yazısı ve ülke/bölge sayfası ---------- */
function resolveLinks(l, html) {
  return html.replace(/href="(product|cat|post|market):([^"]+)"/g, (m, t, k) => {
    const u = t === "product" ? D[l].products[k] && D[l].products[k].url : t === "cat" ? PAGES[k] && PAGES[k][l] : (t === "post" ? D[l].posts : D[l].markets).find((x) => x.slug === k)?.url;
    if (!u) throw new Error(`${l}: bağlantı çözülemedi ${m}`);
    return `href="${u}"`;
  });
}
function articleParts(l, a) {
  const html = resolveLinks(l, a.body);
  const heads = [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => [m[1], strip(m[2])]);
  const faqPart = html.split('<h2 id="faq">')[1] || "", faq = [...faqPart.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>\s*((?:<(?:p|ul|ol)[\s\S]*?<\/(?:p|ul|ol)>\s*)+)/g)].map((m) => [strip(m[1]), strip(m[2])]);
  const i = html.indexOf("<h2 "), ui = D[l].site.ui;
  const toc = `<nav class="blog-toc" aria-label="${esc(ui.toc)}"><strong>${ui.toc}</strong><ol>${heads.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join("")}</ol></nav>`;
  const tags = a.tags.split(/[,،]/).map((x) => x.trim()).filter(Boolean);
  return { html: html.slice(0, i) + toc + html.slice(i), faq, tags };
}
const sized = (img, w) => { const s = img.replace(/\.(webp|png|jpe?g)$/, `-${w}.webp`); return fs.existsSync(`${ROOT}/assets/img/${s}`) ? s : null; };
const dims = {}; const imgSize = (f) => dims[f] || (dims[f] = (() => { const b = fs.readFileSync(`${ROOT}/assets/img/${f}`); if (b.toString("latin1", 8, 12) === "WEBP") { const t = b.toString("latin1", 12, 16); if (t === "VP8 ") return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]; if (t === "VP8L") { const n = b.readUInt32LE(21); return [(n & 16383) + 1, ((n >> 14) & 16383) + 1]; } if (t === "VP8X") return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]; } if (b.toString("latin1", 1, 4) === "PNG") return [b.readUInt32BE(16), b.readUInt32BE(20)]; return [1200, 800]; })());
function postPage(l, a) {
  const ui = D[l].site.ui, { html, faq, tags } = articleParts(l, a), [w, h] = imgSize(a.img), s = sized(a.img, 800);
  const others = [...D[l].posts.filter((x) => x.slug !== a.slug).slice(0, 5).map((x) => [x.url, x.h1]), ...D[l].markets.slice(0, 3).map((x) => [x.url, x.h1])];
  const date = new Date(TODAY).toLocaleDateString({ tr: "tr-TR", en: "en-GB", ru: "ru-RU", ar: "ar-EG-u-nu-latn", ben: "bn-BD", fr: "fr-FR", id: "id-ID" }[l], { day: "numeric", month: "long", year: "numeric" });
  const srcset = s ? ` srcset="{R}assets/img/${s} 800w, {R}assets/img/${a.img} ${w}w" sizes="(max-width: 991px) 100vw, 900px"` : "";
  const body = `<main id="main"><section class="rkm9x"><div class="vnx7k"><span class="plw4m">${a.tag}</span><h1 class="hkx3n">${a.h1}</h1>
<div class="mqz8p"><span><i class="bi bi-calendar3" aria-hidden="true"></i> <time datetime="${TODAY}">${date}</time></span><span><i class="bi bi-clock" aria-hidden="true"></i> ${a.read} ${ui.minRead}</span></div></div></section>
<section class="bxn6t"><div class="vnx7k"><img src="{R}assets/img/${s || a.img}"${srcset} width="${w}" height="${h}" alt="${esc(a.imgAlt)}" class="zkw9m" fetchpriority="high" decoding="async"></div></section>
<section class="bxn6t"><div class="rmk5p"><article class="xln8w">
${html}
<div class="blog-cta"><h2>${ui.ctaTitle}</h2><p>${ui.ctaText}</p><div class="blog-cta-actions"><button type="button" class="btn blog-cta-wa" data-wa-open data-wa-topic="${esc(strip(a.h1))}">${ui.ctaWa}</button><a class="btn blog-cta-link" href="${PAGES.contact[l]}">${ui.ctaContact}</a></div></div>
<div class="blog-related"><h2>${ui.relatedPosts}</h2><ul>${others.map(([u, t]) => `<li><a href="${u}">${t}</a></li>`).join("")}</ul></div>
<div class="vkx9p">${tags.map((t) => `<span class="qtm5n">${t}</span>`).join("")}</div>
</article></div></section></main>`;
  return page({ l, url: a.url, title: a.title, meta: a.meta, img: a.img, imgAlt: a.imgAlt, type: "article", section: "blog", body,
    dates: `<meta property="article:published_time" content="${TODAY}">\n<meta property="article:modified_time" content="${TODAY}">\n`,
    ld: [{ "@type": "BlogPosting", headline: cut(plainText(a.h1), 110), description: plainText(a.meta), image: [`${SITE}/assets/img/${a.img}`], datePublished: TODAY, dateModified: TODAY, inLanguage: LANG[l].html, author: { "@type": "Organization", name: "Ceka Mezbaha", url: SITE + "/" }, publisher: ORG, mainEntityOfPage: { "@type": "WebPage", "@id": SITE + a.url }, keywords: tags.join(", ") }, crumbsLd([[ui.home, PAGES.home[l]], [NAV.blog[l], PAGES.blog[l]], [a.h1, a.url]]), ...(faq.length ? [faqLd(faq)] : [])] });
}
function marketPage(l, a) {
  const { site, markets } = D[l], ui = site.ui, { html, faq, tags } = articleParts(l, a), [w, h] = imgSize(a.img), s = sized(a.img, 800);
  const srcset = s ? ` srcset="{R}assets/img/${s} 800w, {R}assets/img/${a.img} ${w}w" sizes="(max-width: 991px) 94vw, 560px"` : "";
  const body = `<main id="main" class="hm pr">
<section class="pr-hero pr-hero-market"><div class="container pr-market-grid"><div>${crumbs(l, [], a.country)}<h1>${a.h1}</h1><p class="pr-lead">${a.card}</p>
<div class="hm-actions"><a class="hm-btn hm-btn-red" href="${PAGES.contact[l]}">${ui.ctaContact}${ARROW}</a><button type="button" class="hm-btn hm-btn-line" data-wa-open data-wa-topic="${esc(strip(a.h1))}">${WA}<span>${ui.ctaWa}</span></button></div></div>
<div class="pr-market-img"><img src="{R}assets/img/${s || a.img}"${srcset} width="${w}" height="${h}" alt="${esc(a.imgAlt)}" fetchpriority="high" decoding="async"></div></div></section>
<section class="pr-sec"><div class="rmk5p"><article class="xln8w">${html}</article></div></section>
<section class="pr-sec pr-related"><div class="container"><h2>${ui.products}</h2>${catCards(l, "")}</div></section>
${quoteBox(l, strip(a.h1))}
${markets.length > 1 ? `<section class="pr-sec pr-markets"><div class="container"><h2>${ui.markets}</h2><div class="hm-chips">${markets.filter((m) => m.slug !== a.slug).map((m) => `<a class="hm-btn hm-btn-ghost" href="${m.url}">${m.country}${ARROW}</a>`).join("")}</div></div></section>` : ""}
</main>`;
  const area = a.iso.split(",").map((x) => x.trim());
  return page({ l, url: a.url, title: a.title, meta: a.meta, img: a.img, imgAlt: a.imgAlt, body,
    ld: [{ "@type": "Service", "@id": SITE + a.url + "#service", name: plainText(a.h1), description: plainText(a.meta), serviceType: plainText(site.ui.products), provider: { "@id": SITE + "/#organization" }, areaServed: area[0] === "TR" ? { "@type": "AdministrativeArea", name: a.country, containedInPlace: { "@type": "Country", name: "TR" } } : area.map((x) => ({ "@type": "Country", name: x })), url: SITE + a.url, inLanguage: undefined }, { ...ORG, telephone: "+90 538 237 43 89", email: "info@cekamezbaha.com", address: { "@type": "PostalAddress", streetAddress: "Saray, 5. Cd. No:19/D", postalCode: "06378", addressLocality: "Kahramankazan", addressRegion: "Ankara", addressCountry: "TR" } }, crumbsLd([[ui.home, PAGES.home[l]], [a.country, a.url]]), ...(faq.length ? [faqLd(faq)] : [])] });
}

/* ---------- fr/ ve id/ çekirdek sayfaları (en/ kaynağından) ---------- */
const CORE = { index: "home", "about-us": "about", contact: "contact", gallery: "gallery", references: "refs", "small-scale-slaughterhouse-facility": "facility_small", "industrial-slaughterhouse-facility": "facility_industrial", "what-are-slaughterhouse-systems": "article_systems" };
const EN2KEY = {}; for (const g in GROUPS) if (GROUPS[g].en) EN2KEY[GROUPS[g].en] = g;
const mapEn = (l, u) => { // /en/... → /<dil>/...
  const m = u.match(/^([^#?]*)(.*)$/), k = EN2KEY[m[1]]; if (k && GROUPS[k][l]) return GROUPS[k][l] + m[2];
  if (/line-flow|hygiene-barriers|set-up/.test(u)) return PAGES.article_systems[l]; return PAGES.home[l];
};
function corePages(l) {
  const { PAGES: LIST, walk } = require("./pages-i18n.js"), src = json(C + "/_pages.en.json"), tr = json(`${C}/${l}/pages.json`), M = {};
  for (const p of LIST) src[p].forEach((t, i) => { M[t] = tr[p][i]; });
  for (const p of LIST) {
    const url = PAGES[CORE[p]][l]; let h = read(`${ROOT}/en/${p}.html`).replace(/\s*<!-- build:(pdf|markets) -->[\s\S]*?<!-- \/build:\1 -->/g, ""), miss = 0;
    h = walk(h, (t) => { const k = t.replace(/\s+/g, " "); if (M[k] === undefined) { miss++; return t; } return M[k]; });
    h = h.replace(/<html lang="en"/, `<html lang="${LANG[l].html}"`).replace(/content="en_US"/, `content="${LANG[l].og}"`)
      .replace(/"inLanguage": ?"en[^"]*"/g, `"inLanguage": "${LANG[l].html}"`)
      .replace(/https:\/\/cekamezbaha\.com(\/en\/[^"#<\s]*)/g, (m, u) => SITE + mapEn(l, u)).replace(/(href|data-card-link)="(\/en\/[^"]*)"/g, (m, a, u) => `${a}="${mapEn(l, u)}"`)
      .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${SITE}${url}">`).replace(/i18n\/en\.js/g, `i18n/${l}.js`);
    if (miss) console.log(`  ${l}/${p}: ${miss} metin çevrilmemiş`);
    write(url, h);
  }
}
const blogCard = (l, a) => `<div class="col-lg-4 col-md-6"><div class="vtn6x"><div class="pzm3w"><img loading="lazy" decoding="async" src="{R}assets/img/${sized(a.img, 800) || sized(a.img, 600) || a.img}" alt="${esc(a.imgAlt)}" width="800" height="500"><div class="xlk9r">${a.tag}</div></div><div class="qhn5t"><div class="wpk7m"><span><i class="bi bi-calendar3" aria-hidden="true"></i> ${TODAY.split("-").reverse().join(".")}</span><span><i class="bi bi-clock" aria-hidden="true"></i> ${a.read} ${D[l].site.ui.minRead}</span></div><h3 class="jrx4n"><a href="${a.url}">${a.h1}</a></h3><p class="mwz8p">${a.card}</p><a href="${a.url}" class="btq5k">${D[l].site.ui.readMore} <i class="bi bi-arrow-right" aria-hidden="true"></i></a></div></div></div>`;
function blogIndex(l) {
  const url = PAGES.blog[l], R = relRoot(url), cards = D[l].posts.map((a) => blogCard(l, a)).join("\n").replace(/\{R\}/g, R);
  if (["fr", "id"].includes(l)) {
    const t = { fr: ["Blog abattoir : guides et conseils | Ceka", "Guides pratiques sur la création d’un abattoir, l’abattage halal, l’Aïd et Tabaski, le coût des équipements et la chaîne du froid.", "Guides et conseils", "du terrain", "Création d’abattoir, abattage halal, équipements et chaîne du froid : nos réponses aux questions les plus fréquentes."], id: ["Blog RPH: Panduan Rumah Potong Hewan | Ceka", "Panduan praktis mendirikan RPH, sertifikasi halal, restraining box, persiapan kurban, biaya peralatan, dan rantai dingin karkas.", "Panduan dan Catatan", "dari Lapangan", "Pendirian RPH, sertifikasi halal, peralatan, dan rantai dingin: jawaban atas pertanyaan yang paling sering diajukan."] }[l], ui = D[l].site.ui;
    const body = `<main id="main" class="hm pr"><section class="pr-hero pr-hero-cat"><div class="container">${crumbs(l, [], NAV.blog[l])}<h1>${t[2]} <span class="fy8k2p">${t[3]}</span></h1><p class="pr-lead">${t[4]}</p></div></section><section class="bxn4k"><div class="mtp9q"><h2 class="visually-hidden">${NAV.blog[l]}</h2><div class="row g-4">${cards}</div></div></section></main>`;
    write(url, page({ l, url, title: t[0], meta: t[1], img: D[l].posts[0].img, section: "blog", body, ld: [{ "@type": "Blog", url: SITE + url, name: t[0], description: t[1], inLanguage: LANG[l].html, publisher: ORG }, crumbsLd([[ui.home, PAGES.home[l]], [NAV.blog[l], url]])] }));
    return;
  }
  let h = read(fileOf(url)); const block = `<!-- build:posts -->\n${cards}\n<!-- /build:posts -->`;
  h = /<!-- build:posts -->/.test(h) ? h.replace(/<!-- build:posts -->[\s\S]*?<!-- \/build:posts -->/, () => block) : h.replace("<!-- new-posts -->", () => block + "\n<!-- new-posts -->");
  write(url, h);
}

/* ---------- Ana sayfa ve kurban tesisleri: ürün verisinden beslenen bölümler ---------- */
const between = (h, a, b, html) => { const i = h.indexOf(a), j = h.indexOf(b, i); return i < 0 || j < 0 ? h : h.slice(0, i) + html + h.slice(j + b.length); };
function homeParts(l, h) {
  const R = relRoot(PAGES.home[l]), pr = D[l].products;
  h = h.replace(/(<a class="hm-row[^"]*" href=")[^"]*("\s*>\s*<img[^>]*cozum-soguk-oda)/, `$1${PAGES.soguk[l]}$2`).replace(/(<li><a href=")[^"]*("><img src="[^"]*cozum-soguk-oda)/, `$1${PAGES.soguk[l]}$2`);
  if (!PAGES.article_systems[l]) h = h.replace(/(<a class="hm-row[^"]*" href=")[^"]*("\s*>\s*<img[^>]*cozum-otomasyon)/, `$1${pr["et-yukleme-robotu"].url}$2`);
  const M = [["dairesel-kesim-makinesi", "dairesel-kesim-makinesi"], ["koyun-sabitleme-kaldirma", "koyun-sabitleme-kaldirma"], ["kucukbas-kaldirma-elevatoru", "kucukbas-kaldirma-elevatoru"], ["dos-acma-testeresi", "dos-acma-testeresi"], ["kucukbas-kaldirma-makinesi", "kucukbas-kaldirma-makinesi"]];
  h = between(h, '<ul class="hm-mach-row"', "</ul>", `<ul class="hm-mach-row" style="--n:5">${M.map(([k, f]) => `\n        <li><a href="${pr[k].url}"><span class="hm-mach-cap"><img loading="lazy" decoding="async" src="${R}assets/img/anasayfa/makine-${f}.webp" width="480" height="720" alt=""></span><h3>${pr[k].name}</h3></a></li>`).join("")}\n      </ul>`);
  const mk = D[l].markets, sec = mk.length ? `<!-- build:markets -->\n  <section class="hm-sec hm-markets"><div class="container"><h2>${D[l].site.ui.markets}</h2><div class="hm-chips-links">${mk.map((m) => `<a class="hm-btn hm-btn-ghost" href="${m.url}">${m.country}${ARROW}</a>`).join("")}</div></div></section>\n<!-- /build:markets -->` : "";
  h = h.replace(/\s*<!-- build:markets -->[\s\S]*?<!-- \/build:markets -->/, "").replace(/(\s*<section class="hm-sec hm-cta">)/, (m) => "\n" + sec + m);
  const areas = [...new Set(["TR", ...mk.flatMap((m) => m.iso.split(",").map((x) => x.trim()))])], names = new Intl.DisplayNames([LANG[l].html], { type: "region" });
  return h.replace(/"areaServed": ?\[[^\]]*\]/, `"areaServed": ${JSON.stringify(areas.map((a) => ({ "@type": "Country", name: names.of(a) })))}`);
}
const SACR = ["kesim-hucresi", "kanama-hatti", "deri-yuzme-platformu", "kaldirma-vinci", "aktarma-vinci", "ceyrekleme-elevatoru", "ceyrekleme-makinesi", "aktarma-platformu", "kuyruk-acma-platformu", "iskembe-platformu", "karkas-platformu", "karkas-kantari", "sigir-isleme-kancasi", "kanama-kancasi", "kanca-indirme-makinesi", "kanama-kanali"];
function sacrificialParts(l, h) {
  const R = relRoot(PAGES.facility_sacrificial[l]);
  h = h.replace(/<div class="mt1r-overlay"[\s\S]*?<script>\s*const products = \[[\s\S]*?<\/script>\s*/, "");
  h = h.replace(/<div class="[^"]*"[^>]*id="productGrid"[^>]*>[\s\S]*?<!-- \/build:grid --><\/div>|<div class="[^"]*"[^>]*id="productGrid"[^>]*>\s*<\/div>/, () => `<div class="pr pr-embed" id="productGrid"><div class="pr-grid">${SACR.map((k) => card(l, D[l].products[k])).join("\n").replace(/\{R\}/g, R)}</div><!-- /build:grid --></div>`);
  return /urun\.css/.test(h) ? h : h.replace(/(<link rel="stylesheet" href="[^"]*main\.css[^>]*>)/, `$1\n<link rel="stylesheet" href="${R}assets/css/urun.css?v=${V}">`);
}

function facilityPdf(l, key, h) {
  const url = PAGES[key][l], R = relRoot(url), label = strip((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "");
  h = h.replace(/\s*<!-- build:pdf -->[\s\S]*?<!-- \/build:pdf -->/, "");
  const block = `\n<!-- build:pdf -->\n<section class="pdf-sec pdf-sec-page"><div class="container">${pdfCard(l, pdfName(PAGES[key].tr), label).replace(/\{R\}/g, R)}</div></section>\n<!-- /build:pdf -->`;
  return h.replace(/\s*<section class="(?:ct7k3n|seo9-faq)"/, (m) => block + m);
}

/* ---------- Üretim ---------- */
const NEW = []; // site haritasına bugünün tarihiyle girecek adresler
const out = (url, html, map = true) => { write(url, html); if (map) NEW.push(url); };
// 1) Dil verileri
fs.mkdirSync(ROOT + "/assets/js/i18n", { recursive: true });
const pick = (o, l) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v[l]]));
for (const l of ready) {
  const p = D[l].products, data = { lang: l, langs: ready.map((x) => ({ id: x, name: LANG[x].name, code: LANG[x].code, html: LANG[x].html, hreflang: LANG[x].hreflang, base: LANG[x].base, flag: LANG[x].flag })),
    pages: Object.fromEntries(["home", "about", "products", "refs", "gallery", "blog", "contact", "cart", "privacy"].map((k) => [k, PAGES[k][l]])),
    nav: pick(NAV, l), foot: pick(FOOT, l), pdf: pick(PDF, l), cats: CATS.map((c) => ({ url: PAGES[c.key][l], icon: c.icon, title: c.title[l], desc: c.desc[l] })),
    featured: FEATURED.map((k) => ({ url: p[k].url, title: p[k].name })), markets: D[l].markets.map((m) => [m.country, m.url]), cart: D[l].site.cartJs };
  fs.writeFileSync(`${ROOT}/assets/js/i18n/${l}.js`, `/* _src/build.js üretir; elle düzenlemeyin */\nwindow.CEKA=${JSON.stringify(data)};\n`);
}
// 2) Sayfalar
for (const l of ready) {
  for (const p of Object.values(D[l].products)) out(p.url, productPage(l, p));
  for (const c of CATS) out(PAGES[c.key][l], categoryPage(l, c.key));
  out(PAGES.products[l], indexPage(l)); out(PAGES.cart[l], cartPage(l), false); out(PAGES.privacy[l], privacyPage(l));
  for (const a of D[l].posts) out(a.url, postPage(l, a));
  for (const a of D[l].markets) out(a.url, marketPage(l, a));
}
// 3) Elle yazılmış sayfalar: betikler, hreflang, sürüm
const walkDir = (d, a = []) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { if (/^(\.|_|assets|api|node_modules)/.test(f.name)) continue; const q = path.join(d, f.name); if (f.isDirectory()) walkDir(q, a); else if (f.name.endsWith(".html")) a.push(q); } return a; };
const langOf = (url) => LANGS.find((l) => l !== "tr" && url.startsWith(LANG[l].base)) || "tr";
const urlOf = (f) => { const u = "/" + path.relative(ROOT, f).replace(/\\/g, "/").replace(/\.html$/, ""); return u.replace(/(^|\/)index$/, "$1"); };
const touch = (f) => {
  const url = urlOf(f), l = langOf(url), R = url === "/404" ? "/" : relRoot(url); let h = read(f); const o = h;
  if (/navbarss?\.js/.test(h)) {
    h = h.replace(/<script src="[^"]*navbarss?\.js[^"]*" defer><\/script>/, `<script src="${R}assets/js/i18n/${l}.js?v=${V}" defer></script>\n<script src="${R}assets/js/nav.js?v=${V}" defer></script>`).replace(/<script src="[^"]*\/footer\.js[^"]*" defer><\/script>/, `<script src="${R}assets/js/footer.js?v=${V}" defer></script>`);
  }
  h = h.replace(/<img([^>]*?) src="https:\/\/cekamezbaha\.com\/assets\//g, `<img$1 src="${R}assets/`);
  h = h.replace(/\?v=\d{8,}/g, "?v=" + V);
  const alt = alternates(url);
  if (alt) { h = h.replace(/\s*<link rel="alternate"[^>]*hreflang="[^"]*"[^>]*>/g, "").replace(/(<link rel="canonical"[^>]*>)/, (m) => m + "\n" + alt); }
  if (/class="rkm9x"/.test(h) && !/data-section=/.test(h)) h = h.replace("<body ", '<body data-section="blog" ');
  if (h !== o) fs.writeFileSync(f, h);
};
walkDir(ROOT).forEach(touch);
for (const l of ["fr", "id"]) if (ready.includes(l)) { corePages(l); for (const p in CORE) NEW.push(PAGES[CORE[p]][l]); }
for (const l of ready) if (D[l].posts.length) { blogIndex(l); NEW.push(PAGES.blog[l]); }
for (const l of ready) { const f = fileOf(PAGES.home[l]); fs.writeFileSync(f, homeParts(l, read(f))); if (PAGES.facility_sacrificial[l]) { const q = fileOf(PAGES.facility_sacrificial[l]); fs.writeFileSync(q, sacrificialParts(l, read(q))); } }
for (const l of ready) for (const k of ["facility_small", "facility_industrial", "facility_sacrificial"]) if (PAGES[k][l]) { const f = fileOf(PAGES[k][l]); fs.writeFileSync(f, facilityPdf(l, k, read(f))); }
walkDir(ROOT).forEach(touch); // yeni üretilen çekirdek sayfaların hreflang etiketleri
// 4) Teklif formu ürün listesi
fs.writeFileSync(ROOT + "/api/urunler.json", JSON.stringify(Object.values(D.tr.products).map((p) => ({ id: p.key, name: p.name })), null, 1));
// PDF adları listesi (hangi dosya hangi sayfada, hangi dilde var)
const PDFPAGE = Object.fromEntries([...Object.values(D.tr.products).map((p) => [pdfName(p.url), p.url]), ...CATS.map((c) => [pdfName(PAGES[c.key].tr), PAGES[c.key].tr]), ...["facility_small", "facility_industrial", "facility_sacrificial"].map((k) => [pdfName(PAGES[k].tr), PAGES[k].tr]), ["genel-katalog", PAGES.products.tr]]);
const order = ["genel-katalog", ...CATS.map((c) => pdfName(PAGES[c.key].tr)), ...["facility_small", "facility_industrial", "facility_sacrificial"].map((k) => pdfName(PAGES[k].tr))], names = [...order, ...Object.keys(PDFPAGE).filter((n) => !order.includes(n))];
fs.writeFileSync(__dirname + "/PDF-LISTESI.md", `# PDF dosya adları\n\nPDF'i \`assets/pdf/<dil>/\` klasörüne aşağıdaki adla koyun. Ad bütün dillerde aynıdır, yalnızca klasör değişir\n(tr, en, ru, ar, ben, fr, id). İkinci dosya için sonuna -2 ekleyin (ör. \`klasik-kesim-hucresi-2.pdf\`).\nBu listeyi \`node _src/build.js\` yeniler.\n\n| Dosya adı | Türkçe sayfa | ${LANGS.join(" | ")} |\n|---|---|${LANGS.map(() => ":-:").join("|")}|\n${names.map((n) => `| ${n}.pdf | ${PDFPAGE[n]} | ${LANGS.map((l) => (pdfFiles(l, n).length ? "✓" : "")).join(" | ")} |`).join("\n")}\n`);
for (const l of LANGS) for (const f of fs.existsSync(`${ROOT}/assets/pdf/${l}`) ? fs.readdirSync(`${ROOT}/assets/pdf/${l}`) : []) if (!f.startsWith(".") && !(/\.pdf$/.test(f) && (PDFPAGE[f.slice(0, -4)] || PDFPAGE[f.replace(/-[2-5]\.pdf$/, "")]))) console.log(`UYARI assets/pdf/${l}/${f}: bu ada karşılık gelen sayfa yok (bkz. _src/PDF-LISTESI.md)`);
// 5) Site haritası
const old = {}; if (fs.existsSync(ROOT + "/sitemap.xml")) for (const m of read(ROOT + "/sitemap.xml").matchAll(/<loc>https:\/\/cekamezbaha\.com([^<]*)<\/loc>\s*<lastmod>([^<]*)</g)) old[m[1]] = m[2];
const fresh = new Set([...NEW, ...ready.map((l) => PAGES.home[l])]), urls = walkDir(ROOT).map(urlOf).filter((u) => u !== "/404" && !/content="noindex/.test(read(fileOf(u))));
urls.sort((a, b) => LANGS.indexOf(langOf(a)) - LANGS.indexOf(langOf(b)) || a.length - b.length || a.localeCompare(b));
fs.writeFileSync(ROOT + "/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map((u) => { const g = GROUPS[urlKey[u]], alts = g ? LANGS.filter((l) => g[l] && ready.includes(l)) : []; return `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${fresh.has(u) ? TODAY : old[u] || TODAY}</lastmod>${alts.length > 1 ? "\n" + alts.map((l) => `    <xhtml:link rel="alternate" hreflang="${LANG[l].hreflang}" href="${SITE}${g[l]}" />`).join("\n") + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${g.tr || g.en}" />` : ""}\n  </url>`; }).join("\n")}\n</urlset>\n`);
console.log("diller:", ready.join(" "), "| sayfa:", urls.length, "| üretilen:", NEW.length);
