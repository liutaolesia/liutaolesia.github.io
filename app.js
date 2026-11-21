/* Олеся Люта — портфоліо
 * Усі відео лежать у папці assets/video/ (файл = ID відео + .mp4).
 */
const VIDEO_BASE = "assets/video/";

/* Прямокутник екрана ноутбука в останньому кадрі інтро (кадр 1280×720) */
const FRAME = { w: 1280, h: 720 };
const SCREEN = { x1: 258, y1: 22, x2: 1066, y2: 538 };

/* ---------------- Дані ---------------- */
const IG = (h) => `https://www.instagram.com/${h}`;
const img = (id, cap = "") => ({ t: "img", id, cap });
const vid = (id, cap = "") => ({ t: "vid", id, cap });
const many = (fn, ids) => ids.map((id) => fn(id));

const CASES = [
  {
    n: "01", cat: "smm",
    title: "Ведення Instagram медичної клініки UNICAM",
    tags: ["SMM", "Дизайн", "Відео"],
    link: { url: IG("unicam_clinic"), label: "@unicam_clinic" },
    desc: "Медична клініка в Сумах: стратегія, контент, дизайн і відео — 10 місяців ведення сторінки.",
    blocks: [
      { kind: "photos", items: [
        img("MAHWZTGh_FI", "Інстаграм перед початком ведення"),
        img("MAHWZYpW2Kg", "Інстаграм після 10 місяців ведення"),
        img("MAHWZfLnINo", "Найпопулярніше відео"),
        img("MAHWZcH2qSM", "Трішки лайтового дизайну"),
      ] },
    ],
  },
  {
    n: "02", cat: "design",
    title: "Дизайн меню Instagram для ресторану",
    tags: ["Фотозйомка", "Відеозйомка", "Дизайн", "ШІ"],
    link: { url: IG("veranda_grill_sumy"), label: "@veranda_grill_sumy" },
    desc: "Фото- і відеозйомка страв, дизайн меню-каруселі та ШІ-креативи для ресторану.",
    blocks: [
      { kind: "videos", items: many(vid, ["VAHWZeLU2dk", "VAHWZdKUp-k", "VAHWZcevZkk"]) },
      { kind: "photos", limit: 12, items: many(img, [
        "MAHWZT-mRMU", "MAHWZaYE4qI", "MAHWZfsVA3Q", "MAHWZWHkyTM", "MAHWZZlLHAw", "MAHWZfbhddA",
        "MAHWZQdWRW4", "MAHWZaKT2v8", "MAHWZSK4wxs", "MAHWZRccLyA", "MAHWZVurJMI", "MAHWZYt1I80",
        "MAHWZcJCQ0Q", "MAHWZeBDwP0", "MAHWZZteCV0", "MAHWZaCcmVg", "MAHWZWqXgns", "MAHWZdsEFDc",
        "MAHWZRLkLfQ", "MAHWZYytGBE", "MAHWZVZzceI", "MAHWZcgFjnI", "MAHWZTOjxYg", "MAHWZZjOpAM",
        "MAHWZSHpmUU", "MAHWZZ_Wroo", "MAHWZUh2kEk", "MAHWZYCFmgw", "MAHWZZ12koc", "MAHWZe01CeE",
        "MAHWZUI_CJE", "MAHWZQ06QEY", "MAHWZdTFYFg",
      ]) },
    ],
  },
  {
    n: "03", cat: "smm",
    title: "Ведення Instagram магазину жіночої білизни",
    tags: ["SMM", "Контент", "Відео"],
    link: { url: IG("caprise.ua"), label: "@caprise.ua" },
    results: [
      ["+383", "підписники — органічно"],
      ["Колаборації", "з місцевими інфлюенсерами"],
      ["Продажі", "нові замовлення через Instagram і клієнти в офлайн-магазинах"],
    ],
    blocks: [
      { kind: "beforeAfter", items: [img("MAHWZ8pbpx4", "До"), img("MAHWZ1_cDvk", "До"), img("MAHWZ-wMGxc", "Після")] },
      { kind: "photos", items: many(img, ["MAHWZ8UfzxQ", "MAHWZw6qhG4", "MAHWZ8K_BtM", "MAHWZ_QvpCw", "MAHWZ74Q1to", "MAHWZwRAu3k"]) },
      { kind: "videos", title: "Reels", limit: 8, items: many(vid, [
        "VAHWZy1GE3s", "VAHWZ7v0W-0", "VAHWZ-uSblQ", "VAHWZ1sPdpQ", "VAHWZwcQutQ", "VAHWZwPl0-E",
        "VAHWZ8Rrx0c", "VAHWZxACU0Q", "VAHWZ9-b8xY", "VAHWZ-XdE3M", "VAHWZ5Ry4XM", "VAHWZ7-xzVc",
      ]) },
    ],
  },
  {
    n: "04", cat: "video",
    title: "Контент-зйомка для інтернет-магазину товарів для дому",
    tags: ["Відеозйомка", "Монтаж"],
    link: { url: IG("homiq.com.ua"), label: "@homiq.com.ua" },
    blocks: [
      { kind: "videos", limit: 8, items: many(vid, [
        "VAHWZ0AgsoY", "VAHWZ-exbtA", "VAHWZ3oPVlc", "VAHWZ621XKo", "VAHWZyoQSOM", "VAHWZ5hCp6Y",
        "VAHWZxSM9qQ", "VAHWZzBhqSM", "VAHWZ3Txq-U", "VAHWZ3oFibU", "VAHWZ12pGOc", "VAHWZ5ZO4xQ",
      ]) },
    ],
  },
  {
    n: "05", cat: "video",
    title: "Контент-зйомка весілля",
    tags: ["Відеозйомка", "Монтаж"],
    blocks: [
      { kind: "pano", items: [vid("VAHWZ7EI1mc")] },
      { kind: "videos", title: "Вертикальні ролики", items: many(vid, [
        "VAHWZ1mCfPQ", "VAHWZ5yJcX4", "VAHWZxP9dJA", "VAHWZ66XCu0", "VAHWZ7vrSOQ",
        "VAHWZ_jrN_U", "VAHWZzw39M4", "VAHWZ2aYeXg", "VAHWZwarmBE",
      ]) },
      { kind: "videosH", title: "Горизонтальні фрагменти", items: many(vid, [
        "VAHWZ3FGGNw", "VAHWZxGEeZk", "VAHWZ4vdBJs", "VAHWZwVGQpA", "VAHWZxzX0ZI", "VAHWZ3OkqTU",
      ]) },
    ],
  },
  {
    n: "06", cat: "smm",
    title: "Розробка лендингу — міні-курс, ведення Instagram і Telegram-каналу",
    tags: ["Лендинг", "Інфопродукт", "SMM"],
    link: { url: "https://www.instagram.com/p/Dc5-8YrgO6F/", label: "Дивитись в Instagram" },
    blocks: [
      { kind: "photos", items: many(img, ["MAHWaEhOXF8", "MAHWaJhdq2w", "MAHWaD0WxbU", "MAHWaPXr1lI", "MAHWaN4F8Mk", "MAHWaLf6_oM"]) },
    ],
  },
  {
    n: "07", cat: "video",
    title: "Контент-зйомка на 4-денному фестивалі в Карпатах",
    tags: ["Відеозйомка", "Інтервʼю", "Репортаж"],
    link: { url: IG("zhmyak.fest.ua"), label: "@zhmyak.fest.ua" },
    blocks: [
      { kind: "interviews", items: [
        { id: "VAHWa52ed50", who: "tanet_pesyk", full: "https://www.instagram.com/reel/DaN4XdmglSt/" },
        { id: "VAHWbP9cgqc", who: "ai_sashka.ua", full: "https://www.instagram.com/reel/DaQudjsAaWu/" },
        { id: "VAHWbPexWKs", who: "svitlana_palyvoda" },
      ] },
      { kind: "videos", title: "Атмосфера фестивалю", items: many(vid, ["VAHWbLeSNwk", "VAHWbAoKmmA", "VAHWbLBUWC8", "VAHWbCAIwW8", "VAHWbA97J24"]) },
    ],
  },
];

