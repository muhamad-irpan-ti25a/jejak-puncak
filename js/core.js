/* ==========================================================
   core.js — mesin bersama semua halaman
   ========================================================== */
(() => {
  const d = document;
  const $ = (s, e = d) => e.querySelector(s);
  const $$ = (s, e = d) => [...e.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const nf = n => Number(n).toLocaleString("id-ID");
  const MONTHS = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const fmtDate = s => { const [y, m, dd] = s.split("-").map(Number); return `${dd} ${MONTHS[m - 1]} ${y}`; };
  const pad = n => String(n).padStart(2, "0");

  /* ---------- Data turunan ---------- */
  HIKES.forEach(h => { h.slug = h.slug || h.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"); h.photos = h.photos || []; });
  const byDate = [...HIKES].sort((a, b) => b.date.localeCompare(a.date));
  const url = h => `gunung.html?g=${h.slug}`;
  const find = slug => HIKES.find(h => h.slug === slug);

  /* ---------- Pemandangan otomatis ---------- */
  const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  let sid = 0;
  const MODES = ["dawn", "day", "dusk", "night"];

  function scene(h, o = {}) {
    const v = o.v || 0, id = "s" + (++sid), W = 1200, H = 750;
    const R = rng(hash(h.slug || h.name) + v * 7919);
    const mode = o.mode || MODES[(hash(h.name) + v) % 4];
    const warm = 8 + (h.hue % 46);
    const P = {
      dawn:  { t: "hsl(228,38%,12%)", m: `hsl(${warm + 330},38%,34%)`, b: `hsl(${warm},82%,64%)`, far: 34, sun: `hsl(${warm + 12},95%,78%)` },
      day:   { t: "hsl(210,52%,26%)", m: "hsl(204,50%,48%)", b: "hsl(196,58%,76%)", far: 52, sun: "hsl(48,100%,92%)" },
      dusk:  { t: "hsl(262,36%,13%)", m: `hsl(${330 + warm / 3},40%,32%)`, b: `hsl(${warm - 6},78%,56%)`, far: 30, sun: `hsl(${warm},95%,70%)` },
      night: { t: "hsl(232,45%,5%)",  m: "hsl(228,40%,10%)", b: "hsl(214,38%,20%)", far: 22, sun: "hsl(48,40%,92%)" }
    }[mode];
    const night = mode === "night";
    const sunX = 150 + R() * 900, sunY = night ? 120 + R() * 120 : 300 + R() * 90, sunR = night ? 26 : 44 + R() * 30;
    const tall = clamp(h.elevation / 3800, .55, 1.05);
    const layers = [];
    const nL = 5;
    for (let i = 0; i < nL; i++) {
      const base = 360 + i * 82, amp = 120 - i * 14;
      const f1 = .004 + R() * .003, f2 = .011 + R() * .006, f3 = .03 + R() * .02;
      const p1 = R() * 9, p2 = R() * 9, p3 = R() * 9;
      const peakAt = 280 + R() * 640, peakW = 230 + R() * 140, peakH = (i === 1 ? 290 : i === 0 ? 150 : 40) * tall;
      const pts = [];
      for (let x = -90; x <= W + 90; x += 14) {
        let y = base - amp * (.5 * Math.sin(x * f1 + p1) + .3 * Math.sin(x * f2 + p2) + .12 * Math.sin(x * f3 + p3)) - R() * 7;
        const k = clamp(1 - Math.abs(x - peakAt) / peakW);
        y -= peakH * Math.pow(k, 1.55) * (1 - R() * .06);
        pts.push(`${x},${y.toFixed(1)}`);
      }
      const lum = night ? [16, 13, 10, 8, 5][i] : [P.far, P.far - 7, P.far - 14, P.far - 20, 7][i];
      const sat = night ? 28 : [26, 26, 24, 22, 18][i];
      const hue = i < 2 ? (mode === "day" ? 205 : warm + 320) : 160 - i * 6;
      layers.push({ d: `M-90,${H + 20} L${pts.join(" L")} L${W + 90},${H + 20}Z`, fill: `hsl(${hue % 360},${sat}%,${Math.max(lum, 4)}%)`, depth: (.12 + i * .2).toFixed(2), y: base });
    }
    let stars = "";
    if (night || mode === "dawn" || mode === "dusk") {
      const n = night ? 130 : 45;
      for (let i = 0; i < n; i++) stars += `<circle cx="${(R() * W).toFixed(0)}" cy="${(R() * 330).toFixed(0)}" r="${(R() * 1.3 + .3).toFixed(2)}" opacity="${(R() * .7 + .25).toFixed(2)}"/>`;
    }
    const mist = (y, o2) => `<rect x="-90" y="${y}" width="${W + 180}" height="120" fill="url(#${id}m)" opacity="${o2}"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
<linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.t}"/><stop offset=".55" stop-color="${P.m}"/><stop offset="1" stop-color="${P.b}"/></linearGradient>
<radialGradient id="${id}g"><stop offset="0" stop-color="${P.sun}" stop-opacity=".85"/><stop offset="1" stop-color="${P.sun}" stop-opacity="0"/></radialGradient>
<linearGradient id="${id}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#${id}s)"/><g fill="#fff">${stars}</g>
<circle cx="${sunX}" cy="${sunY}" r="${sunR * 5}" fill="url(#${id}g)"/><circle cx="${sunX}" cy="${sunY}" r="${sunR}" fill="${P.sun}"/>
${layers.map((l, i) => `<g class="ly" data-depth="${l.depth}"><path d="${l.d}" fill="${l.fill}"/></g>${i < nL - 1 ? mist(l.y - 20, night ? .5 : .9) : ""}`).join("")}
</svg>`;
  }

  const cover = h => h.photos[0] || null;
  const img = (src, alt = "") => `<img src="${src}" alt="${alt}" loading="lazy" decoding="async">`;
  /* visual(h, {v, mode}) → isi <div class="ph"> : foto asli jika ada, kalau tidak ilustrasi */
  const visual = (h, o = {}) => {
    const v = o.v || 0;
    return h.photos[v] ? img(h.photos[v], h.name) : `<div class="sc">${scene(h, o)}</div>`;
  };
  const ph = (h, o = {}, cls = "") => `<div class="ph ${cls}">${visual(h, o)}</div>`;
  const shots = h => {
    const n = h.photos.length || 3;
    return Array.from({ length: n }, (_, i) => ({ h, v: i, src: h.photos[i] || null, cap: (h.captions || [])[i] || "" }));
  };

  /* ---------- Parallax ---------- */
  function parallax(root, { mouse = true, scroll = true } = {}) {
    if (reduce || !root) return;
    const ly = $$(".ly", root);
    let mx = 0, my = 0, sy = 0, tx = 0, ty = 0, raf;
    const tick = () => {
      mx += (tx - mx) * .06; my += (ty - my) * .06;
      ly.forEach(l => { const k = +l.dataset.depth; l.style.transform = `translate3d(${(mx * k * 38).toFixed(1)}px,${(my * k * 14 + sy * k * .22).toFixed(1)}px,0)`; });
      raf = requestAnimationFrame(tick);
    };
    if (mouse && fine) addEventListener("mousemove", e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
    if (scroll) onScroll(() => { sy = Math.min(scrollY, innerHeight * 1.4); });
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) tick(); });
    io.observe(root);
  }

  /* ---------- Scroll hub ---------- */
  const scrollFns = [];
  const onScroll = fn => scrollFns.push(fn);
  let ticking = false;
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { scrollFns.forEach(f => f()); ticking = false; }); } }, { passive: true });
  addEventListener("resize", () => scrollFns.forEach(f => f()));

  /* ---------- Teks terpecah ---------- */
  function splitNode(node, state) {
    [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = d.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.append(" "); return; }
          const w = d.createElement("span"); w.className = "w";
          const i = d.createElement("span"); i.className = "wi"; i.style.setProperty("--i", state.n++); i.textContent = t;
          w.append(i); frag.append(w);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && c.tagName !== "BR") splitNode(c, state);
    });
  }
  function splitWords(el, cls, onlyNodes) {
    const state = { n: 0 };
    [...el.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = d.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.append(" "); return; }
          const s = d.createElement("span"); s.className = cls; s.textContent = t; frag.append(s);
        });
        c.replaceWith(frag);
      }
    });
  }

  /* ---------- Reveal & counter ---------- */
  function countUp(el) {
    const to = +el.dataset.count, dec = +(el.dataset.dec || 0);
    const set = v => { el.firstChild.nodeValue = dec ? v.toLocaleString("id-ID", { minimumFractionDigits: dec, maximumFractionDigits: dec }) : nf(Math.round(v)); };
    if (reduce) return set(to);
    const t0 = performance.now(), dur = 1800;
    const f = t => { const p = clamp((t - t0) / dur); set(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }
  let io;
  function observe(root = d) {
    $$("[data-split]", root).forEach(el => { if (!el.dataset.done) { el.dataset.done = 1; splitNode(el, { n: 0 }); } });
    $$("[data-count]", root).forEach(el => { if (!el.firstChild) el.textContent = "0"; });
    $$("[data-stagger]", root).forEach(p => [...p.children].forEach((c, i) => { if (!c.hasAttribute("data-reveal")) c.setAttribute("data-reveal", ""); c.style.setProperty("--d", i * (+p.dataset.stagger || 80)); }));
    $$("[data-reveal],[data-split],[data-count],[data-bars]", root).forEach(el => { if (!el._o) { el._o = 1; io.observe(el); } });
  }
  io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; el.classList.add("is-in"); io.unobserve(el);
    if (el.dataset.count) countUp(el);
    $$("[data-count]", el).forEach(countUp);
    $$("[data-w]", el).forEach(b => b.style.width = b.dataset.w + "%");
    $$("[data-h]", el).forEach(b => b.style.height = b.dataset.h + "%");
    $$("[data-len]", el).forEach(b => b.style.setProperty("--len", b.dataset.len));
  }), { threshold: .14, rootMargin: "0px 0px -6% 0px" });

  /* scroll-linked word highlight */
  function wordScroll(el) {
    splitWords(el, "sw");
    const ws = $$(".sw", el);
    const upd = () => {
      const r = el.getBoundingClientRect();
      const p = clamp((innerHeight * .82 - r.top) / (r.height + innerHeight * .25));
      const n = Math.round(p * ws.length);
      ws.forEach((w, i) => w.classList.toggle("on", i < n));
    };
    onScroll(upd); upd();
  }

  /* ---------- Transisi halaman ---------- */
  const curtain = $("#curtain");
  const reveal = (instant) => {
    if (!curtain) return;
    curtain.style.animation = "none";
    if (instant) curtain.style.transition = "none";
    curtain.style.transform = "translateY(-100%)";
    if (instant) { curtain.offsetHeight; curtain.style.transition = ""; }
    d.body.classList.add("ready");
    setTimeout(() => { observe(); }, instant ? 0 : 250);
  };
  const enter = () => setTimeout(() => reveal(false), reduce ? 0 : 650);
  if (d.readyState === "complete") enter(); else addEventListener("load", enter);
  setTimeout(() => { if (!d.body.classList.contains("ready")) reveal(false); }, 2600);
  addEventListener("pageshow", e => { if (e.persisted) reveal(true); });

  function go(href) {
    if (!curtain || reduce) { location.href = href; return; }
    curtain.style.animation = "none";
    curtain.style.transition = "none";
    curtain.style.transform = "translateY(100%)";
    curtain.offsetHeight;
    curtain.style.transition = "";
    curtain.style.transform = "translateY(0)";
    setTimeout(() => { location.href = href; }, 820);
  }
  d.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    if (a.target === "_blank" || a.hasAttribute("download")) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.protocol === "mailto:") return;
    if (u.pathname === location.pathname && u.search === location.search) { if (u.hash) return; e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); closeMenu(); return; }
    e.preventDefault(); go(a.href);
  });

  /* ---------- Header + menu ---------- */
  const NAV = [
    ["index.html", "Beranda", "Titik awal arsip ini"],
    ["ekspedisi.html", "Ekspedisi", "Semua gunung yang pernah didaki"],
    ["galeri.html", "Galeri", "Kumpulan bingkai dari ketinggian"],
    ["linimasa.html", "Linimasa", "Perjalanan dari tahun ke tahun"],
    ["jurnal.html", "Jurnal", "Catatan dan cerita dari jalur"],
    ["peta.html", "Peta", "Letak setiap puncak"],
    ["statistik.html", "Statistik", "Angka di balik perjalanan"],
    ["tentang.html", "Tentang", "Siapa di balik ransel ini"]
  ];
  const file = (location.pathname.split("/").pop() || "index.html");
  const [b1, ...b2] = SITE.brand.split(" ");
  const peak = `<svg viewBox="0 0 120 60"><path d="M2 58 L40 14 L58 34 L78 6 L118 58 Z"/></svg>`;
  if (curtain && !curtain.innerHTML.trim()) curtain.innerHTML = `${peak}<b>${b1} <em>${b2.join(" ")}</em></b>`;

  const prevHikes = [byDate[0], byDate[2] || byDate[0], byDate[4] || byDate[0], byDate[1] || byDate[0], byDate[3] || byDate[0], byDate[5] || byDate[0], byDate[6] || byDate[0], byDate[7] || byDate[0]];
  d.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr">
  <a class="brand" href="index.html"><i><svg viewBox="0 0 24 24"><path d="M2 21 L10 6 L14 13 L17 9 L22 21Z"/></svg></i><span>${b1} <em>${b2.join(" ")}</em></span></a>
  <div class="hdr-r">
    <button class="hdr-btn" id="searchBtn" aria-label="Cari" data-cursor="Cari"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>
    <button class="hdr-btn menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false"><span>Menu</span><span class="bars"><i></i><i></i></span></button>
  </div>
