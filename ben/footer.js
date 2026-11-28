// Footer (ben) — koyu zemin, pill bağlantılar, silik CEKA yazısı
document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector("footer#footer")) return;
  const year = new Date().getFullYear();
  const footerHTML = `
  <footer id="footer" class="footer cf">
    <div class="container">
      <div class="cf-cta">
        <div>
          <p class="cf-cta-title">আপনার প্রকল্প নিয়ে কথা বলি</p>
          <p class="cf-cta-sub">আপনার ক্ষমতা জানান, আমরা উপযুক্ত লাইন ও কোটেশন প্রস্তুত করব।</p>
        </div>
        <div class="cf-cta-actions">
          <button type="button" class="cf-pill cf-pill-accent" data-wa-open>হোয়াটসঅ্যাপে কোটেশন নিন <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M3 8h10M9 4l4 4-4 4"/></svg></button>
          <a class="cf-pill cf-pill-ghost" href="tel:+905382374389"><i class="bi bi-telephone-fill" aria-hidden="true"></i><span dir="ltr">+90 538 237 43 89</span></a>
        </div>
      </div>
      <div class="cf-grid">
        <div class="cf-col">
          <p class="cf-tag">হাইজেনিক ও টেকসই স্লটারহাউস সমাধান</p>
          <p class="cf-line"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i>Saray, 5. Cd. No:19/D, 06378 Kahramankazan / Ankara</p>
          <p class="cf-line"><i class="bi bi-envelope-fill" aria-hidden="true"></i><a href="mailto:info@cekamezbaha.com">info@cekamezbaha.com</a></p>
          <div class="cf-social" role="group" aria-label="সোশ্যাল মিডিয়া">
            <a class="cf-pill cf-icon" href="https://www.instagram.com/cekamezbaha/" aria-label="Instagram" title="Instagram" target="_blank" rel="noopener noreferrer"><i class="bi bi-instagram" aria-hidden="true"></i></a>
            <a class="cf-pill cf-icon" href="https://www.facebook.com/cekamezbaha/" aria-label="Facebook" title="Facebook" target="_blank" rel="noopener noreferrer"><i class="bi bi-facebook" aria-hidden="true"></i></a>
            <a class="cf-pill cf-icon" href="https://www.linkedin.com/company/ceka-mezbaha/" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer"><i class="bi bi-linkedin" aria-hidden="true"></i></a>
          </div>
        </div>
        <nav class="cf-col" aria-label="পণ্য">
          <p class="cf-head">পণ্য</p>
          <div class="cf-pills">
            <a class="cf-pill" href="/ben/cattle-slaughter-equipment">গরু জবাই</a>
            <a class="cf-pill" href="/ben/small-ruminant-slaughter-equipment">ছোট পশু জবাই</a>
            <a class="cf-pill" href="/ben/sheep-restraining-and-lifting-machine">ভেড়া স্থিরকরণ ও উত্তোলন</a>
            <a class="cf-pill" href="/ben/hygiene-equipment">স্বাস্থ্যবিধি সরঞ্জাম</a>
            <a class="cf-pill" href="/ben/deboning-packaging">কাটিং সরঞ্জাম</a>
          </div>
        </nav>
        <nav class="cf-col" aria-label="কোম্পানি">
          <p class="cf-head">কোম্পানি</p>
          <div class="cf-pills">
            <a class="cf-pill" href="/ben/about-us">আমাদের সম্পর্কে</a>
            <a class="cf-pill" href="/ben/references">রেফারেন্স</a>
            <a class="cf-pill" href="/ben/gallery">গ্যালারি</a>
            <a class="cf-pill" href="/ben/blog">ব্লগ</a>
            <a class="cf-pill" href="/ben/contact">যোগাযোগ</a>
          </div>
        </nav>
      </div>
      <a class="cf-word" href="/ben/" aria-label="Ceka স্লটারহাউস সিস্টেম" dir="ltr" tabindex="-1">CEKA</a>
      <div class="cf-bottom">
        <bdi>&copy; ${year} Ceka স্লটারহাউস সিস্টেম</bdi>
        <span><a href="/sitemap.xml">সাইটম্যাপ</a><span class="cf-dot" aria-hidden="true">·</span>Designed by <a href="https://artegama.com/">Artegama</a></span>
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