const FILTERS = [
  ["all", "Усі"], ["smm", "SMM"], ["video", "Відеозйомка"], ["design", "Дизайн"],
];

const VIDEO_BLOCKS = [
  { title: "Роботи, якими я пишаюсь", kind: "featured", items: [
    vid("VAHWbAUucw0", "Кавʼярня"), vid("VAHWbOtmKJw", "Майстер кератину"),
    vid("VAHWbBWt2mc", "Виробництво бренду CHER17"), vid("VAHWbCvAGQU", "Виробництво бренду CHER17"),
  ] },
  { title: "Подкаст на YouTube", kind: "podcast",
    text: "Подкаст на 40 хвилин — колаборація з майстром шугарингу",
    handle: "lianka_sugar", yt: "https://youtu.be/-bExcPjPDb0", thumb: "MAHWbODB-kI", item: vid("VAHWbOnjDLc", "Фрагмент подкасту") },
  { title: "UGC-відео", kind: "videos", items: [
    vid("VAHWaDtRuXw", "Майстер шугарингу"), vid("VAHWaCZu1oY", "Макіяж"), vid("VAHWaGbdRo4", "Манікюр"),
    vid("VAHWaAeDaeI", "Перукарня"), vid("VAHWaNJiQX8", "Майстер електроепіляції"), vid("VAHWaHfLW7Y", "Догляд для ніг"),
    vid("VAHWaMToQqg", "Фотокабінка в Києві"), vid("VAHWaKkXSwE", "Подолог"),
  ] },
  { title: "Точкова відеозйомка", kind: "videos", limit: 8, items: many(vid, [
    "VAHWaISnmyA", "VAHWaOebpj4", "VAHWaMN3Wss", "VAHWaFYfYZw", "VAHWaBeImGo", "VAHWaNMjMJk",
    "VAHWaD98GtY", "VAHWaPULVm0", "VAHWaPKpF6M", "VAHWaAh51Tg", "VAHWaNglioA", "VAHWbKjV6DQ",
  ]) },
];

