/* Ceka Mezbaha — hafif kaydırma animasyonu (AOS benzeri, ~1.5 KB).
 * - Yalnızca ilk ekranın altındaki öğeleri canlandırır (LCP ve ilk görünüm etkilenmez).
 * - Sadece opacity/transform kullanır (yerleşim kayması/CLS oluşmaz).
 * - data-aos="fade-up|fade-down|fade-left|fade-right|zoom-in|zoom-out|fade" ve data-aos-delay desteklenir.
 * - "Azaltılmış hareket" tercihinde hiçbir şey yapmaz. */
(function () {
  "use strict";
  if (window.__cekaReveal || !("IntersectionObserver" in window)) return;
  window.__cekaReveal = true;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Otomatik canlandırılacak öğeler (sayfalara tek tek etiket eklemeye gerek yok)
  var AUTO = [
    "section h2", "section .row > [class*='col']", ".xln8w > h2", ".xln8w > .blog-cta",
    ".xln8w > .blog-toc", ".xln8w > ul", ".xln8w > img", ".about-img",
    "#productsGrid > *", ".vfh6b8_products-grid > *"
  ].join(",");
  var SKIP = "header, footer, .modal, .wa-panel, .wa-fab, .xvn8k, .rkm9x, [data-no-reveal]";

  function init() {
    var fold = window.innerHeight * 0.92;
    var seen = new Set();
    var list = [];

    function add(el, effect, delay) {
      if (seen.has(el) || el.closest(SKIP)) return;
      // iç içe öğeleri iki kez canlandırma
      for (var p = el.parentElement; p; p = p.parentElement) if (seen.has(p)) return;
      if (el.getBoundingClientRect().top < fold) return; // ilk ekranda görünenlere dokunma
      seen.add(el);
      list.push([el, effect, delay]);
    }

    document.querySelectorAll("[data-aos]").forEach(function (el) {
      add(el, el.getAttribute("data-aos") || "fade-up", parseInt(el.getAttribute("data-aos-delay"), 10) || 0);
    });
    document.querySelectorAll(AUTO).forEach(function (el) {
      var i = 0, s = el.previousElementSibling;
      while (s && i < 5) { if (seen.has(s)) i++; s = s.previousElementSibling; }
      add(el, el.matches(".about-img, .xln8w > img") ? "zoom-in" : "fade-up", i * 80);
    });
    if (!list.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.classList.add("rv-in");
        io.unobserve(el);
        // animasyon bitince öğeyi orijinal haline döndür (kartların kendi hover geçişleri bozulmasın)
        setTimeout(function () {
          el.classList.remove("rv", "rv-in");
          el.removeAttribute("data-rv");
          el.style.transitionDelay = "";
        }, 1500);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });

    list.forEach(function (it) {
      var el = it[0];
      el.setAttribute("data-rv", it[1]);
      if (it[2]) el.style.transitionDelay = Math.min(it[2], 600) + "ms";
      el.classList.add("rv");
      io.observe(el);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
