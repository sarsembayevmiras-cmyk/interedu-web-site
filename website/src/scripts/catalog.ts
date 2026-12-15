// Katalog sayfasının istemci betiği (GÖREV 004, karar 1): yalnız /{dil}/universities/ sayfasında yüklenir,
// bağımlılık kullanmaz. Sunucunun ürettiği kartları gizler/gösterir; yeni HTML üretmez.
// Güvenlik: kullanıcı girdisi ve adres parametreleri yalnız karşılaştırmada, input.value'da ve textContent'te
// kullanılır; innerHTML/eval yoktur. Filtre mantığı ve parametre temizliği: src/lib/catalog-filter.ts
import {
  PARAM_KEYS,
  citiesFor,
  filterCatalog,
  hasProgramFilters,
  parseQuery,
  sanitize,
  toQuery,
  type Allowed,
  type CatalogUniversity,
  type Filters,
} from "../lib/catalog-filter.ts";

interface CatalogData {
  universities: CatalogUniversity[];
  allowed: Allowed;
  cityNames: Record<string, string>;
  labels: { count: string };
}

function init() {
  const dataEl = document.getElementById("catalog-data");
  const wrap = document.querySelector<HTMLElement>("[data-catalog-filters]");
  const form = document.querySelector<HTMLFormElement>("[data-catalog-form]");
  if (!dataEl || !wrap || !form) return;
  const data = JSON.parse(dataEl.textContent || "{}") as CatalogData;

  const toggle = wrap.querySelector<HTMLButtonElement>("[data-filters-toggle]");
  const count = document.querySelector<HTMLElement>("[data-catalog-count]");
  const empty = document.querySelector<HTMLElement>("[data-catalog-empty]");
  const feeNeed = form.querySelector<HTMLElement>("[data-fee-need]");
  const cards = [...document.querySelectorAll<HTMLElement>("[data-uni]")];
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;
  const citySelect = field("city") as HTMLSelectElement;
  const anyCity = citySelect.options[0]?.text ?? "";
  // Dil geçişi bağlantıları aynı filtreyle diğer dildeki kataloğa gider.
  const langLinks = [...document.querySelectorAll<HTMLAnchorElement>(".lang-switch a[hreflang]")].map((a) => ({
    a,
    base: a.getAttribute("href") ?? "",
  }));

  const readForm = (): Filters =>
    sanitize(Object.fromEntries(PARAM_KEYS.map((k) => [k, field(k)?.value ?? undefined])), data.allowed);

  /** Şehir listesi seçili ülkeye göre yeniden kurulur (DOM API ile; metinler veriden, HTML yok). */
  const renderCities = (country?: string, selected?: string) => {
    // Şehirler bu dildeki adlarına göre alfabetik.
    const list = citiesFor(data.allowed, country).sort((a, b) =>
      (data.cityNames[a] ?? a).localeCompare(data.cityNames[b] ?? b, document.documentElement.lang),
    );
    citySelect.replaceChildren(new Option(anyCity, ""));
    for (const c of list) citySelect.add(new Option(data.cityNames[c] ?? c, c));
    citySelect.value = selected && list.includes(selected) ? selected : "";
  };

  const updateFeeState = (f: Filters) => {
    for (const k of ["min", "max"]) {
      const el = field(k) as HTMLInputElement | null;
      if (el) el.disabled = !f.currency;
    }
    if (feeNeed) feeNeed.hidden = Boolean(f.currency);
  };

  const writeForm = (f: Filters) => {
    for (const k of PARAM_KEYS) {
      if (k === "city") continue;
      const el = field(k);
      if (el) el.value = f[k] === undefined ? "" : String(f[k]);
    }
    renderCities(f.country, f.city);
    updateFeeState(f);
  };

  const apply = (f: Filters) => {
    const matches = new Map(filterCatalog(data.universities, f).map((m) => [m.slug, m]));
    const programLevel = hasProgramFilters(f);
    for (const card of cards) {
      const m = matches.get(card.dataset.uni ?? "");
      card.hidden = !m;
      const box = card.querySelector<HTMLElement>("[data-programs]");
      if (!box) continue;
      box.hidden = !(m && programLevel);
      for (const li of box.querySelectorAll<HTMLElement>("[data-program]")) {
        li.hidden = !m || !m.programs.includes(li.dataset.program ?? "");
      }
    }
    if (count) count.textContent = data.labels.count.replace("{n}", String(matches.size));
    if (empty) empty.hidden = matches.size > 0;
    const q = toQuery(f);
    for (const { a, base } of langLinks) a.setAttribute("href", base + q);
  };

  const urlFor = (f: Filters) => `${location.pathname}${toQuery(f)}${location.hash}`;
  /** Adres geçmişi: seçim değişikliği yeni kayıt; yazarken ilk harf yeni kayıt, sonrakiler o kaydı günceller. */
  let typing = false;
  const record = (f: Filters, mode: "push" | "replace") => {
    if (toQuery(f) === location.search) return;
    if (mode === "push") history.pushState(null, "", urlFor(f));
    else history.replaceState(null, "", urlFor(f));
  };

  const onEdit = (e: Event) => {
    const target = e.target as HTMLElement;
    const isText = target instanceof HTMLInputElement;
    if (e.type === "change" && target === field("country")) renderCities(field("country")?.value || undefined, citySelect.value);
    const f = readForm();
    updateFeeState(f);
    apply(f);
    if (isText && e.type === "input") {
      record(f, typing ? "replace" : "push");
      typing = true;
    } else {
      record(f, isText ? "replace" : "push");
      typing = false;
    }
  };
  form.addEventListener("input", (e) => {
    if (e.target instanceof HTMLInputElement) onEdit(e);
  });
  form.addEventListener("change", onEdit);
  form.addEventListener("submit", (e) => e.preventDefault());

  for (const btn of document.querySelectorAll<HTMLButtonElement>("[data-catalog-clear]")) {
    btn.addEventListener("click", () => {
      writeForm({});
      apply({});
      record({}, "push");
      typing = false;
      field("q")?.focus();
    });
  }

  window.addEventListener("popstate", () => {
    const f = parseQuery(location.search, data.allowed);
    writeForm(f);
    apply(f);
    typing = false;
  });

  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    wrap.classList.toggle("is-open", open);
  });

  // İlk yükleme: adresteki filtreler uygulanır; geçersiz parametreler adresten atılır (geçmiş kaydı eklenmez).
  const initial = parseQuery(location.search, data.allowed);
  if (toQuery(initial) !== location.search) history.replaceState(null, "", urlFor(initial));
  writeForm(initial);
  apply(initial);
  wrap.classList.add("is-ready");
  document.querySelector("[data-catalog-results]")?.classList.add("is-ready");
}

init();
