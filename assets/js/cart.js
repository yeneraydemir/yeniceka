/* Ceka Mezbaha — teklif listesi (sepet). nav.js tarafından yüklenir; metinler window.CEKA.cart içinden gelir.
 * Ürünler ziyaretçinin tarayıcısında (localStorage) tutulur; sunucuya yalnızca teklif formu gönderilince iletilir.
 * Ödeme yoktur, fiyat gösterilmez.
 *   Düğme:  <button data-cart-add data-id="…" data-name="…">
 *   Sayfa:  [data-cart-list], [data-cart-total], [data-cart-clear], form[data-quote-form], [data-wa-quote]
 * Sunucu: api/teklif.php (kurulum: api/config.sample.php). Sunucu kapalıysa ziyaretçi WhatsApp'a yönlendirilir. */
(() => {
  "use strict";
  const C = window.CEKA;
  if (!C || window.__cekaCart) return;
  window.__cekaCart = true;
  const t = C.cart;
  const n1 = (s, n) => s.replace("{n}", n);
  const KEY = "ceka-teklif-listesi";
  const MAX_QTY = 999;
  const PHONE = "905382374389";
  const clean = (value, max) => String(value ?? "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, max);
  const esc = (value) => String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const read = () => {
    try {
      const list = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(list) ? list.filter((i) => i && i.id).map((i) => ({
        id: clean(i.id, 80), name: clean(i.name, 200), qty: Math.min(MAX_QTY, Math.max(1, parseInt(i.qty, 10) || 1)),
      })) : [];
    } catch (e) { return []; }
  };
  let items = read();
  const listeners = [];
  const notify = () => listeners.forEach((fn) => fn());
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* gizli sekme: liste yalnızca bu sayfada kalır */ }
    notify();
  };

  // Ürün adları bu sayfanın dilindeki katalogdan gelir (yalnızca liste sayfasında bulunur)
  let catalog = {};
  try { catalog = JSON.parse(document.querySelector("[data-cart-catalog]")?.textContent || "{}"); } catch (e) { /* kayıtlı ad kullanılır */ }
  const nameOf = (item) => catalog[item.id]?.name || item.name || item.id;
  const lines = () => items.map((i) => `• ${i.qty} × ${nameOf(i)}`);
  window.CEKA_CART = { count: () => items.length, lines };

  // Menüdeki sayaç
  const link = document.querySelector("[data-cart-link]");
  const badge = document.querySelector("[data-cart-count]");
  let shown = items.length;
  const renderBadge = (animate) => {
    if (!link || !badge) return;
    const n = items.length;
    badge.hidden = n === 0;
    badge.innerHTML = `<span>${n}</span>`;
    link.setAttribute("aria-label", n ? n1(t.cartCount, n) : t.cart);
    if (animate && n > shown) {
      link.classList.remove("is-bumped");
      void link.offsetWidth;
      link.classList.add("is-bumped");
      document.getElementById("header")?.classList.remove("header-hidden");
    }
    shown = n;
  };
  link?.addEventListener("animationend", (e) => { if (e.target === badge) link.classList.remove("is-bumped"); });
  listeners.push(() => renderBadge(true));
  renderBadge(false);
  window.addEventListener("storage", (e) => { if (e.key === KEY) { items = read(); notify(); } });

  // "Teklif listesine ekle" düğmeleri
  document.addEventListener("click", (event) => {
    const button = event.target.closest?.("[data-cart-add]");
    if (!button) return;
    event.preventDefault();
    const id = clean(button.dataset.id, 80);
    if (!id) return;
    const existing = items.find((i) => i.id === id);
    if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + 1);
    else items.push({ id, name: clean(button.dataset.name, 200) || id, qty: 1 });
    save();
    const label = button.querySelector("[data-label]") || button;
    if (!button.dataset.text) button.dataset.text = label.textContent;
    button.classList.add("is-added");
    label.textContent = `${t.added} ✓`;
    clearTimeout(button.addedTimer);
    button.addedTimer = setTimeout(() => { button.classList.remove("is-added"); label.textContent = button.dataset.text; }, 1600);
  });

  // Teklif listesi sayfası
  const list = document.querySelector("[data-cart-list]");
  if (!list) return;
  const total = document.querySelector("[data-cart-total]");
  const clearButton = document.querySelector("[data-cart-clear]");
  const form = document.querySelector("form[data-quote-form]");
  const submit = form?.querySelector('[type="submit"]');
  const status = form?.querySelector("[data-quote-status]");
  const label = () => (items.length ? n1(t.submitN, items.length) : t.submit);

  const renderList = () => {
    if (total) total.textContent = n1(t.items, items.length);
    if (clearButton) clearButton.hidden = !items.length;
    if (submit) submit.textContent = label();
    if (!items.length) {
      list.innerHTML = `<li class="quote-empty"><p>${esc(t.empty)}</p><a class="hm-btn hm-btn-red" href="${esc(C.local(C.pages.products))}">${esc(t.browse)}</a></li>`;
      return;
    }
    list.innerHTML = items.map((item, i) => {
      const name = nameOf(item), c = catalog[item.id];
      const img = c?.img ? `<img src="${esc(C.root + c.img)}" width="64" height="64" alt="" loading="lazy">` : "";
      return `
      <li class="quote-item" data-index="${i}">
        ${img}
        <strong class="quote-item-name">${c?.href ? `<a href="${esc(C.local(c.href))}">${esc(name)}</a>` : esc(name)}</strong>
        <div class="quote-qty" role="group" aria-label="${esc(t.qty)}">
          <button type="button" data-qty="-1" aria-label="${esc(t.decrease)}">−</button>
          <input type="number" inputmode="numeric" min="1" max="${MAX_QTY}" value="${item.qty}" aria-label="${esc(t.qty)}: ${esc(name)}">
          <button type="button" data-qty="1" aria-label="${esc(t.increase)}">+</button>
        </div>
        <button type="button" class="quote-remove" data-remove aria-label="${esc(t.remove)}: ${esc(name)}">×</button>
      </li>`;
    }).join("");
  };
  listeners.push(renderList);
  renderList();

  list.addEventListener("click", (event) => {
    const row = event.target.closest(".quote-item");
    if (!row) return;
    const item = items[row.dataset.index];
    const step = event.target.closest("[data-qty]");
    if (event.target.closest("[data-remove]")) items.splice(row.dataset.index, 1);
    else if (step) item.qty = Math.min(MAX_QTY, Math.max(1, item.qty + Number(step.dataset.qty)));
    else return;
    save();
  });
  list.addEventListener("change", (event) => {
    const row = event.target.closest(".quote-item");
    if (!row || event.target.tagName !== "INPUT") return;
    items[row.dataset.index].qty = Math.min(MAX_QTY, Math.max(1, parseInt(event.target.value, 10) || 1));
    save();
  });
  clearButton?.addEventListener("click", () => { items = []; save(); });
  if (!form) return;

  const say = (message, type) => { if (status) { status.textContent = message; status.dataset.type = type; status.hidden = false; } };
  const mark = (names) => {
    let first;
    names.forEach((name) => {
      const input = form.elements[name];
      if (!input?.setAttribute) return;
      input.setAttribute("aria-invalid", "true");
      first ??= input;
    });
    first?.focus();
  };
  form.addEventListener("input", (e) => e.target.removeAttribute?.("aria-invalid"));

  let token = "";
  const getToken = async () => {
    try {
      const url = new URL(form.action, location.href);
      url.searchParams.set("token", "1");
      const r = await (await fetch(url, { headers: { Accept: "application/json" }, credentials: "same-origin" })).json();
      token = r.ok && typeof r.token === "string" ? r.token : "";
    } catch (e) { token = ""; }
  };
  if (form.dataset.enabled === "true") getToken();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (form.dataset.enabled !== "true") { say(t.notActive, "info"); return; }
    if (!items.length) { say(t.needItems, "error"); return; }
    const bad = ["name", "email", "phone", "consent"].filter((k) => !form.elements[k].checkValidity());
    if (bad.length) { mark(bad); say(t.invalid, "error"); return; }
    if (submit.disabled) return;
    const data = Object.fromEntries(new FormData(form));
    submit.disabled = true;
    submit.textContent = t.sending;
    if (status) status.hidden = true;
    try {
      if (!token) await getToken();
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, token, lang: C.lang, items: items.map(({ id, qty }) => ({ id, qty })) }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.ok) {
        items = [];
        save();
        form.reset();
        say(result.skipped ? `${t.sent} ${t.skipped}` : t.sent, "success");
        getToken(); // her anahtar tek kullanımlık
      } else if (result.error === "token") { await getToken(); say(token ? t.retry : t.notActive, "error"); }
      else if (result.error === "disabled") say(t.notActive, "info");
      else if (result.error === "rate") say(t.rate, "error");
      else if (result.error === "validation" && Array.isArray(result.fields)) {
        if (Array.isArray(result.skipped) && result.skipped.length) { items = items.filter((i) => !result.skipped.includes(i.id)); save(); }
        const fields = result.fields.filter((f) => f !== "items");
        if (fields.length) { mark(fields); say(t.invalid, "error"); } else say(result.skipped?.length ? t.skipped : t.needItems, "error");
      } else say(t.failed, "error");
    } catch (e) { say(t.failed, "error"); } finally { submit.disabled = false; submit.textContent = label(); }
  });

  // Listeyi WhatsApp ile gönder: mesaj ziyaretçinin kendi WhatsApp uygulamasında açılır
  form.querySelector("[data-wa-quote]")?.addEventListener("click", () => {
    if (!items.length) { say(t.needItems, "error"); return; }
    const f = form.elements;
    if (!f.name.value.trim()) { mark(["name"]); say(t.invalid, "error"); return; }
    if (status) status.hidden = true;
    const head = [t.waHello, "", f.name.value.trim(), f.company.value.trim(), f.email.value.trim(), f.phone.value.trim()].filter((v, i) => i < 2 || v);
    const note = f.note.value.trim();
    const msg = [...head, "", `*${t.waList}:*`, ...lines(), ...(note ? ["", note] : [])].join("\n");
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });
})();