const REVIEW_BLOCKS = [
  { title: "Відгуки за відеозйомку", items: many(img, [
    "MAHWaOYiPNo", "MAHWaFb5pM0", "MAHWaNEvjfM", "MAHWaNJ_8GA", "MAHWaOS0iK8", "MAHWaJdfnEo",
    "MAHWaKIqk8I", "MAHWaCtUL8g", "MAHWaBXKqVs", "MAHWaErbt3U", "MAHWaPiVosA", "MAHWaABgzk4",
  ]) },
  { title: "Ведення сторінки, курси та весілля", items: [
    img("MAHWaIgbfFM", "Відгук за ведення сторінки"), img("MAHWaEvn4xA", "Відгук за створення міні-курсу"),
    img("MAHWaIR_AUo", "Відгук за зйомку весілля"), img("MAHWaHeBDLU", "Відгук про мій курс"),
  ] },
];

/* ---------------- Утиліти ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, attrs = {}, html = "") => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === false || v == null) continue;
    if (k === "class") n.className = v; else n.setAttribute(k, v === true ? "" : v);
  }
  if (html) n.innerHTML = html;
  return n;
};
const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const ICON_LINK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
const media = (id) => (window.MEDIA || {})[id];
const videoUrl = (id) => VIDEO_BASE + id + ".mp4";

/* ---------------- Плитки ---------------- */
let groups = [];          // масиви елементів для гортання в лайтбоксі
function tile(item, group, idx, extraClass = "") {
  const isVid = item.t === "vid";
  const m = isVid ? media(item.id) : null;
  const ratio = m ? (m[1] > m[2] ? "ratio-h" : "ratio-v") : "";
  const label = isVid ? `Відтворити відео${item.cap ? ": " + item.cap : ""}` : `Відкрити фото${item.cap ? ": " + item.cap : ""}`;
  const b = el("button", { type: "button", class: `tile ${isVid ? "video " + ratio : ""} ${extraClass}`.trim(), "aria-label": label });
  const src = isVid ? `assets/p/${item.id}.webp` : `assets/i/${item.id}.webp`;
  b.append(el("img", { src, alt: "", loading: "lazy", decoding: "async" }));
  if (isVid) {
    b.append(el("span", { class: "play" }, ICON_PLAY));
    if (m) b.append(el("span", { class: "dur" }, fmt(m[3])));
  }
  if (item.cap && !extraClass.includes("nocap")) b.append(el("span", { class: isVid ? "cap" : "badge" }, item.cap));
  b.addEventListener("click", () => openLightbox(group, idx));
  return b;
}

