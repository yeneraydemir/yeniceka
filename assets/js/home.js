/* Ana sayfa: çözüm listesinde üzerine gelinen satırın görselini büyük panelde gösterir (yalnızca masaüstü). */
(function () {
  "use strict";
  var rows = Array.prototype.slice.call(document.querySelectorAll(".hm-row"));
  var imgs = Array.prototype.slice.call(document.querySelectorAll(".hm-stage img"));
  if (!rows.length || rows.length !== imgs.length) return;

  function show(i) {
    rows.forEach(function (r, k) { r.classList.toggle("is-on", k === i); });
    imgs.forEach(function (m, k) { m.classList.toggle("is-on", k === i); });
  }
  rows.forEach(function (row, i) {
    row.addEventListener("mouseenter", function () { show(i); });
    row.addEventListener("focus", function () { show(i); });
  });
})();
