// navbars.js (TR + EN + RU + AR + BEN uyumlu, .html'li / .html'siz uyumlu)

const __CEKA_NAV_SRC = (document.currentScript && document.currentScript.src) || "";
document.addEventListener("DOMContentLoaded", () => {
  // Sitenin kök klasörü: canlıda "/", yerelde proje hangi klasörden açılırsa oradan hesaplanır
  const SITE_ROOT = (() => {
    try { return new URL("../", __CEKA_NAV_SRC || location.href).pathname; } catch (e) { return "/"; }
  })();
  const SITE_PATH = location.pathname.indexOf(SITE_ROOT) === 0 ? "/" + location.pathname.slice(SITE_ROOT.length) : location.pathname;
  const ASSET = SITE_ROOT + "assets/";
  /* ----------------- 0) DİL ve SAYFA HARİTASI ----------------- */
  const LANGS = {
    tr: { code: "tr", base: "/" },
    en: { code: "en", base: "/en/" },
    ru: { code: "ru", base: "/ru/" },
    ar: { code: "ar", base: "/ar/" },
    ben: { code: "ben", base: "/ben/" }
  };

  const LANG_CODES = Object.keys(LANGS);

  // URL'den dili otomatik algıla: /en/... , /ru/... yoksa tr
  const detectLang = () => {
    const parts = SITE_PATH.split("/").filter(Boolean);
    const first = parts[0];
    if (first && LANG_CODES.includes(first)) return first;
    return "tr";
  };

  const CURRENT_LANG = detectLang();
  const IS_FILE_MODE = location.protocol === "file:";
  const IS_LOCAL_HTML_MODE = IS_FILE_MODE || ["localhost", "127.0.0.1"].includes(location.hostname);

  const withLocalHtmlRaw = (path) => {
    if (!IS_LOCAL_HTML_MODE || !path) return path;
    if (/^(mailto:|tel:|javascript:|#)/i.test(path)) return path;

    const match = String(path).match(/^([^?#]*)([?#].*)?$/);
    const pathname = match?.[1] || path;
    const suffix = match?.[2] || "";

    if (pathname === "/") return `/index.html${suffix}`;
    if (pathname.endsWith("/")) return `${pathname}index.html${suffix}`;
    if (/\.[a-z0-9]+$/i.test(pathname)) return `${pathname}${suffix}`;

    return `${pathname}.html${suffix}`;
  };
  const withLocalHtml = (path) => {
    const r = withLocalHtmlRaw(path);
    if (!IS_LOCAL_HTML_MODE || !r || !r.startsWith("/") || r.startsWith("//")) return r;
    if (SITE_ROOT !== "/" && r.startsWith(SITE_ROOT)) return r;
    return SITE_ROOT + r.slice(1);
  };

  // Tek bir "pageKey" üzerinden tüm dillerin URL'lerini yönetiyoruz
  const PAGE_MAP = {
    article_equipment: {
      tr: "/mezbaha-ekipmanlari-listesi",
      en: "/en/slaughterhouse-equipment-list",
      ru: "/ru/oborudovanie-dlya-boyni",
      ar: "/ar/slaughterhouse-equipment-list",
      ben: "/ben/slaughterhouse-equipment-list"
    },
    article_cost: {
      tr: "/mezbaha-kurulum-maliyeti",
      en: "/en/slaughterhouse-cost",
      ru: "/ru/stoimost-stroitelstva-boyni",
      ar: "/ar/slaughterhouse-cost",
      ben: "/ben/slaughterhouse-cost"
    },
    article_approval: {
      tr: "/kesimhane-onay-belgesi",
      en: "/en/slaughterhouse-license-and-approval",
      ru: "/ru/razreshenie-na-boynyu",
      ar: "/ar/slaughterhouse-license-and-approval",
      ben: "/ben/slaughterhouse-license-and-approval"
    },
    article_mobile: {
      tr: "/mobil-mezbaha",
      en: "/en/mobile-modular-slaughterhouse",
      ru: "/ru/mobilnaya-modulnaya-boynya",
      ar: "/ar/mobile-modular-slaughterhouse",
      ben: "/ben/mobile-modular-slaughterhouse"
    },
    article_supplier: {
      tr: "/mezbaha-ekipmani-firmasi-nasil-secilir",
      en: "/en/how-to-choose-a-slaughterhouse-equipment-supplier",
      ru: "/ru/kak-vybrat-postavshchika-oborudovaniya-dlya-boyni",
      ar: "/ar/how-to-choose-a-slaughterhouse-equipment-supplier",
      ben: "/ben/how-to-choose-a-slaughterhouse-equipment-supplier"
    },
    article_setup: {
      tr: "/mezbaha-nasil-kurulur",
      en: "/en/how-to-set-up-a-slaughterhouse",
      ru: "/ru/kak-otkryt-boynyu",
      ar: "/ar/how-to-build-a-slaughterhouse",
      ben: "/ben/how-to-set-up-a-slaughterhouse"
    },
    article_eid_checklist: {
      tr: "/kurban-kesim-alani-nasil-hazirlanir",
      en: "/en/eid-al-adha-slaughter-area-checklist",
      ru: "/ru/podgotovka-ploshchadki-dlya-kurban-bayrama",
      ar: "/ar/eid-al-adha-slaughter-area-checklist",
      ben: "/ben/eid-al-adha-slaughter-area-checklist"
    },
    article_halal: {
      tr: "/helal-kesim-nedir",
      en: "/en/what-is-halal-slaughter",
      ru: "/ru/chto-takoe-khalyalnyy-uboy",
      ar: "/ar/what-is-halal-slaughter",
      ben: "/ben/what-is-halal-slaughter"
    },
    home: {
      tr: "/",
      en: "/en/",
      ru: "/ru/",
      ar: "/ar/",
      ben: "/ben/"
    },
    about: {
      tr: "/hakkimizda",
      en: "/en/about-us",
      ru: "/ru/o-nas",
      ar: "/ar/about-us",
      ben: "/ben/about-us"
    },
    gallery: {
      tr: "/galeri",
      en: "/en/gallery",
      ru: "/ru/galereya",
      ar: "/ar/gallery",
      ben: "/ben/gallery"
    },
    blog: {
      tr: "/blog",
      en: "/en/blog",
      ru: "/ru/blog",
      ar: "/ar/blog",
      ben: "/ben/blog"
    },
    contact: {
      tr: "/iletisim",
      en: "/en/contact",
      ru: "/ru/kontakty",
      ar: "/ar/contact",
      ben: "/ben/contact"
    },
    refs: {
      tr: "/referanslar",
      en: "/en/references",
      ru: "/ru/referensy",
      ar: "/ar/references",
      ben: "/ben/references"
    },
    products: {
      tr: "/kurban-kesim-urunleri",
      en: "/en/sacrificial-slaughter-products",
      ru: "/ru/produkty-dlya-zaboya",
      ar: "/ar/slaughter-products",
      ben: "/ben/slaughter-products"
    },
    product_cattle: {
      tr: "/buyukbas-kesim-ekipmanlari",
      en: "/en/cattle-slaughter-equipment",
      ru: "/ru/oborudovanie-dlya-zaboya-krs",
      ar: "/ar/cattle-slaughter-equipment",
      ben: "/ben/cattle-slaughter-equipment"
    },
    product_small: {
      tr: "/kucukbas-kesim-ekipmanlari",
      en: "/en/small-ruminant-slaughter-equipment",
      ru: "/ru/oborudovanie-dlya-zaboya-mrs",
      ar: "/ar/small-ruminant-slaughter-equipment",
      ben: "/ben/small-ruminant-slaughter-equipment"
    },
    product_hygiene: {
      tr: "/kurban-kesim-hijyen-ekipmanlari",
      en: "/en/sacrificial-slaughter-hygiene-equipment",
      ru: "/ru/gigiyenicheskoe-oborudovanie",
      ar: "/ar/hygiene-equipment",
      ben: "/ben/hygiene-equipment"
    },
    product_deboning: {
      tr: "/kurban-kesim-parcalama-ekipmanlari",
      en: "/en/sacrificial-slaughter-deboning-equipment",
      ru: "/ru/obvalka-i-upakovka",
      ar: "/ar/deboning-packaging",
      ben: "/ben/deboning-packaging"
    },
    product_brisket_saw: {
      tr: "/dos-acma-testeresi",
      en: "/en/brisket-opening-saw",
      ru: "/ru/pila-dlya-vskrytiya-grudiny",
      ar: "/ar/minshar-fath-al-sadr",
      ben: "/ben/buk-kholar-korat"
    },
    article_systems: {
      tr: "/mezbaha-sistemleri-nedir",
      en: "/en/what-are-slaughterhouse-systems",
      ar: "/ar/slaughterhouse-systems",
      ben: "/ben/slaughterhouse-systems"
    },
    article_flow: {
      tr: "/kurban-kesim-hat-akis-plani",
      en: "/en/sacrificial-slaughter-line-flow-plan",
      ar: "/ar/slaughter-line-flow-plan",
      ben: "/ben/slaughter-line-flow-plan"
    },
    article_hygiene: {
      tr: "/kurban-doneminde-hijyen-bariyerleri",
      en: "/en/eid-slaughter-hygiene-barriers",
      ar: "/ar/eid-slaughter-hygiene-barriers",
      ben: "/ben/eid-slaughter-hygiene-barriers"
    },
    facility_small: {
      tr: "/kucuk-olcekli-mezbaha-tesisi",
      en: "/en/small-scale-slaughterhouse-facility",
      ar: "/ar/small-scale-slaughterhouse-facility",
      ben: "/ben/small-scale-slaughterhouse-facility"
    },
    product_coldroom: {
      tr: "/soguk-oda-mezbaha",
      ar: "/ar/cold-room-slaughterhouse",
      ben: "/ben/cold-room-slaughterhouse"
    },
    product_circular: {
      tr: "/dairesel-kesim-makinesi",
      ar: "/ar/circular-slaughter-machine",
      ben: "/ben/circular-slaughter-machine"
    },
    facility_sacrificial: {
      tr: "/kurban-kesim-tesisleri",
      ar: "/ar/sacrificial-slaughter-facilities",
      ben: "/ben/sacrificial-slaughter-facilities"
    },
    product_small_lift: {
      tr: "/kucukbas-kaldirma-makinesi",
      en: "/en/small-ruminant-lifting-machine",
      ru: "/ru/mashina-dlya-podema-mrs",
      ar: "/ar/small-ruminant-lifting-machine",
      ben: "/ben/small-ruminant-lifting-machine"
    },
    product_small_elevator: {
      tr: "/kucukbas-kaldirma-elevatoru",
      en: "/en/small-ruminant-lifting-elevator",
      ru: "/ru/elevator-dlya-podema-mrs",
      ar: "/ar/small-ruminant-lifting-elevator",
      ben: "/ben/small-ruminant-lifting-elevator"
    },
    product_sheep_restrain_lift: {
      tr: "/koyun-sabitleme-ve-kaldirma-makinasi",
      en: "/en/sheep-restraining-and-lifting-machine",
      ru: "/ru/mashina-fiksacii-i-podema-ovec",
      ar: "/ar/sheep-restraining-and-lifting-machine",
      ben: "/ben/sheep-restraining-and-lifting-machine"
    },
    facility_industrial: {
      tr: "/endustriyel-mezbaha-tesisi-kurulumu",
      en: "/en/industrial-slaughterhouse-facility",
      ru: "/ru/promyshlennaya-boynya",
      ar: "/ar/industrial-slaughterhouse-facility",
      ben: "/ben/industrial-slaughterhouse-facility"
    }
  };

  // slug (dosya adı) -> PAGE_MAP key'i
  const SLUG_TO_KEY = {
    "mezbaha-ekipmanlari-listesi": "article_equipment",
    "slaughterhouse-equipment-list": "article_equipment",
    "oborudovanie-dlya-boyni": "article_equipment",
    "mezbaha-kurulum-maliyeti": "article_cost",
    "slaughterhouse-cost": "article_cost",
    "stoimost-stroitelstva-boyni": "article_cost",
    "kesimhane-onay-belgesi": "article_approval",
    "slaughterhouse-license-and-approval": "article_approval",
    "razreshenie-na-boynyu": "article_approval",
    "mobil-mezbaha": "article_mobile",
    "mobile-modular-slaughterhouse": "article_mobile",
    "mobilnaya-modulnaya-boynya": "article_mobile",
    "mezbaha-ekipmani-firmasi-nasil-secilir": "article_supplier",
    "how-to-choose-a-slaughterhouse-equipment-supplier": "article_supplier",
    "kak-vybrat-postavshchika-oborudovaniya-dlya-boyni": "article_supplier",
    "mezbaha-nasil-kurulur": "article_setup",
    "how-to-set-up-a-slaughterhouse": "article_setup",
    "kak-otkryt-boynyu": "article_setup",
    "how-to-build-a-slaughterhouse": "article_setup",
    "how-to-set-up-a-slaughterhouse": "article_setup",
    "kurban-kesim-alani-nasil-hazirlanir": "article_eid_checklist",
    "eid-al-adha-slaughter-area-checklist": "article_eid_checklist",
    "podgotovka-ploshchadki-dlya-kurban-bayrama": "article_eid_checklist",
    "eid-al-adha-slaughter-area-checklist": "article_eid_checklist",
    "eid-al-adha-slaughter-area-checklist": "article_eid_checklist",
    "helal-kesim-nedir": "article_halal",
    "what-is-halal-slaughter": "article_halal",
    "chto-takoe-khalyalnyy-uboy": "article_halal",
    "what-is-halal-slaughter": "article_halal",
    "what-is-halal-slaughter": "article_halal",
    "kucukbas-kaldirma-makinesi": "product_small_lift",
    "small-ruminant-lifting-machine": "product_small_lift",
    "mashina-dlya-podema-mrs": "product_small_lift",
    "kucukbas-kaldirma-elevatoru": "product_small_elevator",
    "small-ruminant-lifting-elevator": "product_small_elevator",
    "elevator-dlya-podema-mrs": "product_small_elevator",
    "koyun-sabitleme-ve-kaldirma-makinasi": "product_sheep_restrain_lift",
    "sheep-restraining-and-lifting-machine": "product_sheep_restrain_lift",
    "mashina-fiksacii-i-podema-ovec": "product_sheep_restrain_lift",
    "soguk-oda-mezbaha": "product_coldroom",
    "cold-room-slaughterhouse": "product_coldroom",
    "dairesel-kesim-makinesi": "product_circular",
    "circular-slaughter-machine": "product_circular",
    "kurban-kesim-tesisleri": "facility_sacrificial",
    "sacrificial-slaughter-facilities": "facility_sacrificial",
    index: "home",

    // TR
    hakkimizda: "about",
    galeri: "gallery",
    blog: "blog",
    iletisim: "contact",
    referanslar: "refs",
    "kurban-kesim-urunleri": "products",
    "buyukbas-kesim-ekipmanlari": "product_cattle",
    "kucukbas-kesim-ekipmanlari": "product_small",
    "kurban-kesim-hijyen-ekipmanlari": "product_hygiene",
    "kurban-kesim-parcalama-ekipmanlari": "product_deboning",
    "dos-acma-testeresi": "product_brisket_saw",
    "mezbaha-sistemleri-nedir": "article_systems",
    "kurban-kesim-hat-akis-plani": "article_flow",
    "kurban-doneminde-hijyen-bariyerleri": "article_hygiene",
    "kucuk-olcekli-mezbaha-tesisi": "facility_small",
    "endustriyel-mezbaha-tesisi-kurulumu": "facility_industrial",

    // EN
    "about-us": "about",
    gallery: "gallery",
    contact: "contact",
    references: "refs",
    "sacrificial-slaughter-products": "products",
    "slaughter-products": "products",
    "cattle-slaughter-equipment": "product_cattle",
    "small-ruminant-slaughter-equipment": "product_small",
    "sacrificial-slaughter-hygiene-equipment": "product_hygiene",
    "hygiene-equipment": "product_hygiene",
    "sacrificial-slaughter-deboning-equipment": "product_deboning",
    "deboning-packaging": "product_deboning",
    "brisket-opening-saw": "product_brisket_saw",
    "what-are-slaughterhouse-systems": "article_systems",
    "slaughterhouse-systems": "article_systems",
    "sacrificial-slaughter-line-flow-plan": "article_flow",
    "slaughter-line-flow-plan": "article_flow",
    "eid-slaughter-hygiene-barriers": "article_hygiene",
    "small-scale-slaughterhouse-facility": "facility_small",
    "industrial-slaughterhouse-facility": "facility_industrial",

    // RU
    "o-nas": "about",
    "galereya": "gallery",
    "kontakty": "contact",
    "referensy": "refs",
    "produkty-dlya-zaboya": "products",
    "oborudovanie-dlya-zaboya-krs": "product_cattle",
    "oborudovanie-dlya-zaboya-mrs": "product_small",
    "gigiyenicheskoe-oborudovanie": "product_hygiene",
    "obvalka-i-upakovka": "product_deboning",
    "pila-dlya-vskrytiya-grudiny": "product_brisket_saw",
    "promyshlennaya-boynya": "facility_industrial",

    // AR
    "من-نحن": "about",
    "المعرض": "gallery",
    "المدونة": "blog",
    "اتصل-بنا": "contact",
    "المراجع": "refs",
    "منتجات-الذبح": "products",
    "معدات-ذبح-الأبقار": "product_cattle",
    "معدات-ذبح-الأغنام": "product_small",
    "معدات-النظافة": "product_hygiene",
    "معدات-التقطيع-والتغليف": "product_deboning",
    "minshar-fath-al-sadr": "product_brisket_saw",
    "ما-هي-أنظمة-المسالخ": "article_systems",
    "مخطط-تدفق-خط-الذبح": "article_flow",
    "حواجز-النظافة-في-موسم-الأضاحي": "article_hygiene",

    // BEN
    "আমাদের-সম্পর্কে": "about",
    "গ্যালারি": "gallery",
    "ব্লগ": "blog",
    "যোগাযোগ": "contact",
    "রেফারেন্স": "refs",
    "কোরবানি-পণ্য": "products",
    "গরু-জবাই-সরঞ্জাম": "product_cattle",
    "ছোট-পশু-জবাই-সরঞ্জাম": "product_small",
    "স্বাস্থ্যবিধি-সরঞ্জাম": "product_hygiene",
    "কাটিং-ও-প্যাকেজিং": "product_deboning",
    "buk-kholar-korat": "product_brisket_saw",
    "স্লটারহাউস-সিস্টেম-কী": "article_systems",
    "জবাই-লাইন-ফ্লো-প্ল্যান": "article_flow",
    "কোরবানির-হাইজিন-ব্যারিয়ার": "article_hygiene"
  };

  /* ----------------- 1) Path'ten slug üret ----------------- */
  const toSlug = (pathOrHref) => {
    try {
      const u = new URL(pathOrHref, location.href);
      const parts = u.pathname.split("/").filter(Boolean);
      let last = decodeURIComponent(parts.pop() || "");

      // /, /en/, /ru/ vb.
      if (!last) return "index";
      if (LANG_CODES.includes(last)) return "index";

      // /index.html, /en/index.html vb.
      if (/^index\.html?$/i.test(last)) return "index";

      last = last.replace(/\.html?$/i, "");
      return last || "index";
    } catch {
      const raw = String(pathOrHref).split("#")[0].split("?")[0];
      let seg = decodeURIComponent(raw.split("/").filter(Boolean).pop() || "index");
      seg = seg.replace(/\.html?$/i, "");
      return seg || "index";
    }
  };

  const CURRENT_SLUG = toSlug(SITE_PATH);
  const isHome = CURRENT_SLUG === "index";

  const urlFor = (pageKey, lang = CURRENT_LANG) => {
    const map = PAGE_MAP[pageKey];
    if (map && map[lang]) return withLocalHtml(map[lang]);
    return withLocalHtml(LANGS[lang]?.base || "/");
  };

  // 4 dil çeviri yardımcı fonksiyonu
  const t = (trText, enText, ruText, arText, benText) => {
    if (CURRENT_LANG === "en") return enText ?? trText;
    if (CURRENT_LANG === "ru") return ruText ?? trText;
    if (CURRENT_LANG === "ar") return arText ?? trText;
    if (CURRENT_LANG === "ben") return benText ?? trText;
    return trText;
  };

  /* ----------------- 2) HEADER HTML EKLE ----------------- */
  /* ----------------- 1b) ÜRÜNLER MENÜSÜ (masaüstünde mega menü, mobilde sade liste) ----------------- */
  const hasPage = (key) => !!(PAGE_MAP[key] && PAGE_MAP[key][CURRENT_LANG]);

  const PRODUCT_CATS = [
    { key: "product_cattle", icon: "bi-diagram-3",
      title: ["Büyükbaş Kesim Ekipmanları", "Cattle Equipment", "Оборудование для КРС", "معدات ذبح الأبقار", "গরু জবাই সরঞ্জাম"],
      desc: ["Kanama, deri yüzme ve iç organ hatları", "Bleeding, skinning and evisceration lines", "Линии обескровливания, съёмки шкуры и нутровки", "خطوط النزف والسلخ ونزع الأحشاء", "রক্তক্ষরণ, চামড়া ছাড়ানো ও নাড়িভুঁড়ি লাইন"] },
    { key: "product_small", icon: "bi-diagram-3-fill",
      title: ["Küçükbaş Kesim Ekipmanları", "Small Ruminant Equipment", "Оборудование для МРС", "معدات ذبح الأغنام", "ছোট পশু জবাই সরঞ্জাম"],
      desc: ["Sabitleme, kaldırma ve işleme hatları", "Restraint, lifting and processing lines", "Линии фиксации, подъёма и переработки", "خطوط التثبيت والرفع والمعالجة", "স্থিরকরণ, উত্তোলন ও প্রক্রিয়াকরণ লাইন"] },
    { key: "product_hygiene", icon: "bi-droplet",
      title: ["Hijyen Ekipmanları", "Hygiene Equipment", "Гигиеническое оборудование", "معدات النظافة", "স্বাস্থ্যবিধি সরঞ্জাম"],
      desc: ["Lavabo, sterilizatör ve hijyen bariyerleri", "Hand wash units, sterilisers and hygiene barriers", "Раковины, стерилизаторы и санпропускники", "مغاسل ومعقمات وحواجز صحية", "হাত ধোয়া, জীবাণুমুক্তকারী ও হাইজিন ব্যারিয়ার"] },
    { key: "product_deboning", icon: "bi-box-seam",
      title: ["Parçalama &amp; Paketleme", "Deboning &amp; Packaging", "Обвалка и упаковка", "التقطيع والتغليف", "কাটিং ও প্যাকেজিং"],
      desc: ["Karkas testere ve parçalama istasyonları", "Carcass saws and deboning stations", "Пилы для туш и участки обвалки", "مناشير الذبائح ومحطات التقطيع", "কারকাস করাত ও কাটিং স্টেশন"] },
    { key: "product_coldroom", icon: "bi-snow",
      title: ["Soğuk Oda Sistemleri", "Cold Room Systems", "Холодильные камеры", "أنظمة الغرف الباردة", "কোল্ড রুম সিস্টেম"],
      desc: ["Bekleme rayları ve soğuk muhafaza", "Holding rails and cold storage", "Подвесные пути и холодное хранение", "سكك التعليق والتخزين البارد", "হোল্ডিং রেল ও শীতল সংরক্ষণ"] }
  ];

  const PRODUCT_FEATURED = [
    { key: "product_circular", title: ["Dairesel Kesim Makinesi", "Circular Slaughter Machine", "Круговая машина убоя", "آلة القطع الدائرية", "বৃত্তাকার কাটিং মেশিন"] },
    { key: "product_brisket_saw", title: ["Döş Açma Testeresi", "Brisket Opening Saw", "Пила для вскрытия грудины", "منشار فتح الصدر", "বুক খোলার করাত"] },
    { key: "product_sheep_restrain_lift", title: ["Koyun Sabitleme ve Kaldırma", "Sheep Restraining &amp; Lifting", "Фиксация и подъём овец", "تثبيت ورفع الأغنام", "ভেড়া স্থিরকরণ ও উত্তোলন"] },
    { key: "product_small_lift", title: ["Küçükbaş Kaldırma Makinesi", "Small Ruminant Lifting Machine", "Машина для подъёма МРС", "آلة رفع الأغنام والماعز", "ছোট পশু উত্তোলন মেশিন"] },
    { key: "product_small_elevator", title: ["Küçükbaş Kaldırma Elevatörü", "Small Ruminant Lifting Elevator", "Элеватор для подъёма МРС", "مصعد رفع الأغنام والماعز", "ছোট পশু উত্তোলন এলিভেটর"] }
  ];

  const productsMenuHTML = () => {
    const cats = PRODUCT_CATS.filter((c) => hasPage(c.key)).map((c) => `
            <li class="mega-cat"><a href="${urlFor(c.key)}">
              <span class="mega-ico" aria-hidden="true"><i class="bi ${c.icon}"></i></span>
              <span class="mega-txt"><span class="mega-title">${t(...c.title)}</span><span class="mega-desc">${t(...c.desc)}</span></span>
            </a></li>`).join("");
    const feats = PRODUCT_FEATURED.filter((f) => hasPage(f.key)).map((f) => `
                <a class="mega-chip" href="${urlFor(f.key)}">${t(...f.title)}<i class="bi bi-arrow-right" aria-hidden="true"></i></a>`).join("");
    return `${cats}
            <li class="mega-side">
              <div class="mega-side-inner">
                <p class="mega-label">${t("Öne Çıkan Makineler", "Featured Machines", "Популярные машины", "آلات مميزة", "বিশেষ মেশিন")}</p>${feats}
                <a class="mega-all" href="${urlFor("products")}">${t("Tüm ürünleri gör", "View all products", "Все продукты", "عرض جميع المنتجات", "সব পণ্য দেখুন")}<i class="bi bi-arrow-right" aria-hidden="true"></i></a>
              </div>
            </li>`;
  };

  const headerHTML = `
<header id="header" class="header d-flex align-items-center fixed-top">
  <div class="header-container container-fluid container-xl position-relative d-flex align-items-center justify-content-between">

    <!-- LOGO -->
    <a href="${urlFor("home")}" class="logo d-flex align-items-center me-auto me-xl-0">
      <img class="img-fluid" src="${ASSET}img/logo/ceka-bull.png" width="150" height="150" alt="Ceka Mezbaha Sistemleri logosu" title="Ceka Mezbaha Sistemleri logosu">
      <h5 class="logo-text">CEKA</h5>
    </a>

    <!-- NAV -->
    <nav id="navmenu" class="navmenu">
      <ul>
        <li><a href="${urlFor("home")}">${t("Anasayfa", "Home", "Главная", "الصفحة الرئيسية", "হোম")}</a></li>
        <li><a href="${urlFor("about")}">${t("Hakkımızda", "About", "О нас", "من نحن", "আমাদের সম্পর্কে")}</a></li>

        <!-- Ürünler dropdown -->
        <li class="dropdown mega-dropdown">
          <a href="${urlFor("products")}" class="cursor-default">
            <span>${t("Ürünler", "Products", "Продукты", "المنتجات", "পণ্য")}</span>
            <i class="bi bi-chevron-down toggle-dropdown"></i>
          </a>
          <ul class="mega-menu">${productsMenuHTML()}
          </ul>
        </li>

        <li><a href="${urlFor("refs")}">${t("Referanslar", "References", "Референсы", "المراجع", "রেফারেন্স")}</a></li>
        <li><a href="${urlFor("gallery")}">${t("Galeri", "Gallery", "Галерея", "المعرض", "গ্যালারি")}</a></li>
        <li><a href="${urlFor("blog")}">المدونة</a></li>
        <li><a href="${urlFor("contact")}">${t("İletişim", "Contact", "Контакты", "اتصل بنا", "যোগাযোগ")}</a></li>
      </ul>

      <!-- Mobil menü ikonu -->
      <i class="mobile-nav-toggle d-xl-none bi bi-list" aria-label="${t("Menüyü aç", "Open menu", "Открыть меню", "افتح القائمة", "মেনু খুলুন")}"></i>
    </nav>

    <!-- DİL BUTONLARI -->
    <div class="header-lang d-xl-flex align-items-center btn-getstarted">
      <button class="lang-btn" data-lang="tr" aria-label="Türkçe">
        <img src="${ASSET}img/logo/turk-bayragi.png" alt="Türkçe dil seçeneği" title="Türkçe dil seçeneği">
      </button>
      <button class="lang-btn" data-lang="en" aria-label="English">
        <img src="${ASSET}img/logo/ingiliz-bayragi.png" alt="English language option" title="English language option">
      </button>
      <button class="lang-btn" data-lang="ru" aria-label="Русский">
        <img src="${ASSET}img/logo/rus-bayragi.png" alt="Русский язык" title="Русский язык">
      </button>
      <button class="lang-btn" data-lang="ar" aria-label="العربية">
        <img src="${ASSET}img/logo/arabia.webp" alt="خيار اللغة العربية" title="خيار اللغة العربية">
      </button>
      <button class="lang-btn" data-lang="ben" aria-label="বাংলা">
        <img src="${ASSET}img/logo/banglades-bayragi.webp" alt="বাংলা ভাষা নির্বাচন" title="বাংলা ভাষা নির্বাচন">
      </button>
    </div>

  </div>
</header>`;

  if (!document.querySelector("header#header")) {
    document.body.insertAdjacentHTML("afterbegin", headerHTML);
  }

  /* ----------------- 3) SEÇİCİLER ----------------- */
  const nav = document.querySelector("#navmenu");
  if (!nav) return;

  const navLinks = nav.querySelectorAll("ul li a[href]");
  const sections = document.querySelectorAll("section[id]");

  const TOGGLE_SELECTOR = [
    ".mobile-nav-toggle",
    ".mobile-nav-close",
    ".navmenu-close",
    ".menu-close",
    ".navmenu .close",
    "[data-mobile-toggle]"
  ].join(",");

  const getAllToggles = () => Array.from(document.querySelectorAll(TOGGLE_SELECTOR));
  const isMobile = () => window.innerWidth < 1200;

  /* ----------------- 4) MOBİL MENÜ ----------------- */
  const setMobileIcon = (open) => {
    getAllToggles().forEach((btn) => {
      const iconEl = btn.matches("i.bi")
        ? btn
        : btn.querySelector("i.bi, i[class*='bi-']") || btn;

      iconEl.classList.remove("bi-list", "bi-x", "bi-x-lg");
      iconEl.classList.add(open ? "bi-x" : "bi-list");

      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute(
        "aria-label",
        open ? t("Menüyü kapat", "Close menu", "Закрыть меню", "أغلق القائمة", "মেনু বন্ধ করুন") : t("Menüyü aç", "Open menu", "Открыть меню", "افتح القائمة", "মেনু খুলুন")
      );
      btn.setAttribute("role", "button");
      if (!btn.hasAttribute("tabindex")) btn.setAttribute("tabindex", "0");
    });
  };

  const openMenu = () => {
    nav.classList.add("navmenu-open");
    document.body.classList.add("mobile-nav-active");
    setMobileIcon(true);
  };

  const closeMenu = () => {
    nav.classList.remove("navmenu-open");
    document.body.classList.remove("mobile-nav-active");
    setMobileIcon(false);

    // mobilde açılmış dropdownları da kapat
    nav.querySelectorAll("li.dropdown.dropdown-active").forEach((li) => li.classList.remove("dropdown-active"));
    nav.querySelectorAll("li.dropdown > ul.dropdown-active").forEach((ul) => ul.classList.remove("dropdown-active"));
  };

  const toggleMenu = () => {
    nav.classList.contains("navmenu-open") ? closeMenu() : openMenu();
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(TOGGLE_SELECTOR);
    if (!btn) return;
    e.preventDefault();
    toggleMenu();
  });

  document.addEventListener("keydown", (e) => {
    const btn = e.target.closest(TOGGLE_SELECTOR);
    if (!btn) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleMenu();
    }
  });

  // desktop'a geçince menüyü kapat
  window.addEventListener("resize", () => {
    if (!isMobile() && nav.classList.contains("navmenu-open")) closeMenu();
    setMobileIcon(nav.classList.contains("navmenu-open"));
  });

  setMobileIcon(nav.classList.contains("navmenu-open"));

  /* ----------------- 5) DROPDOWN (mobil) ----------------- */
  nav.querySelectorAll(".dropdown > a.cursor-default, .dropdown > a[href='#']").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      if (!isMobile()) return;

      e.preventDefault();

      const parentLi = trigger.closest("li.dropdown");
      if (!parentLi) return;

      const submenu = parentLi.querySelector(":scope > ul");
      if (!submenu) return;

      const willOpen = !parentLi.classList.contains("dropdown-active");

      parentLi.classList.toggle("dropdown-active", willOpen);
      submenu.classList.toggle("dropdown-active", willOpen);

      const arrow = trigger.querySelector(".toggle-dropdown");
      if (arrow) arrow.classList.toggle("is-open", willOpen);
    });
  });

  /* ----------------- 6) NAV: aktif link (path'e göre) ----------------- */
  function setActiveByPath() {
    navLinks.forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (href.startsWith("#")) return;

      const linkSlug = (href === "/" || href === "/index.html" || href === "/en/" || href === "/en/index.html" || href === "/ru/" || href === "/ru/index.html" || href === "/ar/" || href === "/ar/index.html" || href === "/ben/" || href === "/ben/index.html") ? "index" : toSlug(href);
      const isActive = (linkSlug === "index" && isHome) || linkSlug === CURRENT_SLUG;

      a.classList.toggle("active", !!isActive);

      if (isActive) {
        const parentDrop = a.closest("li.dropdown");
        if (parentDrop) {
          parentDrop.classList.add("dropdown-active");
          const submenu = parentDrop.querySelector(":scope > ul");
          if (submenu) submenu.classList.add("dropdown-active");
        }
      }
    });
  }

  /* ----------------- 7) SCROLLSPY (#anchor linkler) ----------------- */
  const HEADER_OFFSET = 100;

  function setActiveByScroll() {
    const anchorLinks = Array.from(navLinks).filter((a) => (a.getAttribute("href") || "").startsWith("#"));
    if (anchorLinks.length === 0) return;

    let found = false;
    const y = window.pageYOffset;

    sections.forEach((sec) => {
      const top = sec.offsetTop - HEADER_OFFSET;
      const bottom = top + sec.offsetHeight;
      if (y >= top && y < bottom) {
        const id = sec.id;
        anchorLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
        found = true;
      }
    });

    if (!found) anchorLinks.forEach((a) => a.classList.remove("active"));
  }

  /* ----------------- 8) Link tıklayınca mobil menüyü kapat ----------------- */
  navLinks.forEach((a) => {
    a.addEventListener("click", () => {
      if (isMobile() && nav.classList.contains("navmenu-open")) {
        // dropdown trigger değilse kapat
        const isDropdownTrigger = !!a.closest("li.dropdown") && a.classList.contains("cursor-default");
        if (!isDropdownTrigger) closeMenu();
      }
    });

    const href = a.getAttribute("href") || "";
    if (!href.startsWith("#")) return;

    a.addEventListener("click", (e) => {
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      if (nav.classList.contains("navmenu-open")) closeMenu();
      target.scrollIntoView({ behavior: "smooth", block: "start" });

      navLinks.forEach((l) => l.classList.remove("active"));
      a.classList.add("active");
    });
  });

  /* ----------------- 9) DİL DEĞİŞTİRME ----------------- */
  function getLangUrl(targetLang) {
    const pageKey = SLUG_TO_KEY[CURRENT_SLUG] || "home";
    const map = PAGE_MAP[pageKey];
    if (map && map[targetLang]) return withLocalHtml(map[targetLang]);
    return withLocalHtml(LANGS[targetLang]?.base || "/");
  }

  function normalizeInternalLinksForLocal() {
    if (!IS_LOCAL_HTML_MODE) return;

    document.querySelectorAll("a[href]").forEach((a) => {
      if (a.dataset.localFixed) return;
      const href = a.getAttribute("href") || "";
      if (!href || href.startsWith("#") || /^(mailto:|tel:|javascript:|https?:|\/\/)/i.test(href)) return;
      if (SITE_ROOT !== "/" && href.startsWith(SITE_ROOT)) return;

      let out = href;
      if (href.startsWith("/")) {
        out = href.startsWith("/assets/") ? SITE_ROOT + href.slice(1) : withLocalHtml(href);
      } else {
        const m = href.match(/^([^?#]*)([?#].*)?$/);
        const p = (m && m[1]) || "";
        const suf = (m && m[2]) || "";
        if (!p || /\.[a-z0-9]+$/i.test(p)) return;
        out = p.endsWith("/") ? `${p}index.html${suf}` : `${p}.html${suf}`;
      }
      if (out && out !== href) a.setAttribute("href", out);
      a.dataset.localFixed = "1";
    });
  }

  function setupLanguageSwitcher() {
    const container = document.querySelector(".header-lang");
    if (!container) return;

    const buttons = container.querySelectorAll(".lang-btn[data-lang]");
    buttons.forEach((btn) => {
      const lang = btn.dataset.lang;
      if (!lang) return;

      const isActiveLang = lang === CURRENT_LANG;
      btn.classList.toggle("flag-gray", !isActiveLang);
      btn.setAttribute("aria-current", isActiveLang ? "true" : "false");

      btn.addEventListener("click", (e) => {
        if (lang === CURRENT_LANG) return;
        e.preventDefault();
        window.location.href = getLangUrl(lang);
      });
    });
  }

  /* ----------------- 10) INIT ----------------- */
  normalizeInternalLinksForLocal();
  window.addEventListener("load", normalizeInternalLinksForLocal);
  setActiveByPath();
  setActiveByScroll();
  setupLanguageSwitcher();

  window.addEventListener("scroll", setActiveByScroll, { passive: true });

  window.addEventListener("popstate", () => {
    setActiveByPath();
    setActiveByScroll();
    if (nav.classList.contains("navmenu-open")) closeMenu();
  });
});
