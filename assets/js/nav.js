/* Ceka Mezbaha — üst menü (tüm diller). Metin ve adresler: assets/js/i18n/<dil>.js (window.CEKA, _src/build.js üretir).
 * Dil değiştirme sayfadaki hreflang etiketlerini kullanır; karşılığı olmayan sayfada o dilin ana sayfasına gider. */
(() => {
  "use strict";
  const C = window.CEKA;
  if (!C) return;
  const SRC = (document.currentScript && document.currentScript.src) || location.href;
  // Sitenin kök klasörü: canlıda "/", yerelde proje hangi klasörden açılırsa oradan hesaplanır
  const ROOT = new URL("../../", SRC).pathname;
  const IS_LOCAL = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);

  /* Kök adresli yolu ("/en/blog") bulunduğumuz ortama çevirir (yerelde .html ekler) */
  C.root = ROOT;
  C.local = (path) => {
    if (!path || !path.startsWith("/") || path.startsWith("//")) return path;
    if (!IS_LOCAL) return path;
    const [, p, suffix = ""] = path.match(/^([^?#]*)([?#].*)?$/);
    if (ROOT !== "/" && p.startsWith(ROOT)) return path;
    const file = p.endsWith("/") ? `${p}index.html` : /\.[a-z0-9]+$/i.test(p) ? p : `${p}.html`;
    return ROOT + file.slice(1) + suffix;
  };
  const plain = (href) => { // karşılaştırma için: /x.html, /x/, /x → /x
    const p = decodeURIComponent(new URL(href, location.href).pathname);
    return (p.indexOf(ROOT) === 0 ? "/" + p.slice(ROOT.length) : p).replace(/index\.html?$/, "").replace(/\.html?$/, "").replace(/(.)\/$/, "$1");
  };
  const HERE = plain(location.href);

  const init = () => {
    const T = C.nav, P = C.pages, u = (k) => C.local(P[k]);
    const link = (k) => `<li><a href="${u(k)}">${T[k]}</a></li>`;
    const altUrl = (l) => {
      const el = document.querySelector(`link[rel="alternate"][hreflang="${l.hreflang}"]`);
      if (el) { try { return C.local(new URL(el.getAttribute("href")).pathname); } catch (e) { /* ana sayfaya düş */ } }
      return C.local(l.base);
    };
    const cur = C.langs.find((l) => l.id === C.lang);
    const flag = (l) => `<img src="${ROOT}assets/img/logo/${l.flag}" width="22" height="22" alt="" aria-hidden="true">`;
    const arrow = '<i class="bi bi-arrow-right" aria-hidden="true"></i>';

    const html = `
<header id="header" class="header d-flex align-items-center fixed-top">
  <div class="header-container container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
    <a href="${u("home")}" class="logo d-flex align-items-center">
      <img class="img-fluid" src="${ROOT}assets/img/logo/ceka-bull.png" width="150" height="150" alt="Ceka">
      <span class="logo-text" dir="ltr">CEKA</span>
    </a>
    <nav id="navmenu" class="navmenu">
      <ul>
        ${link("home")}${link("about")}
        <li class="dropdown mega-dropdown">
          <a href="${u("products")}" class="cursor-default"><span>${T.products}</span><i class="bi bi-chevron-down toggle-dropdown"></i></a>
          <ul class="mega-menu">
            ${C.cats.map((c) => `<li class="mega-cat"><a href="${C.local(c.url)}"><span class="mega-ico" aria-hidden="true"><i class="bi ${c.icon}"></i></span><span class="mega-txt"><span class="mega-title">${c.title}</span><span class="mega-desc">${c.desc}</span></span></a></li>`).join("")}
            <li class="mega-side"><div class="mega-side-inner">
              <p class="mega-label">${T.featured}</p>
              ${C.featured.map((f) => `<a class="mega-chip" href="${C.local(f.url)}">${f.title}${arrow}</a>`).join("")}
              <a class="mega-all" href="${u("products")}">${T.allProducts}${arrow}</a>
            </div></li>
          </ul>
        </li>
        ${link("refs")}${link("gallery")}${link("blog")}${link("contact")}
      </ul>
    </nav>
    <div class="header-tools">
      <details class="lang-switch">
        <summary aria-label="${C.cart.lang}: ${cur.name}">${flag(cur)}<span>${cur.code}</span><i class="bi bi-chevron-down" aria-hidden="true"></i></summary>
        <ul class="lang-menu">
          ${C.langs.map((l) => `<li><a href="${altUrl(l)}" hreflang="${l.hreflang}" lang="${l.html}"${l.id === C.lang ? ' aria-current="true"' : ""}>${flag(l)}<span>${l.name}</span></a></li>`).join("")}
        </ul>
      </details>
      <a class="nav-cart" href="${u("cart")}" data-cart-link aria-label="${C.cart.cart}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/></svg>
        <span class="nav-cart__count" data-cart-count hidden>0</span>
      </a>
      <button type="button" class="nav-toggle d-xl-none" aria-expanded="false" aria-controls="navmenu" aria-label="${T.openMenu}"><i class="bi bi-list" aria-hidden="true"></i></button>
    </div>
  </div>
</header>`;
    if (!document.getElementById("header")) document.body.insertAdjacentHTML("afterbegin", html);

    const nav = document.getElementById("navmenu");
    const toggle = document.querySelector(".nav-toggle");
    const langBox = document.querySelector(".lang-switch");
    const isMobile = () => window.innerWidth < 1200;

    /* Etkin sayfa */
    nav.querySelectorAll("a[href]").forEach((a) => {
      if (plain(a.href) !== HERE) return;
      a.classList.add("active");
      a.closest("li.dropdown")?.classList.add("is-current");
    });
    if (C.section === "products" || document.body.dataset.section === "products") nav.querySelector(".mega-dropdown").classList.add("is-current");
    if (document.body.dataset.section === "blog") nav.querySelector(`a[href="${u("blog")}"]`)?.classList.add("active");
    if (plain(C.local(P.cart)) === HERE) document.querySelector(".nav-cart").setAttribute("aria-current", "page");

    /* Mobil menü */
    const setMenu = (open) => {
      nav.classList.toggle("navmenu-open", open);
      document.body.classList.toggle("mobile-nav-active", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? T.closeMenu : T.openMenu);
      toggle.firstElementChild.className = `bi ${open ? "bi-x" : "bi-list"}`;
      if (!open) nav.querySelectorAll(".dropdown-active").forEach((el) => el.classList.remove("dropdown-active"));
      if (open) langBox.open = false;
    };
    toggle.addEventListener("click", () => setMenu(!nav.classList.contains("navmenu-open")));
    window.addEventListener("resize", () => { if (!isMobile() && nav.classList.contains("navmenu-open")) setMenu(false); });
    const trigger = nav.querySelector(".mega-dropdown > a");
    trigger.addEventListener("click", (e) => {
      if (!isMobile()) return;
      e.preventDefault();
      const li = trigger.parentElement, open = !li.classList.contains("dropdown-active");
      li.classList.toggle("dropdown-active", open);
      li.querySelector("ul").classList.toggle("dropdown-active", open);
      trigger.querySelector(".toggle-dropdown").classList.toggle("is-open", open);
    });
    nav.addEventListener("click", (e) => { // karartılmış boş alana dokununca kapat
      if (e.target === nav && isMobile()) setMenu(false);
    });

    /* Dil menüsü */
    document.addEventListener("click", (e) => { if (langBox.open && !langBox.contains(e.target)) langBox.open = false; });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (langBox.open) { langBox.open = false; langBox.firstElementChild.focus(); }
      if (nav.classList.contains("navmenu-open")) { setMenu(false); toggle.focus(); }
    });

    /* Yerel önizleme: sayfa içi bağlantılara .html ekle */
    if (IS_LOCAL) {
      const fix = () => document.querySelectorAll('a[href^="/"]').forEach((a) => a.setAttribute("href", C.local(a.getAttribute("href"))));
      fix();
      window.addEventListener("load", fix);
    }

    const s = document.createElement("script");
    s.src = new URL("cart.js" + (SRC.match(/\?.*$/) || [""])[0], SRC).href;
    document.head.appendChild(s);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
