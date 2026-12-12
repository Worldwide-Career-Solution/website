
(function () {
  "use strict";
  var d = document, S = window.SITE, C = window.COUNTRIES, I = window.I18N, ic = window.icon;
  var page = d.body.dataset.page, qs = new URLSearchParams(location.search);
  var lang = "bn";
  try { lang = qs.get("lang") || localStorage.getItem("wcs-lang") || "bn"; } catch (e) {}
  if (!I[lang]) lang = "bn";
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var T = function (k) { return I[lang][k] != null ? I[lang][k] : k; };
  var L = function (a) { return Array.isArray(a) ? a[lang === "bn" ? 0 : 1] : a; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var BNd = "০১২৩৪৫৬৭৮৯";
  var N = function (n) { return lang === "bn" ? String(n).replace(/\d/g, function (x) { return BNd[x]; }) : String(n); };
  var wa = function (text, num) { return "https://wa.me/" + (num || S.whatsapp) + (text ? "?text=" + encodeURIComponent(text) : ""); };
  var flag = function (iso, cls) { return '<img class="flag ' + (cls || "") + '" src="https://flagcdn.com/w80/' + iso + '.png" alt="" loading="lazy" width="28" height="21" onerror="this.style.visibility=\'hidden\'">'; };
  var pageById = function (id) { return S.pages.filter(function (p) { return p.id === id; })[0]; };
  var cById = function (id) { return C.filter(function (c) { return c.id === id; })[0]; };
  var el = function (tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  /* ---------- shell: header, menu, footer, WhatsApp button ---------- */
  var hdr, menu, foot, fab, main = $("#app");
  function shell() {
    d.documentElement.lang = lang;
    if (!hdr) {
      hdr = el("header", "hdr"); menu = el("nav", "menu"); foot = el("footer", "ftr"); fab = el("a", "fab");
      d.body.prepend(hdr, menu); d.body.append(foot, fab);
      d.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle(false); });
    }
    hdr.innerHTML = '<a class="brand" href="index.html"><img src="img/logo.png" alt="" width="44" height="44"><span><b>' + esc(L(S.name)) + '</b></span></a>' +
      '<div class="hdr-r"><button class="lang" type="button" aria-label="Language">' + ic("globe") + '<span>' + T("langCode") + '</span></button>' +
      '<button class="mbtn" type="button" aria-label="' + T("menu") + '">' + ic("bars") + '<span>' + T("menu") + '</span></button></div>';
    $(".lang", hdr).onclick = function () { setLang(lang === "bn" ? "en" : "bn"); };
    $(".mbtn", hdr).onclick = function () { toggle(true); };
    var here = location.pathname.split("/").pop() || "index.html";
    menu.innerHTML = '<div class="menu-in"><div class="menu-top"><span>' + esc(L(S.name)) + '</span><button class="mx" type="button" aria-label="' + T("close") + '">' + ic("xmark") + '</button></div><div class="menu-list">' +
      '<a href="index.html" class="mi' + (here === "index.html" ? " on" : "") + '"><i>' + ic("globe") + '</i><b>' + T("home") + '</b></a>' +
      S.pages.map(function (p) { return '<a href="' + p.href + '" class="mi' + (here === p.href ? " on" : "") + '"><i>' + ic(p.icon) + '</i><b>' + esc(L(p.title)) + '</b><small>' + esc(L(p.text)) + '</small></a>'; }).join("") +
      '</div><a class="btn wa" target="_blank" rel="noopener" href="' + wa(T("waHello")) + '">' + ic("whatsapp") + T("askWa") + '</a></div>';
    $(".mx", menu).onclick = function () { toggle(false); };
    menu.onclick = function (e) { if (e.target === menu) toggle(false); };
    foot.innerHTML = '<div class="ftr-in"><div class="ftr-brand"><img src="img/logo.png" alt="" width="40" height="40"><b>' + esc(L(S.name)) + '</b></div>' +
      '<p>' + esc(L(S.address)) + '</p><p>' + S.phones.map(function (p) { return '<a href="tel:' + p.num + '">' + p.show + '</a>'; }).join(" · ") + ' · <a href="mailto:' + S.email + '">' + S.email + '</a></p>' +
      '<small>© ' + N(new Date().getFullYear()) + " " + esc(L(S.name)) + ". " + T("rights") + '.</small></div>';
    fab.href = wa(T("waHello")); fab.target = "_blank"; fab.rel = "noopener"; fab.setAttribute("aria-label", "WhatsApp"); fab.innerHTML = ic("whatsapp");
  }
  function toggle(o) { menu.classList.toggle("open", o); d.body.classList.toggle("lock", o); }
  function setLang(l) { lang = l; try { localStorage.setItem("wcs-lang", l); } catch (e) {} toggle(false); render(); }

  /* ---------- helpers ---------- */
  function suggestions(skip) {
    var items = S.pages.filter(function (p) { return p.suggest && p.id !== skip; });
    return '<section class="more rv"><h2>' + T("seeMore") + '</h2><div class="cards">' + items.map(function (p) {
      return '<a class="card svc" href="' + p.href + '"><i>' + ic(p.icon) + '</i><b>' + esc(L(p.title)) + '</b><small>' + esc(L(p.text)) + '</small><em>' + ic("arrow-right") + '</em></a>'; }).join("") + '</div></section>';
  }
  function head(title, lead) { return '<section class="ph rv"><h1>' + title + '</h1>' + (lead ? '<p class="lead">' + lead + '</p>' : "") + '</section>'; }
  function visaTags(c) { return c.visas.map(function (v) { return '<span class="tag ' + v + '">' + T(v) + '</span>'; }).join(""); }
  function countryCard(c, svc) {
    return '<a class="card cc rv" href="country.html?c=' + c.id + (svc ? "&s=" + svc : "") + '">' + flag(c.iso, "lg") + '<span><b>' + esc(L(c.name)) + '</b><small>' + visaTags(c) + '</small></span><em>' + ic("chevron-right") + '</em></a>';
  }
  function reveal() {
    var els = $$(".rv:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e, i) { e.style.transitionDelay = Math.min(i % 8, 6) * 40 + "ms"; io.observe(e); });
  }

  /* ---------- form -> WhatsApp ---------- */
  function buildForm(title, fields, opts) {
    opts = opts || {};
    var f = el("form", "form"); f.noValidate = false;
    f.innerHTML = fields.map(function (x) {
      var lab = '<span>' + esc(x.l) + (x.r !== false && !x.o && x.type !== "textarea" ? "" : "") + '</span>';
      var inp;
      if (x.o) inp = '<select name="' + x.n + '">' + x.o.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === x.v ? " selected" : "") + '>' + esc(o[1]) + '</option>'; }).join("") + '</select>';
      else if (x.type === "textarea") inp = '<textarea name="' + x.n + '" rows="3"></textarea>';
      else inp = '<input name="' + x.n + '" type="' + (x.type || "text") + '"' + (x.r === false ? "" : " required") + (x.min ? ' min="' + x.min + '"' : "") + (x.inputmode ? ' inputmode="' + x.inputmode + '"' : "") + ' autocomplete="' + (x.ac || "off") + '"' + (x.v ? ' value="' + esc(x.v) + '"' : "") + '>';
      return '<label class="fld' + (x.wide ? " wide" : "") + '">' + lab + inp + '</label>';
    }).join("") + '<button class="btn wa wide" type="submit">' + ic("whatsapp") + T("sendWa") + '</button><p class="hint wide">' + T("waNote") + '</p>';
    f.onsubmit = function (e) {
      e.preventDefault();
      var o = {}; fields.forEach(function (x) { o[x.n] = (f.elements[x.n].value || "").trim(); });
      var lines = ["*" + title + "*"].concat(opts.pre || []);
      fields.forEach(function (x) { if (o[x.n]) { var v = x.o ? (x.o.filter(function (k) { return k[0] === o[x.n]; })[0] || [0, o[x.n]])[1] : o[x.n]; lines.push(x.l + ": " + v); } });
      window.open(wa(lines.join("\n")), "_blank", "noopener");
    };
    return f;
  }
  var who = function () { return [{ n: "name", l: T("name"), ac: "name" }, { n: "phone", l: T("phone"), type: "tel", ac: "tel", inputmode: "tel" }]; };

  /* ---------- preview modal + pdf buttons ---------- */
  function modal(src) {
    var m = el("div", "modal", '<div class="modal-in"><button class="mx" type="button" aria-label="' + T("close") + '">' + ic("xmark") + '</button><img src="' + src + '" alt=""></div>');
    m.onclick = function (e) { if (e.target === m || $(".mx", m).contains(e.target)) m.remove(); };
    d.body.append(m);
  }
  function pdfAction(btn, make, name, mode) {
    var old = btn.innerHTML;
    btn.onclick = function () {
      btn.disabled = true; btn.classList.add("busy"); btn.textContent = T("makingPdf");
      make().then(function (doc) { if (mode === "preview") modal(window.WCSPDF.previewURL(doc)); else window.WCSPDF.download(doc, name); })
        .catch(function () { alert(T("pdfFail")); })
        .then(function () { btn.disabled = false; btn.classList.remove("busy"); btn.innerHTML = old; });
    };
  }

  /* ---------- HOME ---------- */
  function radar() {
    var cx = 300, cy = 300, R = 255, o = { lat: 23.81 * Math.PI / 180, lon: 90.41 * Math.PI / 180 };
    var pts = C.map(function (c) {
      var la = c.lat * Math.PI / 180, lo = c.lon * Math.PI / 180, dl = lo - o.lon;
      var cc = Math.acos(Math.max(-1, Math.min(1, Math.sin(o.lat) * Math.sin(la) + Math.cos(o.lat) * Math.cos(la) * Math.cos(dl))));
      return { c: c, cc: cc };
    }).sort(function (a, b) { return a.cc - b.cc; });
    pts.forEach(function (p, i) {
      var ang = (i * 137.508 + 20) * Math.PI / 180, r = 78 + (p.cc / 2.1) * 170;
      p.x = cx + r * Math.sin(ang); p.y = cy - r * Math.cos(ang);
    });
    var svg = '<svg class="radar" viewBox="0 0 600 600" aria-label="route map"><defs><radialGradient id="rg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#4fb3e6" stop-opacity=".22"/><stop offset="1" stop-color="#4fb3e6" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="300" cy="300" r="290" fill="url(#rg)"/>';
    [85, 170, 255].forEach(function (r) { svg += '<circle cx="300" cy="300" r="' + r + '" class="ring"/>'; });
    svg += '<line x1="300" y1="30" x2="300" y2="570" class="ring"/><line x1="30" y1="300" x2="570" y2="300" class="ring"/>';
    pts.forEach(function (p, i) {
      var mx = (cx + p.x) / 2, my = (cy + p.y) / 2, dx = p.x - cx, dy = p.y - cy, k = 0.22;
      p.cx = mx - dy * k; p.cy = my + dx * k;
      svg += '<path id="rt' + i + '" class="route" d="M300 300 Q' + p.cx.toFixed(1) + " " + p.cy.toFixed(1) + " " + p.x.toFixed(1) + " " + p.y.toFixed(1) + '"/>';
    });
    svg += '<path id="hl" class="hl" d=""/>';
    pts.forEach(function (p, i) {
      var right = p.x > 300;
      svg += '<a class="node" href="country.html?c=' + p.c.id + '" data-i="' + i + '"><circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="16" class="hit"/><circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="5" class="dot"/>' +
        '<text x="' + (p.x + (right ? -11 : 11)).toFixed(1) + '" y="' + (p.y + 4).toFixed(1) + '" text-anchor="' + (right ? "end" : "start") + '" class="lbl">' + esc(L(p.c.name)) + '</text></a>';
    });
    svg += '<g class="home"><circle cx="300" cy="300" r="22" class="hpulse"/><circle cx="300" cy="300" r="9" fill="#f58b38"/><text x="300" y="338" text-anchor="middle" class="lbl on">' + (lang === "bn" ? "ঢাকা" : "Dhaka") + '</text></g>' +
      '<g id="plane"><path d="M-12-3.5L3-3.5L-4-14L1-14L12-2.5L19-2.5Q23 0 19 2.5L12 2.5L1 14L-4 14L3 3.5L-12 3.5Z" fill="#14185a"/></g></svg>';
    return { svg: svg, pts: pts };
  }
  var anim = null;
  function startPlane(pts) {
    if (anim) cancelAnimationFrame(anim);
    var plane = $("#plane"), hl = $("#hl"); if (!plane || matchMedia("(prefers-reduced-motion: reduce)").matches) { if (plane) plane.style.display = "none"; return; }
    var order = pts.map(function (_, i) { return i; }).sort(function () { return Math.random() - .5; }), idx = 0, t0 = performance.now(), dur = 3200, hold = 700, cur = order[0];
    function go() { cur = order[idx % order.length]; idx++; t0 = performance.now(); $$(".node", main).forEach(function (n) { n.classList.remove("act"); }); }
    go();
    function frame(now) {
      var p = pts[cur], t = (now - t0) / dur;
      if (t >= 1 + hold / dur) { go(); anim = requestAnimationFrame(frame); return; }
      var u = Math.min(1, t), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, a = 1 - e;
      var x = a * a * 300 + 2 * a * e * p.cx + e * e * p.x, y = a * a * 300 + 2 * a * e * p.cy + e * e * p.y;
      x = a * a * 300 + 2 * a * e * p.cx + e * e * p.x; y = a * a * 300 + 2 * a * e * p.cy + e * e * p.y;
      var dx = 2 * a * (p.cx - 300) + 2 * e * (p.x - p.cx), dy = 2 * a * (p.cy - 300) + 2 * e * (p.y - p.cy);
      plane.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1) + ")");
      plane.style.opacity = u >= 1 ? Math.max(0, 1 - (t - 1) / .15) : 1;
      var path = $("#rt" + cur), len = path.getTotalLength(); hl.setAttribute("d", path.getAttribute("d")); hl.style.strokeDasharray = (len * e) + " " + len;
      if (u >= 1) $$(".node", main)[cur].classList.add("act");
      anim = requestAnimationFrame(frame);
    }
    anim = requestAnimationFrame(frame);
  }
  var KEYS = { student: "student স্টুডেন্ট study পড়া", tourist: "tourist ট্যুরিস্ট visit ভিজিট travel", air: "air ticket flight এয়ার টিকেট ফ্লাইট", tours: "tour package ট্যুর প্যাকেজ", docs: "document consultancy ডকুমেন্ট কনসালটেন্সি", forms: "form checklist ফর্ম চেকলিস্ট", contact: "contact যোগাযোগ", about: "about আমাদের" };
  function home() {
    var r = radar();
    main.innerHTML = '<section class="hero"><div class="sky"><i class="sun"></i><i class="cl c1"></i><i class="cl c2"></i><i class="cl c3"></i></div>' +
      '<div class="hero-in"><div class="hero-copy"><p class="eyebrow">' + esc(L(S.tagline)) + '</p><h1>' + T("heroTitle") + '</h1><p class="lead">' + T("heroSub") + '</p>' +
      '<div class="sbox"><span class="si">' + ic("magnifying-glass") + '</span><input id="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="' + T("searchPh") + '" aria-label="' + T("heroTitle") + '"><div id="sug" class="sug" hidden></div></div>' +
      '<p class="or">' + T("pickService") + '</p><div class="chips">' + ["student", "tourist", "air", "tours"].map(function (id) { var p = pageById(id); return '<a class="chip" href="' + p.href + '">' + ic(p.icon) + esc(L(p.title)) + '</a>'; }).join("") + '</div></div>' +
      '<div class="hero-viz">' + r.svg + '</div></div></section>';
    var q = $("#q"), box = $("#sug");
    function draw() {
      var v = q.value.trim().toLowerCase();
      if (!v) { box.hidden = true; box.innerHTML = ""; return; }
      var cs = C.filter(function (c) { return (c.name.join(" ") + " " + c.id).toLowerCase().indexOf(v) > -1; }).slice(0, 8);
      var ss = S.pages.filter(function (p) { return (p.title.join(" ") + " " + (KEYS[p.id] || "")).toLowerCase().indexOf(v) > -1; }).slice(0, 3);
      var h = cs.map(function (c) { return '<a href="country.html?c=' + c.id + '">' + flag(c.iso) + '<span><b>' + esc(L(c.name)) + '</b><small>' + c.visas.map(function (x) { return T(x); }).join(" · ") + '</small></span></a>'; }).join("") +
        ss.map(function (p) { return '<a href="' + p.href + '"><i class="sic">' + ic(p.icon) + '</i><span><b>' + esc(L(p.title)) + '</b><small>' + esc(L(p.text)) + '</small></span></a>'; }).join("");
      box.innerHTML = h || '<p class="none">' + T("noResult") + '</p>'; box.hidden = false;
    }
    q.oninput = draw; q.onfocus = draw;
    q.onkeydown = function (e) { if (e.key === "Enter") { var a = $("a", box); if (a) location.href = a.href; } };
    d.addEventListener("click", function (e) { if (!e.target.closest(".sbox")) box.hidden = true; });
    $$(".node", main).forEach(function (n) { n.addEventListener("mouseenter", function () { n.classList.add("act"); }); n.addEventListener("mouseleave", function () { n.classList.remove("act"); }); });
    startPlane(r.pts);
    d.title = L(S.name) + " | " + L(S.tagline);
  }

  /* ---------- COUNTRY LIST (student / tourist) ---------- */
  function listPage(type) {
    var regions = ["all"].concat(C.filter(function (c) { return c.visas.indexOf(type) > -1; }).map(function (c) { return c.region; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
    var st = { q: "", r: "all" };
    main.innerHTML = head(T(type + "Title"), T(type + "Lead")) +
      '<section class="steps rv">' + [1, 2, 3].map(function (n) { return '<div class="step"><i>' + N(n) + '</i><b>' + T("step" + n) + '</b><small>' + T("step" + n + "d") + '</small></div>'; }).join("") + '</section>' +
      '<section class="rv"><div class="filter"><div class="sbox sm"><span class="si">' + ic("magnifying-glass") + '</span><input id="fq" type="search" placeholder="' + T("countryFilter") + '"></div>' +
      '<div class="chips scroll">' + regions.map(function (r) { return '<button type="button" class="chip' + (r === "all" ? " on" : "") + '" data-r="' + r + '">' + (r === "all" ? T("regionAll") : T("region")[r]) + '</button>'; }).join("") + '</div></div><div class="cards cols" id="grid"></div></section>' + suggestions(type);
    function draw() {
      var list = C.filter(function (c) { return c.visas.indexOf(type) > -1 && (st.r === "all" || c.region === st.r) && (c.name.join(" ") + c.id).toLowerCase().indexOf(st.q) > -1; });
      $("#grid").innerHTML = list.map(function (c) { return countryCard(c, type); }).join("") || '<p class="none">' + T("noResult") + '</p>';
      $$("#grid .rv").forEach(function (e) { e.classList.add("in"); });
    }
    $("#fq").oninput = function (e) { st.q = e.target.value.trim().toLowerCase(); draw(); };
    $$(".chip[data-r]", main).forEach(function (b) { b.onclick = function () { st.r = b.dataset.r; $$(".chip[data-r]", main).forEach(function (x) { x.classList.toggle("on", x === b); }); draw(); }; });
    draw(); d.title = T(type + "Title") + " | " + L(S.name);
  }

  /* ---------- COUNTRY DETAIL ---------- */
  function country() {
    var c = cById(qs.get("c"));
    if (!c) { main.innerHTML = head(T("notFound")) + '<p><a class="btn" href="index.html">' + T("backHome") + '</a></p>'; return; }
    var key = "wcs-chk-" + c.id, done = [];
    try { done = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
    var svc = qs.get("s");
    main.innerHTML = '<section class="ph rv"><div class="ctitle">' + flag(c.iso, "xl") + '<h1>' + esc(L(c.name)) + '</h1></div><div class="meta">' + visaTags(c) + '<span class="tag time">' + T("processing") + ": " + esc(L(c.time)) + '</span></div></section>' +
      '<section class="panel rv"><div class="panel-h"><h2>' + T("reqTitle") + '</h2><span class="cnt" id="cnt"></span></div><p class="hint">' + T("reqHint") + '</p><ol class="req" id="req"></ol><div class="bar"><i id="bar"></i></div><p class="hint">' + T("note") + '</p>' +
      '<div class="acts"><button class="btn" id="dl" type="button">' + ic("download") + T("dlPdf") + '</button><button class="btn ghost" id="pv" type="button">' + ic("eye") + T("preview") + '</button></div></section>' +
      '<section class="panel rv"><h2>' + T("applyTitle") + '</h2><p class="hint">' + T("applySub") + '</p><div id="fm"></div></section>' + suggestions(svc === "tourist" ? "tourist" : "student");
    var ol = $("#req");
    ol.innerHTML = c.req.map(function (r, i) { return '<li><label><input type="checkbox" data-i="' + i + '"' + (done.indexOf(i) > -1 ? " checked" : "") + '><span class="bx">' + ic("check") + '</span><span class="tx">' + esc(L(r)) + '</span></label></li>'; }).join("");
    function upd() {
      var on = $$("input", ol).filter(function (x) { return x.checked; }).map(function (x) { return +x.dataset.i; });
      try { localStorage.setItem(key, JSON.stringify(on)); } catch (e) {}
      $("#cnt").textContent = N(on.length) + "/" + N(c.req.length) + " " + T("reqDone"); $("#bar").style.width = (on.length / c.req.length * 100) + "%";
    }
    ol.onchange = upd; upd();
    var fname = "WCS-Checklist-" + c.name[1].replace(/[^A-Za-z]+/g, "-") + ".pdf";
    pdfAction($("#dl"), function () { return window.WCSPDF.checklist(c, lang); }, fname);
    pdfAction($("#pv"), function () { return window.WCSPDF.checklist(c, lang); }, "", "preview");
    var opts = c.visas.map(function (v) { return [v, T(v)]; }).concat([["air", T("air")], ["tours", T("tours")]]);
    var f = buildForm(L(c.name) + " - " + T("applyTitle"), who().concat([{ n: "svc", l: T("service"), o: opts, v: svc || c.visas[0], wide: true }, { n: "msg", l: T("message"), type: "textarea", r: false, wide: true }]), { pre: [T("country") + ": " + c.name.join(" / ")] });
    $("#fm").append(f);
    d.title = L(c.name) + " | " + L(S.name);
  }

  /* ---------- AIR ---------- */
  function air() {
    main.innerHTML = head(T("airTitle"), T("airLead")) + '<section class="panel rv" id="fm"></section>' + suggestions("air");
    $("#fm").append(buildForm(T("airTitle"), who().concat([
      { n: "from", l: T("from") }, { n: "to", l: T("to") },
      { n: "trip", l: T("trip"), o: [["rt", T("roundtrip")], ["ow", T("oneway")]] },
      { n: "cabin", l: T("cabin"), o: [["eco", T("economy")], ["biz", T("business2")]] },
      { n: "dep", l: T("depart"), type: "date" }, { n: "ret", l: T("ret"), type: "date", r: false },
      { n: "pax", l: T("pax"), type: "number", min: 1, v: "1" }])));
    d.title = T("airTitle") + " | " + L(S.name);
  }

  /* ---------- TOURS ---------- */
  function tours() {
    main.innerHTML = head(T("toursTitle"), T("toursLead")) + '<section class="cards cols">' + S.tours.map(function (t) {
      return '<article class="card tour rv">' + flag(t.iso, "xl") + '<h3>' + esc(L(t.name)) + '</h3><small class="city">' + esc(t.cities) + '</small><p>' + esc(L(t.text)) + '</p><div class="meta">' + t.tags.map(function (g) { return '<span class="tag">' + esc(L(g)) + '</span>'; }).join("") + '</div>' +
        '<a class="btn wa" target="_blank" rel="noopener" href="' + wa(L(t.name) + " - " + T("toursTitle")) + '">' + ic("whatsapp") + T("knowMore") + '</a></article>'; }).join("") + '</section>' +
      '<section class="panel cta rv"><div><h2>' + T("otherDest") + '</h2><p class="hint">' + T("otherDestText") + '</p></div><a class="btn wa" target="_blank" rel="noopener" href="' + wa(T("toursTitle")) + '">' + ic("whatsapp") + T("tellUs") + '</a></section>' + suggestions("tours");
    d.title = T("toursTitle") + " | " + L(S.name);
  }

  /* ---------- DOCS ---------- */
  function docs() {
    main.innerHTML = head(T("docsTitle"), T("docsLead")) + '<section class="cards cols">' + S.docs.map(function (x) {
      return '<article class="card feat rv"><i>' + ic(x.icon) + '</i><h3>' + esc(L(x.t)) + '</h3><p>' + esc(L(x.d)) + '</p></article>'; }).join("") + '</section>' +
      '<section class="panel cta rv"><div><h2>' + T("talk") + '</h2></div><a class="btn wa" target="_blank" rel="noopener" href="' + wa(T("docsTitle")) + '">' + ic("whatsapp") + T("talk") + '</a></section>' + suggestions("docs");
    d.title = T("docsTitle") + " | " + L(S.name);
  }

  /* ---------- FORMS ---------- */
  function forms() {
    main.innerHTML = head(T("formsTitle"), T("formsLead")) + '<section class="rv"><h2 class="sh">' + T("formsHead") + '</h2><div class="cards cols">' + S.forms.map(function (f) {
      return '<article class="card doc rv"><i>' + ic(f.icon) + '</i><h3>' + esc(L(f.title)) + '</h3><p>' + esc(L(f.desc)) + '</p><div class="acts"><button class="btn sm" data-f="' + f.id + '" data-m="dl" type="button">' + ic("download") + T("download") + '</button><button class="btn sm ghost" data-f="' + f.id + '" data-m="pv" type="button">' + ic("eye") + T("preview") + '</button></div></article>'; }).join("") +
      '<article class="card doc rv"><i>' + ic("file-pdf") + '</i><h3>' + T("blankLh") + '</h3><p>' + T("blankLhText") + '</p><div class="acts"><a class="btn sm" href="letterhead.pdf" download>' + ic("download") + T("download") + '</a></div></article></div><p class="hint">' + T("printHint") + '</p></section>' +
      '<section class="rv"><h2 class="sh">' + T("checklistsHead") + '</h2><div class="cards cols">' + C.map(function (c) {
        return '<div class="card cc rv">' + flag(c.iso, "lg") + '<span><b>' + esc(L(c.name)) + '</b><small>' + visaTags(c) + '</small></span><button class="ib" data-c="' + c.id + '" type="button" aria-label="' + T("download") + '">' + ic("download") + '</button></div>'; }).join("") + '</div></section>' + suggestions("forms");
    $$("button[data-f]", main).forEach(function (b) { var f = S.forms.filter(function (x) { return x.id === b.dataset.f; })[0]; pdfAction(b, function () { return window.WCSPDF.form(f, lang); }, "WCS-" + f.id + ".pdf", b.dataset.m === "pv" ? "preview" : ""); });
    $$("button[data-c]", main).forEach(function (b) { var c = cById(b.dataset.c); pdfAction(b, function () { return window.WCSPDF.checklist(c, lang); }, "WCS-Checklist-" + c.name[1].replace(/[^A-Za-z]+/g, "-") + ".pdf"); });
    d.title = T("formsTitle") + " | " + L(S.name);
  }

  /* ---------- ABOUT ---------- */
  function about() {
    main.innerHTML = '<section class="ph rv about"><img class="alogo" src="img/logo-full.png" alt="' + esc(L(S.name)) + '" width="240"><div><h1>' + T("aboutTitle") + '</h1><p class="lead">' + T("aboutLead") + '</p></div></section>' +
      '<section class="cards cols">' + S.values.map(function (x) { return '<article class="card feat rv"><i>' + ic(x.icon) + '</i><h3>' + esc(L(x.t)) + '</h3><p>' + esc(L(x.d)) + '</p></article>'; }).join("") + '</section>' + suggestions("about");
    d.title = T("aboutTitle") + " | " + L(S.name);
  }

  /* ---------- CONTACT ---------- */
  function contact() {
    main.innerHTML = head(T("contactTitle"), T("contactLead")) + '<section class="cards cols">' +
      S.phones.map(function (p) { return '<article class="card ct rv"><i>' + ic("phone") + '</i><b>' + p.show + '</b><div class="acts"><a class="btn sm" href="tel:' + p.num + '">' + ic("phone") + T("call") + '</a><a class="btn sm wa" target="_blank" rel="noopener" href="' + wa(T("waHello"), p.num.replace(/\D/g, "")) + '">' + ic("whatsapp") + 'WhatsApp</a></div></article>'; }).join("") +
      '<article class="card ct rv"><i>' + ic("envelope") + '</i><b class="brk">' + S.email + '</b><div class="acts"><a class="btn sm" href="mailto:' + S.email + '">' + ic("envelope") + 'Email</a><a class="btn sm ghost" target="_blank" rel="noopener" href="' + S.facebook + '">' + ic("facebook") + 'Facebook</a></div></article>' +
      '<article class="card ct rv wide2"><i>' + ic("location-dot") + '</i><b>' + T("office") + '</b><p>' + esc(L(S.address)) + '</p><div class="acts"><a class="btn sm" target="_blank" rel="noopener" href="' + S.mapLink + '">' + ic("location-dot") + T("map") + '</a></div></article></section>' +
      '<section class="panel rv"><h2>' + T("sendMsg") + '</h2><div id="fm"></div></section>';
    var opts = [["student", T("student")], ["tourist", T("tourist")], ["air", T("air")], ["tours", T("tours")], ["docs", T("docs")], ["general", T("general")]];
    $("#fm").append(buildForm(T("sendMsg"), who().concat([{ n: "svc", l: T("service"), o: opts, v: "general", wide: true }, { n: "msg", l: T("message"), type: "textarea", r: false, wide: true }])));
    d.title = T("contactTitle") + " | " + L(S.name);
  }

  var R = { home: home, student: function () { listPage("student"); }, tourist: function () { listPage("tourist"); }, country: country, air: air, tours: tours, docs: docs, forms: forms, about: about, contact: contact };
  function render() {
    if (anim) { cancelAnimationFrame(anim); anim = null; }
    shell(); (R[page] || home)(); reveal(); window.scrollTo(0, 0);
  }
  render();
})();
