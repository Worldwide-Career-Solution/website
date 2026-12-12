
/* লেটারহেডে PDF তৈরি: ব্রাউজারেই হয়, কোনো সার্ভার বা বাইরের লাইব্রেরি লাগে না।
   A4 পাতা ক্যানভাসে এঁকে JPEG করে PDF-এ বসানো হয়, তাই লেআউট সব ডিভাইসে হুবহু এক থাকে। */
(function () {
  var W = 1241, H = 1755, S = 1.5;                 // লেটারহেড ছবির মাপ ও স্কেল
  var BOX = { x: 95, y: 292, w: 1051, b: 1335 };    // লেখার নিরাপদ জায়গা (হেডার/ফুটার বাদে)
  var NAVY = "#14185a", INK = "#1b2340", MUTE = "#5a6685", ORANGE = "#f58b38", SKY = "#4fb3e6", LINE = "#9aa6c4";
  var FONT = '"Hind Siliguri","Noto Sans Bengali","Nirmala UI","Vrinda",Poppins,system-ui,sans-serif';
  var bgImg = null;

  function loadBg() {
    if (bgImg) return bgImg;
    bgImg = new Promise(function (res, rej) {
      var i = new Image(); i.onload = function () { res(i); }; i.onerror = rej; i.src = "img/letterhead-bg.jpg";
    });
    return bgImg;
  }
  function fonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var s = "আবকখ Abc 123";
    var p = Promise.all([400, 500, 600, 700].map(function (w) { return document.fonts.load(w + " 24px " + FONT, s).catch(function () {}); }));
    return Promise.race([p, new Promise(function (r) { setTimeout(r, 2500); })]);
  }
  var BN = "০১২৩৪৫৬৭৮৯";
  function num(n, lang) { return lang === "bn" ? String(n).replace(/\d/g, function (d) { return BN[d]; }) : String(n); }

  function Doc(lang) {
    this.lang = lang; this.pages = []; this.y = BOX.y; this.c = null; this.x = null;
  }
  Doc.prototype.newPage = function () {
    var cv = document.createElement("canvas"); cv.width = W * S; cv.height = H * S;
    var x = cv.getContext("2d"); x.scale(S, S);
    x.drawImage(this.bg, 0, 0, W, H);
    x.textBaseline = "alphabetic"; x.fillStyle = INK;
    this.c = cv; this.x = x; this.y = BOX.y; this.pages.push(cv);
  };
  Doc.prototype.font = function (w, s) { this.x.font = w + " " + s + "px " + FONT; };
  Doc.prototype.ensure = function (h) { if (this.y + h > BOX.b) this.newPage(); };
  Doc.prototype.wrap = function (text, maxW) {
    var words = String(text).split(/\s+/), lines = [], cur = "";
    for (var i = 0; i < words.length; i++) {
      var t = cur ? cur + " " + words[i] : words[i];
      if (this.x.measureText(t).width > maxW && cur) { lines.push(cur); cur = words[i]; } else cur = t;
    }
    if (cur) lines.push(cur);
    return lines;
  };
  Doc.prototype.title = function (text, sub, dateLabel) {
    this.font(700, 34); this.x.fillStyle = NAVY;
    var lines = this.wrap(text, BOX.w);
    for (var i = 0; i < lines.length; i++) { this.y += 38; this.x.fillText(lines[i], BOX.x, this.y); this.y += i < lines.length - 1 ? 6 : 0; }
    this.y += 16; this.x.fillStyle = ORANGE; this.x.fillRect(BOX.x, this.y, 90, 5); this.x.fillStyle = SKY; this.x.fillRect(BOX.x + 96, this.y, 30, 5);
    this.y += 30;
    if (sub) { this.font(500, 21); this.x.fillStyle = MUTE; var sl = this.wrap(sub, BOX.w - 260); for (var j = 0; j < sl.length; j++) { this.x.fillText(sl[j], BOX.x, this.y + 18); this.y += 30; } }
    if (dateLabel) { this.font(500, 21); this.x.fillStyle = INK; var t = dateLabel + ": ____ / ____ / ________"; this.x.fillText(t, BOX.x + BOX.w - this.x.measureText(t).width, this.y - 4); }
    this.y += 14; this.x.fillStyle = INK;
  };
  Doc.prototype.heading = function (text) {
    this.ensure(70); this.y += 14;
    this.x.fillStyle = ORANGE; this.x.fillRect(BOX.x, this.y, 6, 30);
    this.font(700, 25); this.x.fillStyle = NAVY; this.x.fillText(text, BOX.x + 18, this.y + 24); this.y += 48; this.x.fillStyle = INK;
  };
  Doc.prototype.para = function (text, size, color) {
    this.font(400, size || 22); this.x.fillStyle = color || INK;
    var lines = this.wrap(text, BOX.w), lh = (size || 22) * 1.6;
    for (var i = 0; i < lines.length; i++) { this.ensure(lh); this.x.fillText(lines[i], BOX.x, this.y + (size || 22)); this.y += lh; }
    this.y += 8; this.x.fillStyle = INK;
  };
  Doc.prototype.items = function (list, numbered) {
    var lang = this.lang, size = 24, lh = 36, indent = 62, maxW = BOX.w - indent;
    for (var i = 0; i < list.length; i++) {
      this.font(400, size);
      var lines = this.wrap(list[i], maxW), h = lines.length * lh + 14;
      this.ensure(h);
      if (numbered) { this.font(700, size); this.x.fillStyle = NAVY; this.x.fillText(num(i + 1, lang) + ".", BOX.x + 4, this.y + size + 4); }
      else { this.x.strokeStyle = NAVY; this.x.lineWidth = 2; this.x.strokeRect(BOX.x + 4, this.y + 6, 24, 24); }
      this.x.fillStyle = INK; this.font(400, size);
      for (var j = 0; j < lines.length; j++) this.x.fillText(lines[j], BOX.x + indent, this.y + size + 4 + j * lh);
      this.y += h;
    }
  };
  Doc.prototype.fields = function (items, cols) {
    var gap = 40, cw = cols === 2 ? (BOX.w - gap) / 2 : BOX.w, rowH = 66;
    for (var i = 0; i < items.length; i += cols) {
      this.ensure(rowH);
      for (var k = 0; k < cols && i + k < items.length; k++) {
        var lx = BOX.x + k * (cw + gap), lab = items[i + k];
        if (lab) { this.font(500, 19); this.x.fillStyle = MUTE; this.x.fillText(lab, lx, this.y + 24); }
        this.x.strokeStyle = LINE; this.x.lineWidth = 1.4; this.x.beginPath(); this.x.moveTo(lx, this.y + 54); this.x.lineTo(lx + cw, this.y + 54); this.x.stroke();
      }
      this.y += rowH;
    }
    this.x.fillStyle = INK; this.y += 6;
  };
  Doc.prototype.check = function (label, options) {
    this.ensure(90); this.font(500, 19); this.x.fillStyle = MUTE; this.x.fillText(label, BOX.x, this.y + 22); this.y += 38;
    var cx = BOX.x; this.font(400, 21);
    for (var i = 0; i < options.length; i++) {
      var w = this.x.measureText(options[i]).width + 56;
      if (cx + w > BOX.x + BOX.w) { cx = BOX.x; this.y += 40; this.ensure(46); }
      this.x.strokeStyle = NAVY; this.x.lineWidth = 2; this.x.strokeRect(cx, this.y + 4, 22, 22);
      this.x.fillStyle = INK; this.x.fillText(options[i], cx + 32, this.y + 24); cx += w;
    }
    this.y += 56; this.x.fillStyle = INK;
  };
  Doc.prototype.table = function (cols, widths, rows) {
    var rh = 48, tw = BOX.w; this.ensure(rh * 3);
    var cx = BOX.x; this.x.fillStyle = "#e6f3fb"; this.x.fillRect(BOX.x, this.y, tw, rh);
    this.font(700, 19); this.x.fillStyle = NAVY;
    for (var i = 0; i < cols.length; i++) { this.x.fillText(cols[i], cx + 12, this.y + 31); cx += widths[i] * tw; }
    this.x.strokeStyle = LINE; this.x.lineWidth = 1.2;
    var top = this.y; this.y += rh;
    for (var r = 0; r < rows; r++) { if (this.y + rh > BOX.b) { this.grid(top, widths, tw); this.newPage(); top = this.y; } this.y += rh; }
    this.grid(top, widths, tw); this.y += 18; this.x.fillStyle = INK;
  };
  Doc.prototype.grid = function (top, widths, tw) {
    this.x.strokeStyle = LINE; this.x.lineWidth = 1.2; this.x.strokeRect(BOX.x, top, tw, this.y - top);
    var cx = BOX.x; for (var i = 0; i < widths.length - 1; i++) { cx += widths[i] * tw; this.x.beginPath(); this.x.moveTo(cx, top); this.x.lineTo(cx, this.y); this.x.stroke(); }
    for (var yy = top + 48; yy < this.y; yy += 48) { this.x.beginPath(); this.x.moveTo(BOX.x, yy); this.x.lineTo(BOX.x + tw, yy); this.x.stroke(); }
  };
  Doc.prototype.sign = function (labels) {
    this.ensure(130); this.y += 56; var gap = 80, cw = (BOX.w - gap * (labels.length - 1)) / labels.length;
    this.x.strokeStyle = INK; this.x.lineWidth = 1.4; this.font(500, 20); this.x.fillStyle = MUTE;
    for (var i = 0; i < labels.length; i++) { var lx = BOX.x + i * (cw + gap); this.x.beginPath(); this.x.moveTo(lx, this.y); this.x.lineTo(lx + cw, this.y); this.x.stroke(); this.x.fillText(labels[i], lx, this.y + 28); }
    this.y += 50; this.x.fillStyle = INK;
  };
  Doc.prototype.pageNos = function (label) {
    var n = this.pages.length; if (n < 2) return;
    for (var i = 0; i < n; i++) { var x = this.pages[i].getContext("2d"); x.save(); x.scale(S, S); x.font = "400 17px " + FONT; x.fillStyle = MUTE; x.fillText(label + " " + num(i + 1, this.lang) + "/" + num(n, this.lang), BOX.x, 1352); x.restore(); }
  };

  function make(lang, fn) {
    return Promise.all([loadBg(), fonts()]).then(function (r) {
      var d = new Doc(lang); d.bg = r[0]; d.newPage(); fn(d); return d;
    });
  }
  function pick(a, lang) { return Array.isArray(a) ? a[lang === "bn" ? 0 : 1] : a; }

  function checklist(c, lang) {
    var T = window.I18N[lang].pdf, V = window.I18N[lang];
    return make(lang, function (d) {
      var vt = c.visas.map(function (v) { return V[v]; }).join(", ");
      d.title(pick(c.name, lang) + ": " + T.checklist, T.visa + ": " + vt + "   |   " + T.time + ": " + pick(c.time, lang), T.date);
      d.items(c.req.map(function (r) { return pick(r, lang); }), false);
      d.y += 14; d.para(T.note, 18, MUTE); d.pageNos(T.page);
    });
  }
  function form(f, lang) {
    var T = window.I18N[lang].pdf;
    return make(lang, function (d) {
      d.title(pick(f.title, lang), null, T.date);
      f.blocks.forEach(function (b) {
        if (b.t === "fields") d.fields(b.items.map(function (i) { return pick(i, lang); }), b.cols || 1);
        else if (b.t === "check") d.check(pick(b.label, lang), b.options.map(function (o) { return pick(o, lang); }));
        else if (b.t === "text") d.para(pick(b.text, lang), 22);
        else if (b.t === "heading") d.heading(pick(b.text, lang));
        else if (b.t === "clauses") d.items(b.items.map(function (i) { return pick(i, lang); }), true);
        else if (b.t === "table") d.table(b.cols.map(function (i) { return pick(i, lang); }), b.widths, b.rows);
        else if (b.t === "sign") d.sign(b.items.map(function (i) { return pick(i, lang); }));
        else if (b.t === "space") d.y += b.h || 30;
      });
      d.pageNos(T.page);
    });
  }

  /* ক্যানভাস পাতা থেকে PDF ফাইল (বাইট) */
  function toPdf(canvases) {
    var enc = new TextEncoder(), chunks = [], offs = [], len = 0;
    function push(b) { if (typeof b === "string") b = enc.encode(b); chunks.push(b); len += b.length; }
    function obj(id, fn) { offs[id] = len; push(id + " 0 obj\n"); fn(); push("\nendobj\n"); }
    function jpeg(cv) {
      var b = atob(cv.toDataURL("image/jpeg", 0.92).split(",")[1]), u = new Uint8Array(b.length);
      for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u;
    }
    var n = canvases.length, PW = 595.28, PH = 841.89;
    push("%PDF-1.4\n%âãÏÓ\n");
    obj(1, function () { push("<< /Type /Catalog /Pages 2 0 R >>"); });
    var kids = []; for (var i = 0; i < n; i++) kids.push((3 + i * 3) + " 0 R");
    obj(2, function () { push("<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + n + " >>"); });
    canvases.forEach(function (cv, i) {
      var pid = 3 + i * 3, cid = pid + 1, iid = pid + 2, data = jpeg(cv);
      obj(pid, function () { push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + PW + " " + PH + "] /Resources << /XObject << /Im0 " + iid + " 0 R >> >> /Contents " + cid + " 0 R >>"); });
      var cs = "q " + PW + " 0 0 " + PH + " 0 0 cm /Im0 Do Q";
      obj(cid, function () { push("<< /Length " + cs.length + " >>\nstream\n" + cs + "\nendstream"); });
      obj(iid, function () { push("<< /Type /XObject /Subtype /Image /Width " + cv.width + " /Height " + cv.height + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + data.length + " >>\nstream\n"); push(data); push("\nendstream"); });
    });
    var total = 3 + n * 3, xr = len;
    var x = "xref\n0 " + total + "\n0000000000 65535 f \n";
    for (var k = 1; k < total; k++) x += ("0000000000" + offs[k]).slice(-10) + " 00000 n \n";
    push(x + "trailer\n<< /Size " + total + " /Root 1 0 R >>\nstartxref\n" + xr + "\n%%EOF");
    return new Blob(chunks, { type: "application/pdf" });
  }
  function save(blob, name) {
    var a = document.createElement("a"), u = URL.createObjectURL(blob);
    a.href = u; a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 4000);
  }
  window.WCSPDF = {
    checklist: checklist, form: form,
    download: function (doc, name) { save(toPdf(doc.pages), name); },
    previewURL: function (doc) { return doc.pages[0].toDataURL("image/jpeg", 0.8); }
  };
})();
