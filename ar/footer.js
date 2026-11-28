// Footer (ar) — koyu zemin, pill bağlantılar, silik CEKA yazısı
document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector("footer#footer")) return;
  const year = new Date().getFullYear();
  const footerHTML = `
  <footer id="footer" class="footer cf">
    <div class="container">
      <div class="cf-cta">
        <div>
          <p class="cf-cta-title">لنتحدث عن مشروعك</p>
          <p class="cf-cta-sub">أخبرنا بالطاقة المطلوبة وسنجهز لك الخط المناسب وعرض السعر.</p>
        </div>
        <div class="cf-cta-actions">
          <button type="button" class="cf-pill cf-pill-accent" data-wa-open>اطلب عرض سعر عبر واتساب <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M3 8h10M9 4l4 4-4 4"/></svg></button>
          <a class="cf-pill cf-pill-ghost" href="tel:+905382374389"><i class="bi bi-telephone-fill" aria-hidden="true"></i><span dir="ltr">+90 538 237 43 89</span></a>
        </div>
      </div>
      <div class="cf-grid">
        <div class="cf-col">
          <p class="cf-tag">حلول صحية ومتينة لمعدات المسالخ وخطوط الذبح</p>
          <p class="cf-line"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i>Saray, 5. Cd. No:19/D, 06378 Kahramankazan / Ankara</p>
          <p class="cf-line"><i class="bi bi-envelope-fill" aria-hidden="true"></i><a href="mailto:info@cekamezbaha.com">info@cekamezbaha.com</a></p>
          <div class="cf-social" role="group" aria-label="وسائل التواصل">
            <a class="cf-pill cf-icon" href="https://www.instagram.com/cekamezbaha/" aria-label="Instagram" title="Instagram" target="_blank" rel="noopener noreferrer"><i class="bi bi-instagram" aria-hidden="true"></i></a>
            <a class="cf-pill cf-icon" href="https://www.facebook.com/cekamezbaha/" aria-label="Facebook" title="Facebook" target="_blank" rel="noopener noreferrer"><i class="bi bi-facebook" aria-hidden="true"></i></a>
            <a class="cf-pill cf-icon" href="https://www.linkedin.com/company/ceka-mezbaha/" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer"><i class="bi bi-linkedin" aria-hidden="true"></i></a>
          </div>
        </div>
        <nav class="cf-col" aria-label="المنتجات">
          <p class="cf-head">المنتجات</p>
          <div class="cf-pills">
            <a class="cf-pill" href="/ar/cattle-slaughter-equipment">ذبح الأبقار</a>
            <a class="cf-pill" href="/ar/small-ruminant-slaughter-equipment">ذبح الأغنام</a>
            <a class="cf-pill" href="/ar/sheep-restraining-and-lifting-machine">تثبيت ورفع الأغنام</a>
            <a class="cf-pill" href="/ar/hygiene-equipment">معدات النظافة</a>
            <a class="cf-pill" href="/ar/deboning-packaging">معدات التقطيع</a>
          </div>
        </nav>
        <nav class="cf-col" aria-label="الشركة">
          <p class="cf-head">الشركة</p>
          <div class="cf-pills">
            <a class="cf-pill" href="/ar/about-us">من نحن</a>
            <a class="cf-pill" href="/ar/references">المراجع</a>
            <a class="cf-pill" href="/ar/gallery">المعرض</a>
            <a class="cf-pill" href="/ar/blog">المدونة</a>
            <a class="cf-pill" href="/ar/contact">اتصل بنا</a>
          </div>
        </nav>
      </div>
      <a class="cf-word" href="/ar/" aria-label="Ceka Mezbaha Sistemleri" dir="ltr" tabindex="-1">CEKA</a>
      <div class="cf-bottom">
        <bdi>&copy; ${year} Ceka Mezbaha Sistemleri</bdi>
        <span><a href="/sitemap.xml">خريطة الموقع</a><span class="cf-dot" aria-hidden="true">·</span>Designed by <a href="https://artegama.com/">Artegama</a></span>
      </div>
    </div>
  </footer>`;
  document.body.insertAdjacentHTML("beforeend", footerHTML);
});

// WhatsApp teklif formu
(function () {
  var s = document.createElement("script");
  s.src = new URL("../assets/js/whatsapp.js?v=2026112812", (document.currentScript && document.currentScript.src) || location.href).href;
  s.defer = true;
  document.head.appendChild(s);
})();

// Kaydırma animasyonu (hafif, sayfa yüklendikten sonra)
(function () {
  var base = (document.currentScript && document.currentScript.src) || location.href;
  var s = document.createElement("script");
  s.src = new URL("../assets/js/reveal.js?v=2026112812", base).href;
  s.defer = true;
  document.head.appendChild(s);
})();

// Header gizle/göster ve yukarı çık butonu
(function () {
  var base = (document.currentScript && document.currentScript.src) || location.href;
  var s = document.createElement("script");
  s.src = new URL("../assets/js/scroll-ui.js?v=2026112812", base).href;
  s.defer = true;
  document.head.appendChild(s);
})();