function gridOf(items, cls, limit) {
  const gi = groups.push(items) - 1;
  const wrap = el("div");
  const g = el("div", { class: cls });
  items.forEach((it, i) => {
    const t = tile(it, gi, i, cls.includes("masonry") ? "" : "");
    if (limit && i >= limit) t.hidden = true;
    g.append(t);
  });
  wrap.append(g);
  if (limit && items.length > limit) {
    const more = el("button", { type: "button", class: "btn btn-ghost btn-sm more-btn" }, `Показати всі (${items.length})`);
    more.addEventListener("click", () => { g.querySelectorAll("[hidden]").forEach((n) => (n.hidden = false)); more.remove(); });
    wrap.append(more);
  }
  return wrap;
}

function renderBlock(block) {
  const frag = document.createDocumentFragment();
  if (block.title) frag.append(el("h4", { class: "subhead" }, block.title));
  switch (block.kind) {
    case "masonry": frag.append(gridOf(block.items, "masonry", block.limit)); break;
    case "photos": frag.append(gridOf(block.items, "grid photos", block.limit)); break;
    case "videos": case "featured": frag.append(gridOf(block.items, block.kind === "featured" ? "featured" : "grid", block.limit)); break;
    case "videosH": frag.append(gridOf(block.items, "grid wide", block.limit)); break;
    case "pano": {
      const gi = groups.push(block.items) - 1;
      const t = tile(block.items[0], gi, 0); t.classList.add("ratio-pano"); t.classList.remove("ratio-h");
      frag.append(t); break;
    }
    case "beforeAfter": frag.append(gridOf(block.items, "before-after")); break;
    case "interviews": {
      const items = block.items.map((x) => vid(x.id, `Інтервʼю з @${x.who}`));
      const gi = groups.push(items) - 1;
      const wrap = el("div", { class: "interviews" });
      block.items.forEach((x, i) => {
        const card = el("div", { class: "interview" });
        card.append(tile(items[i], gi, i));
        const links = el("div", { class: "interview-links" });
        links.append(el("a", { class: "link-chip", href: IG(x.who), target: "_blank", rel: "noopener" }, `@${x.who} ${ICON_LINK}`));
        if (x.full) links.append(el("a", { class: "link-chip", href: x.full, target: "_blank", rel: "noopener" }, `Повне відео ${ICON_LINK}`));
        card.append(links);
        wrap.append(card);
      });
      frag.append(wrap); break;
    }
  }
  return frag;
}

/* ---------------- Кейси ---------------- */
function renderCases() {
  const list = $("#casesList");
  CASES.forEach((c) => {
    const art = el("article", { class: "case", "data-cat": c.cat, id: `case-${c.n}`, "aria-labelledby": `case-${c.n}-h` });
    const head = el("header", { class: "case-head" });
    head.append(el("span", { class: "case-num", "aria-hidden": "true" }, c.n));
    head.append(el("h3", { class: "case-title", id: `case-${c.n}-h` }, c.title));
    const meta = el("div", { class: "case-meta" });
    c.tags.forEach((t) => meta.append(el("span", { class: "tag" }, t)));
    if (c.link) meta.append(el("a", { class: "btn btn-ghost btn-sm case-link", href: c.link.url, target: "_blank", rel: "noopener" }, `${c.link.label} ${ICON_LINK}`));
    head.append(meta);
    art.append(head);
    if (c.desc) art.append(el("p", { class: "case-desc" }, c.desc));
    if (c.results) {
      const r = el("div", { class: "case-results" });
      c.results.forEach(([a, b]) => r.append(el("div", { class: "card" }, `<b>${a}</b><span>${b}</span>`)));
      art.append(r);
    }
    c.blocks.forEach((b) => art.append(renderBlock(b)));
    list.append(art);
  });

  const f = $("#filters");
  FILTERS.forEach(([key, label], i) => {
    const b = el("button", { type: "button", role: "tab", "aria-selected": i === 0 ? "true" : "false" }, label);
    b.addEventListener("click", () => {
      f.querySelectorAll("button").forEach((x) => x.setAttribute("aria-selected", x === b ? "true" : "false"));
      list.querySelectorAll(".case").forEach((a) => (a.hidden = key !== "all" && a.dataset.cat !== key));
    });
    f.append(b);
  });
}

