/* Ana sayfa açılış animasyonu: ortadaki logolu hap, sitenin header'ına dönüşür.
 * "intro" sınıfını sayfanın <head> kısmındaki kısa betik ekler (oturumda bir kez).
 * Kaydırma, dokunma, tıklama veya tuşla anında atlanır. */
(function () {
  "use strict";
  var root = document.documentElement;
  var intro = document.querySelector(".hm-intro");
  if (!intro) return;
  if (!root.classList.contains("intro") || !intro.animate) { end(); return; }

  var pill = intro.querySelector(".hm-intro-pill");
  var logo = pill.querySelector("img");
  var word = pill.querySelector("span");
  var h1 = document.querySelector(".hm-hero h1");
  var title = h1 ? h1.textContent : "";
  var SKIP = ["wheel", "touchstart", "pointerdown", "keydown"];
  var done = false;

  function end() {
    if (done) return;
    done = true;
    root.classList.remove("intro", "intro-go", "intro-landed");
    if (intro) intro.remove();
    if (h1) h1.textContent = title;
    if (SKIP) SKIP.forEach(function (e) { window.removeEventListener(e, end); });
  }
  SKIP.forEach(function (e) { window.addEventListener(e, end, { passive: true }); });

  // Başlığı kelime kelime canlandır
  if (h1) {
    h1.textContent = "";
    title.trim().split(/\s+/).forEach(function (w, i) {
      var s = document.createElement("span");
      s.className = "hm-word";
      s.style.setProperty("--i", i);
      s.textContent = w;
      if (i) h1.appendChild(document.createTextNode(" "));
      h1.appendChild(s);
    });
  }

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function headerReady() {
    return new Promise(function (resolve) {
      (function look() {
        var box = document.querySelector(".header .header-container");
        var img = box && box.querySelector(".logo img");
        if (img && img.complete && logo.complete) resolve(box);
        else if (!done) requestAnimationFrame(look);
      })();
    });
  }
  // İlk aşamanın bitişi (CSS animasyonları sayfa yüklenirken başlamış olabilir)
  var first = Promise.all(pill.getAnimations({ subtree: true }).map(function (a) {
    return a.finished.catch(function () {});
  })).then(function () { return wait(90); });

  Promise.all([first, headerReady(), document.fonts ? document.fonts.ready : 0]).then(function (r) {
    if (done) return;
    var box = r[1];
    var to = box.getBoundingClientRect(), from = pill.getBoundingClientRect();
    var parts = [[logo, box.querySelector(".logo img")], [word, box.querySelector(".logo-text")]].map(function (p) {
      return { el: p[0], a: p[0].getBoundingClientRect(), b: p[1].getBoundingClientRect() };
    });
    var opt = { duration: 820, easing: "cubic-bezier(.76, 0, .18, 1)", fill: "both" };

    root.classList.add("intro-go");
    pill.style.cssText = "position:fixed;padding:0;display:block;direction:ltr";
    parts.forEach(function (p) {
      p.el.style.cssText = "position:absolute;left:0;top:0;margin:0;transform-origin:0 0;white-space:nowrap";
      if (p.el === logo) { p.el.style.width = p.a.width + "px"; p.el.style.height = p.a.height + "px"; }
      var x0 = p.a.left - from.left, y0 = p.a.top - from.top, hidden = !p.b.width;
      var x1 = hidden ? x0 : p.b.left - to.left, y1 = hidden ? (to.height - p.a.height) / 2 : p.b.top - to.top;
      var k = hidden ? 0.7 : p.b.width / p.a.width;
      p.el.animate([
        { transform: "translate(" + x0 + "px," + y0 + "px) scale(1)", opacity: 1 },
        { transform: "translate(" + x1 + "px," + y1 + "px) scale(" + k + ")", opacity: hidden ? 0 : 1 }
      ], opt);
    });
    var px = function (q) { return { left: q.left + "px", top: q.top + "px", width: q.width + "px", height: q.height + "px" }; };
    pill.animate([px(from), px(to)], opt).finished.then(function () {
      if (done) return;
      root.classList.add("intro-landed");
      intro.style.display = "none";
      return wait(1250).then(end);
    }).catch(end);
  }).catch(end);
})();
