/* Ceka Mezbaha — footer (tüm diller). Metinler: window.CEKA.foot (assets/js/i18n/<dil>.js) */
(() => {
  "use strict";
  const C = window.CEKA;
  const SRC = (document.currentScript && document.currentScript.src) || location.href;
  const V = (SRC.match(/\?.*$/) || [""])[0];
  if (C) {
    const init = () => {
      if (document.querySelector("footer#footer")) return;
      const F = C.foot, T = C.nav, u = (k) => C.local(C.pages[k]);
      const pill = (url, text) => `<a class="cf-pill" href="${C.local(url)}">${text}</a>`;
      const social = [["instagram", "Instagram", "https://www.instagram.com/cekamezbahasistemleri/"], ["facebook", "Facebook", "https://www.facebook.com/cekamezbaha/"], ["linkedin", "LinkedIn", "https://www.linkedin.com/company/ceka-mezbaha/"]];
      document.body.insertAdjacentHTML("beforeend", `
  <footer id="footer" class="footer cf">
    <div class="container">
      <div class="cf-cta">
        <div class="cf-cta-text"><p class="cf-cta-title">${F.ctaTitle}</p><p class="cf-cta-sub">${F.ctaSub}</p></div>
        <div class="cf-cta-actions">
          <button type="button" class="cf-pill cf-pill-light" data-wa-open><svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3C9 3 3.27 8.72 3.27 15.76c0 2.25.59 4.45 1.71 6.39L3.16 29l7.03-1.84a12.7 12.7 0 0 0 5.85 1.43h.01c7.04 0 12.77-5.72 12.77-12.76C28.82 8.72 23.08 3 16.04 3zm0 23.42h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.17 1.09 1.11-4.07-.25-.42a10.57 10.57 0 0 1-1.62-5.65c0-5.85 4.77-10.6 10.64-10.6 2.84 0 5.5 1.1 7.51 3.11a10.53 10.53 0 0 1 3.11 7.5c0 5.85-4.77 10.75-10.53 10.75zm5.84-7.94c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z"/></svg><span>${F.wa}</span></button>
          <a class="cf-pill cf-pill-line" href="tel:+905382374389"><i class="bi bi-telephone-fill" aria-hidden="true"></i><span dir="ltr">+90 538 237 43 89</span></a>
        </div>
      </div>
      <div class="cf-grid">
        <div class="cf-col cf-about">
          <a class="cf-brand" href="${u("home")}" aria-label="${F.company}">
            <img src="${C.root}assets/img/logo/ceka-bull.png" width="56" height="56" alt="" loading="lazy" decoding="async">
            <span class="cf-brand-text"><strong dir="ltr">CEKA</strong><small>${F.brand}</small></span>
          </a>
          <p class="cf-tag">${F.tag}</p>
          <div class="cf-pills cf-contact">
            <a class="cf-pill" href="mailto:info@cekamezbaha.com"><i class="bi bi-envelope-fill" aria-hidden="true"></i><span dir="ltr">info@cekamezbaha.com</span></a>
            <span class="cf-pill cf-pill-plain"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i>Saray, 5. Cd. No:19/D, 06378 Kahramankazan / Ankara</span>
          </div>
        </div>
        <nav class="cf-col" aria-label="${T.products}">
          <p class="cf-title">${T.products}</p>
          <div class="cf-pills">${C.cats.map((c) => pill(c.url, c.title)).join("")}${C.featured.slice(0, 2).map((f) => pill(f.url, f.title)).join("")}</div>
        </nav>
        <nav class="cf-col" aria-label="${F.corporate}">
          <p class="cf-title">${F.corporate}</p>
          <div class="cf-pills">${["about", "refs", "gallery", "blog", "contact"].map((k) => pill(C.pages[k], T[k])).join("")}</div>
          ${C.markets.length ? `<p class="cf-title cf-title-gap">${F.markets}</p><div class="cf-pills">${C.markets.map((m) => pill(m[1], m[0])).join("")}</div>` : ""}
        </nav>
      </div>
      <div class="cf-bottom">
        <bdi>&copy; ${new Date().getFullYear()} ${F.company}</bdi>
        <div class="cf-social" role="group" aria-label="${F.social}">${social.map((s) => `<a class="cf-pill cf-icon" href="${s[2]}" aria-label="${s[1]}" title="${s[1]}" target="_blank" rel="noopener noreferrer"><i class="bi bi-${s[0]}" aria-hidden="true"></i></a>`).join("")}</div>
        <span class="cf-meta"><a href="${u("privacy")}">${F.privacy}</a><span class="cf-dot" aria-hidden="true">·</span><a href="/sitemap.xml">${F.sitemap}</a><span class="cf-dot" aria-hidden="true">·</span>${F.design} <a href="https://artegama.com/">Artegama</a></span>
      </div>
    </div>
  </footer>`);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  }
  // Ürün sayfası: küçük görsele basınca ana görsel değişir
  document.addEventListener("click", (e) => {
    const b = e.target.closest?.(".pr-thumbs button");
    if (!b) return;
    const main = document.querySelector(".pr-main-img img"), t = b.querySelector("img");
    main.srcset = t.srcset; main.src = t.src;
    b.parentElement.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  });
  // PDF kartları: site yeniden derlenmeden sunucuya yüklenen dosyayı bulur (assets/pdf/<dil>/<ad>.pdf)
  const findPdf = async (card) => {
    const url = C.root + card.dataset.pdf;
    try {
      const r = await fetch(url, { method: "HEAD" });
      if (!r.ok || !/pdf/.test(r.headers.get("content-type") || "")) return;
      const size = Number(r.headers.get("content-length")), a = document.createElement("a");
      a.className = "hm-btn hm-btn-red"; a.href = url; a.download = ""; a.target = "_blank"; a.rel = "noopener"; a.textContent = card.dataset.pdfLabel;
      card.querySelector(".pdf-act").replaceChildren(a);
      const m = document.createElement("span");
      m.dir = "ltr";
      m.textContent = `PDF · \u2068${card.dataset.pdfLang}\u2069${size ? ` · ${size < 1e6 ? Math.max(1, Math.round(size / 1e3)) + " KB" : (size / 1e6).toFixed(1) + " MB"}` : ""}`;
      card.querySelector("p").replaceChildren(m);
    } catch (e) { /* dosya yok: istek düğmesi kalır */ }
  };
  const cards = document.querySelectorAll(".pdf-card[data-pdf]");
  if (C && cards.length && location.protocol.startsWith("http") && !window.PV && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting) { io.unobserve(x.target); findPdf(x.target); } }), { rootMargin: "300px" });
    cards.forEach((c) => io.observe(c));
  }
  // WhatsApp formu, kaydırma animasyonu, header gizleme ve yukarı çık butonu
  ["whatsapp.js", "reveal.js", "scroll-ui.js"].forEach((name) => {
    const s = document.createElement("script");
    s.src = new URL(name + V, SRC).href;
    s.defer = true;
    document.head.appendChild(s);
  });
})();