function renderVideos() {
  const root = $("#videoBlocks");
  VIDEO_BLOCKS.forEach((b) => {
    const s = el("div", { class: "vblock" });
    s.append(el("h3", {}, b.title));
    if (b.kind === "podcast") {
      const gi = groups.push([b.item]) - 1;
      const wrap = el("div", { class: "podcast" });
      wrap.append(tile(b.item, gi, 0));
      const card = el("div", { class: "podcast-card" });
      card.append(el("p", {}, `${b.text} <a href="${IG(b.handle)}" target="_blank" rel="noopener">@${b.handle}</a>.`));
      const a = el("a", { class: "yt", href: b.yt, target: "_blank", rel: "noopener", "aria-label": "Дивитись подкаст на YouTube" });
      a.append(el("img", { src: `assets/i/${b.thumb}.webp`, alt: "Обкладинка подкасту на YouTube", loading: "lazy" }));
      card.append(a);
      card.append(el("a", { class: "btn btn-primary", href: b.yt, target: "_blank", rel: "noopener" }, "Дивитись на YouTube"));
      wrap.append(card);
      s.append(wrap);
    } else {
      s.append(renderBlock({ ...b, title: null }));
    }
    root.append(s);
  });
}

function renderReviews() {
  const root = $("#reviewBlocks");
  REVIEW_BLOCKS.forEach((b) => {
    const s = el("div", { class: "rblock" });
    s.append(el("h3", {}, b.title));
    const items = b.items.map((x) => ({ ...x }));
    const gi = groups.push(items) - 1;
    const m = el("div", { class: "masonry" });
    items.forEach((it, i) => m.append(tile(it, gi, i, "nocap")));
    s.append(m);
    root.append(s);
  });
}

/* ---------------- Лайтбокс ---------------- */
const lb = { el: null, g: 0, i: 0, last: null };
function openLightbox(g, i) {
  lb.last = document.activeElement;
  lb.g = g; lb.i = i;
  lb.el.hidden = false;
  showLb();
  $("#lbClose").focus();
}
function showLb() {
  const items = groups[lb.g];
  const it = items[lb.i];
  const stage = $("#lbStage");
  stage.querySelectorAll("video").forEach((v) => { v.pause(); v.removeAttribute("src"); v.load(); });
  stage.innerHTML = "";
  if (it.t === "vid") {
    const v = el("video", { controls: true, playsinline: true, autoplay: true, preload: "auto", poster: `assets/p/${it.id}.webp` });
    v.src = videoUrl(it.id);
    stage.append(v);
    v.play().catch(() => {});
  } else {
    stage.append(el("img", { src: `assets/i/${it.id}.webp`, alt: it.cap || "" }));
  }
  $("#lbCaption").textContent = [it.cap, items.length > 1 ? `${lb.i + 1} / ${items.length}` : ""].filter(Boolean).join(" · ");
  $("#lbPrev").hidden = $("#lbNext").hidden = items.length < 2;
}
function stepLb(d) { const n = groups[lb.g].length; lb.i = (lb.i + d + n) % n; showLb(); }
function closeLb() {
  const stage = $("#lbStage");
  stage.querySelectorAll("video").forEach((v) => { v.pause(); v.removeAttribute("src"); v.load(); });
  stage.innerHTML = "";
  lb.el.hidden = true;
  if (lb.last) lb.last.focus();
}
function initLightbox() {
  lb.el = $("#lightbox");
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => stepLb(-1));
  $("#lbNext").addEventListener("click", () => stepLb(1));
  lb.el.addEventListener("click", (e) => { if (e.target === lb.el || e.target.id === "lbStage") closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (lb.el.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") stepLb(-1);
    if (e.key === "ArrowRight") stepLb(1);
  });
  let x0 = null;
  lb.el.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.el.addEventListener("touchend", (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 60 && !(e.target.tagName === "VIDEO")) stepLb(dx < 0 ? 1 : -1);
  });
}

