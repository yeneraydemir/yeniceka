/* Ceka Mezbaha — WhatsApp teklif formu (7 dil). Footer.js tarafından yüklenir. */
(function () {
  "use strict";
  if (window.__cekaWa) return;
  window.__cekaWa = true;

  var PHONE = "905382374389";
  var htmlLang = (document.documentElement.lang || "tr").toLowerCase();
  var LANG = htmlLang.indexOf("bn") === 0 ? "ben" : (["tr", "en", "ru", "ar", "fr", "id"].indexOf(htmlLang.slice(0, 2)) > -1 ? htmlLang.slice(0, 2) : "tr");

  var T = {
    tr: {
      fab: "WhatsApp ile teklif alın", title: "WhatsApp ile Teklif Alın", sub: "Formu doldurun, mesajınız WhatsApp'ta hazır açılsın. Genellikle aynı gün dönüş yapıyoruz.",
      name: "Ad Soyad", company: "Firma / Kurum", country: "Ülke / Şehir", phone: "Telefon", topic: "Konu", product: "İlgilendiğiniz ürün / sayfa",
      capacity: "Günlük kapasite (isteğe bağlı)", capacityPh: "Örn. 50 büyükbaş, 300 küçükbaş", message: "Mesajınız", messagePh: "Projeniz hakkında kısaca bilgi verin…",
      send: "WhatsApp'ta Gönder", close: "Kapat", required: "Lütfen zorunlu alanları doldurun.", optional: "isteğe bağlı", call: "veya arayın:",
      topics: ["Fiyat teklifi", "Ürün bilgisi", "Mezbaha / kesimhane kurulumu", "Kurban kesim tesisi", "Servis ve yedek parça", "Diğer"],
      header: "Merhaba Ceka Mezbaha, web sitenizden yazıyorum.", page: "Sayfa"
    },
    en: {
      fab: "Get a quote on WhatsApp", title: "Get a Quote on WhatsApp", sub: "Fill in the form and your message opens ready in WhatsApp. We usually reply the same day.",
      name: "Full name", company: "Company / Organisation", country: "Country / City", phone: "Phone", topic: "Subject", product: "Product / page of interest",
      capacity: "Daily capacity (optional)", capacityPh: "e.g. 50 cattle, 300 sheep", message: "Your message", messagePh: "Tell us briefly about your project…",
      send: "Send on WhatsApp", close: "Close", required: "Please fill in the required fields.", optional: "optional", call: "or call:",
      topics: ["Price quote", "Product information", "Slaughterhouse setup", "Eid / sacrificial slaughter facility", "Service & spare parts", "Other"],
      header: "Hello Ceka Mezbaha, I am writing from your website.", page: "Page"
    },
    ru: {
      fab: "Запрос цены в WhatsApp", title: "Запрос цены в WhatsApp", sub: "Заполните форму — сообщение откроется в WhatsApp готовым к отправке. Обычно отвечаем в тот же день.",
      name: "Имя и фамилия", company: "Компания / организация", country: "Страна / город", phone: "Телефон", topic: "Тема", product: "Интересующий товар / страница",
      capacity: "Суточная мощность (необязательно)", capacityPh: "Напр. 50 КРС, 300 МРС", message: "Сообщение", messagePh: "Кратко опишите ваш проект…",
      send: "Отправить в WhatsApp", close: "Закрыть", required: "Пожалуйста, заполните обязательные поля.", optional: "необязательно", call: "или позвоните:",
      topics: ["Коммерческое предложение", "Информация о товаре", "Строительство бойни", "Площадка для Курбан-байрама", "Сервис и запчасти", "Другое"],
      header: "Здравствуйте, Ceka Mezbaha! Пишу с вашего сайта.", page: "Страница"
    },
    ar: {
      fab: "اطلب عرض سعر عبر واتساب", title: "اطلب عرض سعر عبر واتساب", sub: "املأ النموذج وستُفتح رسالتك جاهزة في واتساب. نرد عادةً في اليوم نفسه.",
      name: "الاسم الكامل", company: "الشركة / الجهة", country: "الدولة / المدينة", phone: "الهاتف", topic: "الموضوع", product: "المنتج / الصفحة المهتم بها",
      capacity: "الطاقة اليومية (اختياري)", capacityPh: "مثال: 50 رأس بقر، 300 رأس غنم", message: "رسالتك", messagePh: "اكتب نبذة قصيرة عن مشروعك…",
      send: "إرسال عبر واتساب", close: "إغلاق", required: "يرجى ملء الحقول المطلوبة.", optional: "اختياري", call: "أو اتصل:",
      topics: ["طلب عرض سعر", "معلومات عن منتج", "إنشاء مسلخ", "مرفق ذبح الأضاحي", "الصيانة وقطع الغيار", "أخرى"],
      header: "مرحبًا Ceka Mezbaha، أكتب إليكم من موقعكم الإلكتروني.", page: "الصفحة"
    },
    ben: {
      fab: "হোয়াটসঅ্যাপে মূল্য জানুন", title: "হোয়াটসঅ্যাপে মূল্য জানুন", sub: "ফর্মটি পূরণ করুন, আপনার বার্তা হোয়াটসঅ্যাপে প্রস্তুত অবস্থায় খুলবে। সাধারণত একই দিনে উত্তর দিই।",
      name: "পূর্ণ নাম", company: "প্রতিষ্ঠান", country: "দেশ / শহর", phone: "ফোন", topic: "বিষয়", product: "আগ্রহের পণ্য / পাতা",
      capacity: "দৈনিক ক্ষমতা (ঐচ্ছিক)", capacityPh: "যেমন: ৫০টি গরু, ৩০০টি ছাগল-ভেড়া", message: "আপনার বার্তা", messagePh: "আপনার প্রকল্প সম্পর্কে সংক্ষেপে লিখুন…",
      send: "হোয়াটসঅ্যাপে পাঠান", close: "বন্ধ করুন", required: "অনুগ্রহ করে প্রয়োজনীয় ঘরগুলো পূরণ করুন।", optional: "ঐচ্ছিক", call: "অথবা কল করুন:",
      topics: ["মূল্য প্রস্তাব", "পণ্যের তথ্য", "কসাইখানা স্থাপন", "কোরবানি জবাই স্থাপনা", "সার্ভিস ও খুচরা যন্ত্রাংশ", "অন্যান্য"],
      header: "হ্যালো Ceka Mezbaha, আমি আপনাদের ওয়েবসাইট থেকে লিখছি।", page: "পাতা"
    },
    fr: {
      fab: "Devis par WhatsApp", title: "Demander un devis par WhatsApp", sub: "Remplissez le formulaire, votre message s’ouvre prêt à envoyer dans WhatsApp. Nous répondons en général le jour même.",
      name: "Nom et prénom", company: "Société / organisme", country: "Pays / ville", phone: "Téléphone", topic: "Objet", product: "Produit / page concernée",
      capacity: "Capacité journalière (facultatif)", capacityPh: "Ex. 50 bovins, 300 ovins", message: "Votre message", messagePh: "Décrivez brièvement votre projet…",
      send: "Envoyer sur WhatsApp", close: "Fermer", required: "Veuillez remplir les champs obligatoires.", optional: "facultatif", call: "ou appelez :",
      topics: ["Demande de prix", "Informations produit", "Création d’un abattoir", "Site d’abattage Aïd / Tabaski", "Service et pièces détachées", "Autre"],
      header: "Bonjour Ceka Mezbaha, je vous écris depuis votre site web.", page: "Page"
    },
    id: {
      fab: "Minta penawaran via WhatsApp", title: "Minta Penawaran via WhatsApp", sub: "Isi formulir, pesan Anda akan terbuka siap kirim di WhatsApp. Biasanya kami membalas di hari yang sama.",
      name: "Nama lengkap", company: "Perusahaan / instansi", country: "Negara / kota", phone: "Telepon", topic: "Perihal", product: "Produk / halaman yang diminati",
      capacity: "Kapasitas harian (opsional)", capacityPh: "Mis. 50 sapi, 300 kambing/domba", message: "Pesan Anda", messagePh: "Ceritakan singkat proyek Anda…",
      send: "Kirim di WhatsApp", close: "Tutup", required: "Mohon isi kolom yang wajib.", optional: "opsional", call: "atau telepon:",
      topics: ["Penawaran harga", "Informasi produk", "Pembangunan RPH", "Fasilitas pemotongan kurban", "Servis dan suku cadang", "Lainnya"],
      header: "Halo Ceka Mezbaha, saya menulis dari situs web Anda.", page: "Halaman"
    }
  }[LANG];

  var ICON = '<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3C9 3 3.27 8.72 3.27 15.76c0 2.25.59 4.45 1.71 6.39L3.16 29l7.03-1.84a12.7 12.7 0 0 0 5.85 1.43h.01c7.04 0 12.77-5.72 12.77-12.76C28.82 8.72 23.08 3 16.04 3zm0 23.42h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.17 1.09 1.11-4.07-.25-.42a10.57 10.57 0 0 1-1.62-5.65c0-5.85 4.77-10.6 10.64-10.6 2.84 0 5.5 1.1 7.51 3.11a10.53 10.53 0 0 1 3.11 7.5c0 5.85-4.77 10.75-10.53 10.75zm5.84-7.94c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z"/></svg>';

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }
  function escAttr(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }

  var pageName = ((document.querySelector("h1") || {}).textContent || document.title || "").replace(/\s+/g, " ").trim().slice(0, 90);

  var fab = el("button", { type: "button", "class": "wa-fab", "aria-label": T.fab, "aria-haspopup": "dialog", "aria-expanded": "false" },
    ICON + '<span class="wa-fab-label">' + T.fab + "</span>");

  var opts = T.topics.map(function (t) { return '<option value="' + escAttr(t) + '">' + t + "</option>"; }).join("");
  var panel = el("div", { "class": "wa-panel", role: "dialog", "aria-modal": "true", "aria-labelledby": "wa-title", hidden: "" },
    '<div class="wa-head">' + ICON +
      '<div><h2 id="wa-title" class="wa-title">' + T.title + '</h2><p class="wa-sub">' + T.sub + "</p></div>" +
      '<button type="button" class="wa-close" aria-label="' + T.close + '">&times;</button></div>' +
    '<form class="wa-form" novalidate>' +
      '<div class="wa-grid">' +
        '<label class="wa-field"><span>' + T.name + ' <b aria-hidden="true">*</b></span><input name="name" autocomplete="name" required maxlength="80"></label>' +
        '<label class="wa-field"><span>' + T.company + '</span><input name="company" autocomplete="organization" maxlength="80"></label>' +
        '<label class="wa-field"><span>' + T.country + ' <b aria-hidden="true">*</b></span><input name="country" autocomplete="country-name" required maxlength="60"></label>' +
        '<label class="wa-field"><span>' + T.phone + '</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="30"></label>' +
        '<label class="wa-field"><span>' + T.topic + ' <b aria-hidden="true">*</b></span><select name="topic" required>' + opts + "</select></label>" +
        '<label class="wa-field"><span>' + T.capacity + '</span><input name="capacity" maxlength="80" placeholder="' + escAttr(T.capacityPh) + '"></label>' +
        '<label class="wa-field wa-wide"><span>' + T.product + '</span><input name="product" maxlength="120" value="' + escAttr(pageName) + '"></label>' +
        '<label class="wa-field wa-wide"><span>' + T.message + '</span><textarea name="message" rows="3" maxlength="800" placeholder="' + escAttr(T.messagePh) + '"></textarea></label>' +
        '<label class="wa-check wa-wide" data-wa-cart hidden><input name="cart" type="checkbox" checked><span></span></label>' +
      "</div>" +
      '<p class="wa-error" role="alert" hidden>' + T.required + "</p>" +
      '<button type="submit" class="wa-send">' + ICON + "<span>" + T.send + "</span></button>" +
      '<p class="wa-call">' + T.call + ' <a href="tel:+905382374389" dir="ltr">+90 538 237 43 89</a></p>' +
    "</form>");

  var backdrop = el("div", { "class": "wa-backdrop", hidden: "" });
  document.body.appendChild(backdrop);
  document.body.appendChild(panel);
  document.body.appendChild(fab);

  var form = panel.querySelector("form");
  var lastFocus = null;

  function open(topic) {
    lastFocus = document.activeElement;
    if (topic) {
      var p = form.elements.product;
      if (p) p.value = String(topic).slice(0, 120);
    }
    // Teklif listesinde ürün varsa mesaja ekleme seçeneği (cart.js)
    var cartBox = form.querySelector("[data-wa-cart]"), cart = window.CEKA_CART, n = cart ? cart.count() : 0;
    cartBox.hidden = !n;
    if (n) cartBox.querySelector("span").textContent = window.CEKA.cart.cartCount.replace("{n}", n);
    panel.hidden = false; backdrop.hidden = false;
    fab.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("wa-open");
    requestAnimationFrame(function () { panel.classList.add("is-in"); form.elements.name.focus(); });
  }
  function close() {
    panel.classList.remove("is-in");
    panel.hidden = true; backdrop.hidden = true;
    fab.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("wa-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  fab.addEventListener("click", function () { panel.hidden ? open() : close(); });
  backdrop.addEventListener("click", close);
  panel.querySelector(".wa-close").addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (panel.hidden) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key === "Tab") {
      var f = panel.querySelectorAll("button, input, select, textarea, a[href]");
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // Any element with data-wa-open (blog CTAs, product buttons) opens the form
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-wa-open]");
    if (!t) return;
    e.preventDefault();
    open(t.getAttribute("data-wa-topic"));
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ["name", "country", "topic"].forEach(function (n) {
      var bad = !String(f[n].value).trim();
      f[n].setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad) ok = false;
    });
    form.querySelector(".wa-error").hidden = ok;
    if (!ok) { form.querySelector('[aria-invalid="true"]').focus(); return; }

    var lines = [T.header, ""];
    function add(label, v) { v = String(v || "").trim(); if (v) lines.push("*" + label + ":* " + v); }
    add(T.name, f.name.value);
    add(T.company, f.company.value);
    add(T.country, f.country.value);
    add(T.phone, f.phone.value);
    add(T.topic, f.topic.value);
    add(T.product, f.product.value);
    add(T.capacity.replace(/\s*\(.*\)$/, ""), f.capacity.value);
    if (String(f.message.value).trim()) { lines.push(""); lines.push(String(f.message.value).trim()); }
    if (window.CEKA_CART && window.CEKA_CART.count() && f.cart.checked) {
      lines.push("", "*" + window.CEKA.cart.waList + ":*");
      lines = lines.concat(window.CEKA_CART.lines());
    }
    lines.push(""); lines.push(T.page + ": " + location.origin + location.pathname);

    var url = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(lines.join("\n"));
    if (typeof window.gtag === "function") window.gtag("event", "whatsapp_lead", { topic: f.topic.value });
    window.open(url, "_blank", "noopener");
    close();
  });
})();