</header>
<div class="menu" id="menu" aria-hidden="true"><div class="menu-in">
  <nav class="menu-list">${NAV.map((n, i) => `<a class="menu-link ${n[0] === file ? "active" : ""}" href="${n[0]}" style="--i:${i}" data-i="${i}"><small>${pad(i + 1)}</small>${n[1]}</a>`).join("")}</nav>
  <aside class="menu-prev">${NAV.map((n, i) => `<div class="pv ${i === 0 ? "on" : ""}" data-i="${i}"><div class="ph" style="position:absolute;inset:0">${visual(prevHikes[i], { v: i % 3 })}</div><div class="pv-cap"><span class="mono" style="color:var(--ember)">${pad(i + 1)} / ${pad(NAV.length)}</span><p>${n[2]}</p></div></div>`).join("")}</aside>
  <div class="menu-foot"><span>${SITE.motto}</span><span>${PROFILE.name} · ${PROFILE.location}</span></div>
</div></div>
<div class="cur"><div class="cur-ring"><span></span></div><div class="cur-dot"></div></div>
<div class="toast" id="toast"></div>`);

  const hdr = $("#hdr"), menu = $("#menu");
  function closeMenu() { d.body.classList.remove("menu-open", "locked"); $("#menuBtn").setAttribute("aria-expanded", "false"); menu.setAttribute("aria-hidden", "true"); }
  function openMenu() { d.body.classList.add("menu-open", "locked"); $("#menuBtn").setAttribute("aria-expanded", "true"); menu.setAttribute("aria-hidden", "false"); }
  $("#menuBtn").onclick = () => d.body.classList.contains("menu-open") ? closeMenu() : openMenu();
  $$(".menu-link").forEach(a => a.addEventListener("mouseenter", () => {
    $$(".menu-prev .pv").forEach(p => p.classList.toggle("on", p.dataset.i === a.dataset.i));
  }));
  let lastY = 0;
  onScroll(() => {
    const y = scrollY, max = d.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle("scrolled", y > 40);
    hdr.classList.toggle("hide", y > lastY + 4 && y > 400 && !d.body.classList.contains("menu-open"));
    if (y < lastY - 4) hdr.classList.remove("hide");
    hdr.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
    lastY = y;
  });

  /* ---------- Footer ---------- */
  if (!d.body.hasAttribute("data-nofoot")) {
    d.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-big" data-split>${SITE.motto.replace(/\.$/, "")}<em>.</em></div>
  <div class="foot-row">
    <div class="foot-links">${NAV.slice(1).map(n => `<a href="${n[0]}">${n[1]}</a>`).join("")}</div>
    <div>© ${new Date().getFullYear()} ${PROFILE.name} · mendaki sejak ${PROFILE.since}</div>
    <a class="link" href="#" id="toTop">Kembali ke puncak ↑</a>
  </div></div></footer>`);
    $("#toTop").addEventListener("click", e => { e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  }

  /* ---------- Pencarian ---------- */
  d.body.insertAdjacentHTML("beforeend", `<div class="search" id="search" aria-hidden="true"><button class="lb-x" id="searchX" aria-label="Tutup" style="position:fixed">✕</button><div class="search-in"><input id="q" type="search" placeholder="Cari gunung, jalur, cerita…" autocomplete="off"><div id="sres"></div><p class="hint mono">Tekan Esc untuk menutup · / untuk membuka</p></div></div>`);
  const sBox = $("#search"), sIn = $("#q"), sRes = $("#sres");
  let sSel = 0;
  const sRender = () => {
    const q = sIn.value.trim().toLowerCase();
    const list = (q ? HIKES.filter(h => [h.name, h.region, h.province, h.route, h.story, h.difficulty, (h.journal || []).join(" ")].join(" ").toLowerCase().includes(q)) : byDate.slice(0, 5));
    sSel = 0;
    sRes.innerHTML = list.length ? list.map((h, i) => `<a class="sr ${i === 0 ? "sel" : ""}" href="${url(h)}"><div><h4>${h.name}</h4><p>${h.region}, ${h.province} · ${h.route} · ${fmtDate(h.date)}</p></div><span class="el">${nf(h.elevation)} mdpl</span></a>`).join("") : `<p class="empty" style="padding:40px 0;text-align:left">Tidak ada yang cocok dengan “${sIn.value}”.</p>`;
  };
  const sOpen = () => { sBox.classList.add("open"); d.body.classList.add("locked"); sBox.setAttribute("aria-hidden", "false"); sRender(); setTimeout(() => sIn.focus(), 120); };
  const sClose = () => { sBox.classList.remove("open"); d.body.classList.remove("locked"); sBox.setAttribute("aria-hidden", "true"); };
  $("#searchBtn").onclick = sOpen; $("#searchX").onclick = sClose; sIn.addEventListener("input", sRender);
  sBox.addEventListener("click", e => { if (e.target === sBox) sClose(); });
  sIn.addEventListener("keydown", e => {
    const items = $$(".sr", sRes);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sSel = (sSel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; items.forEach((x, i) => x.classList.toggle("sel", i === sSel)); }
    if (e.key === "Enter" && items[sSel]) go(items[sSel].href);
  });

  /* ---------- Lightbox ---------- */
  d.body.insertAdjacentHTML("beforeend", `<div class="lb" id="lb" aria-hidden="true"><button class="lb-x" id="lbX" aria-label="Tutup">✕</button><button class="lb-n p" id="lbP" aria-label="Sebelumnya"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button class="lb-n n" id="lbN" aria-label="Berikutnya"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><div class="lb-stage" id="lbS"></div><div class="lb-cap"><div><h4 id="lbT"></h4><span class="mono muted" id="lbU"></span></div><span class="mono muted" id="lbC"></span></div></div>`);
  const lb = $("#lb"); let lbItems = [], lbI = 0;
  const lbShow = i => {
    lbI = (i + lbItems.length) % lbItems.length; const it = lbItems[lbI];
    const st = $("#lbS"), old = st.firstElementChild;
    const n = d.createElement("div"); n.className = "ph sw-out"; n.innerHTML = it.html; st.append(n);
    requestAnimationFrame(() => requestAnimationFrame(() => { n.classList.remove("sw-out"); if (old) { old.classList.add("sw-out"); setTimeout(() => old.remove(), 600); } }));
    $("#lbT").textContent = it.title; $("#lbU").textContent = it.sub || ""; $("#lbC").textContent = `${pad(lbI + 1)} / ${pad(lbItems.length)}`;
  };
  const lbOpen = (items, i = 0) => { lbItems = items; $("#lbS").innerHTML = ""; lb.classList.add("open"); d.body.classList.add("locked"); lb.setAttribute("aria-hidden", "false"); lbShow(i); };
  const lbClose = () => { lb.classList.remove("open"); d.body.classList.remove("locked"); lb.setAttribute("aria-hidden", "true"); };
  $("#lbX").onclick = lbClose; $("#lbP").onclick = () => lbShow(lbI - 1); $("#lbN").onclick = () => lbShow(lbI + 1);
  lb.addEventListener("click", e => { if (e.target === lb) lbClose(); });
  let tx0 = 0;
  lb.addEventListener("touchstart", e => { tx0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - tx0; if (Math.abs(dx) > 50) lbShow(lbI + (dx < 0 ? 1 : -1)); });
  const shotItem = s => ({ html: s.src ? img(s.src, s.h.name) : `<div class="sc">${scene(s.h, { v: s.v })}</div>`, title: `${s.h.name} · ${nf(s.h.elevation)} mdpl`, sub: `${s.cap ? s.cap + " · " : ""}${s.h.region}, ${s.h.province} · ${fmtDate(s.h.date)}` });

  addEventListener("keydown", e => {
    if (e.key === "Escape") { sClose(); lbClose(); closeMenu(); d.dispatchEvent(new Event("jp:esc")); }
    if (lb.classList.contains("open")) { if (e.key === "ArrowLeft") lbShow(lbI - 1); if (e.key === "ArrowRight") lbShow(lbI + 1); }
    const typing = /INPUT|TEXTAREA|SELECT/.test(d.activeElement.tagName);
    if (!typing && (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"))) { e.preventDefault(); sOpen(); }
  });

  /* ---------- Kursor ---------- */
  if (fine && !reduce) {
    d.documentElement.classList.add("has-cur");
    const ring = $(".cur-ring"), dot = $(".cur-dot"), lab = $(".cur-ring span");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    addEventListener("mousemove", e => { x = e.clientX; y = e.clientY; dot.style.transform = `translate(${x}px,${y}px)`; }, { passive: true });
    (function loop() { rx += (x - rx) * .16; ry += (y - ry) * .16; ring.parentElement.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
    d.addEventListener("mouseover", e => {
      const lbl = e.target.closest("[data-cursor]");
      const hov = e.target.closest("a,button,input,select,.chip,[data-hover]");
      ring.classList.toggle("lbl", !!lbl); ring.classList.toggle("hov", !!hov && !lbl);
      if (lbl) lab.textContent = lbl.dataset.cursor;
    });
    d.addEventListener("mouseleave", () => ring.classList.remove("lbl", "hov"));
    d.addEventListener("mousemove", e => {
      const m = e.target.closest("[data-magnet]");
      $$("[data-magnet]").forEach(b => { if (b !== m) b.style.transform = ""; });
      if (m) { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; }
    });
  }

  /* ---------- Toast ---------- */
  let tt;
  const toast = msg => { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2400); };

  /* ---------- Util: kartu & statistik ---------- */
  const card = (h, i = 0) => `<a class="hcard zoom" href="${url(h)}" data-cursor="Buka"><div class="ph shade"><span class="num mono">${pad(i + 1)}</span><span class="tag ${h.difficulty}">${h.difficulty}</span>${visual(h)}<div class="cap"><h3>${h.name}</h3><p>${nf(h.elevation)} mdpl · ${new Date(h.date + "T00:00").getFullYear()} · ${h.route}</p></div></div></a>`;
  const stats = () => {
    const total = HIKES.length, elev = HIKES.reduce((a, h) => a + h.elevation, 0), dist = HIKES.reduce((a, h) => a + h.distance, 0);
    const hi = HIKES.reduce((a, h) => h.elevation > a.elevation ? h : a, HIKES[0]);
    const far = HIKES.reduce((a, h) => h.distance > a.distance ? h : a, HIKES[0]);
    return { total, elev, dist, hi, far, prov: new Set(HIKES.map(h => h.province)).size };
  };

  window.JP = { $, $$, d, reduce, fine, clamp, nf, pad, fmtDate, MONTHS, HIKES, byDate, url, find, scene, visual, ph, shots, shotItem, cover, img, parallax, onScroll, observe, wordScroll, countUp, go, toast, lbOpen, lbClose, card, stats, hash, rng };
})();
