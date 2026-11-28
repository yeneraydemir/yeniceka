// footer.js (BEN)

document.addEventListener("DOMContentLoaded", () => {
  const footerHTML = `
  <footer id="footer" class="footer light-background">
    <div class="container footer-top">
      <div class="row gy-4">
        <div class="col-lg-4 col-md-6 footer-about">
          <a href="/ben/" class="logo d-flex align-items-center">
            <span class="sitename">Ceka স্লটারহাউস সিস্টেম</span>
          </a>

          <div class="footer-contact pt-3">
            <p>Saray, 5. Cd. NO:19/D, 06378<br>Kahramankazan / Ankara</p>
            <p>হাইজেনিক ও টেকসই স্লটারহাউস সমাধান</p>
            <p class="mt-3"><strong>ফোন:</strong> <span><a class="text-dark" href="tel:+905382374389">+90 538 237 43 89</a></span></p>
            <p><strong>ইমেইল:</strong> <span><a class="text-dark" href="mailto:info@cekamezbaha.com">info@cekamezbaha.com</a></span></p>
          </div>

          <div class="social-links d-flex mt-4">
            <a href="https://www.instagram.com/cekamezbaha/" aria-label="Instagram - Ceka Mezbaha" title="Instagram" target="_blank" rel="noopener noreferrer"><i class="bi bi-instagram"></i></a>
            <a href="https://www.facebook.com/cekamezbaha/" aria-label="Facebook - Ceka Mezbaha" title="Facebook" target="_blank" rel="noopener noreferrer"><i class="bi bi-facebook"></i></a>
            <a href="https://www.linkedin.com/company/ceka-mezbaha/" aria-label="LinkedIn - Ceka Mezbaha" title="LinkedIn" target="_blank" rel="noopener noreferrer"><i class="bi bi-linkedin"></i></a>
          </div>
        </div>

        <div class="col-lg-1 col-md-2 footer-spacer" aria-hidden="true"></div>

        <div class="col-lg-2 col-md-3 footer-links">
          <h2 class="footer-heading">পণ্য</h2>
          <ul>
            <li><a href="/ben/cattle-slaughter-equipment">গরু জবাই</a></li>
            <li><a href="/ben/small-ruminant-slaughter-equipment">ছোট পশু জবাই</a></li>
            <li><a href="/ben/sheep-restraining-and-lifting-machine">ভেড়া স্থিরকরণ ও উত্তোলন</a></li>
            <li><a href="/ben/slaughter-products">জবাই পণ্য</a></li>
            <li><a href="/ben/hygiene-equipment">স্বাস্থ্যবিধি সরঞ্জাম</a></li>
            <li><a href="/ben/deboning-packaging">কাটিং সরঞ্জাম</a></li>
          </ul>
        </div>

        <div class="col-lg-2 col-md-3 footer-links">
          <h2 class="footer-heading">কোম্পানি</h2>
          <ul>
            <li><a href="/ben/about-us">আমাদের সম্পর্কে</a></li>
            <li><a href="/ben/references">রেফারেন্স</a></li>
            <li><a href="/ben/gallery">গ্যালারি</a></li>
            <li><a href="/ben/blog">ব্লগ</a></li>
          </ul>
        </div>

        <div class="col-lg-2 col-md-3 footer-links">
          <h2 class="footer-heading">সহায়তা</h2>
          <ul>
            <li><a href="/ben/contact">যোগাযোগ</a></li>
            <li><a href="/ben/references">রেফারেন্স</a></li>
            <li><a href="/sitemap.xml">সাইটম্যাপ</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="container copyright text-center mt-4">
      <div class="credits">
        Designed by <a href="https://artegama.com/">Artegama</a>
      </div>
    </div>
  </footer>`;

  if (!document.querySelector("footer#footer")) {
    document.body.insertAdjacentHTML("beforeend", footerHTML);
  }
});

// WhatsApp teklif formu
(function () {
  var s = document.createElement("script");
  s.src = new URL("../assets/js/whatsapp.js?v=2026112807", (document.currentScript && document.currentScript.src) || location.href).href;
  s.defer = true;
  document.head.appendChild(s);
})();

// Kaydırma animasyonu (hafif, sayfa yüklendikten sonra)
(function () {
  var base = (document.currentScript && document.currentScript.src) || location.href;
  var s = document.createElement("script");
  s.src = new URL("../assets/js/reveal.js?v=2026112807", base).href;
  s.defer = true;
  document.head.appendChild(s);
})();

// Header gizle/göster ve yukarı çık butonu
(function () {
  var base = (document.currentScript && document.currentScript.src) || location.href;
  var s = document.createElement("script");
  s.src = new URL("../assets/js/scroll-ui.js?v=2026112807", base).href;
  s.defer = true;
  document.head.appendChild(s);
})();
