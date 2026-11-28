// Footer (tr) — koyu zemin, kırmızı teklif kartı, pill bağlantılar
(function () {
  const ASSET = new URL("./assets/", (document.currentScript && document.currentScript.src) || location.href).href;
  document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector("footer#footer")) return;
  const year = new Date().getFullYear();
  const footerHTML = `
  <footer id="footer" class="footer cf">
    <div class="container">
      <div class="cf-cta">
        <div class="cf-cta-text">
          <p class="cf-cta-title">Projeniz için konuşalım</p>
          <p class="cf-cta-sub">Kapasitenizi yazın, size uygun hattı ve teklifi hazırlayalım.</p>
        </div>
        <div class="cf-cta-actions">
          <button type="button" class="cf-pill cf-pill-light" data-wa-open><svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3C9 3 3.27 8.72 3.27 15.76c0 2.25.59 4.45 1.71 6.39L3.16 29l7.03-1.84a12.7 12.7 0 0 0 5.85 1.43h.01c7.04 0 12.77-5.72 12.77-12.76C28.82 8.72 23.08 3 16.04 3zm0 23.42h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.17 1.09 1.11-4.07-.25-.42a10.57 10.57 0 0 1-1.62-5.65c0-5.85 4.77-10.6 10.64-10.6 2.84 0 5.5 1.1 7.51 3.11a10.53 10.53 0 0 1 3.11 7.5c0 5.85-4.77 10.75-10.53 10.75zm5.84-7.94c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z"/></svg><span>WhatsApp ile Teklif Al</span></button>
          <a class="cf-pill cf-pill-line" href="tel:+905382374389"><i class="bi bi-telephone-fill" aria-hidden="true"></i><span dir="ltr">+90 538 237 43 89</span></a>
        </div>
      </div>
      <div class="cf-grid">
        <div class="cf-col cf-about">
          <a class="cf-brand" href="/" aria-label="Ceka Mezbaha Sistemleri">
            <img src="${ASSET}img/logo/ceka-bull.png" width="56" height="56" alt="" loading="lazy" decoding="async">
            <span class="cf-brand-text"><strong dir="ltr">CEKA</strong><small>Mezbaha Sistemleri</small></span>
          </a>
          <p class="cf-tag">Mezbaha ve kesimhane ekipmanlarında hijyenik, dayanıklı çözümler</p>
          <div class="cf-pills cf-contact" aria-label="İletişim">
            <a class="cf-pill" href="mailto:info@cekamezbaha.com"><i class="bi bi-envelope-fill" aria-hidden="true"></i>info@cekamezbaha.com</a>
            <span class="cf-pill cf-pill-plain"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i>Saray, 5. Cd. No:19/D, 06378 Kahramankazan / Ankara</span>
          </div>
        </div>
        <nav class="cf-col" aria-label="Ürünler">
          <p class="cf-title">Ürünler</p>
          <div class="cf-pills">
            <a class="cf-pill" href="/buyukbas-kesim-ekipmanlari">Büyükbaş Kesim</a>
            <a class="cf-pill" href="/kucukbas-kesim-ekipmanlari">Küçükbaş Kesim</a>
            <a class="cf-pill" href="/dairesel-kesim-makinesi">Dairesel Kesim Makinesi</a>
            <a class="cf-pill" href="/koyun-sabitleme-ve-kaldirma-makinasi">Koyun Sabitleme ve Kaldırma</a>
            <a class="cf-pill" href="/kurban-kesim-hijyen-ekipmanlari">Hijyen Ekipmanları</a>
            <a class="cf-pill" href="/kurban-kesim-parcalama-ekipmanlari">Parçalama Ekipmanları</a>
          </div>
        </nav>
        <nav class="cf-col" aria-label="Kurumsal">
          <p class="cf-title">Kurumsal</p>
          <div class="cf-pills">
            <a class="cf-pill" href="/hakkimizda">Hakkımızda</a>
            <a class="cf-pill" href="/referanslar">Referanslar</a>
            <a class="cf-pill" href="/galeri">Galeri</a>
            <a class="cf-pill" href="/blog">Blog</a>
            <a class="cf-pill" href="/iletisim">İletişim</a>
          </div>
        </nav>
      </div>
      <div class="cf-bottom">
        <bdi>&copy; ${year} Ceka Mezbaha Sistemleri</bdi>
        <div class="cf-social" role="group" aria-label="Sosyal medya">
          <a class="cf-pill cf-icon" href="https://www.instagram.com/cekamezbahasistemleri/" aria-label="Instagram" title="Instagram" target="_blank" rel="noopener noreferrer"><i class="bi bi-instagram" aria-hidden="true"></i></a>
          <a class="cf-pill cf-icon" href="https://www.facebook.com/cekamezbaha/" aria-label="Facebook" title="Facebook" target="_blank" rel="noopener noreferrer"><i class="bi bi-facebook" aria-hidden="true"></i></a>
          <a class="cf-pill cf-icon" href="https://www.linkedin.com/company/ceka-mezbaha/" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer"><i class="bi bi-linkedin" aria-hidden="true"></i></a>
        </div>
        <span class="cf-meta"><a href="/sitemap.xml">Site Haritası</a><span class="cf-dot" aria-hidden="true">·</span>Tasarım <a href="https://artegama.com/">Artegama</a></span>
      </div>
    </div>
  </footer>`;
  document.body.insertAdjacentHTML("beforeend", footerHTML);
  });
})();

// WhatsApp teklif formu
(function () {
  var s = document.createElement("script");
  s.src = new URL("./assets/js/whatsapp.js?v=2026112815", (document.currentScript && document.currentScript.src) || location.href).href;
  s.defer = true;
  document.head.appendChild(s);
})();

// Kaydırma animasyonu (hafif, sayfa yüklendikten sonra)
(function () {
  var base = (document.currentScript && document.currentScript.src) || location.href;
  var s = document.createElement("script");
  s.src = new URL("./assets/js/reveal.js?v=2026112815", base).href;
  s.defer = true;
  document.head.appendChild(s);
})();

// Header gizle/göster ve yukarı çık butonu
(function () {
  var base = (document.currentScript && document.currentScript.src) || location.href;
  var s = document.createElement("script");
  s.src = new URL("./assets/js/scroll-ui.js?v=2026112815", base).href;
  s.defer = true;
  document.head.appendChild(s);
})();
