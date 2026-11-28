// Footer (tr) — koyu zemin, pill bağlantılar, silik CEKA yazısı
document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector("footer#footer")) return;
  const year = new Date().getFullYear();
  const footerHTML = `
  <footer id="footer" class="footer cf">
    <div class="container">
      <div class="cf-cta">
        <div>
          <p class="cf-cta-title">Projeniz için konuşalım</p>
          <p class="cf-cta-sub">Kapasitenizi yazın, size uygun hattı ve teklifi hazırlayalım.</p>
        </div>
        <div class="cf-cta-actions">
          <button type="button" class="cf-pill cf-pill-accent" data-wa-open>WhatsApp ile Teklif Al <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M3 8h10M9 4l4 4-4 4"/></svg></button>
          <a class="cf-pill cf-pill-ghost" href="tel:+905382374389"><i class="bi bi-telephone-fill" aria-hidden="true"></i><span dir="ltr">+90 538 237 43 89</span></a>
        </div>
      </div>
      <div class="cf-grid">
        <div class="cf-col">
          <p class="cf-tag">Mezbaha ve kesimhane ekipmanlarında hijyenik, dayanıklı çözümler</p>
          <p class="cf-line"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i>Saray, 5. Cd. No:19/D, 06378 Kahramankazan / Ankara</p>
          <p class="cf-line"><i class="bi bi-envelope-fill" aria-hidden="true"></i><a href="mailto:info@cekamezbaha.com">info@cekamezbaha.com</a></p>
          <div class="cf-social" role="group" aria-label="Sosyal medya">
            <a class="cf-pill cf-icon" href="https://www.instagram.com/cekamezbaha/" aria-label="Instagram" title="Instagram" target="_blank" rel="noopener noreferrer"><i class="bi bi-instagram" aria-hidden="true"></i></a>
            <a class="cf-pill cf-icon" href="https://www.facebook.com/cekamezbaha/" aria-label="Facebook" title="Facebook" target="_blank" rel="noopener noreferrer"><i class="bi bi-facebook" aria-hidden="true"></i></a>
            <a class="cf-pill cf-icon" href="https://www.linkedin.com/company/ceka-mezbaha/" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer"><i class="bi bi-linkedin" aria-hidden="true"></i></a>
          </div>
        </div>
        <nav class="cf-col" aria-label="Ürünler">
          <p class="cf-head">Ürünler</p>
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
          <p class="cf-head">Kurumsal</p>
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
        <span><a href="/sitemap.xml">Site Haritası</a><span class="cf-dot" aria-hidden="true">·</span>Tasarım <a href="https://artegama.com/">Artegama</a></span>
      </div>
      <a class="cf-word" href="/" aria-label="Ceka Mezbaha Sistemleri" dir="ltr" tabindex="-1">CEKA</a>
    </div>
  </footer>`;
  document.body.insertAdjacentHTML("beforeend", footerHTML);
});

// WhatsApp teklif formu
(function () {
  var s = document.createElement("script");
  s.src = new URL("./assets/js/whatsapp.js?v=2026112811", (document.currentScript && document.currentScript.src) || location.href).href;
  s.defer = true;
  document.head.appendChild(s);
})();

// Kaydırma animasyonu (hafif, sayfa yüklendikten sonra)
(function () {
  var base = (document.currentScript && document.currentScript.src) || location.href;
  var s = document.createElement("script");
  s.src = new URL("./assets/js/reveal.js?v=2026112811", base).href;
  s.defer = true;
  document.head.appendChild(s);
})();

// Header gizle/göster ve yukarı çık butonu
(function () {
  var base = (document.currentScript && document.currentScript.src) || location.href;
  var s = document.createElement("script");
  s.src = new URL("./assets/js/scroll-ui.js?v=2026112811", base).href;
  s.defer = true;
  document.head.appendChild(s);
})();
