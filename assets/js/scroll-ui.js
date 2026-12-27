/* Ceka Mezbaha — kaydırma davranışları (footer.js tarafından yüklenir)
 * 1) Masaüstünde (>=1200px) aşağı kaydırınca header gizlenir, biraz yukarı kaydırınca geri gelir.
 *    Mobilde header her zaman üstte kalır.
 * 2) Sayfanın yarısı geçilince WhatsApp butonunun altında "yukarı çık" butonu belirir. */
(function () {
  "use strict";
  if (window.__cekaScrollUi) return;
  window.__cekaScrollUi = true;

  var root = document.documentElement;
  var desktop = window.matchMedia("(min-width: 1200px)");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var lang = (root.lang || "tr").slice(0, 2);
  var LABEL = { tr: "Sayfanın başına dön", en: "Back to top", ru: "Наверх", ar: "العودة إلى الأعلى", bn: "উপরে ফিরে যান", fr: "Retour en haut", id: "Kembali ke atas" }[lang] || "Back to top";

  var SHOW_AT = 120;     // bu kadar aşağı inmeden header gizlenmez
  var DELTA = 6;         // yön değişimi için gereken en az kaydırma (px)

  var header = null, anchorY = window.scrollY, ticking = false;

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "to-top";
  btn.setAttribute("aria-label", LABEL);
  btn.title = LABEL;
  btn.tabIndex = -1;
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
  document.body.appendChild(btn);
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduced.matches ? "auto" : "smooth" });
  });

  function setHeader(hide) {
    if (!header || hide === header.classList.contains("header-hidden")) return;
    header.classList.toggle("header-hidden", hide);
  }

  function headerLocked() {
    return !desktop.matches ||
      document.body.classList.contains("mobile-nav-active") ||
      root.classList.contains("wa-open") ||
      !!header.querySelector(".lang-switch[open]") ||
      header.matches(":hover") ||
      header.contains(document.activeElement);
  }

  function update() {
    ticking = false;
    var y = window.scrollY;
    header = header || document.getElementById("header");

    if (header) {
      if (y < SHOW_AT || headerLocked()) {
        setHeader(false);
        anchorY = y;
      } else if (y > anchorY + DELTA) {        // aşağı
        setHeader(true);
        anchorY = y;
      } else if (y < anchorY - DELTA) {        // biraz yukarı
        setHeader(false);
        anchorY = y;
      }
    }

    var max = root.scrollHeight - window.innerHeight;
    var showTop = max > window.innerHeight * 0.5 && y >= max * 0.5;
    if (showTop !== root.classList.contains("has-totop")) {
      root.classList.toggle("has-totop", showTop);
      btn.tabIndex = showTop ? 0 : -1;
    }
  }

  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  // klavyeyle header'a gelinirse göster
  document.addEventListener("focusin", function (e) {
    if (header && header.contains(e.target)) setHeader(false);
  });
  update();
})();