/* ---------------- Екран ноутбука ---------------- */
function placeScreen() {
  const W = innerWidth, H = innerHeight;
  const s = Math.max(W / FRAME.w, H / FRAME.h);
  const ox = (W - FRAME.w * s) / 2, oy = (H - FRAME.h * s) / 2;
  const l = Math.max(0, ox + SCREEN.x1 * s), t = Math.max(0, oy + SCREEN.y1 * s);
  const r = Math.min(W, ox + SCREEN.x2 * s), b = Math.min(H, oy + SCREEN.y2 * s);
  const st = document.documentElement.style;
  st.setProperty("--sl", l + "px"); st.setProperty("--st", t + "px");
  st.setProperty("--sw", (r - l) + "px"); st.setProperty("--sh", (b - t) + "px");
}

/* ---------------- Інтро ---------------- */
function initIntro() {
  const v = $("#introVideo"), bar = $("#introBar");
  let done = false;
  const finish = () => {
    if (done) return; done = true;
    document.body.classList.add("site-on");
    setTimeout(() => { v.pause(); $("#intro").remove(); $("#main").focus({ preventScroll: true }); }, 900);
  };
  v.addEventListener("ended", finish);
  v.addEventListener("timeupdate", () => { if (v.duration) bar.style.width = (v.currentTime / v.duration) * 100 + "%"; });
  $("#introSkip").addEventListener("click", finish);
  const snd = $("#introSound");
  snd.addEventListener("click", () => {
    v.muted = !v.muted;
    snd.setAttribute("aria-pressed", String(!v.muted));
    if (v.paused) v.play().catch(() => {});
  });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { finish(); return; }
  const p = v.play();
  if (p && p.catch) p.catch(() => {
    // Автоплей заблоковано (напр. режим енергозбереження) — показуємо кнопку старту
    const start = $("#introStart");
    start.hidden = false;
    start.addEventListener("click", () => { start.hidden = true; v.play().catch(finish); });
  });
}

/* ---------------- Навігація ---------------- */
function initNav() {
  const scroller = $("#scroller"), nav = $("#nav"), menuBtn = $("#menuBtn");
  document.querySelectorAll("[data-scroll]").forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href").slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const top = id === "top" ? 0 : target.offsetTop - $(".topbar").offsetHeight + 1;
    scroller.scrollTo({ top, behavior: "smooth" });
    nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
  }));
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $("#fullBtn").addEventListener("click", () => {
    const full = document.body.classList.toggle("full");
    $("#fullBtn").setAttribute("aria-label", full ? "Повернути в ноутбук" : "Розгорнути на весь екран");
  });
  // підсвічування активного розділу
  const links = [...nav.querySelectorAll("a")];
  const sections = links.map((a) => document.getElementById(a.getAttribute("href").slice(1)));
  let ticking = false;
  scroller.addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = scroller.scrollTop + scroller.clientHeight * 0.3;
      let cur = -1;
      sections.forEach((s, i) => { if (s && s.offsetTop <= y) cur = i; });
      links.forEach((a, i) => a.classList.toggle("active", i === cur));
      ticking = false;
    });
  }, { passive: true });
}

/* ---------------- Старт ---------------- */
placeScreen();
addEventListener("resize", placeScreen);
renderCases();
renderVideos();
renderReviews();
initLightbox();
initNav();
initIntro();
