/* ACU course hub — static, generated from the Drive catalogue. */
(function () {
  "use strict";

  var CAT = null, TT = null, FIN = null, PLAN = null, ENG = null, SUBJ = {}, INDEX = [];
  var app = document.getElementById("app");
  /* the stamp bust.py writes into the page: the same build keeps the same URL, a new build gets a new one */
  var BUILD = (document.querySelector('meta[name="build"]') || {}).content || "";
  var BUILDQ = BUILD ? "?v=" + encodeURIComponent(BUILD) : "";
  /* Decor variant: opt-in through ?decor=1 so the plain build stays byte-identical. */
  var DECOR = (location.search.match(/[?&]decor=([0-3])(?:&|$)/) || [])[1];
  if (DECOR === undefined) DECOR = "3";   /* the Canvas build is the default; ?decor=0 gives the plain one */
  if (DECOR) {
    document.documentElement.setAttribute("data-decor", DECOR);
    var decorSheets = DECOR === "3" ? ["./assets/canvas.css"]
      : ["./assets/decor.css"].concat(DECOR === "2" ? ["./assets/decor-b.css"] : []);
    decorSheets.forEach(function (href) {
      var l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; document.head.appendChild(l);
    });
  }
  var FORMULA = { mech: "\u03a3F = 0", phys: "\u0394x", math: "\u222b", chem: "\u0394H", draw: "1:2", eng: "\u0259", eth: "\u2234" };
  var DIMVALUE = { mech: "120 mm", draw: "120 mm", phys: "45\u00b0", math: "45\u00b0", chem: "120\u00b0", eng: "16 pt", eth: "1 : 1" };
  function canvasBand(s) {
    if (DECOR !== "3") return "";
    return '<div class="canvas-band" aria-hidden="true">' +
      '<span class="cb-draw"></span><span class="cb-iso"></span>' +
      '<span class="cb-formula">' + esc(FORMULA[s.id] || "") + "</span>" +
      '<div class="cb-dim"><i></i><span>' + esc(DIMVALUE[s.id] || "120 mm") + "</span><b></b></div></div>";
  }
  var curSubj = null;
  function setMotif(id) {
    if (!DECOR) return;
    curSubj = SUBJ[id] || null;
    document.documentElement.setAttribute("data-motif", id || "hub");
  }
  function sheetStamp() {
    if (DECOR !== "1") return "";
    var cells = curSubj
      ? [curSubj.name, curSubj.code, courseTotal(curSubj) + " files", "Sheet 1 of 1"]
      : ["Engineering hub", CAT.subjects.length + " subjects", "Sheet 1 of 1"];
    return '<div class="sheet-foot" aria-hidden="true"><div class="sheet-view"></div>' +
      '<div class="sheet-stamp">' +
      cells.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") + "</div></div>";
  }
  var active = null, cameFrom = "", store = Object.create(null), pagers = Object.create(null), PAGE = 12;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  try { store = Object.assign(Object.create(null), JSON.parse(sessionStorage.getItem("acu-view-state") || "{}")); } catch (_) {}
  function routeState(key) {
    return store[key] || (store[key] = { y: 0, pages: {}, opened: {} });
  }
  function remember() {
    if (!active) return;
    var st = routeState(active.key);
    st.y = scrollY;
    app.querySelectorAll("details[data-state]").forEach(function (d) { st.opened[d.dataset.state] = d.open; });
    try { sessionStorage.setItem("acu-view-state", JSON.stringify(store)); } catch (_) {}
  }
  function readRoute(hash) {
    var clean = (hash || "#/").replace(/^#/, ""), i = clean.indexOf("?");
    var path = i < 0 ? clean : clean.slice(0,i), params = new URLSearchParams(i < 0 ? "" : clean.slice(i+1));
    if (!/^\/(?:[a-z0-9_-]+\/?)*$/i.test(path)) path = "/invalid";
    var q = (params.get("q") || "").slice(0,160), from = params.get("from") || "";
    return { path: path, q: q, from: from, key: "#" + path + (q ? "?q=" + encodeURIComponent(q) : "") };
  }
  function backLink(href, label) {
    return '<a class="backlink" data-back href="' + esc(href) + '"><span aria-hidden="true">&#8592;</span> Back to ' + esc(label) + '</a>';
  }
  function backlinkName(key, fallback) {
    var a = readRoute(key), parts = a.path.split("/").filter(Boolean), subject = SUBJ[parts[1]];
    if (a.q) return "search results";
    if (a.path === "/") return "subjects";
    if (!subject) return fallback;
    if (parts[0] === "x" && subject.extras[+parts[2]]) return subject.extras[+parts[2]].name;
    var sec = subject.sections.find(function (x) { return x.id === parts[2]; });
    return sec ? sec.title : subject.name;
  }

  var ICON = {
    search: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>',
    arrow: '<span class="arrow" aria-hidden="true">\u203a</span>',
    file: '<svg class="rc-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/></svg>',
    check: '<svg class="rc-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.4 2.4 4.6-4.9"/></svg>',
    play: '<svg class="rc-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.6 15.4 12 10 15.4z"/></svg>'
  };

  // An option starts with a capital, the rest of the casing is left exactly as
  // he wrote it: "isolate the particle and draw the FBD" -> "Isolate the ... FBD".
  function capFirst(s) {
    s = String(s == null ? "" : s);
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (/[a-z]/.test(c)) return s.slice(0, i) + c.toUpperCase() + s.slice(i + 1);
      if (/[A-Z]/.test(c)) return s;
    }
    return s;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }
  function byId(id) { return document.getElementById(id); }

  /* ---------- data ---------- */
  function load() {
    return Promise.all([
      fetch("./catalogue." + BUILD + ".json", { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error("Catalogue unavailable"); return r.json(); }),
      fetch("./data/timetable." + BUILD + ".json", { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error("Timetable unavailable"); return r.json(); }),
      fetch("./data/finals." + BUILD + ".json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
      fetch("./data/plan." + BUILD + ".json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    ]).then(function (res) {
      CAT = res[0]; TT = res[1]; FIN = res[2]; PLAN = res[3];
      /* he calls them videos, not films: no wording he can read says film */
      function wordVideo(t) {
        return String(t).replace(/\bfilms\b/g, "videos").replace(/\bFilms\b/g, "Videos").replace(/\bFILMS\b/g, "VIDEOS")
          .replace(/\bfilm\b/g, "video").replace(/\bFilm\b/g, "Video").replace(/\bFILM\b/g, "VIDEO");
      }
      function fixWording(o) {
        if (!o || typeof o !== "object") return;
        Object.keys(o).forEach(function (k) {
          var v = o[k];
          if (typeof v === "string" && /^(name|group|title|sub|blurb|label|note)$/.test(k)) o[k] = wordVideo(v);
          else if (v && typeof v === "object") fixWording(v);
        });
      }
      fixWording(CAT);
      fixWording(FIN);
      CAT.subjects.forEach(function (s) {
        SUBJ[s.id] = s;
        s.sections.forEach(function (sec) {
          sec.groups.forEach(function (g) {
            g.files.forEach(function (f) {
              INDEX.push({ f: f, s: s, sec: sec, key: (f.name + " " + s.name + " " + s.code + " " + sec.title + " " + (f.group || "")).toLowerCase() });
            });
          });
        });
        s.files_at_root.forEach(function (f) {
          INDEX.push({ f: f, s: s, sec: { id: "root", title: "Subject files", href: "#/s/" + s.id }, key: (f.name + " " + s.name + " " + s.code + " subject files").toLowerCase() });
        });
        s.extras.forEach(function (x, idx) {
          x.groups.forEach(function (g) {
            g.files.forEach(function (f) {
              INDEX.push({ f: f, s: s, sec: { num: "", title: x.name, id: "x" + idx, href: "#/x/" + s.id + "/" + idx }, key: (f.name + " " + s.name + " " + s.code + " " + x.name).toLowerCase() });
            });
          });
        });
      });
    });
  }

  function fileById(id) {
    for (var i = 0; i < INDEX.length; i++) if (INDEX[i].f.id === id) return INDEX[i];
    return null;
  }

  function builtLabel() {
    var at = (CAT && CAT.generated_at) || "";
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(at);
    if (!m) return (CAT && CAT.generated_label) || "";
    var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return +m[3] + " " + months[+m[2] - 1] + " " + m[1] + ", " + m[4] + ":" + m[5];
  }

  function examList() {
    var list = ((TT && TT.exams) || []).slice();
    list.sort(function (a, b) {
      if (!a.date && !b.date) return a.order - b.order;
      if (!a.date) return 1;
      if (!b.date) return -1;
      return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
    });
    return list;
  }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function daysUntil(iso) {
    if (!iso) return null;
    var p = iso.split("-");
    var target = new Date(+p[0], +p[1] - 1, +p[2]);
    var now = todayMidnight();
    return Math.round((target.getTime() - now.getTime()) / 86400000);
  }
  function nextExam() {
    var today = todayISO();
    var ex = examList();
    for (var i = 0; i < ex.length; i++) if (ex[i].date && ex[i].date >= today) return ex[i];
    return ex[0] || null;
  }

  var MONTHS = { jan:0, feb:1, mar:2, apr:3, may:4, jun:5, jul:6, aug:7, sep:8, oct:9, nov:10, dec:11 };
  function todayMidnight() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function sittingDate(label) {
    var m = /([0-9]{1,2})\s+([A-Za-z]{3})/.exec(label || "");
    if (!m) return null;
    var mi = MONTHS[m[2].toLowerCase()];
    if (mi == null) return null;
    var today = todayMidnight(), y = today.getFullYear(), d = new Date(y, mi, +m[1]);
    if (d.getTime() < today.getTime() - 45 * 86400000) d = new Date(y + 1, mi, +m[1]);
    return d;
  }
  function nextSitting() {
    var rows = (TT.levels && TT.levels.rows) || [], today = todayMidnight(), best = null;
    rows.forEach(function (r) {
      var d = sittingDate(r[0]);
      if (!d) return;
      var item = { row: r, days: Math.round((d.getTime() - today.getTime()) / 86400000) };
      if (!best || (item.days >= 0 && (best.days < 0 || item.days < best.days))) best = item;
    });
    return best;
  }
  function phraseForDays(days) {
    if (days === 0) return "today";
    if (days === 1) return "tomorrow";
    if (days > 1) return "in " + days + " days";
    return "";
  }
  function countdownPhrase() {
    var ex = nextExam();
    if (ex && ex.date) {
      var d = daysUntil(ex.date);
      if (d !== null && d >= 0) return phraseForDays(d);
    }
    var s = nextSitting();
    if (!s) return "";
    if (s.days === 0) return "today";
    if (s.days === 1) return "tomorrow";
    if (s.days > 1) return "in " + s.days + " days";
    return "already sat";
  }
  function examCountCard() {
    var ex = nextExam();
    if (!ex || !ex.date) return "";
    return '<div class="exam-count"><span class="lbl">Next exam \u00b7 ' + esc(ex.course) + '</span>' +
      '<b>' + esc(ex.code) + '</b>' +
      '<span class="meta">' + esc(ex.day_label) + ' \u00b7 ' + esc(ex.time_label) + '</span>' +
      (ex.halls ? '<span class="meta halls">Halls: ' + esc(ex.halls) + '</span>' : '') +
      '<span class="cd">' + esc(countdownPhrase()) + '</span></div>';
  }

  /* ---------- shared pieces ---------- */
  function crumbs(items) {
    var parts = items.map(function (it, i) {
      if (i === items.length - 1) return '<span class="here">' + esc(it.label) + "</span>";
      return '<a href="' + it.href + '">' + esc(it.label) + "</a>";
    });
    return '<nav class="crumbs" aria-label="Breadcrumb">' + parts.join('<span class="sep">\u203a</span>') + "</nav>";
  }

  function searchBox(id, placeholder, value) {
    return '<div class="search' + (value ? " has" : "") + '" data-search="' + id + '">' +
      ICON.search +
      '<input id="' + id + '" type="search" autocomplete="off" placeholder="' + esc(placeholder) + '" value="' + esc(value || "") + '" aria-label="' + esc(placeholder) + '">' +
      '<button class="clr" type="button" aria-label="Clear search">\u00d7</button></div>';
  }

  function badge(f) {
    return '<span class="fbadge" aria-hidden="true">' + esc(f.label) + "</span>";
  }

  var EMOJI_RE = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D\u20E3]/u;
  var EMOJI_ALL = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D\u20E3]/gu;
  function nameEmoji(f) {
    var raw = String((f && f.name) || "");
    var m = raw.match(EMOJI_RE);
    if (m) return m[0] === "\u270D" ? "\u270D\uFE0F" : m[0];
    var n = raw.toLowerCase();
    var kind = (f && f.kind) || "";
    if (kind === "video" || /\.(mp4|mov|webm)$/.test(n)) return "\uD83C\uDFAC";
    if (kind === "slides") return "\uD83C\uDFA4";
    if (kind === "image") return "\uD83D\uDDBC";
    if (kind === "archive") return "\uD83D\uDCC4";
    if (/solved|solutions|answer key|question bank/.test(n)) return "\u2705";
    if (/sheet|problem set/.test(n)) return "\uD83D\uDCDD";
    if (/notes|foundations|lesson|summary/.test(n)) return "\uD83D\uDCD8";
    return "\uD83D\uDCC4";
  }
  function bareName(raw) {
    return String(raw || "").replace(EMOJI_ALL, " ").replace(/\s+/g, " ").replace(/\s+\./g, ".").trim();
  }
  function shownName(f) {
    var raw = String((f && f.name) || "");
    return bareName(raw) || raw;
  }
  function emojiSpan(f) {
    return '<span class="femoji" aria-hidden="true">' + esc(nameEmoji(f)) + '</span>';
  }
  function fmtSize(b) {
    if (!b) return "";
    var mb = b / 1048576;
    return mb >= 1 ? (Math.round(mb * 10) / 10) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB";
  }
  function headingName(f) {
    var n = shownName(f);
    var cut = n.replace(/\.[A-Za-z0-9]{2,5}$/, "").trim();
    return cut || n;
  }
  function shownHtml(f) {
    return emojiSpan(f) + esc(shownName(f));
  }
  function fileRow(item, showPath) {
    var f = item.f;
    var sub = showPath
      ? item.s.name + " \u203a " + item.sec.title + (f.group ? " \u203a " + f.group : "")
      : "";
    var href = "#/f/" + encodeURIComponent(f.id) + "?from=" + encodeURIComponent(active.key);
    return '<a class="frow k-' + esc(f.kind) + '" href="' + esc(href) + '">' +
      '<span class="fmain"><span class="fname">' + shownHtml(f) + '</span>' +
      (sub ? '<span class="fpath">' + esc(sub) + '</span>' : '') +
      '<span class="fsub">' + (f.note ? esc(f.note) + ' \u00b7 ' : '') + esc(f.date ? prettyDate(f.date) : 'Date not listed') + '</span></span>' + badge(f) + '</a>';
  }

  /* ---------- the three sections every course uses ---------- */
  var SHELF_SUBJECTS = { eng: true };   /* English is the worked example; add the rest once it is signed off */
  var SHELVES = [
    { id: "v-summaries", num: "01", title: "\u0645\u0644\u062e\u0635\u0627\u062a \u0648\u0642\u0648\u0627\u0646\u064a\u0646", sub: "Summaries and formula sheets", blurb: "Notes, revision sheets, formula sheets and keyword lists. Start here." },
    { id: "v-papers", num: "02", title: "\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0648\u0634\u064a\u062a\u0627\u062a \u0648\u062d\u0644\u0648\u0644", sub: "Papers, sheets and solutions", blurb: "What you attempt. Each solution sits directly under its paper, labelled." },
    { id: "v-videos", num: "03", title: "\u0641\u064a\u062f\u064a\u0648\u0647\u0627\u062a \u0648\u0645\u0648\u0627\u062f \u0645\u0633\u0627\u0639\u062f\u0629", sub: "Videos and help material", blurb: "The teaching videos and the word videos, unit by unit." }
  ];
  var BOOKS_OUT = /textbook|references?\b|back matter|front matter|alice in wonderland/;
  function isVideoFile(f, group) {
    return f.kind === "video" || f.video || /\.(mp4|mov|m4v)$/i.test(String(f.name || "")) || /video/i.test(String(group || ""));
  }
  function isSolution(f, group) {
    var all = (String(f.name || "") + " " + String(group || "")).toLowerCase();
    return /solution|solved|answer key|answers\b|\u062d\u0644\u0648\u0644|\u0627\u0644\u062d\u0644/.test(all);
  }
  function shelfOf(f, sec, group) {
    var n = String(f.name || "").toLowerCase();
    var g = String(group || "").toLowerCase();
    var t = String((sec && sec.title) || "").toLowerCase();
    var all = n + " " + g + " " + t;
    if (isVideoFile(f, group)) return "v-videos";
    if (BOOKS_OUT.test(n + " " + g)) return null;   /* full book and long references stay out of the fast path */
    if (isSolution(f, group)) return "v-papers";
    if (/summary|summaries|notes|revision|formula|keywords|mind map|course map|lesson package|grammar image|vocabulary image|recording|transcript|foundation|\u0645\u0644\u062e\u0635/.test(all)) return "v-summaries";
    if (/question|practice|paper|mock|model|exam|sheet|booster|assignment|project|presentation|task|\u0627\u0645\u062a\u062d\u0627\u0646/.test(all)) return "v-papers";
    if (/video|film/.test(t)) return "v-videos";
    return "v-summaries";
  }
  function solKey(name) {
    return String(name || "").toLowerCase()
      .replace(/\.(pdf|docx?|pptx?|xlsx?|png|jpe?g|html|mp4|m4v)$/, "")
      .replace(/\b(solved|unsolved|solution|solutions|answers|answer|key|model|worked|with|full)\b/g, " ")
      .replace(/[\u062d\u0644\u0648\u0644\u0627\u0644\u062d\u0644]/g, " ")
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function shelvesFor(s) {
    var map = Object.create(null);
    SHELVES.forEach(function (sh) {
      map[sh.id] = { id: sh.id, num: sh.num, title: sh.title, sub: sh.sub, blurb: sh.blurb, shelf: true, groups: [], count: 0, seen: Object.create(null) };
    });
    function put(f, sec, groupName, fallbackName) {
      var sh = map[shelfOf(f, sec, groupName)];
      if (!sh) return;
      var key = groupName || fallbackName;
      if (!sh.seen[key]) { sh.seen[key] = { name: groupName || "", files: [] }; sh.groups.push(sh.seen[key]); }
      sh.seen[key].files.push({ f: f, sol: isSolution(f, groupName) });
      sh.count++;
    }
    s.sections.forEach(function (sec) {
      sec.groups.forEach(function (g) {
        g.files.forEach(function (f) { put(f, sec, g.name, sec.title + " files"); });
      });
    });
    (s.files_at_root || []).forEach(function (f) { put(f, { title: "Subject files" }, "", "Subject files"); });
    return SHELVES.map(function (sh) { return map[sh.id]; });
  }
  function booksOut(s) {
    var out = [];
    s.sections.forEach(function (sec) {
      var all = 0, kept = 0;
      sec.groups.forEach(function (g) { g.files.forEach(function (f) { all++; if (shelfOf(f, sec, g.name)) kept++; }); });
      if (all && !kept) out.push(sec);
    });
    return out;
  }
  function shelfRow(s, sh) {
    var inner = '<span class="num">' + esc(sh.num) + "</span>" +
      '<span class="main"><span class="t">' + esc(sh.title) + ' <span class="tsub">' + esc(sh.sub) + "</span></span>" +
      '<span class="d">' + esc(sh.blurb) + "</span></span>" +
      '<span class="cnt">' + sh.count + " file" + (sh.count === 1 ? "" : "s") + "</span>" + ICON.arrow;
    return '<a class="r" href="#/s/' + s.id + "/" + sh.id + '">' + inner + "</a>";
  }
  function pairRows(s, sec, sh) {
    var html = "", sols = [];
    sh.groups.forEach(function (g) {
      var papers = g.files.filter(function (e) { return !e.sol; });
      g.files.forEach(function (e) { if (e.sol) sols.push(e); });
      if (!papers.length) return;
      if (g.name) html += '<h2 class="grouphead">' + esc(g.name) + "</h2>";
      html += '<div class="rows">';
      papers.forEach(function (e) {
        var k = solKey(e.f.name), match = null;
        for (var i = 0; i < sols.length; i++) {
          if (k && solKey(sols[i].f.name) === k) { match = sols[i]; sols.splice(i, 1); break; }
        }
        html += fileRow({ f: e.f, s: s, sec: sec }, false);
        if (match) {
          html += '<div class="solrow"><span class="soltag">' + esc(SOLLABEL) + "</span>" +
            fileRow({ f: match.f, s: s, sec: sec }, false) + "</div>";
        }
      });
      html += "</div>";
    });
    if (sols.length) {
      html += '<h2 class="grouphead">Solutions</h2><div class="rows">';
      sols.forEach(function (e) { html += fileRow({ f: e.f, s: s, sec: sec }, false); });
      html += "</div>";
    }
    return html;
  }
  var SOLLABEL = "Solution \u00b7 \u0627\u0644\u062d\u0644";
  function viewShelf(s, sh) {
    var subjectHref = "#/s/" + s.id;
    var html = crumbs([{ label: "Home", href: "#/" }, { label: s.name, href: subjectHref }, { label: sh.title }]) + backLink(subjectHref, s.name);
    html += '<p class="eyebrow"><span class="dot"></span>' + esc(s.num + " \u00b7 " + s.name + " \u00b7 " + sh.num) + "</p>";
    html += "<h1>" + esc(sh.title) + "</h1>";
    html += '<p class="lede">' + esc(sh.sub) + " \u00b7 " + esc(sh.blurb) + " \u00b7 " + sh.count + " file" + (sh.count === 1 ? "" : "s") + "</p>";
    var sol = sh.id === "v-papers" ? subjectSolutions[s.id] : null;
    if (sol) {
      html += '<a class="secsol" href="' + esc(sol.href) + '" target="_blank" rel="noopener">' +
        '<span class="k">' + esc(sol.label) + '</span>' +
        '<span class="d">' + esc(sol.note) + '</span>' +
        '<span class="go">' + esc(sol.go) + '</span></a>';
    }
    if (!sh.count) {
      html += '<p class="hint">Nothing in this section yet. It stays on the page so the map is the same on every course.</p>';
    } else {
      html += '<div id="sec-body">';
      if (sh.id === "v-papers") html += pairRows(s, sh.shelfSection || { title: sh.title }, sh);
      else {
        sh.groups.forEach(function (g, idx) {
          if (g.name) html += '<h2 class="grouphead">' + esc(g.name) + "</h2>";
          html += renderFileList(g.files.map(function (e) { return e.f; }), "shelf-" + idx);
        });
      }
      html += "</div>";
    }
    html += '<p class="hint">Every file stays where it is in the Drive. Opening one shows a preview here with a link out.</p>';
    html += foot();
    app.innerHTML = html;
  }

  function sectionRow(s, sec) {
    var shortBlurbs = {"01":"Notes and summaries", "02":"Sheets and mocks", "03":"Models and revision", "04":"Submissions", "05":"Books and references", "06":"Lesson videos"};
    var inner = '<span class="num">' + esc(sec.num) + "</span>" +
      '<span class="main"><span class="t">' + esc(sec.title) +
      (sec.count ? "" : ' <span class="chip warm">\u0642\u064a\u062f \u0627\u0644\u0625\u0639\u062f\u0627\u062f</span>') +
      "</span><span class=\"d\">" + esc(shortBlurbs[sec.id] || sec.blurb) + "</span></span>" +
      (sec.count ? '<span class="cnt">' + sec.count + " file" + (sec.count === 1 ? "" : "s") + "</span>" + ICON.arrow : "");
    if (!sec.count) return '<div class="r soon">' + inner + "</div>";
    return '<a class="r" href="#/s/' + s.id + "/" + sec.id + '">' + inner + "</a>";
  }

  /* ---------- home ---------- */
  function nextExamStrip() {
    var ex = nextExam();
    if (!ex || !ex.date) return "";
    var fin = null;
    if (FIN && FIN.subjects) FIN.subjects.forEach(function (x) { if (x.id === ex.id) fin = x; });
    function pick(kind) {
      if (!fin) return null;
      for (var i = 0; i < fin.items.length; i++) if (fin.items[i].kind === kind) return fin.items[i];
      return null;
    }
    var model = pick("models"), sol = pick("solutions"), vid = pick("videos");
    function link(item, label) {
      if (!item) return "";
      return '<a href="#/f/' + esc(item.id) + '"><b>' + esc(label) + '</b><span>' + shownHtml(item) + '</span></a>';
    }
    var d = daysUntil(ex.date);
    var num = (d === null || d < 0) ? "\u2014" : String(d);
    var unit = (d === null || d < 0) ? "next exam" : d === 0 ? "today" : d === 1 ? "day to exam" : "days to exam";
    return '<p class="exam-line"><b>' + esc(num) + " " + esc(unit) + "</b>" +
      '<span class="sep">\u00b7</span><span class="who">' + esc(ex.course) + "</span>" +
      '<span class="sep">\u00b7</span><span class="when">' + esc(ex.day_label) + " \u00b7 " + esc(ex.time_label) + "</span></p>";
  }

  function planSitting() {
    if (!PLAN || !PLAN.sittings || !PLAN.sittings.length) return null;
    var today = todayISO(), i, row;
    function open(r) { return !/done|watched|finished|complete/i.test(r.st || ""); }
    for (i = 0; i < PLAN.sittings.length; i++) {
      row = PLAN.sittings[i];
      if (row.d === today && open(row)) return { row: row, when: "Today" };
    }
    for (i = 0; i < PLAN.sittings.length; i++) {
      row = PLAN.sittings[i];
      if (row.d > today && open(row)) return { row: row, when: "Next up \u00b7 " + shortDay(row.d) };
    }
    return null;
  }
  function shortDay(iso) {
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return days[d.getDay()] + " " + d.getDate() + " " + months[d.getMonth()];
  }
  function planStrip() {
    var hit = planSitting();
    if (!hit) return "";
    var r = hit.row;
    var hitFile = r.id ? fileById(r.id) : null;
    var target = hitFile ? hitFile.f : null;
    var tail;
    if (target) tail = shownHtml(target);
    else if (r.f) tail = "The sheet names " + esc(r.f) + ", which is not on the hub yet";
    else tail = "No file or video is named for this sitting yet";
    var inner = '<span class="ps-top"><span class="ps-when">' + esc(hit.when) + '</span>' +
      '<span class="ps-time">' + esc(r.t) + '</span><span class="ps-subj">' + esc(r.s) + '</span></span>' +
      '<b class="ps-topic">' + esc(r.k) + '</b>' +
      '<span class="ps-file' + (target ? "" : " ps-none") + '">' + tail + '</span>';
    if (target) return '<a class="plan-strip" href="#/f/' + esc(r.id) + '">' + inner + '</a>';
    return '<div class="plan-strip">' + inner + '</div>';
  }

  /* finals sets: every paper, every solution and every video, per subject */
  function finExamOf(id) {
    var list = (TT && TT.exams) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function finCatVideos(sid) {
    var s = SUBJ[sid];
    if (!s) return [];
    var out = [];
    s.sections.forEach(function (sec) { sec.groups.forEach(function (g) { g.files.forEach(function (f) {
      if (isVideoFile(f, g.name) && /\.(mp4|mov|m4v|webm)$/i.test(f.name) && !/correction|corrections note/i.test(f.name) && /revision|solved|final|mock|exam|paper|sheet/i.test(f.name)) out.push({ f: f, s: s, sec: sec, cat: true });
    }); }); });
    return out;
  }
  function finPad3(n) { return ("00" + n).slice(-3); }
  /* what is inside the row, shown under it: the pages it has, its size, and the way in */
  function finInside(f) {
    if (!f) return "";
    var facts = [];
    if (f.pages) facts.push(f.pages + (f.pages === 1 ? " page" : " pages"));
    if (f.size) facts.push(fmtSize(f.size));
    facts.push((f.video || f.kind === "video") ? "plays on this site" : "served from this site");
    var pgs = "";
    if (f.pages) {
      for (var i = 1; i <= Math.min(4, f.pages); i++) {
        pgs += '<img class="fx-pg" src="./pages/' + encodeURIComponent(f.id) + "/page-" + finPad3(i) + ".jpg" + BUILDQ +
          '" alt="" loading="lazy" onerror="this.remove()">';
      }
    }
    return '<div class="fx">' + (pgs ? '<div class="fx-pgs">' + pgs + "</div>" : "") +
      '<div class="fx-facts">' + facts.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" +
      '<a class="fx-open" href="#/f/' + esc(f.id) + '">Open it \u203a</a></div>';
  }
  function finRowShell(f, href, title, badge) {
    return '<div class="fs-item"><div class="fs-line">' +
      '<a class="fs-row" href="' + esc(href) + '"><span class="fs-t">' + esc(title) + '</span><span class="fs-b">' + esc(badge) + "</span></a>" +
      '<button type="button" class="fs-x" aria-expanded="false" aria-label="Show what is inside this row"><span aria-hidden="true">\u203a</span></button>' +
      "</div>" + finInside(f) + "</div>";
  }
  function finBadge(f, fallback) {
    var e = f && f.ext ? String(f.ext).toUpperCase() : "";
    if (e) return e;
    return fallback || "FILE";
  }
  function finRowLink(it) {
    var id = it.id, title = shownName(it);
    var rec = fileById(id);
    return finRowShell(rec ? rec.f : it, "#/f/" + encodeURIComponent(id), title, finBadge(rec ? rec.f : it, it.label ? "PDF" : "MP4"));
  }
  function finRowCat(it) {
    return finRowShell(it.f, "#/f/" + encodeURIComponent(it.f.id), shownName(it.f), finBadge(it.f, "MP4"));
  }
  function wireFinalsInside() {
    Array.prototype.forEach.call(app.querySelectorAll(".fs-x"), function (b) {
      b.addEventListener("click", function () {
        var item = b.closest(".fs-item");
        if (!item) return;
        var open = item.classList.toggle("open");
        b.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }
  function finGroup(title, rows, n) {
    if (!rows.length) return '<div class="fs-group"><h4>' + title + ' <span>0</span></h4><p class="fs-none">None in the library yet.</p></div>';
    return '<div class="fs-group"><h4>' + title + ' <span>' + n + "</span></h4>" + rows.join("") + "</div>";
  }
  function fsSquare(id, n, label) {
    return '<button type="button" class="fs-sq" data-open="' + id + '"><b>' + n + "</b><span>" + label + "</span></button>";
  }
  function fsDetails(id, label, rows) {
    var body = rows.length ? rows.join("") : '<p class="fs-none">None in the library yet.</p>';
    return '<details class="fs-det" id="' + id + '"><summary>' + label + " <span>" + rows.length + "</span></summary>" + body + "</details>";
  }
  function finalsSetsBlock() {
    if (!FIN || !FIN.subjects) return "";
    var totals = { papers: 0, solutions: 0, videos: 0 };
    var dates = "";
    FIN.subjects.forEach(function (s) {
      var papers = s.items.filter(function (i) { return i.kind === "models" || i.kind === "papers" || i.kind === "practice"; });
      var sols = s.items.filter(function (i) { return i.kind === "solutions"; });
      var vids = s.items.filter(function (i) { return i.kind === "videos"; });
      totals.papers += papers.length; totals.solutions += sols.length; totals.videos += vids.length + finCatVideos(s.id).length;
      var ex = finExamOf(s.id);
      dates += '<li><b>' + esc(s.name) + '</b><span>' + (ex ? esc(ex.day_label) + " \u00b7 " + esc(ex.time_label) : "date not on the timetable") + "</span></li>";
    });
    var html = '<h2 class="fs-h2">Finals</h2>';
    html += '<ul class="fs-dates">' + dates + "</ul>";
    html += '<div class="rc-list">' +
      fsSquareLink("#/finals/papers", totals.papers, "Papers", "file") +
      fsSquareLink("#/finals/solutions", totals.solutions, "Answers", "check") +
      fsSquareLink("#/finals/videos", totals.videos, "Videos", "play") +
      "</div>";
    html += '<p class="fs-note">Every paper, every solution and every video, subject by subject inside each one.</p>';
    return html;
  }
  function fsSquareLink(href, n, label, icon) {
    return '<a class="rc" href="' + href + '">' +
      (ICON[icon] || ICON.file) +
      '<span class="rc-lbl" dir="auto">' + label + "</span>" +
      '<span class="rc-n">' + n + "</span>" +
      '<span class="rc-chev" aria-hidden="true">\u203a</span></a>';
  }
  function finKindGroups(s, kind) {
    var out = [];
    function rowsOf(kinds) { return s.items.filter(function (i) { return kinds.indexOf(i.kind) >= 0; }).map(finRowLink); }
    if (kind === "papers") {
      var mods = FIN_MODELS[s.id] || [];
      if (mods.length) out.push(finGroup("Model papers", ['<ul class="fin-list">' + mods.map(finModelRow).join("") + "</ul>"], mods.length));
      out.push(finGroup("Mock exams", rowsOf(["models", "papers"]), rowsOf(["models", "papers"]).length));
      out.push(finGroup("Practice and revision sheets", rowsOf(["practice"]), rowsOf(["practice"]).length));
    } else if (kind === "solutions") {
      out.push(finGroup("Answers", rowsOf(["solutions"]), rowsOf(["solutions"]).length));
    } else {
      var inDrive = rowsOf(["videos"]);
      var here = finCatVideos(s.id).map(finRowCat);
      out.push(finGroup("Played on this site", here, here.length));
      out.push(finGroup("In the library", inDrive, inDrive.length));
    }
    return out.filter(function (g) { return g.indexOf("fs-none") < 0; });
  }
  function viewFinalsSet(kind) {
    var label = kind === "papers" ? "Papers" : kind === "solutions" ? "Answers" : kind === "videos" ? "Videos" : "";
    if (!label) { viewNotFound(); return; }
    var html = crumbs([{ label: "Home", href: "#/" }, { label: "Finals", href: "#/finals" }, { label: label }]);
    html += '<p class="eyebrow">Finals \u00b7 ' + esc(label) + "</p>";
    html += "<h1>" + esc(label) + "</h1>";
    var tabs = '<nav class="fs-switch">' +
      '<a href="#/finals/papers"' + (kind === "papers" ? ' aria-current="page"' : "") + ">Papers</a>" +
      '<a href="#/finals/solutions"' + (kind === "solutions" ? ' aria-current="page"' : "") + ">Answers</a>" +
      '<a href="#/finals/videos"' + (kind === "videos" ? ' aria-current="page"' : "") + ">Videos</a></nav>";
    html += tabs;
    var any = 0;
    FIN.subjects.forEach(function (s) {
      var rows = [];
      if (kind === "papers") rows = s.items.filter(function (i) { return i.kind === "models" || i.kind === "papers" || i.kind === "practice"; }).map(finRowLink);
      else if (kind === "solutions") rows = s.items.filter(function (i) { return i.kind === "solutions"; }).map(finRowLink);
      else rows = s.items.filter(function (i) { return i.kind === "videos"; }).map(finRowLink).concat(finCatVideos(s.id).map(finRowCat));
      if (!rows.length) return;
      any++;
      var ex = finExamOf(s.id);
      var groups = finKindGroups(s, kind);
      var extraCount = (kind === "papers" && FIN_MODELS[s.id]) ? FIN_MODELS[s.id].length : 0;
      html += '<section class="fs-subj"><header><b>' + esc(s.name) + '</b><span>' + (ex ? esc(ex.day_label) + " \u00b7 " : "") + (rows.length + extraCount) + " " + esc(label.toLowerCase()) + "</span></header>";
      html += groups.length > 1 ? groups.join("") : rows.join("");
      html += "</section>";
    });
    if (!any) html += '<p class="fs-none">Nothing in the library for this yet.</p>';
    html += foot();
    app.innerHTML = html;
    wireFinalsInside();
  }


  /* ---------- the dashboard ---------- */
  function dashExamCard() {
    var ex = nextExam();
    if (!ex || !ex.date) return "";
    var d = daysUntil(ex.date);
    var days = (d === null || d < 0) ? "" : d === 0 ? "Today" : d === 1 ? "1 day left" : d + " days left";
    var fin = null;
    if (FIN && FIN.subjects) FIN.subjects.forEach(function (x) { if (x.id === ex.id) fin = x; });
    var revision = null;
    if (fin) {
      for (var i = 0; i < fin.items.length; i++) {
        if (fin.items[i].kind === "solutions") { revision = fin.items[i]; break; }
      }
      if (!revision) for (var j = 0; j < fin.items.length; j++) {
        if (fin.items[j].kind === "models") { revision = fin.items[j]; break; }
      }
    }
    var subj = SUBJ[ex.id];
    return '<section class="dash-sec"><h2 class="dash-h">Next exam</h2>' +
      '<div class="ecard">' +
      '<div class="ecard-top"><span class="ecard-when">' + esc(ex.day_label) + " \u00b7 " + esc(ex.time_label) + "</span>" +
      (days ? '<span class="ecard-days">' + esc(days) + "</span>" : "") + "</div>" +
      '<h3 class="ecard-course">' + esc(ex.course) + "</h3>" +
      '<div class="ecard-acts">' +
      (subj ? '<a class="btn primary" href="#/s/' + esc(subj.id) + '">Open course</a>' : "") +
      (revision ? '<a class="btn" href="#/f/' + esc(revision.id) + '">Open revision</a>'
                : '<a class="btn" href="#/exams">Open revision</a>') +
      "</div></div></section>";
  }
  function dashToday() {
    var today = todayISO(), rows = [];
    if (PLAN && PLAN.sittings) {
      PLAN.sittings.forEach(function (r) { if (r.d === today) rows.push(r); });
    }
    var body = rows.length
      ? rows.slice(0, 4).map(function (r) {
          var inner = '<span class="row-time">' + esc(r.t || "") + "</span>" +
            '<span class="row-main"><b>' + esc(r.k || "Study") + '</b><span>' + esc(r.s || "") + "</span></span>";
          return r.id && fileById(r.id)
            ? '<a class="dash-row" href="#/f/' + esc(r.id) + '">' + inner + "</a>"
            : '<div class="dash-row">' + inner + "</div>";
        }).join("")
      : '<p class="dash-empty">Nothing on the timetable for today.</p>';
    return '<section class="dash-sec"><h2 class="dash-h">Today</h2>' + body + "</section>";
  }
  function dashContinue() {
    var hit = lastOpened();
    var why = "Continue studying";
    if (!hit) {
      var next = planSitting();
      if (next && next.row && next.row.id) hit = fileById(next.row.id);
      if (hit) why = "Next on your timetable";
    }
    if (!hit) return "";
    var thumb = hit.f.thumb
      ? '<img class="cont-thumb" src="./' + esc(hit.f.thumb) + BUILDQ + '" alt="" loading="lazy" decoding="async">'
      : "";
    return '<section class="dash-sec"><h2 class="dash-h">' + esc(why) + "</h2>" +
      '<a class="cont-card" href="#/f/' + esc(hit.f.id) + '">' + thumb +
      '<span class="cont-main"><b>' + esc(shownName(hit.f)) + "</b>" +
      "<span>" + esc(hit.s.name) + (hit.sec.title ? " \u203a " + esc(hit.sec.title) : "") + "</span></span>" +
      '<span class="cont-go">Open</span></a></section>';
  }
  function dashCourses() {
    var rows = CAT.subjects.map(function (s) {
      return '<a class="dash-row" href="#/s/' + esc(s.id) + '">' +
        '<span class="row-main"><b>' + esc(s.name) + "</b><span>" + esc(s.full) + "</span></span>" +
        '<span class="row-count">' + courseTotal(s) + "</span>" +
        '<span class="row-go" aria-hidden="true">\u203a</span></a>';
    }).join("");
    return '<section class="dash-sec"><div class="dash-head"><h2 class="dash-h">Your courses</h2>' +
      '<a class="dash-more" href="#/courses">All seven</a></div>' +
      '<div class="course-grid">' + rows + "</div></section>";
  }
  function dashQuick() {
    function row(href, label, sub) {
      return '<a class="dash-row" href="' + href + '">' +
        '<span class="row-main"><b>' + esc(label) + "</b><span>" + esc(sub) + "</span></span>" +
        '<span class="row-go" aria-hidden="true">\u203a</span></a>';
    }
    return '<section class="dash-sec"><h2 class="dash-h">Quick access</h2><div class="quick-grid">' +
      row("#/finals/papers", "Papers", "Every mock and past paper, all seven courses") +
      row("#/finals/solutions", "Answers", "Every worked answer and key") +
      row("#/finals/videos", "Videos", "Every recording that belongs to revision") +
      row("#/exams", "Exam timetable", "The seven sittings in order") +
      row("#/library", "Library", "What you opened last") +
      "</div></section>";
  }
  function viewHome() {
    var total = CAT.subjects.reduce(function (n, s) { return n + courseTotal(s); }, 0);
    var html = '<div class="dash">';
    html += dashExamCard();
    html += dashToday();
    html += dashContinue();
    html += dashCourses();
    html += searchBox("q-home", "Search every course and file", active.q);
    html += '<div id="home-search-res"></div>';
    html += dashQuick();
    html += "</div>";
    html += foot();
    app.innerHTML = html;
    wireSearch("q-home", "home");
  }


  /* ---------- the one course template ---------- */
  var CANON = [
    { id: "map", name: "Course Map", test: /course map|mind map/i },
    { id: "found", name: "Foundations", test: /foundations/i },
    { id: "lect", name: "Lectures", test: /lecture/i },
    { id: "solved", name: "Solved Sheets", test: /solved/i },
    { id: "bank", name: "Question Bank", test: /question bank|question set|bank|quiz/i },
    { id: "rev", name: "Revision", test: /revision|formula|keywords|mock/i },
    { id: "extras", name: "Extras", test: /./ }
  ];
  function courseFiles(s) {
    var out = [];
    s.sections.forEach(function (sec) {
      sec.groups.forEach(function (g) {
        g.files.forEach(function (f) { out.push({ f: f, sec: sec, g: g }); });
      });
    });
    (s.extras || []).forEach(function (x) {
      (x.groups || []).forEach(function (g) {
        g.files.forEach(function (f) { out.push({ f: f, sec: { title: x.name }, g: g }); });
      });
    });
    (s.files_at_root || []).forEach(function (f) { out.push({ f: f, sec: { title: "Course files" }, g: { name: "" } }); });
    return out;
  }
  var CANON_TEST = [
    [/course map|mind map/i, "map"],
    [/foundations/i, "found"],
    [/quick revision|formula and keywords|keywords/i, "rev"],
    [/question bank|question set|\bquiz\b|\bbank\b/i, "bank"],
    [/solved/i, "solved"],
    [/lecture/i, "lect"],
    [/revision|\bmock\b/i, "rev"]
  ];
  function courseTotal(sub) {
    var seen = Object.create(null), n = 0;
    courseFiles(sub).forEach(function (it) { if (!seen[it.f.id]) { seen[it.f.id] = 1; n++; } });
    return n;
  }
  function canonOf(it) {
    var name = it.f.name || "";
    for (var i = 0; i < CANON_TEST.length; i++) if (CANON_TEST[i][0].test(name)) return CANON_TEST[i][1];
    return "extras";
  }
  function resRow(it) {
    var f = it.f;
    var isVid = !!(f.video || (f.kind === "video" && !/\.pdf$/i.test(f.name)));
    var num = sheetNumber(f.name);
    var dur = f.dur || f.duration || "";
    var lesson = (String(f.name).match(/\bLesson\s*(\d{1,2})\b/i) || [])[1] ||
      (String(f.name).match(/^[^-]{2,40}?\s-\s(\d{1,2})\s-/) || [])[1] || "";
    var meta = [num ? "Sheet " + num : (lesson ? "Lesson " + lesson : ""), dur, fmtSize(f.size)].filter(Boolean).join(" \u00b7 ");
    var thumb = f.thumb
      ? '<span class="res-thumb"><img class="res-th" src="./' + esc(f.thumb) + BUILDQ + '" alt="" loading="lazy" decoding="async"></span>'
      : "";
    var pv = f.thumb ? ' data-thumb="' + esc(f.thumb) + '" data-cap="' + esc(shownName(f) + (num ? " \u00b7 Sheet " + num : "")) + '"' : "";
    var tab = num ? "S" + num : isVid ? "VID" : /map/i.test(f.name) ? "MAP" :
      /\.(png|jpe?g|webp|gif)$/i.test(f.name) ? "IMG" : /\.html?$/i.test(f.name) ? "DECK" : "";
    return '<a class="res-row" href="#/f/' + esc(f.id) + '"' + pv + ">" + thumb + (tab ? '<span class="res-tab" aria-hidden="true">' + esc(tab) + "</span>" : "") +
      '<span class="res-main"><b>' + esc(shownName(f)) + "</b><span>" + esc(meta) + "</span></span>" +
      '<span class="res-go" aria-hidden="true">\u203a</span></a>';
  }

  /* ---------- craft: reveal on entry, the countdown in the header ---------- */
  var revealIO = null;
  function wireReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    }
    var els = app.querySelectorAll(".wsec, .dash-sec, .ecard, .cont-card");
    for (var i = 0; i < els.length; i++) {
      els[i].classList.add("reveal");
      revealIO.observe(els[i]);
    }
  }
  function paintBarCount() {
    var el = document.getElementById("bar-count");
    if (!el) return;
    var ex = nextExam();
    if (!ex || !ex.date) { el.textContent = ""; return; }
    var d = daysUntil(ex.date);
    var txt = (d === null || d < 0 ? "\u2014" : d) + "|" + ex.course;
    el.innerHTML = '<b>' + (d === null || d < 0 ? "\u2014" : d) + "</b> " +
      (d === 1 ? "day" : "days") + ' <span class="bar-count-sub">' + esc(ex.course) + "</span>";
    el.setAttribute("data-txt", txt);
  }
  /* ---- the countdown: 60 s, minute-aligned, recomputed from the clock ---- */
  var cdTimer = null;

  /* one wording, shared by the card and the bar */
  function daysLabel(d) {
    if (d === null || d < 0) return "";
    return d === 0 ? "Today" : d === 1 ? "1 day left" : d + " days left";
  }

  function syncCountdown() {
    var ex = nextExam();
    if (!ex || !ex.date) return;
    var d = daysUntil(ex.date);
    var barEl = document.querySelector(".bar-count b");
    var cardEl = document.querySelector(".ecard-days");
    if (barEl) pulseText(barEl, String(d === null || d < 0 ? "\u2014" : d));
    if (cardEl) pulseText(cardEl, daysLabel(d));
  }

  function scheduleCountdown() {
    if (cdTimer) clearTimeout(cdTimer);
    syncCountdown();
    var msToNextMin = 60000 - (Date.now() % 60000) + 50;
    cdTimer = setTimeout(scheduleCountdown, msToNextMin);
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) scheduleCountdown();
  });
  window.addEventListener("pageshow", scheduleCountdown);
  window.addEventListener("focus", scheduleCountdown);

  function cleanSectionTitle(t) {
    return String(t || "").replace(/^\s*\d+\s*[-.\u2013]\s*/, "").replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, " ").replace(/\s+/g, " ").trim();
  }
  function sheetNumber(name) {
    var base = String(name || "");
    var m = base.match(/\bSheet\s*\(?(\d{1,2})\)?/i) ||
      base.match(/\bLesson\s*(\d{1,2})\b/i) ||
      base.match(/^[^-]{2,40}?\s-\s(\d{1,2})\s-/) ||
      base.match(/^\s*(\d{1,2})\s*[-.]/);
    if (!m) return "";
    var n = parseInt(m[1], 10);
    return n < 10 ? "0" + n : String(n);
  }
  /* Lecture order: a course that carries lecture keys is read lecture first,
     then everything belonging to that lecture: the explanation, then sheets,
     then solutions, then the recording. The key on each file says which
     lecture it belongs to; the rank below decides the order inside it. */
  function lectureRank(f) {
    if (typeof f.lrank === "number") return f.lrank;
    var n = f.name || "";
    if (f.kind === "video") return 4;
    if (/\b(solution|answers?|solved|model answer|worked)\b/i.test(n)) return 3;
    if (/\b(sheet|quiz|practice|problems?|exercises?)\b/i.test(n)) return 2;
    if (/\b(explanation|lecture|lesson|notes?|slides?|introduction|summary)\b/i.test(n)) return 1;
    return 5;
  }
  function lectureBlocks(s) {
    var order = (s.lectures || []).map(function (l) { return l.k; });
    var titles = Object.create(null);
    (s.lectures || []).forEach(function (l) { titles[l.k] = l.title; });
    var buckets = Object.create(null);
    order.forEach(function (k) { buckets[k] = []; });
    function put(f, g, sec) {
      var k = f.lec === undefined ? "course" : f.lec;
      if (!buckets[k]) { buckets[k] = []; titles[k] = titles[k] || "More files"; order.push(k); }
      buckets[k].push({ f: f, g: g, sec: sec });
    }
    s.sections.forEach(function (sec) { sec.groups.forEach(function (g) { g.files.forEach(function (f) { put(f, g, sec); }); }); });
    (s.extras || []).forEach(function (x) { (x.groups || []).forEach(function (g) { g.files.forEach(function (f) { put(f, g, { title: x.name }); }); }); });
    (s.files_at_root || []).forEach(function (f) { put(f, { name: "" }, { title: "Course files" }); });
    return order.map(function (k) {
      var items = buckets[k].slice().sort(function (a, b) {
        var ra = lectureRank(a.f), rb = lectureRank(b.f);
        if (ra !== rb) return ra - rb;
        return a.f.name.localeCompare(b.f.name, undefined, { numeric: true });
      });
      return { title: titles[k] || "More files", items: items };
    });
  }
  function viewWorkspace(s) {
    var seen = Object.create(null);
    function uniq(list) {
      return list.filter(function (it) { if (seen[it.f.id]) return false; seen[it.f.id] = 1; return true; });
    }
    var blocks = [];
    if (s.lectures && s.lectures.length) {
      blocks = lectureBlocks(s).map(function (b) { return { title: b.title, items: uniq(b.items) }; });
    } else {
    s.sections.forEach(function (sec) {
      var items = [];
      sec.groups.forEach(function (g) { g.files.forEach(function (f) { items.push({ f: f, g: g, sec: sec }); }); });
      blocks.push({ title: cleanSectionTitle(sec.title) || "Files", items: uniq(items) });
    });
    }
    (s.extras || []).forEach(function (x) {
      var items = [];
      (x.groups || []).forEach(function (g) { g.files.forEach(function (f) { items.push({ f: f, g: g, sec: { title: x.name } }); }); });
      blocks.push({ title: cleanSectionTitle(x.name) || "Recordings", items: uniq(items) });
    });
    if (s.files_at_root && s.files_at_root.length) {
      blocks.push({ title: "Files in this folder", items: uniq(s.files_at_root.map(function (f) { return { f: f, g: { name: "" }, sec: { title: "Files in this folder" } }; })) });
    }
    blocks = blocks.filter(function (b) { return b.items.length; });
    var total = courseTotal(s);
    var ex = finExamOf(s.id);
    var quick = null;
    for (var i = 0; i < blocks.length && !quick; i++) {
      for (var j = 0; j < blocks[i].items.length; j++) if (/quick revision/i.test(blocks[i].items[j].f.name)) { quick = blocks[i].items[j].f; break; }
    }
    var allItems = [];
    blocks.forEach(function (b) { allItems = allItems.concat(b.items); });
    var HERO = [/mind map/i, /course map/i, /quick revision/i, /foundations/i];
    var hero = null;
    HERO.forEach(function (re) {
      if (hero) return;
      for (var hi = 0; hi < allItems.length; hi++) if (re.test(allItems[hi].f.name) && allItems[hi].f.thumb) { hero = allItems[hi].f; return; }
    });
    if (!hero) { for (var hj = 0; hj < allItems.length; hj++) if (allItems[hj].f.thumb) { hero = allItems[hj].f; break; } }
    var html = '<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><span class="sep">\u203a</span>' +
      '<a href="#/courses">Courses</a><span class="sep">\u203a</span><span class="here">' + esc(s.name) + "</span></nav>";
    html += '<section class="course-hero">' +
      '<div class="ch-text"><h1 class="course-band-h">' + esc(s.name) + "</h1>" +
      '<p class="course-band-meta">' + (ex ? esc(ex.day_label) + " \u00b7 " + esc(ex.time_label) + " \u00b7 " : "") + total + " files</p>" +
      (quick ? '<a class="btn primary course-band-act" href="#/f/' + esc(quick.id) + '">Quick Revision</a>' : "") +
      "</div>" +
      (hero ? '<div class="ch-paper"><img src="./' + esc(hero.thumb) + BUILDQ + '" alt="" decoding="async" onerror="this.parentNode.remove()"></div>' : "") +
      "</section>";
    html += '<p class="course-band-link"><a href="#/finals/papers">Papers and answers \u203a</a></p>';
    html += searchBox("q-sub", "Search in " + s.name, active.q);
    html += '<div id="subject-search-res"></div><div id="subject-rest">';
    blocks.forEach(function (b) {
      var first = null;
      for (var fi = 0; fi < b.items.length && !first; fi++) if (b.items[fi].f.thumb) first = b.items[fi].f;
      html += '<section class="wsec">';
      html += '<header class="wsec-head"><div class="wsec-label">' +
        '<span class="wsec-kicker">' + esc(b.title) + "</span>" +
        '<span class="wsec-n">' + b.items.length + (b.items.length === 1 ? " file" : " files") + "</span></div></header>";
      html += '<div class="res-grid">' + b.items.map(resRow).join("") + "</div>";
      if (first) {
        var fnum = sheetNumber(first.name);
        html += '<figure class="sec-prev"><img src="./' + esc(first.thumb) + BUILDQ + '" alt="" loading="lazy" decoding="async">' +
          '<figcaption class="sec-prev-cap">' + esc(shownName(first) + (fnum ? " \u00b7 Sheet " + fnum : "")) + "</figcaption></figure>";
      }
      html += "</section>";
    });
    html += "</div>";
    html += foot();
    app.innerHTML = html;
    wireSectionPreview();
    wireSearch("q-sub", "subject", s);
  }

  /* ---- text motion helpers ---- */
  function pulseText(el, nextText) {
    if (!el || el.textContent === nextText) return;
    el.textContent = nextText;
    el.classList.remove("is-tick");
    void el.offsetWidth;
    el.classList.add("is-tick");
  }

  function swapPrevCap(capEl, nextText) {
    if (!capEl || capEl.textContent === nextText) return;
    capEl.textContent = nextText;
    capEl.classList.remove("is-swap");
    void capEl.offsetWidth;
    capEl.classList.add("is-swap");
  }

  /* the desk: the sheet beside the list shows whatever row you are on */
  function wireSectionPreview() {
    var secs = app.querySelectorAll(".wsec");
    Array.prototype.forEach.call(secs, function (sec) {
      var fig = sec.querySelector(".sec-prev");
      if (!fig) return;
      var img = fig.querySelector("img");
      var cap = fig.querySelector(".sec-prev-cap");
      if (!img) return;
      var homeSrc = img.getAttribute("src");
      var homeCap = cap ? cap.textContent : "";
      function show(row) {
        var src = row ? row.getAttribute("data-thumb") : "";
        var next = src ? "./" + src + BUILDQ : homeSrc;
        if (img.getAttribute("src") !== next) {
          img.style.opacity = "0";
          setTimeout(function () { img.setAttribute("src", next); img.style.opacity = "1"; }, 90);
        }
        if (cap) swapPrevCap(cap, (row && row.getAttribute("data-cap")) || homeCap);
        fig.classList.toggle("is-live", !!row);
      }
      function rowOf(t) { return t && t.closest ? t.closest(".res-row") : null; }
      sec.addEventListener("pointerover", function (e) { var r = rowOf(e.target); if (r && sec.contains(r)) show(r); });
      sec.addEventListener("pointerout", function (e) { if (!e.relatedTarget || !sec.contains(e.relatedTarget)) show(null); });
      sec.addEventListener("focusin", function (e) { var r = rowOf(e.target); if (r) show(r); });
      sec.addEventListener("focusout", function () { show(null); });
    });
  }


  /* ---------- Quizzes: his own question bank, played in the site ---------- */
  var QUIZ = { bank: null, sub: null, n: 10, list: [], i: 0, score: 0, misses: [], timer: null, left: 0, locked: false, done: false };

  /* The right answer sat first in 364 of 475 questions, which let him score
     without reading. Options are shuffled once, from a seed taken from the
     question's own id, so the order is the same on every visit and device and
     never moves under him mid-question. A second pass keeps the right answer
     from landing in the same position three questions running. */
  function quizSeed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  function quizPermute(q, salt) {
    var o = q.o, w = q.w || [], n = o.length, a = q.a;
    var idx = [], i;
    for (i = 0; i < n; i++) idx.push(i);
    var rnd = ((quizSeed(String(q.i || q.q || "")) + salt * 2654435761) >>> 0) || 1;
    for (i = n - 1; i > 0; i--) {
      rnd = (rnd * 1664525 + 1013904223) >>> 0;
      var j = rnd % (i + 1);
      var t = idx[i]; idx[i] = idx[j]; idx[j] = t;
    }
    if (salt) { var k = salt % n; idx = idx.slice(k).concat(idx.slice(0, k)); }
    return {
      o: idx.map(function (i2) { return o[i2]; }),
      w: idx.map(function (i2) { return w[i2] || ""; }),
      a: idx.indexOf(a)
    };
  }
  function shuffleBank(j) {
    var bySub = Object.create(null);
    (j.questions || []).forEach(function (q) {
      if (!q.o || q.o.length < 2 || quizArabic(q)) return;
      (bySub[q.s] = bySub[q.s] || []).push(q);
    });
    Object.keys(bySub).forEach(function (s) {
      var list = bySub[s].slice().sort(function (a, b) {
        return ((a.d || 1) - (b.d || 1)) || String(a.i).localeCompare(String(b.i));
      });
      var posRun = null, run = 0;
      list.forEach(function (q) {
        var salt = 0, p = quizPermute(q, 0);
        while (posRun === p.a && run >= 2 && salt < 8) { salt++; p = quizPermute(q, salt); }
        if (posRun === p.a && run >= 2) {
          /* no seed broke the run: move the right answer one place on */
          var n2 = p.o.length, to = (p.a + 1) % n2, t2 = p.o[p.a];
          p.o[p.a] = p.o[to]; p.o[to] = t2;
          var w2 = p.w[p.a]; p.w[p.a] = p.w[to]; p.w[to] = w2;
          p.a = to;
        }
        if (posRun === p.a) run++; else { posRun = p.a; run = 1; }
        q.o = p.o; q.w = p.w; q.a = p.a;
      });
    });
    return j;
  }
  function quizBank() {
    if (QUIZ.bank) return Promise.resolve(QUIZ.bank);
    return fetch("./games/questions." + BUILD + ".json", { cache: "force-cache" })
      .then(function (r) { if (!r.ok) throw new Error("no bank"); return r.json(); })
      .then(function (j) { QUIZ.bank = shuffleBank(j); return QUIZ.bank; });
  }
  /* The question block plays in English. 117 of his 475 questions carry an
     Arabic stem (all 72 of Drawing's) or Arabic options and stay out of the
     play pool. An Arabic question that does reach the stage renders right to
     left, so turning a course on later needs no new rendering work. */
  function quizArabic(q) {
    var AR = /[\u0600-\u06ff]/;
    if (AR.test(q.q || "")) return true;
    for (var i = 0; i < (q.o || []).length; i++) if (AR.test(q.o[i] || "")) return true;
    return false;
  }
  function quizOf(j, sub) {
    return (j.questions || []).filter(function (q) { return q.s === sub && !quizArabic(q); });
  }
  function quizShuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[k]; a[k] = t; }
    return a;
  }
  function quizPick(sub, n) {
    var pool = quizOf(QUIZ.bank, sub).slice();
    /* difficulty rises: easiest first, then the harder ones */
    pool.sort(function (a, b) { return (a.d || 1) - (b.d || 1); });
    var easy = pool.filter(function (q) { return (q.d || 1) === 1; });
    var mid = pool.filter(function (q) { return (q.d || 1) === 2; });
    var hard = pool.filter(function (q) { return (q.d || 1) >= 3; });
    var out = quizShuffle(easy).concat(quizShuffle(mid)).concat(quizShuffle(hard)).slice(0, n);
    return out;
  }
  function quizCounts(j) {
    var c = {};
    (j.subjects || []).forEach(function (s) { c[s.id] = quizOf(j, s.id).length; });
    return c;
  }
  function viewQuizzes() {
    var html = '<p class="eyebrow">Quizzes</p>';
    if (!QUIZ.bank) {
      html += '<h1 class="page-h">Quizzes</h1><p class="page-sub">Opening his question bank…</p>' + foot();
      app.innerHTML = html;
      quizBank().then(function () { viewQuizzes(); }).catch(function () {
        app.innerHTML = '<p class="eyebrow">Quizzes</p><h1 class="page-h">Quizzes</h1>' +
          '<p class="page-sub">The question bank could not be opened. Nothing else on the site is affected.</p>' + foot();
      });
      return;
    }
    var counts = quizCounts(QUIZ.bank);

    if (QUIZ.sub && !QUIZ.list.length && !QUIZ.done) {
      /* how many questions */
      var total = counts[QUIZ.sub] || 0;
      html += '<h1 class="page-h">' + esc(SUBJ[QUIZ.sub] ? SUBJ[QUIZ.sub].name : QUIZ.sub) + "</h1>" +
        '<p class="page-sub">' + total + ' questions in his own bank for this course. How many do you want?</p>' +
        '<div class="quiz-counts">' +
        [5, 10, 20, total].filter(function (n, i, a) { return n > 0 && n <= total && a.indexOf(n) === i; }).map(function (n) {
          return '<button type="button" class="quiz-n' + (QUIZ.n === n ? " on" : "") + '" data-qn="' + n + '">' + n + "</button>";
        }).join("") + "</div>" +
        '<div class="quiz-acts"><button type="button" class="btn primary" data-qstart="1">Start</button>' +
        '<button type="button" class="btn" data-qback="1">Another course</button></div>' + foot();
      app.innerHTML = html;
      quizWirePicker();
      return;
    }

    if (QUIZ.list.length && !QUIZ.done) {
      /* playing: the frame is built once, the card inside it is what changes */
      html += '<div class="quiz-top"><span class="quiz-step" id="quiz-step"></span>' +
        '<span class="quiz-score" id="quiz-score"></span></div>' +
        '<div class="quiz-bar"><span id="quiz-fill" style="width:0%"></span></div>' +
        '<div class="quiz-card" id="quiz-stage"></div>' +
        '<p class="quiz-src" id="quiz-src"></p>' + foot();
      app.innerHTML = html;
      quizWirePlay();
      quizShow();
      return;
    }

    if (QUIZ.done) {
      /* results */
      var pc = Math.round((QUIZ.score / QUIZ.list.length) * 100);
      html += '<h1 class="page-h">' + QUIZ.score + " of " + QUIZ.list.length + "</h1>" +
        '<p class="page-sub">' + pc + "% right. " + (QUIZ.misses.length ? "The ones to look at again are below, each with the sheet it came from." : "Nothing missed.") + "</p>";
      if (QUIZ.misses.length) {
        html += '<div class="quiz-miss">' + QUIZ.misses.map(function (m) {
          return '<div class="quiz-miss-row"><b>' + esc(m.q) + "</b><span>" + esc(m.answer) + "</span><i>" + esc(m.src || "") + "</i></div>";
        }).join("") + "</div>";
      }
      html += '<div class="quiz-acts"><button type="button" class="btn primary" data-qagain="1">Play again</button>' +
        '<button type="button" class="btn" data-qback="1">Another course</button></div>' + foot();
      app.innerHTML = html;
      quizWirePicker();
      var ag = app.querySelector("[data-qagain]");
      if (ag) ag.addEventListener("click", function () {
        QUIZ.list = quizPick(QUIZ.sub, QUIZ.n);
        QUIZ.i = 0; QUIZ.score = 0; QUIZ.misses = []; QUIZ.done = false; QUIZ.locked = false;
        viewQuizzes();
      });
      return;
    }

    /* pick a course */
    html += '<h1 class="page-h">Quizzes</h1><p class="page-sub">Pick a course. Every question comes from his own bank, with the sheet it came from under it.</p>';
    html += '<div class="quiz-grid">' + CAT.subjects.map(function (s) {
      var n = counts[s.id] || 0;
      return '<button type="button" class="quiz-sub" data-qsub="' + esc(s.id) + '"' + (n ? "" : " disabled") + ">" +
        '<span class="qs-name">' + esc(s.name) + "</span>" +
        '<span class="qs-n">' + n + (n === 1 ? " question" : " questions") + "</span></button>";
    }).join("") + "</div>" + foot();
    app.innerHTML = html;
    Array.prototype.forEach.call(app.querySelectorAll("[data-qsub]"), function (b) {
      b.addEventListener("click", function () {
        QUIZ.sub = b.getAttribute("data-qsub"); QUIZ.list = []; QUIZ.done = false; QUIZ.n = 10; viewQuizzes();
      });
    });
  }
  function quizWirePicker() {
    var st = app.querySelector("[data-qstart]");
    if (st) st.addEventListener("click", function () {
      QUIZ.list = quizPick(QUIZ.sub, QUIZ.n);
      if (!QUIZ.list.length) return;
      QUIZ.i = 0; QUIZ.score = 0; QUIZ.misses = []; QUIZ.done = false; QUIZ.locked = false;
      viewQuizzes();
    });
    Array.prototype.forEach.call(app.querySelectorAll("[data-qn]"), function (b) {
      b.addEventListener("click", function () { QUIZ.n = Number(b.getAttribute("data-qn")); viewQuizzes(); });
    });
    Array.prototype.forEach.call(app.querySelectorAll("[data-qback]"), function (b) {
      b.addEventListener("click", function () { QUIZ.sub = null; QUIZ.list = []; QUIZ.done = false; viewQuizzes(); });
    });
  }

  /* one question at a time, drawn into the same frame so the page never jumps */
  function quizShow() {
    var q = QUIZ.list[QUIZ.i];
    if (!q) return;
    var step = document.getElementById("quiz-step");
    var score = document.getElementById("quiz-score");
    var fill = document.getElementById("quiz-fill");
    var stage = document.getElementById("quiz-stage");
    var src = document.getElementById("quiz-src");
    if (step) step.textContent = "Question " + (QUIZ.i + 1) + " of " + QUIZ.list.length;
    if (score) score.textContent = QUIZ.score + " right";
    if (fill) fill.style.width = Math.round((QUIZ.i / QUIZ.list.length) * 100) + "%";
    if (src) src.textContent = q.src ? "From: " + q.src : "";
    if (!stage) return;
    /* true/false questions carry no options in his bank, so they get their
       own two buttons; without this they rendered with nothing to tap */
    var opts = (q.o && q.o.length) ? q.o : ["True", "False"];
    stage.innerHTML = '<p class="quiz-q" dir="' + (quizArabic(q) ? "rtl" : "auto") + '">' + esc(q.q) + "</p>" +
      '<div class="quiz-opts' + (q.o && q.o.length ? "" : " quiz-tf") + '">' + opts.map(function (o, i) {
        return '<button type="button" class="quiz-opt" dir="auto" data-qo="' + i + '">' + esc(capFirst(o)) + "</button>";
      }).join("") + "</div>" +
      '<div class="quiz-fb" id="quiz-fb" hidden></div>';
    Array.prototype.forEach.call(stage.querySelectorAll("[data-qo]"), function (b) {
      b.addEventListener("click", function () { quizAnswer(Number(b.getAttribute("data-qo"))); });
    });
  }
  function quizWirePlay() {
    /* the card binds its own options in quizShow; nothing to wire here */
  }
  function quizAnswer(pick) {
      var q = QUIZ.list[QUIZ.i];
      var fb = document.getElementById("quiz-fb");
      if (QUIZ.locked) return;
      QUIZ.locked = true;
      var right = pick === q.a;
      if (right) QUIZ.score++;
      else QUIZ.misses.push({ q: q.q, answer: q.o[q.a], src: q.src });
      Array.prototype.forEach.call(app.querySelectorAll(".quiz-opt"), function (b, i) {
        if (i === q.a) b.classList.add("right");
        else if (i === pick) b.classList.add("wrong");
        b.disabled = true;
      });
      if (fb) {
        fb.hidden = false;
        fb.className = "quiz-fb " + (right ? "good" : "bad");
        fb.innerHTML = "<b>" + (right ? "Correct" : "Wrong") + "</b><span dir=\"auto\">" +
          esc(right ? (q.r || "")
                   : ((q.r || "") + (q.w && q.w[pick] ? " " + q.w[pick] : ""))) + "</span>";
      }
      setTimeout(function () {
        QUIZ.locked = false;
        QUIZ.i++;
        if (QUIZ.i >= QUIZ.list.length) { QUIZ.done = true; viewQuizzes(); return; }
        quizShow();
      }, right ? 900 : 2100);
  }

  function viewCourses() {
    var html = '<p class="eyebrow">Courses</p><h1 class="page-h">Seven courses</h1>';
    html += '<p class="page-sub">' + CAT.subjects.reduce(function (n, s) { return n + courseTotal(s); }, 0) + " files across seven courses. Every course has the same shape.</p>";
    html += '<div class="course-grid">' + CAT.subjects.map(function (s) {
      return '<a class="dash-row" href="#/s/' + esc(s.id) + '">' +
        '<span class="row-main"><b>' + esc(s.name) + "</b><span>" + esc(s.full) + "</span></span>" +
        '<span class="row-count">' + courseTotal(s) + "</span>" +
        '<span class="row-go" aria-hidden="true">\u203a</span></a>';
    }).join("") + "</div>";
    html += foot();
    app.innerHTML = html;
  }

  function viewExams() {
    var list = examList();
    var html = '<p class="eyebrow">Exams</p><h1 class="page-h">Exams and revision</h1>';
    html += '<section class="dash-sec"><h2 class="dash-h">Across every course</h2>' +
      '<a class="dash-row" href="#/finals/papers"><span class="row-main"><b>Papers</b><span>Every mock and past paper, all seven courses</span></span><span class="row-go" aria-hidden="true">\u203a</span></a>' +
      '<a class="dash-row" href="#/finals/solutions"><span class="row-main"><b>Answers</b><span>Every worked answer and key</span></span><span class="row-go" aria-hidden="true">\u203a</span></a>' +
      '<a class="dash-row" href="#/finals/videos"><span class="row-main"><b>Videos</b><span>Every recording that belongs to revision</span></span><span class="row-go" aria-hidden="true">\u203a</span></a>' +
      "</section>";
    html += '<section class="dash-sec"><h2 class="dash-h">Fall 2026 sittings</h2>' +
      list.map(function (e) {
        var subj = SUBJ[e.id];
        var inner = '<span class="row-main"><b>' + esc(e.course) + "</b><span>" +
          (e.date ? esc(e.day_label) + " \u00b7 " + esc(e.time_label) : "date not published yet") + "</span></span>";
        return subj ? '<a class="dash-row" href="#/s/' + esc(subj.id) + '">' + inner + '<span class="row-go" aria-hidden="true">\u203a</span></a>'
                    : '<div class="dash-row">' + inner + "</div>";
      }).join("") + "</section>";
    html += foot();
    app.innerHTML = html;
  }

  function viewLibrary() {
    var hits = recentFiles();
    var html = '<p class="eyebrow">Library</p><h1 class="page-h">What you opened last</h1>';
    if (!hits.length) {
      html += '<p class="dash-empty">Nothing yet. Open any file and it appears here, newest first.</p>';
    } else {
      html += hits.map(function (hit) {
        return '<a class="dash-row" href="#/f/' + esc(hit.f.id) + '">' +
          '<span class="row-main"><b>' + esc(shownName(hit.f)) + "</b><span>" +
          esc(hit.s.name) + (hit.sec.title ? " \u203a " + esc(hit.sec.title) : "") + "</span></span>" +
          '<span class="row-go" aria-hidden="true">\u203a</span></a>';
      }).join("");
    }
    html += foot();
    app.innerHTML = html;
  }

  function viewHomeLegacy() {
    var total = CAT.subjects.reduce(function (n, s) { return n + courseTotal(s); }, 0);
    var html = "";
    html += '<p class="home-line">First year \u00b7 Fall 2026 \u00b7 ' + total + " files</p>";
    html += nextExamStrip();
    html += finalsSetsBlock();
    html += planStrip();
    html += introBlock();
    html += searchBox("q-home", "Search subjects and files", active.q);
    html += '<div id="home-search-res"></div><div id="home-rest">';
    html += resumeCard();

    html += '<div class="sechead"><h2>Your subjects</h2></div>';
    html += '<a class="exams-card" href="#/finals"><span class="exams-card-lbl">FINALS</span>' +
      '<span class="exams-card-main"><b>Finals material</b><span>Model papers, past papers, practice and worked solutions, subject by subject.</span></span>' +
      '<span class="go">Open \u203a</span></a>';
    html += '<div class="subj-grid">';
    CAT.subjects.forEach(function (s) {
      html += '<a class="subj" href="#/s/' + s.id + '">' +
        '<span class="n">' + esc(s.num) + "</span>" +
        '<span class="subject-name"><span class="nm">' + esc(s.name) + '</span><span class="cd">' + esc(s.code) + '</span></span>' +
        '<span class="ct"><b>' + courseTotal(s) + '</b> files</span>' + ICON.arrow + '</a>';
    });
    html += "</div>";
    html += "</div>";

    html += foot();
    app.innerHTML = html;
    wireSearch("q-home", "home");
    wireIntro();
  }

  function introBlock() {
    return '<div class="intro">' +
      '<button class="intro-row" type="button" id="intro-toggle" aria-expanded="false">' +
      '<img class="intro-thumb" src="./assets/poster.jpg" alt="" width="58" height="33">' +
      '<span class="intro-meta"><b>Tour of the hub</b>' +
      '<span>Optional \u00b7 narrated, two minutes, explains every part</span></span>' +
      '<span class="play" aria-hidden="true"></span></button>' +
      '<div class="intro-stage" id="intro-stage" hidden></div></div>';
  }

  function wireIntro() {
    var btn = byId("intro-toggle"), stage = byId("intro-stage");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (stage.hasChildNodes()) {
        var v = stage.querySelector("video");
        if (v) v.pause();
        stage.innerHTML = "";
        stage.hidden = true;
        btn.setAttribute("aria-expanded", "false");
        return;
      }
      stage.innerHTML = '<video controls playsinline preload="none" poster="./assets/poster.jpg">' +
        '<source src="./intro.mp4?v=8" type="video/mp4">Your browser cannot play this video.</video>';
      stage.hidden = false;
      btn.setAttribute("aria-expanded", "true");
    });
  }

  /* ---------- subject ---------- */
  function viewSubject(s) {
    var chemBanner = s.id === "chem"
      ? '<a class="c-banner" href="#/chem"><b>Chemistry, in the order you study it</b><span>The explanation in teaching order, then the problems with their solutions, air conditioning first.</span></a>'
      : "";
    var html = crumbs([{ label: "Home", href: "#/" }, { label: s.name }]) + backLink("#/", "subjects");
    html += '<p class="eyebrow"><span class="dot"></span>Subject ' + esc(s.num) + "</p>";
    html += chemBanner;
    html += '<h1 class="subject-title">' + esc(s.name) + ' <span class="code">' + esc(s.code) + "</span></h1>";
    html += '<p class="lede">' + esc(s.full) + "</p>";
    html += '<div class="statrow"><span><b>' + ((s.units && s.units.length) || s.sections.length) + "</b> " + (s.units && s.units.length ? "headings" : "sections") + "</span>" +
      "<span><b>" + courseTotal(s) + "</b> files</span>" +
      (s.updated ? "<span>Updated <b>" + esc(prettyDate(s.updated)) + "</b></span>" : "") + "</div>";
    html += canvasBand(s);
    if (s.id === "eng") {
      html += '<a class="exams-card" href="#/english"><span class="exams-card-lbl">ENGLISH</span>' +
        '<span class="exams-card-main"><b>The words and the drill</b><span>All 325 words by unit, with the recordings, and a listening drill built on them.</span></span>' +
        '<span class="go">Open \u203a</span></a>';
    }
    html += searchBox("q-sub", "Search in " + s.name, active.q);

    html += '<div id="subject-search-res"></div><div id="subject-rest">';
    if (s.units && s.units.length) {
      if (SHELF_SUBJECTS[s.id]) {
        html += '<div class="rows" id="sub-shelves">';
        shelvesFor(s).forEach(function (sh) { html += shelfRow(s, sh); });
        html += '</div>';
      }
      s.units.forEach(function (u, ui) {
        var items = u.ids.map(function (id) {
          var hit = fileById(id);
          return hit ? hit.f : null;
        }).filter(Boolean);
        if (!items.length) return;
        html += '<h2 class="grouphead">' + esc(u.name) + '</h2>';
        html += renderFileList(items, "unit-" + ui);
      });
      html += '<details class="versions" data-state="sections"><summary>Sections of this subject (' + s.sections.length + ')</summary>' +
        '<div class="rows">';
      s.sections.forEach(function (sec) { html += sectionRow(s, sec); });
      html += '</div></details>';
    } else {
      html += '<div class="rows" id="sub-rows">';
      if (SHELF_SUBJECTS[s.id]) shelvesFor(s).forEach(function (sh) { html += shelfRow(s, sh); });
      else s.sections.forEach(function (sec) { html += sectionRow(s, sec); });
      html += '</div>';
      if (SHELF_SUBJECTS[s.id]) {
        var bo = booksOut(s);
        if (bo.length) {
          html += '<p class="hint">Out of the way but still here: ';
          html += bo.map(function (sec) { return '<a href="#/s/' + s.id + '/' + sec.id + '">' + esc(sec.title) + '</a>'; }).join(' · ');
          html += '</p>';
        }
      }
      if (SHELF_SUBJECTS[s.id]) {
        html += '<details class="versions"><summary>Folder sections as they are in the Drive (' + s.sections.length + ')</summary><div class="rows">';
        s.sections.forEach(function (sec) { html += sectionRow(s, sec); });
        html += '</div></details>';
      }
    }

    if (s.extras.length) {
      html += '<div class="sechead" style="margin-top:22px"><h2>Also in this subject</h2></div><div class="rows">';
      s.extras.forEach(function (x, i) {
        html += '<a class="r" href="#/x/' + s.id + "/" + i + '"><span class="num">\u00b7</span>' +
          '<span class="main"><span class="t">' + esc(x.name) + '</span><span class="d">' +
          "Recorded lectures kept in their own folder</span></span>" +
          '<span class="cnt">' + x.count + " files</span>" + ICON.arrow + "</a>";
      });
      html += "</div>";
    }

    if (s.files_at_root.length) {
      html += '<div class="sechead" style="margin-top:22px"><h2>Subject files</h2></div>' + renderFileList(s.files_at_root, "root");
    }
    html += '</div>';
    html += '<p class="hint">Every file stays where it is in the Drive. Opening one shows a preview here with a link out.</p>';
    html += foot();
    app.innerHTML = html;
    wireSearch("q-sub", "subject", s);
  }

  /* ---------- section ---------- */
  var subjectSolutions = {
    "eng": {
      href: "#/s/eng",
      label: "Explained solutions: the answers, worked through",
      note: "The papers here are the attempt. The solutions sit on the English page, in the block called Explained solutions, because they are the correction after it.",
      go: "See the explained solutions \u2192"
    }
  };
  function viewSection(s, sec) {
    if (sec.shelf) return viewShelf(s, sec);
    var subjectHref = "#/s/" + s.id;
    var html = crumbs([
      { label: "Home", href: "#/" },
      { label: s.name, href: subjectHref },
      { label: sec.title }
    ]) + backLink(subjectHref, s.name);
    html += '<p class="eyebrow"><span class="dot"></span>' + esc(s.num + " · " + s.name + " · Section " + sec.num) + "</p>";
    html += "<h1>" + esc(sec.title) + "</h1>";
    html += '<p class="lede">' + esc(sec.blurb) + " \u00b7 " + sec.count + " file" + (sec.count === 1 ? "" : "s") + "</p>";
    html += searchBox("q-sec", "Search in this section", active.q);

    html += '<div id="section-search-res"></div><div id="sec-body">';
    sec.groups.forEach(function (g, idx) {
      if (g.name) html += '<h2 class="grouphead">' + esc(g.name) + "</h2>";
      html += renderFileList(g.files, "section-" + idx);
    });
    html += "</div>";
    if (!sec.count) html = html.replace('<div id="sec-body"></div>', "");
    html += '<p class="hint">Rows open a preview inside this page. The Drive copy is untouched.</p>';
    html += foot();
    app.innerHTML = html;
    wireSearch("q-sec", "section", s, sec);
  }

  function byDate(a,b) {
    return String(b.date || "").localeCompare(a.date || "") || a.name.localeCompare(b.name);
  }
  function natNum(n) { var m = /(\d+)/.exec(String(n || "")); return m ? +m[1] : 1e9; }
  function byOrder(a,b) {
    var ka = natNum(a.name), kb = natNum(b.name);
    if (ka !== kb) return ka - kb;
    return String(a.name || "").localeCompare(String(b.name || ""));
  }
  function pageRows(id, items) {
    pagers[id] = items;
    return '<div class="flist" data-pagebox="' + id + '">' + pageContent(id, items) + '</div>';
  }
  function pageContent(id, items) {
    var limit = routeState(active.key).pages[id] || PAGE;
    var tail = items.length - limit;
    return items.slice(0,limit).map(function (it) { return fileRow(it, !!it.s); }).join("") +
      (tail > 0 ? '<div class="more"><button type="button" data-more="' + id + '">Load more <span>(' + tail + ' left)</span></button></div>' : '');
  }
  function renderFileList(files, id) {
    var current = files.filter(function(f) { return !f.previous; }).sort(byOrder);
    var older = files.filter(function(f) { return f.previous; }).sort(byDate);
    var out = current.length ? pageRows(id, current.map(function(f) { return {f:f}; })) : '';
    if (older.length) {
      var fold = id + '-older';
      out += '<details class="versions" data-state="' + fold + '"' + (routeState(active.key).opened[fold] ? ' open' : '') +
        '><summary>Older versions (' + older.length + ')</summary>' + pageRows(fold, older.map(function(f) { return {f:f}; })) + '</details>';
    }
    return out;
  }

  /* ---------- viewer ---------- */
  /* Resume: the last page is remembered on this device and reopened on a fresh visit.
     Only the site's own back control clears it. */
  var RESUME_KEY = "acu.resume";
  var skipResumeSave = false;
  function saveResume(state) {
    if (skipResumeSave) { skipResumeSave = false; clearResume(); return; }
    if (!state || state.path === "/") return;
    try { localStorage.setItem(RESUME_KEY, JSON.stringify({ hash: state.key, ts: Date.now() })); } catch (e) {}
  }
  function clearResume() {
    try { localStorage.removeItem(RESUME_KEY); } catch (e) {}
  }
  function resumeOnFreshVisit() {
    var h = location.hash, bare = !h || h === "#" || h === "#/";
    if (!bare) return;
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem(RESUME_KEY) || "null"); } catch (e) { saved = null; }
    if (!saved || !saved.hash || saved.hash === "#/" || saved.hash.indexOf("#/") !== 0) return;
    if (/^#\/(?:f\/|s\/|x\/|finals|gpa|timetable|games)/.test(saved.hash)) location.replace(saved.hash);
  }

  function rememberLast(id) {
    try { localStorage.setItem("acu.last", JSON.stringify({ id: id, ts: Date.now() })); } catch (e) {}
    try {
      var list = JSON.parse(localStorage.getItem("acu.recent") || "[]");
      if (!(list instanceof Array)) list = [];
      list = list.filter(function (x) { return x !== id; });
      list.unshift(id);
      localStorage.setItem("acu.recent", JSON.stringify(list.slice(0, 8)));
    } catch (e2) {}
  }
  function recentFiles() {
    var ids = [];
    try { ids = JSON.parse(localStorage.getItem("acu.recent") || "[]"); } catch (e) { ids = []; }
    if (!(ids instanceof Array)) return [];
    return ids.map(fileById).filter(Boolean);
  }
  function lastOpened() {
    var raw = null;
    try { raw = localStorage.getItem("acu.last"); } catch (e) { return null; }
    if (!raw) return null;
    var rec = null;
    try { rec = JSON.parse(raw); } catch (e) { return null; }
    if (!rec || !rec.id) return null;
    var hit = fileById(rec.id);
    return hit ? hit : null;
  }
  function resumeCard() {
    var hit = lastOpened();
    if (!hit) return "";
    return '<a class="next resume" href="#/f/' + encodeURIComponent(hit.f.id) + '">' +
      '<span class="main"><span class="lbl">Continue studying</span>' +
      '<span class="who">' + shownHtml(hit.f) + '</span>' +
      '<span class="when">' + esc(hit.s.name) + (hit.sec.title ? ' \u203a ' + esc(hit.sec.title) : '') + '</span></span>' +
      '<span class="go">Open \u203a</span></a>';
  }

  function mediaSrc(v) { return /^https?:\/\//i.test(v || "") ? v : "./" + v; }
  function videoTitle(f, s) {
    var base = String(f.name || "").replace(/\.[a-z0-9]+$/i, "").replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, " ").replace(/\s+/g, " ").trim();
    var parts = base.split(" - ").map(function (x) { return x.trim(); }).filter(Boolean);
    var drop = [s && s.name ? s.name.toLowerCase() : "", s && s.code ? s.code.toLowerCase() : "", "video", "lecture video"];
    parts = parts.filter(function (p, i) {
      var low = p.toLowerCase();
      if (i === 0 && /^\d+$/.test(p)) return false;
      if (drop.indexOf(low) >= 0) return false;
      return true;
    });
    var out = parts.join(" - ").trim();
    return out || base || f.name;
  }
  function viewFile(id) {
    var hit = fileById(id);
    if (!hit) { viewNotFound(); return; }
    rememberLast(id);
    var f = hit.f, s = hit.s, sec = hit.sec;
    var subjectHref = "#/s/" + s.id;
    var ancestor = sec.href || (sec.id ? subjectHref + "/" + sec.id : subjectHref);
    var candidate = readRoute(active.from);
    var back = active.from && /^\/(?:$|s\/|x\/)/.test(candidate.path) ? candidate.key : ancestor;
    var backLabel = backlinkName(back, sec.title);
    var trail = [
      { label: "Home", href: "#/" },
      { label: s.name, href: "#/s/" + s.id }
    ];
    if (ancestor !== subjectHref) trail.push({ label: sec.title, href: ancestor });
    trail.push({ label: "File" });
    var html = crumbs(trail) + backLink(back, backLabel);
    html += '<p class="eyebrow"><span class="dot"></span>' + esc(s.num + " · " + s.name) + "</p>";
    var isVideo = !!(f.video || f.kind === "video");
    html += '<h1 class="viewer-title">' + emojiSpan(f) + esc(headingName(f)) + "</h1>";
    var metaBits = [f.label, fmtSize(f.size), f.date_label ? prettyDate(f.date || "") : ""].filter(Boolean);
    html += '<p class="viewer-meta">' + esc(metaBits.join(" \u00b7 ")) + "</p>";
    if (f.note) html += '<p class="file-note">' + esc(f.note) + '</p>';

    var readHref = "#/r/" + encodeURIComponent(f.id);
    html += '<div class="actions">' +
      (isVideo ? "" : '<a class="btn primary" href="' + esc(readHref) + '">Read full screen</a>') +
      '<a class="btn' + (isVideo ? " primary" : "") + '" href="' + esc(f.download) + '" target="_blank" rel="noopener" download>Download</a>' +
      (isVideo || f.pages ? "" : '<a class="btn" href="' + esc(readHref) + '">Open here</a>') + '</div>';
    var shot;
    if (f.video) {
      shot = '<div class="player"><video controls playsinline preload="none"' +
        (f.thumb ? ' poster="./' + esc(f.thumb) + BUILDQ + '"' : '') + '>' +
        '<source src="' + esc(mediaSrc(f.video)) + '" type="video/mp4">Your browser cannot play this video.</video></div>';
    } else if (f.kind === "video") {
      shot = '<div class="embed16"><iframe src="https://drive.google.com/file/d/' + esc(f.id) + '/preview" loading="lazy" allow="autoplay; fullscreen" allowfullscreen title="' + esc(shownName(f)) + '"></iframe></div>';
    } else if (f.pages) {
      shot = '<a class="pv-entry" href="' + esc(readHref) + '" aria-label="Read ' + esc(f.name) + ' full screen">' +
        '<img class="pv-cover" src="./pages/' + encodeURIComponent(f.id) + '/page-001.jpg' + BUILDQ + '" alt="" loading="lazy">' +
        '<span class="pv-open">Read full screen</span></a>';
    } else if (f.thumb) {
      shot = '<a class="pv-entry" href="' + esc(readHref) + '" aria-label="Read ' + esc(f.name) + ' full screen">' +
        '<img class="pv-cover" src="./' + esc(f.thumb) + BUILDQ + '" alt="" loading="lazy" ' +
        'onerror="this.parentNode.classList.add(\'fail\')">' +
        '<span class="pv-open">Read full screen</span></a>';
    } else {
      shot = '<div class="pv-neutral" style="--subj-accent:' + esc(s.accent) + '">' +
        '<span class="pv-type">' + esc(f.label) + '</span>' +
        '<span class="pv-name">' + shownHtml(f) + '</span>' +
        '<span class="pv-note">This file is not stored on this site</span>' +
        '<a class="btn primary" style="margin-top:12px" href="' + esc(readHref) + '">Read full screen</a></div>';
    }
    html += '<div class="frame">' +
      '<div class="pv-head"><span class="live" aria-hidden="true"></span>' +
      '<span class="lbl">' + (isVideo ? "Video" : "Preview") + '</span><span class="nm">' + shownHtml(f) + "</span>" +
      '<img class="pv-mh" src="./assets/mh-mark-ink.svg" alt="" aria-hidden="true"></div>' +
      shot +
      '<div class="pv-cap">' +
      (f.video
        ? "Played from this site \u00b7 " + (Math.round((f.size || 0) / 1048576 * 10) / 10) + " MB"
        : f.kind === "video"
        ? "Plays here, inside the page \u00b7 the recording itself stays in the Drive"
        : f.pages
        ? f.pages + (f.pages === 1 ? " page" : " pages") + " \u00b7 served from this site \u00b7 tap to read full screen"
        : f.thumb
          ? (f.kind === "video" ? "Opening frame" : "First page") + " \u00b7 served from this site"
          : "Opens here, inside the site") +
      "</div></div>";
    html += foot();
    app.innerHTML = html;
  }


  /* ---------- GPA (finals only, computed on the device) ---------- */
  var GPA_COURSES = [
    { code: "BSE001n", name: "Mathematics (1)", credits: 3, weight: 70, weightSource: "" },
    { code: "BSE003n", name: "Physics (1)", credits: 3, weight: 60, weightSource: "" },
    { code: "BSE005n", name: "Mechanics", credits: 3, weight: 40, weightSource: "" },
    { code: "BSE007n", name: "Drawing", credits: 3, weight: 40, weightSource: "" },
    { code: "BSE008n", name: "Chemistry", credits: 3, weight: null, weightSource: "" },
    { code: "HUM001n", name: "Ethics", credits: 2, weight: 70, weightSource: "" },
    { code: "LNG001n", name: "English (1)", credits: 2, weight: 40, weightSource: "" }
  ];
  var GPA_SCALE = [
    [90, "A", 4.0], [85, "A-", 3.7], [80, "B+", 3.3], [75, "B", 3.0], [70, "B-", 2.7],
    [65, "C+", 2.3], [60, "C", 2.0], [55, "C-", 1.7], [50, "D+", 1.3], [45, "D", 1.0], [0, "F", 0]
  ];
  function gpaState() {
    var st = null;
    try { st = JSON.parse(localStorage.getItem("acu.gpa") || "null"); } catch (e) { st = null; }
    if (!st || typeof st !== "object") st = {};
    st.weights = st.weights || {};
    st.marks = st.marks || {};
    return st;
  }
  function saveGpa(st) { try { localStorage.setItem("acu.gpa", JSON.stringify(st)); } catch (e) {} }
  function weightOf(st, c) {
    var w = st.weights[c.code];
    if (w === undefined || w === null || w === "") return c.weight;
    var n = Number(w);
    return isFinite(n) && n > 0 && n <= 100 ? n : c.weight;
  }
  function letterFor(pct) {
    for (var i = 0; i < GPA_SCALE.length; i++) if (pct >= GPA_SCALE[i][0]) return { min: GPA_SCALE[i][0], letter: GPA_SCALE[i][1], points: GPA_SCALE[i][2] };
    return { min: 0, letter: "F", points: 0 };
  }
  function gpaTotals(st) {
    var credits = 0, points = 0, counted = 0;
    GPA_COURSES.forEach(function (c) {
      var w = weightOf(st, c), raw = st.marks[c.code];
      if (w == null || raw === undefined || raw === null || raw === "") return;
      var mark = Number(raw);
      if (!isFinite(mark) || mark < 0) return;
      var pct = Math.max(0, Math.min(100, (mark / w) * 100));
      credits += c.credits; points += letterFor(pct).points * c.credits; counted++;
    });
    return { credits: credits, gpa: credits ? points / credits : null, counted: counted };
  }
  function viewGpa() {
    var st = gpaState();
    var html = crumbs([{ label: "Home", href: "#/" }, { label: "GPA" }]) + backLink("#/", "subjects");
    html += '<p class="eyebrow"><span class="dot"></span>Finals only</p>';
    html += "<h1>GPA</h1>";
    html += '<p class="lede">Each course counts by its final exam alone.</p>';
    html += '<div class="gpa-rows" id="gpa-rows">';
    GPA_COURSES.forEach(function (c) {
      var w = weightOf(st, c), mark = st.marks[c.code];
      html += '<div class="gpa-row" data-code="' + esc(c.code) + '">' +
        '<div class="gpa-top"><b>' + esc(c.name) + '</b><span class="gpa-code">' + esc(c.code) + " \u00b7 " + c.credits + ' cr</span></div>' +
        '<div class="gpa-inputs">' +
        '<label>Final weight %<input class="gpa-w" type="number" inputmode="numeric" min="1" max="100" step="1" value="' + esc(w == null ? "" : w) + '" placeholder="set"' + (w == null ? ' aria-label="Final weight for ' + esc(c.name) + ', not recorded"' : '') + '></label>' +
        '<label>Your final mark' + (w == null ? '' : ' <span class="gpa-of">out of ' + esc(w) + '</span>') + '<input class="gpa-m" type="number" inputmode="numeric" min="0" max="100" step="0.5" value="' + esc(mark == null ? "" : mark) + '" placeholder="\u2014"' + (w == null ? ' disabled' : '') + '></label>' +
        '<span class="gpa-out" aria-live="polite"></span></div>' +
        (c.weightSource ? '' : '<span class="gpa-src">Final weight not recorded; set it and it stays on this device.</span>') +
        "</div>";
    });
    html += "</div>";
    html += '<div class="gpa-sum"><span class="lbl">GPA so far</span><b id="gpa-value">\u2014</b><span class="gpa-sub" id="gpa-sub"></span></div>';
    html += '<details class="gpa-scale"><summary><span class="chev" aria-hidden="true"></span><span class="morelabel">scale used</span></summary><div class="gpa-scale-body">' +
      GPA_SCALE.map(function (r) { return "<span>" + r[0] + "+ = " + r[1] + " (" + r[2].toFixed(1) + ")</span>"; }).join("") +
      "</div></details>";
    html += foot();
    app.innerHTML = html;
    wireGpa();
  }
  function wireGpa() {
    var st = gpaState();
    function refresh() {
      var totals = gpaTotals(st);
      GPA_COURSES.forEach(function (c) {
        var row = document.querySelector('.gpa-row[data-code="' + c.code + '"]');
        if (!row) return;
        var w = weightOf(st, c), raw = st.marks[c.code], out = row.querySelector('.gpa-out');
        if (w == null) { out.textContent = "weight needed"; out.className = "gpa-out"; return; }
        if (raw === undefined || raw === null || raw === "") { out.textContent = "\u2014"; out.className = "gpa-out"; return; }
        var pct = Math.max(0, Math.min(100, (Number(raw) / w) * 100));
        var g = letterFor(pct);
        out.textContent = Number(raw) + " / " + w + " = " + pct.toFixed(1) + "% \u00b7 " + g.letter;
        out.className = "gpa-out";
      });
      var val = document.getElementById("gpa-value"), sub = document.getElementById("gpa-sub");
      if (!val) return;
      if (totals.gpa == null) { val.textContent = "\u2014"; sub.textContent = "Enter a final mark to start."; }
      else {
        val.textContent = totals.gpa.toFixed(2);
        sub.textContent = "over " + totals.credits + " credits, " + totals.counted + " of " + GPA_COURSES.length + " courses counted";
      }
    }
    Array.prototype.forEach.call(document.querySelectorAll(".gpa-row"), function (row) {
      var code = row.getAttribute("data-code");
      var wIn = row.querySelector(".gpa-w"), mIn = row.querySelector(".gpa-m");
      wIn.addEventListener("input", function () {
        st.weights[code] = wIn.value === "" ? null : Number(wIn.value);
        saveGpa(st); mIn.disabled = weightOf(st, { code: code, weight: null }) == null; refresh();
      });
      mIn.addEventListener("input", function () {
        st.marks[code] = mIn.value === "" ? null : Number(mIn.value);
        saveGpa(st); refresh();
      });
    });
    refresh();
  }

  /* ---------- English ---------- */
  function loadEnglish() {
    if (ENG) return Promise.resolve(ENG);
    return fetch("./english/words.json" + BUILDQ, { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { ENG = d; return d; })
      .catch(function () { return null; });
  }
  function speak(text) {
    try {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB"; u.rate = 0.92;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  var engAudio = null;
  function arVoice() {
    try {
      var vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
      for (var i = 0; i < vs.length; i++) if (/^ar\b/i.test(vs[i].lang || "")) return vs[i].lang;
    } catch (e) {}
    return "";
  }
  function sayStep(text, lang, done) {
    if (!text) { done(); return; }
    if (!window.speechSynthesis) { done(); return; }
    var finished = false, timer = null;
    function fin() { if (finished) return; finished = true; if (timer) clearTimeout(timer); done(); }
    var n = String(text).split(/\s+/).length;
    timer = setTimeout(fin, Math.max(2400, n * 430 + 1200));
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang; u.rate = 0.92;
      u.onend = fin; u.onerror = fin;
      speechSynthesis.speak(u);
    } catch (e) { fin(); }
  }
  var engToken = 0;
  var ENG_SPRITES = null, engSpriteAudio = {}, engSpriteLoading = {}, engTimers = [];
  function loadSprites() {
    if (ENG_SPRITES) return Promise.resolve(ENG_SPRITES);
    return fetch("./english/audio/sprites.json" + BUILDQ, { cache: "force-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { ENG_SPRITES = d; return d; })
      .catch(function () { return null; });
  }
  function spriteFor(unit) {
    if (engSpriteAudio[unit]) return Promise.resolve(engSpriteAudio[unit]);
    if (engSpriteLoading[unit]) return engSpriteLoading[unit];
    engSpriteLoading[unit] = new Promise(function (res, rej) {
      // The whole file is pulled into memory first: the site is served without
      // byte ranges, so a plain <audio src> cannot seek inside it, and every
      // word would play from the top of the unit.
      fetch("./english/audio/u" + unit + ".mp3" + BUILDQ, { cache: "force-cache" })
        .then(function (r) { if (!r.ok) throw new Error("audio"); return r.blob(); })
        .then(function (b) {
          var a = new Audio(URL.createObjectURL(b));
          a.preload = "auto";
          a.addEventListener("canplaythrough", function () { engSpriteAudio[unit] = a; res(a); }, { once: true });
          a.addEventListener("error", function () { delete engSpriteLoading[unit]; rej(new Error("audio")); }, { once: true });
          a.load();
        })
        .catch(function () { delete engSpriteLoading[unit]; rej(new Error("audio")); });
    });
    return engSpriteLoading[unit];
  }
  function stopEngAudio() {
    engToken++;
    for (var i = 0; i < engTimers.length; i++) clearTimeout(engTimers[i]);
    engTimers = [];
    if (engAudio) { try { engAudio.pause(); } catch (e) {} engAudio = null; }
    var on = document.querySelectorAll(".eng-word.is-playing, .ew-btn.on, .ew-play.on, .eng-word.is-waiting");
    for (var j = 0; j < on.length; j++) {
      on[j].classList.remove("is-playing"); on[j].classList.remove("on"); on[j].classList.remove("is-waiting");
    }
  }
  function engRow(unit, word) {
    if (!ENG_SPRITES || !ENG_SPRITES.units || !ENG_SPRITES.units[unit]) return null;
    var rows = ENG_SPRITES.units[unit];
    for (var i = 0; i < rows.length; i++) if (rows[i].word === word) return rows[i];
    return null;
  }
  function playSeg(a, seg, done) {
    var start = Math.max(0, seg[0] - 0.06), ms = Math.round((seg[1] + 0.14) * 1000);
    try { a.pause(); } catch (e) {}
    try { a.currentTime = start; } catch (e) {}
    var fired = false;
    function fin() { if (fired) return; fired = true; done(); }
    engTimers.push(setTimeout(fin, ms));
    var p = a.play();
    if (p && p.catch) p.catch(fin);
  }
  function playWord(w, act, card) {
    act = act || "all";
    var steps = [];
    if (act === "word" || act === "all") steps.push("w");
    if (act === "meaning" || act === "all") steps.push("m");
    if (act === "sentence" || act === "all") steps.push("s");
    stopEngAudio();
    var token = engToken;
    if (card) {
      card.classList.add("is-waiting");
      var b = card.querySelector('.ew-btn[data-act="' + act + '"], .ew-play[data-act="' + act + '"]');
      if (b) b.classList.add("on");
    }
    loadSprites().then(function () {
      var row = engRow(w.unit, w.word);
      if (!row) throw new Error("no audio");
      return spriteFor(w.unit).then(function (a) {
        if (token !== engToken) return;
        engAudio = a;
        if (card) { card.classList.remove("is-waiting"); card.classList.add("is-playing"); }
        var i = 0;
        function next() {
          if (token !== engToken) return;
          if (i >= steps.length) { if (card) card.classList.remove("is-playing"); return; }
          var seg = row.seg[steps[i++]];
          if (!seg) return next();
          playSeg(a, seg, next);
        }
        next();
      });
    }).catch(function () {
      if (token !== engToken) return;
      if (card) { card.classList.remove("is-waiting"); card.classList.add("is-playing"); }
      sayStep(w.word, "en-GB", function () { if (token === engToken) sayStep(w.ex, "en-GB", function () {}); });
    });
  }
  function engDrillState() {
    var st = { asked: 0, right: 0, streak: 0 };
    try { var raw = localStorage.getItem("acu.eng.drill"); if (raw) st = JSON.parse(raw); } catch (e) {}
    return st;
  }
  if (window.speechSynthesis) { try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = function () {}; } catch (e) {} }
  function viewEnglish() {
    var html = crumbs([{ label: "Home", href: "#/" }, { label: "English" }]) + backLink("#/s/eng", "English");
    html += '<p class="eyebrow"><span class="dot"></span>English \u00b7 LNG001n</p>';
    html += "<h1>English</h1>";
    html += '<p class="lede">American Language Hub 3, units 1 to 10. Learn the words unit by unit, then test your ear with the drill.</p>';
    html += '<section class="eng-how"><h2>How to study</h2><ol>' +
      "<li>Take one unit at a time. Read the unit notes once, then the words below for that unit.</li>" +
      "<li>Tap a word and listen: the word, then the meaning, then the sentence. Say it after the voice.</li>" +
      "<li>Read the example sentence twice, then cover the Arabic and say what the word means.</li>" +
      "<li>Finish with the drill on that unit. Type what you hear, and let the page tell you what you missed.</li>" +
      "</ol></section>";
    html += '<section class="eng-trainer" id="eng-trainer"><div class="eng-head"><h2>The words</h2><span class="eng-count" id="eng-count"></span></div>' +
      '<div class="eng-filters">' +
      '<label>Unit <select id="eng-unit"><option value="">All units</option></select></label>' +
      '<label>Level <select id="eng-level"><option value="">All levels</option><option value="hard">Hard</option><option value="mid">Medium</option><option value="easy">Easy</option></select></label>' +
      '<label class="eng-q">Find <input id="eng-q" type="search" placeholder="a word" autocomplete="off"></label>' +
      '</div><div id="eng-list" class="eng-list"><p class="fin-empty">Loading the words\u2026</p></div></section>';
    html += '<section class="eng-drill" id="eng-drill"><div class="eng-head"><h2>The drill</h2><span class="eng-count" id="eng-drill-score"></span></div>' +
      '<p class="eng-note">You hear a sentence with the word taken out. Type what you heard, including the missing word, and the page corrects you. Hard words come up more often.</p>' +
      '<div class="drill-row"><button type="button" class="btn primary" id="drill-play">Play the sentence</button>' +
      '<button type="button" class="btn" id="drill-next">Another one</button></div>' +
      '<label class="drill-type">What you heard<textarea id="drill-input" rows="2" spellcheck="false" autocapitalize="off"></textarea></label>' +
      '<div class="drill-row"><button type="button" class="btn" id="drill-check">Check it</button><button type="button" class="btn" id="drill-reveal">Show the answer</button></div>' +
      '<div id="drill-out" class="drill-out" aria-live="polite"></div></section>';
    html += '<section class="eng-brief"><h2>The writing and speaking task</h2>' +
      '<p class="eng-note">Set by Dr. Kholoud in the Teams channel on 5 December. The presentation is six slides and is done online with her; the writing is handed in that same week.</p>' +
      '<h3>Presentation, six slides</h3><ul>' +
      ["My Dream City","A Famous Person I Admire","How Technology Helps Students","My Country's Most Beautiful Place","A Day Without the Internet","Healthy Lifestyle Tips for Teenagers","Festivals Around the World","My Favourite Hobby"]
        .map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
      '<h3>Essay, 150 to 200 words</h3><ul>' +
      ["The Most Memorable Trip in My Life","Why Learning English is Important for My Future","Should Students Wear School Uniforms?","A Time I Helped Someone and How It Felt","The Advantages and Disadvantages of Social Media","If I Could Invent Something New","An Experience That Changed My Way of Thinking","The Best Season of the Year and Why"]
        .map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section>";
    html += foot();
    app.innerHTML = html;
    wireEnglish();
  }
  function wireEnglish() {
    var list = byId("eng-list"), countEl = byId("eng-count");
    var unitSel = byId("eng-unit"), lvlSel = byId("eng-level"), qIn = byId("eng-q");
    var drill = { cur: null };
    var st = engDrillState();
    function score() {
      var el = byId("eng-drill-score");
      if (el) el.textContent = st.asked ? st.right + " of " + st.asked + " right" : "";
    }
    function render() {
      if (!ENG) { list.innerHTML = '<p class="fin-empty">The word list could not be loaded. Refresh to try again.</p>'; return; }
      var u = unitSel.value, lv = lvlSel.value, q = (qIn.value || "").trim().toLowerCase();
      var rows = ENG.words.filter(function (w) {
        if (u && w.unit !== u) return false;
        if (lv && w.level !== lv) return false;
        if (q && (w.word.toLowerCase().indexOf(q) < 0 && w.ar.indexOf(q) < 0)) return false;
        return true;
      });
      countEl.textContent = rows.length + " of " + ENG.words.length + " words";
      list.innerHTML = rows.map(function (w) {
        return '<article class="eng-word" data-word="' + esc(w.word) + '" tabindex="0" role="group" aria-label="' + esc(w.word) + ', tap to hear it">' +
          '<div class="ew-top">' +
          '<button type="button" class="ew-play" data-act="all" aria-label="Play ' + esc(w.word) + ', then the meaning and the sentence">\u25B6</button>' +
          '<b>' + esc(w.word) + '</b>' +
          (w.pos ? '<span class="ew-pos">' + esc(w.pos) + '</span>' : '') + '</div>' +
          '<div class="ew-acts">' +
          '<button type="button" class="ew-btn" data-act="word" aria-label="Play just the word ' + esc(w.word) + '">word</button>' +
          '<button type="button" class="ew-btn" data-act="meaning" aria-label="Play just the meaning of ' + esc(w.word) + '">meaning</button>' +
          '<button type="button" class="ew-btn" data-act="sentence" aria-label="Play just the sentence for ' + esc(w.word) + '">sentence</button>' +
          '</div>' +
          '<span class="ew-ar" dir="rtl" lang="ar">' + esc(w.ar) + '</span>' +
          '<p class="ew-def">' + esc(w.def) + '</p>' +
          '<p class="ew-ex">' + esc(w.ex) + '</p></article>';
      }).join("") || '<p class="fin-empty">No word matches that.</p>';
      Array.prototype.forEach.call(list.querySelectorAll(".eng-word"), function (el) {
        var w = null, name = el.getAttribute("data-word");
        for (var i = 0; i < ENG.words.length; i++) if (ENG.words[i].word === name) { w = ENG.words[i]; break; }
        Array.prototype.forEach.call(el.querySelectorAll(".ew-btn, .ew-play"), function (b) {
          b.addEventListener("click", function (ev) {
            ev.stopPropagation();
            if (w) playWord(w, b.getAttribute("data-act"), el);
          });
        });
        el.addEventListener("click", function () { if (w) playWord(w, "all", el); });
        el.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " " || ev.key === "Spacebar") {
            ev.preventDefault();
            if (w) playWord(w, "all", el);
          }
        });
      });
    }
    if (ENG) {
      var units = {};
      ENG.words.forEach(function (w) { units[w.unit] = w.topic || ""; });
      Object.keys(units).sort().forEach(function (u) {
        var o = document.createElement("option");
        o.value = u; o.textContent = "Unit " + (+u) + (units[u] ? " \u00b7 " + units[u] : "");
        unitSel.appendChild(o);
      });
      render();
    } else {
      loadEnglish().then(function () {
        if (!ENG) { render(); return; }
        var units = {};
        ENG.words.forEach(function (w) { units[w.unit] = w.topic || ""; });
        Object.keys(units).sort().forEach(function (u) {
          var o = document.createElement("option");
          o.value = u; o.textContent = "Unit " + (+u) + (units[u] ? " \u00b7 " + units[u] : "");
          unitSel.appendChild(o);
        });
        render();
        nextWord();
      });
    }
    [unitSel, lvlSel].forEach(function (el) { el.addEventListener("change", render); });
    unitSel.addEventListener("change", function () {
      var u = unitSel.value;
      if (!u) return;
      loadSprites().then(function () { spriteFor(u).catch(function () {}); });
    });
    qIn.addEventListener("input", render);

    function pick() {
      var pool = [];
      ENG.words.forEach(function (w) {
        var n = w.level === "hard" ? 3 : w.level === "mid" ? 2 : 1;
        for (var i = 0; i < n; i++) pool.push(w);
      });
      var u = unitSel.value;
      if (u) pool = pool.filter(function (w) { return w.unit === u; });
      if (!pool.length) pool = ENG.words;
      return pool[Math.floor(Math.random() * pool.length)];
    }
    function blank(sentence, word) {
      var re = new RegExp("\\b" + word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/-/g, "[\\s-]?") + "\\w*", "gi");
      return sentence.replace(re, " \u2026 ");
    }
    function nextWord(focus) {
      if (!ENG) return;
      drill.cur = pick();
      var out = byId("drill-out");
      out.className = "drill-out"; out.innerHTML = "";
      byId("drill-input").value = "";
      if (focus) {
        byId("drill-input").focus();
        speak(blank(drill.cur.ex, drill.cur.word));
      }
    }
    function norm(t) {
      return (t || "").toLowerCase().replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
    }
    function check() {
      if (!drill.cur) return;
      var typed = norm(byId("drill-input").value), target = norm(drill.cur.ex);
      var tw = target.split(" "), uw = typed.split(" ");
      var html = '<p class="drill-line">';
      tw.forEach(function (w, i) {
        html += uw[i] === w ? '<span class="ok">' + esc(w) + "</span> " : '<span class="miss">' + esc(w) + "</span> ";
      });
      html += "</p>";
      var right = typed === target;
      st.asked += 1; if (right) { st.right += 1; st.streak += 1; } else { st.streak = 0; }
      try { localStorage.setItem("acu.eng.drill", JSON.stringify(st)); } catch (e) {}
      score();
      html += '<p class="drill-verdict">' + (right ? "That is the sentence." : "The word in red is where it went wrong.") + "</p>";
      var out = byId("drill-out");
      out.innerHTML = html;
      out.className = "drill-out " + (right ? "good" : "bad");
    }
    var playBtn = byId("drill-play"), nextBtn = byId("drill-next"), chk = byId("drill-check"), rev = byId("drill-reveal");
    if (playBtn) playBtn.addEventListener("click", function () { if (drill.cur) speak(blank(drill.cur.ex, drill.cur.word)); });
    if (nextBtn) nextBtn.addEventListener("click", function () { nextWord(true); });
    if (chk) chk.addEventListener("click", check);
    if (rev) rev.addEventListener("click", function () {
      if (!drill.cur) return;
      byId("drill-out").innerHTML = '<p class="drill-line">' + esc(drill.cur.ex) + "</p>";
      speak(drill.cur.ex);
    });
    score();
    if (ENG) nextWord(false);
  }

  /* ---------- finals material ---------- */
  var FIN_BADGE = { models: "Model paper", practice: "Practice paper", papers: "Past paper", solutions: "Solutions", videos: "Video" };
  var finFilter = "all";

  function finChips() {
    var opts = [{ id: "all", name: "All subjects" }].concat(FIN.subjects.map(function (s) { return { id: s.id, name: s.name }; }));
    return '<div class="chips" role="group" aria-label="Filter finals by subject">' +
      opts.map(function (o) {
        return '<button type="button" class="chip-btn' + (finFilter === o.id ? " on" : "") + '" data-fin="' + esc(o.id) +
          '" aria-pressed="' + (finFilter === o.id ? "true" : "false") + '">' + esc(o.name) + "</button>";
      }).join("") + "</div>";
  }

  function finCard(it) {
    var badge = FIN_BADGE[it.kind] || "Paper";
    if (it.kind === "models" && /practice/i.test(it.name)) badge = "Practice paper";
    var html = '<li><a href="#/f/' + esc(it.id) + '">' + shownHtml(it) + '</a>' +
      '<span class="fin-badge b-' + esc(it.kind) + '">' + esc(badge) + "</span>";
    if (it.kind === "videos") {
      html += '<div class="fin-video">' + (it.video
        ? '<video controls playsinline preload="none" poster="./thumbs/' + esc(it.id) + '.jpg' + BUILDQ + '"' +
          '><source src="' + esc(mediaSrc(it.video)) + '" type="video/mp4">Your browser cannot play this video.</video>'
        : '<div class="embed16"><iframe src="https://drive.google.com/file/d/' + esc(it.id) + '/preview" loading="lazy" allow="autoplay; fullscreen" allowfullscreen title="' + esc(shownName(it)) + '"></iframe></div>') +
        (it.video ? '<span class="fin-cap">Plays on this site when you press play</span>' : "") + "</div>";
    }
    return html + "</li>";
  }

  function dv(id) { return "https://drive.google.com/file/d/" + id + "/view"; }
  /* the models we built, each with the paper he sits, the blank sheet and the key on the same row */
  var FIN_MODELS = {
    phys: [
      { name: "Physics \u00b7 Model 1", paper: "1Kla8vUev3qSN5V-FDHNudYjNb_Djs9V8", sheet: "1ppScppqE2wdIcWgLmz9XGXyy9Q26NPkq", key: "10odrqIPK1U8BVOLBDdZBbeeJ03OSfvt4", sol: "1EyVXp58Kmz3kQocgp04lY1MXxMnPjMsx" },
      { name: "Physics \u00b7 Model 2", paper: "13CDMPGpG0_YrCELdYkkB1FAwT3GNxD_f", sheet: "16HqHKU7ndpL4XlZE7nBcYbtBEinYwB7V", key: "1r29h3iXPiE9dQTxtGZBVe71bcFVoF3P-", sol: "1jS6QprMH3A8E5ZaZS2zhkN7rkHO-AGpQ" },
      { name: "Physics \u00b7 Model 3", paper: "1E6QHu2CZjejQvYtcvNR_cSNLVTBl46iQ", sheet: "14FXgKzj3TzgR4vsqClNjq1aGfJrmWjMv", key: "1s5-E4G7ccXD-P2zjZS-27QwqlsXKuC1N", sol: "1FYp-S01sQGLNtLEgyqVfc-lctPc5Mvox" },
      { name: "Physics \u00b7 Model 4", paper: "1kDp9EZTPUvoWa6rAwNQBaZJxxy2v5XY6", sheet: "1b0e4Qp3Q0koI3l4IPQPK5NvAKZGK4ydI", key: "1A4dXHyCh-LTxNqARUChL1AH8-nBrN1h6", sol: "1ZDe2SNloLKupTOEAc4_sf7lrNejRX0Ft" }
    ],
    math: [
      { name: "Math \u00b7 Mock final", paper: "1NDU7-2saP_fyQOE3vvFf2ypJLAmaInGQ", cat: true, pending: "Its worked solutions are being built." }
    ],
    eng: [
      { name: "English \u00b7 Model 1", paper: "1SGwh9j4ib3LClW_ldj-zdDj5kpBLMqfV", cat: true, sol: "1wOpc-0YD0O0wIjXrRxZKidOiEC7hmf3W" },
      { name: "English \u00b7 Model 2", paper: "17TmTyz-VGtUWdu2R1erI1wRd6aJp4ORJ", cat: true, sol: "1nx7NBuFAlhwJtZiQb-sCyxnaJ7H4q-1a" },
      { name: "English \u00b7 Model 3", paper: "1ym2Gv4rhM1IRxNXz_ItniaUFNCmoNyV6", cat: true, sol: "1Cdp1sQIO8NDtWP8-jqU20ptwX3_dix0P" },
      { name: "English \u00b7 Model 4", paper: "1H6A3QMEqtp5kcpgwG79aDhwCT0kxHFYu", cat: true, sol: "1SRP_j0_jEoHTRitO4YAIRu4Ioqxfvn58" },
      { name: "English \u00b7 Model 5", paper: "1JcK0tN-87_lBGGKqiZBVSPQsEZDMlxX5", cat: true, sol: "1h-VrGpNuUgunozSKjEmibtO2zz7QCkmn" },
      { name: "English \u00b7 Model 6", paper: "1Jgd2Fs7MZhBvzTTzF-apCP8d6HGxwMlH", cat: true, sol: "18bv7QunXYxZrwPapca04u3yjsmlH4pg_" },
      { name: "English \u00b7 Model 7", paper: "1LwuWZKsLuNQQYNmLrDRIaOe7-aNnkDKc", cat: true, sol: "1nvK2ZB2ClDjlBXqJjE9jKum6wWZHabvd" },
      { name: "English \u00b7 Model 8", paper: "1ATU4FIfYkZxLfySFYpFiZBAnezPahU7x", cat: true, sol: "1CYI3l5GRsujt7L2PsJJcbX7o1GemfAvO" },
      { name: "English \u00b7 Model 9", paper: "1-ePSaxDC9hIpyg0zkUkhpjemVALTElFz", cat: true, sol: "1-S5kaTO3FbJXxLuaunZpua-2j9k9IHfX" },
      { name: "English \u00b7 Model 10", paper: "1fT3C105x_qTANK-8zHRXtlvzIe17HdoZ", cat: true, sol: "1DR3otQbw3Ad9AwKbZGHXCG2HH7uHn2ci" }
    ]
  };
  function finDocHref(id) { return fileById(id) ? "#/f/" + encodeURIComponent(id) : dv(id); }
  function finDocTgt(id) { return fileById(id) ? "" : ' target="_blank" rel="noopener"'; }
  function finModelRow(m) {
    var h = '<li class="fin-pair"><div class="fin-row"><span class="fin-t">' + esc(m.name) + "</span>" +
      '<span class="fin-badge b-models">Model</span></div>';
    var paperHref = m.cat ? "#/f/" + m.paper : dv(m.paper);
    var tgt = m.cat ? "" : ' target="_blank" rel="noopener"';
    h += '<div class="fin-docs">' +
      '<a class="fin-doc" href="' + esc(paperHref) + '"' + tgt + '>Paper \u00b7 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646</a>' +
      (m.sheet ? '<a class="fin-doc" href="' + esc(dv(m.sheet)) + '" target="_blank" rel="noopener">Answer sheet</a>' : "");
    h += "</div>";
    if (m.pending) {
      h += '<div class="fin-sol none"><span class="fin-none">' + esc(m.pending) + "</span></div>";
    }
    if (m.key) {
      h += '<div class="fin-sol"><span class="soltag">Solution \u00b7 \u0627\u0644\u062d\u0644</span>' +
        '<a href="' + esc(finDocHref(m.key)) + '"' + finDocTgt(m.key) + '>Answer key</a></div>';
    }
    if (m.sol) {
      h += '<div class="fin-sol deep"><span class="fin-deep">Solved</span>' +
        '<a href="' + esc(finDocHref(m.sol)) + '"' + finDocTgt(m.sol) + '>Solved \u00b7 every option explained</a></div>';
    }
    return h + "</li>";
  }
  var FIN_DRIVE = {
    eng: { href: "#/s/eng",
           note: "The answer sheets, the keys and the solutions for the model papers are on the English page, in the block called Explained solutions." }
  };
  function finKey(n) {
    return String(n || "").toLowerCase()
      .replace(/\.(pdf|docx?|pptx?|jpg|jpeg|png|mp4)$/, "")
      .replace(/\b(model|models|mock|paper|papers|final|practice|answer|answers|key|keys|sheet|sheets|solutions?|worked|solved|full|with|the|and|of)\b/g, " ")
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function finTokens(n) {
    return finKey(n).split(" ").filter(function (w) { return w.length > 3; });
  }
  var FIN_SUBJWORDS = /^(english|physics|math|maths|mechanics|chemistry|drawing|ethics|bse005n|bse003n|bse001n|bse008n|bse007n|lng001n|hum001n|cheg001)$/;
  function finMatch(model, sols, used) {
    var mt = finTokens(model.name).filter(function (w) { return !FIN_SUBJWORDS.test(w); });
    var out = [];
    sols.forEach(function (sl, i) {
      if (used[i]) return;
      var st = finTokens(sl.name);
      var hit = 0;
      mt.forEach(function (w) { if (st.indexOf(w) >= 0) hit++; });
      if (hit >= 1) { used[i] = true; out.push(sl); }
    });
    return out.slice(0, 3);
  }
  function finPair(model, sols) {
    var badge = (model.kind === "practice" || /practice/i.test(model.name)) ? "Practice paper" : "Model paper";
    var html = '<li class="fin-pair"><div class="fin-row">' +
      '<a class="fin-t" href="#/f/' + esc(model.id) + '">' + shownHtml(model) + "</a>" +
      '<span class="fin-badge b-models">' + esc(badge) + "</span></div>";
    if (sols.length) {
      sols.forEach(function (sl) {
        html += '<div class="fin-sol"><span class="soltag">Solution \u00b7 \u0627\u0644\u062d\u0644</span>' +
          '<a href="#/f/' + esc(sl.id) + '">' + shownHtml(sl) + "</a></div>";
      });
    } else {
      html += '<div class="fin-sol none"><span class="fin-none">No solution file for this paper is in the library yet.</span></div>';
    }
    return html + "</li>";
  }

  /* ---- past papers, grouped by the term printed on the paper ---- */
  var FIN_MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function finTermOf(name) {
    var n = String(name || "");
    var m = n.match(/\b(spring|fall|autumn|winter)\b\s*[-\u2013 ]?\s*(\d{4})(?:\s*[-\u2013\/]\s*(\d{4}))?/i);
    if (m) {
      var sea = m[1].toLowerCase();
      var lab = (sea === "fall" ? "Autumn" : sea.charAt(0).toUpperCase() + sea.slice(1)) +
        " " + m[2] + (m[3] ? "-" + m[3] : "");
      var yr = parseInt(m[2], 10);
      return { label: lab, sort: yr * 10 + (sea === "spring" ? 2 : 1), dated: true };
    }
    var d = n.match(/\b(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})\b/);
    if (d) {
      var mon = +d[2], yy = +d[3];
      var autumn = (mon >= 9 || mon <= 1);
      var ty = (mon <= 1) ? yy - 1 : yy;
      return { label: (autumn ? "Autumn " : "Spring ") + ty, sort: ty * 10 + (autumn ? 1 : 2), dated: true };
    }
    return { label: "Term not printed", sort: 0, dated: false };
  }
  function finPartOf(name) {
    var n = String(name || "");
    var m = n.match(/^(.*?)\s*[-\u2013]\s*p([12])\b/i);
    return m ? { base: m[1].trim(), part: +m[2] } : null;
  }
  function finCleanName(name) {
    var n = String(name || "");
    n = n.replace(/^\d+\s*[-\u2013]\s*/, "");
    n = n.replace(/\s*[\uD800-\uDBFF][\uDC00-\uDFFF]\ufe0f?/g, "");
    n = n.replace(/\.(pdf|jpg|jpeg|png|zip|docx?|pptx?)$/i, "");
    return n.replace(/\s+/g, " ").trim();
  }
  function finTokens(name) {
    var n = finCleanName(name).toLowerCase();
    n = n.replace(/\b\d{1,2}[-\/.]\d{1,2}[-\/.]\d{4}\b/g, " ");
    n = n.replace(/retyped|official|original|scan|second term|first term|past paper|exam|paper|version|complete|cheg001|bse ?0?\d+n|lng001n|hum001n|bse ?005|acu|cairo university|statics|chemistry|mechanics|physics|math|english|ethics|drawing/g, " ");
    n = n.replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
    return n.split(" ").filter(function (w) { return w && w.length > 1; });
  }
  function finDateKey(name) {
    var d = String(name || "").match(/\b(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})\b/);
    return d ? (+d[3] * 10000 + +d[2] * 100 + +d[1]) : null;
  }
  function finSamePaper(a, b) {
    var da = finDateKey(a), db = finDateKey(b);
    /* two papers that each print a different date are two sittings, never one paper */
    if (da !== null && db !== null && da !== db) return false;
    var A = finTokens(a), B = finTokens(b);
    if (!A.length || !B.length) return false;
    var setB = {}, hit = 0;
    B.forEach(function (w) { setB[w] = 1; });
    A.forEach(function (w) { if (setB[w]) hit++; });
    var j = hit / (A.length + B.length - hit);
    return j >= 0.6;
  }
  function finSittingKey(parts) {
    var best = null;
    parts.forEach(function (p) {
      var n = String(p.name || "");
      var d = n.match(/\b(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})\b/);
      var k;
      if (d) k = +d[3] * 10000 + +d[2] * 100 + +d[1];
      else {
        var pre = n.match(/^(\d+)\s*[-\u2013]/);
        k = pre ? 9000000 + parseInt(pre[1], 10) : 9500000;
      }
      if (best === null || k < best) best = k;
    });
    return best === null ? 9999999 : best;
  }
  function finExamsHTML(subject, papers) {
    if (!papers.length) return "";
    var terms = {}, order = [];
    papers.forEach(function (p) {
      var t = finTermOf(p.name);
      if (!terms[t.label]) { terms[t.label] = { label: t.label, sort: t.sort, dated: t.dated, buckets: [] }; order.push(t.label); }
      var part = finPartOf(p.name);
      var g = terms[t.label];
      var target = null;
      g.buckets.forEach(function (b) {
        if (target) return;
        if (part && b.base === part.base) { target = b; return; }
        if (!part && finSamePaper(b.first.name, p.name)) target = b;
      });
      if (!target) { target = { base: part ? part.base : (p.name || p.id), parts: [], first: p }; g.buckets.push(target); }
      target.parts.push(p);
    });
    var list = order.map(function (k) { return terms[k]; });
    list.sort(function (a, b) { return b.sort - a.sort || (a.label < b.label ? -1 : 1); });
    var html = '<section class="fin-subj"><div class="fin-head"><b>' + esc(subject.name) + '</b></div>';
    list.forEach(function (t) {
      t.buckets.sort(function (a, b) { return finSittingKey(a.parts) - finSittingKey(b.parts); });
      var many = t.buckets.length > 1 && t.dated;
      html += '<h3 class="term-head">' + esc(t.label) + '</h3><ul class="fin-list">';
      t.buckets.forEach(function (b, bi) {
        var isMid = /midterm|mid-term/i.test(b.first.name || "");
        var num = isMid ? "Midterm" : "Final";
        if (many) num += " " + (bi + 1);
        var links = b.parts.map(function (p) {
          return '<span class="part"><a href="#/f/' + esc(p.id) + '">' + esc(finCleanName(p.name)) + "</a></span>";
        }).join("");
        html += '<li><span class="fin-badge b-papers">' + esc(num) + "</span>" + links + "</li>";
      });
      html += "</ul>";
    });
    return html + "</section>";
  }

  function renderFinals() {
    var box = byId("fin-body");
    if (!box || !FIN || !FIN.subjects) return;
    var subs = FIN.subjects.filter(function (s) { return finFilter === "all" || s.id === finFilter; });
    var hi = "", exams = "", prac = "";
    subs.forEach(function (s) {
      var models = s.items.filter(function (it) { return it.kind === "models" || it.kind === "practice"; });
      var sols = s.items.filter(function (it) { return it.kind === "solutions"; });
      var vids = s.items.filter(function (it) { return it.kind === "videos"; });
      var past = s.items.filter(function (it) { return it.kind === "papers"; });
      var used = {}, rows = "", spareModels = [], fixed = FIN_MODELS[s.id] || [];
      var fixedIds = {};
      fixed.forEach(function (m) { if (m.cat) fixedIds[m.paper] = 1; });
      if (fixed.length) rows = fixed.map(finModelRow).join("");
      models.forEach(function (m) {
        if (fixedIds[m.id]) return;
        var hits = finMatch(m, sols, used);
        if (hits.length) rows += finPair(m, hits);
        else spareModels.push(m);
      });
      var leftover = sols.filter(function (sl, i) { return !used[i]; });
      /* only models with no solution belong in the practice list - a paired model is already on the page above */
      var spare = spareModels.slice();
      var drive = FIN_DRIVE[s.id];
      hi += '<section class="fin-subj"><div class="fin-head"><b>' + esc(s.name) + '</b></div>';
      if (drive) {
        hi += '<a class="fin-drive" href="' + esc(drive.href) + '" target="_blank" rel="noopener">' +
          '<b>Solutions for the models</b><span>' + esc(drive.note) + '</span><span class="go">Open the folder \u2192</span></a>';
      }
      if (vids.length) {
        hi += '<p class="fin-sub">The answers on video \u00b7 \u0627\u0644\u062d\u0644</p><ul class="fin-list">' + vids.map(finCard).join("") + "</ul>";
      }
      if (!models.length && !fixed.length) {
        hi += '<p class="fin-note">No model paper for this course is in the Drive yet. The past papers below are what exists.</p>';
      } else if (rows) {
        hi += '<ul class="fin-list">' + rows + "</ul>";
      }
      if (leftover.length) {
        hi += '<p class="fin-sub">Solutions in the library, not tied to one model</p><ul class="fin-list">' +
          leftover.map(function (sl) {
            return '<li><a href="#/f/' + esc(sl.id) + '">' + shownHtml(sl) + '</a><span class="fin-badge b-solutions">Solution</span></li>';
          }).join("") + "</ul>";
      }
      hi += "</section>";
      exams += finExamsHTML(s, past);
      if (spare.length) {
        prac += '<section class="fin-subj"><div class="fin-head"><b>' + esc(s.name) + '</b></div>' +
          '<ul class="fin-list">' + spare.map(finCard).join("") + "</ul></section>";
      }
    });
    if (!hi) hi = '<p class="fin-empty">Nothing in the high-yield set for this subject yet.</p>';
    box.innerHTML =
      (exams ? '<h2 class="fin-h2">Final exams by term</h2>' + exams : "") +
      '<h2 class="fin-h2">Models with their solutions</h2>' + hi +
      (prac ? '<h2 class="fin-h2">Practice and mock papers</h2>' + prac : "");
  }

  function viewFinals() {
    var html = crumbs([{ label: "Home", href: "#/" }, { label: "Finals material" }]) + backLink("#/", "subjects");
    html += '<p class="eyebrow"><span class="dot"></span>Finals material</p>';
    html += "<h1>Finals material</h1>";
    html += '<p class="lede">Every final exam, grouped by term and numbered, then the models with their solutions on the row.</p>';
    if (!FIN || !FIN.subjects || !FIN.subjects.length) {
      html += '<p class="fin-empty">This list could not be loaded. Refresh to try again.</p>';
      html += foot();
      app.innerHTML = html;
      return;
    }
    html += finChips();
    html += '<div id="fin-body"></div>';
    html += foot();
    app.innerHTML = html;
    renderFinals();
  }

  /* ---------- games: the question bank ---------- */
  var GQ = null, GTOPIC = {}, GSUBJ = [];
  function loadQuiz() {
    if (GQ) return Promise.resolve(GQ);
    return fetch("./games/questions." + BUILD + ".json", { cache: "force-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return null;
        GQ = d;
        d.topics.forEach(function (t) { GTOPIC[t.id] = t; });
        GSUBJ = d.subjects;
        return d;
      })
      .catch(function () { return null; });
  }
  function quizProgress() {
    var st = { topics: {}, runs: 0 };
    try { var raw = localStorage.getItem("acu.quiz.v1"); if (raw) st = JSON.parse(raw); } catch (e) {}
    if (!st.topics) st.topics = {};
    return st;
  }
  function saveQuiz(st) { try { localStorage.setItem("acu.quiz.v1", JSON.stringify(st)); } catch (e) {} }
  function topicAcc(st, id) {
    var t = st.topics[id];
    if (!t || !(t.r + t.w)) return null;
    return t.r / (t.r + t.w);
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  }
  function viewGames() {
    var html = crumbs([{ label: "Home", href: "#/" }, { label: "Games" }]) + backLink("#/", "subjects");
    html += '<p class="eyebrow"><span class="dot"></span>Between study sessions</p>';
    html += "<h1>Games</h1>";
    html += '<p class="lede">A question bank built from his own lectures and sheets. Every question carries the lecture it came from.</p>';
    html += '<div id="games-body"><p class="fin-empty">Loading the questions\u2026</p></div>';
    html += foot();
    app.innerHTML = html;
    var body = byId("games-body");
    function boot(d) {
      if (!d) { body.innerHTML = '<p class="fin-empty">The question bank could not be loaded. Refresh to try again.</p>'; return; }
      startScreen();
    }
    if (GQ) boot(GQ); else loadQuiz().then(boot);

    function startScreen() {
      var st = quizProgress();
      var total = GQ.count || GQ.questions.length;
      var h = '<p class="q-count">' + total + " questions \u00b7 " + GSUBJ.length + " subjects \u00b7 " + GQ.topics.length + " topics</p>";
      h += '<div class="q-modes">';
      [["quick", "Quick 10", "Ten random questions"], ["topic", "Topic drill", "Only one topic you pick"],
       ["timed", "Timed", "Ten questions against the clock"], ["weak", "Weakest first", "The topics you score lowest on"],
       ["full", "Full run", "Every question in the subject you pick"]].forEach(function (m) {
        h += '<button type="button" class="q-mode" data-mode="' + m[0] + '"><b>' + m[1] + "</b><span>" + m[2] + "</span></button>";
      });
      h += "</div>";
      h += '<div class="q-subj"><span class="q-lbl">Subject</span>';
      h += '<button type="button" class="q-chip on" data-subj="">All seven</button>';
      GSUBJ.forEach(function (s) {
        h += '<button type="button" class="q-chip" data-subj="' + esc(s.id) + '">' + esc(s.name) + "</button>";
      });
      h += "</div>";
      h += '<div class="q-topicrow" id="q-topicrow" hidden><span class="q-lbl">Topic</span><select id="q-topic"></select></div>';
      if (st.runs) h += '<p class="q-note">' + st.runs + " runs finished on this device.</p>";
      body.innerHTML = h;
      var subject = "";
      function fillTopics() {
        var sel = byId("q-topic");
        sel.innerHTML = "";
        GQ.topics.filter(function (t) { return !subject || t.s === subject; }).forEach(function (t) {
          var o = document.createElement("option"); o.value = t.id; o.textContent = t.name; sel.appendChild(o);
        });
      }
      Array.prototype.forEach.call(body.querySelectorAll(".q-chip"), function (c) {
        c.addEventListener("click", function () {
          Array.prototype.forEach.call(body.querySelectorAll(".q-chip"), function (x) { x.classList.remove("on"); });
          c.classList.add("on"); subject = c.getAttribute("data-subj"); fillTopics();
        });
      });
      Array.prototype.forEach.call(body.querySelectorAll(".q-mode"), function (b) {
        b.addEventListener("click", function () {
          var mode = b.getAttribute("data-mode");
          if (mode === "topic") {
            byId("q-topicrow").hidden = false; fillTopics();
            byId("q-topic").focus();
            var go = byId("q-topic-go");
            if (!go) {
              var btn = document.createElement("button");
              btn.type = "button"; btn.className = "btn primary"; btn.id = "q-topic-go"; btn.textContent = "Start";
              byId("q-topicrow").appendChild(btn);
              btn.addEventListener("click", function () { run(mode, subject, byId("q-topic").value); });
            }
            return;
          }
          run(mode, subject, "");
        });
      });
    }

    function pool(mode, subject, topic, st) {
      var base = GQ.questions.filter(function (q) {
        if (subject && q.s !== subject) return false;
        if (mode === "topic" && q.t !== topic) return false;
        return true;
      });
      if (mode === "full") return shuffle(base.slice());
      if (mode === "weak") {
        var by = {};
        base.forEach(function (q) { (by[q.t] = by[q.t] || []).push(q); });
        var order = Object.keys(by).sort(function (a, b) {
          var aa = topicAcc(st, a), bb = topicAcc(st, b);
          return (aa == null ? 1.1 : aa) - (bb == null ? 1.1 : bb);
        });
        var picked = [];
        order.slice(0, 3).forEach(function (t) { picked = picked.concat(shuffle(by[t].slice()).slice(0, 4)); });
        return shuffle(picked);
      }
      return shuffle(base.slice()).slice(0, 10);
    }

    function run(mode, subject, topic) {
      var st = quizProgress();
      var list = pool(mode, subject, topic, st);
      if (!list.length) { body.innerHTML = '<p class="fin-empty">No questions in that pick.</p>'; return; }
      var idx = 0, right = 0, wrongTopics = {};
      renderQ();
      function renderQ() {
        if (idx >= list.length) return finish();
        var q = list[idx];
        var opts = q.ty === "tf" ? ["True", "False"] : q.o;
        var h = '<div class="q-run"><div class="q-runhead"><span class="q-lbl">' + (mode === "full" ? "Question " : "") + (idx + 1) + " of " + list.length + "</span>" +
          '<span class="q-score">' + right + " right</span>" +
          (mode === "timed" ? '<span class="q-clock" id="q-clock">' + (q.tsec || 20) + "s</span>" : "") + "</div>";
        h += '<p class="q-stem">' + esc(q.q) + "</p>";
        h += '<div class="q-opts">';
        opts.forEach(function (o, i) {
          h += '<button type="button" class="q-opt" data-i="' + i + '"><span class="q-key">' + String.fromCharCode(65 + i) + "</span>" + esc(capFirst(o)) + "</button>";
        });
        h += "</div><div class=\"q-fb\" id=\"q-fb\" aria-live=\"polite\"></div>";
        h += '<div class="q-actions"><button type="button" class="btn primary" id="q-next" hidden>Next</button></div></div>';
        body.innerHTML = h;
        var answered = false, timer = null, left = q.tsec || 20;
        if (mode === "timed") {
          timer = setInterval(function () {
            left -= 1;
            var el = byId("q-clock");
            if (el) el.textContent = left + "s";
            if (left <= 0) { clearInterval(timer); if (!answered) answer(-1); }
          }, 1000);
        }
        function answer(choice) {
          if (answered) return;
          answered = true;
          if (timer) clearInterval(timer);
          var ok = choice === q.a;
          var t = st.topics[q.t] || (st.topics[q.t] = { r: 0, w: 0 });
          if (ok) { right += 1; t.r += 1; } else { t.w += 1; wrongTopics[q.t] = (wrongTopics[q.t] || 0) + 1; }
          saveQuiz(st);
          Array.prototype.forEach.call(body.querySelectorAll(".q-opt"), function (b, i) {
            b.disabled = true;
            if (i === q.a) b.classList.add("ok");
            if (i === choice && !ok) b.classList.add("bad");
          });
          var fb = byId("q-fb");
          var why = (!ok && choice >= 0 && q.w && q.w[choice]) ? q.w[choice] : "";
          fb.innerHTML = '<p class="q-verdict">' + (ok ? "Right." : choice < 0 ? "Time ran out." : "Not that one.") + "</p>" +
            (why ? '<p class="q-why" dir="auto" lang="ar">' + esc(why) + "</p>" : "") +
            '<p class="q-r" dir="auto">' + esc(q.r || "") + "</p>" +
            '<p class="q-src">' + esc(q.src || "") + "</p>";
          byId("q-next").hidden = false;
          byId("q-next").focus();
        }
        Array.prototype.forEach.call(body.querySelectorAll(".q-opt"), function (b) {
          b.addEventListener("click", function () { answer(+b.getAttribute("data-i")); });
        });
        byId("q-next").addEventListener("click", function () { idx += 1; renderQ(); });
      }
      function finish() {
        st.runs = (st.runs || 0) + 1; saveQuiz(st);
        var ids = Object.keys(wrongTopics).sort(function (a, b) { return wrongTopics[b] - wrongTopics[a]; }).slice(0, 3);
        var h = '<div class="q-end"><p class="q-endscore">' + right + " of " + list.length + " right</p>";
        if (ids.length) {
          h += '<p class="q-lbl">Worth another look</p><ul class="q-worst">';
          ids.forEach(function (id) {
            var t = GTOPIC[id] || { name: id, src: "", s: "" };
            var href = "#/s/" + esc(t.s) + "?q=" + encodeURIComponent(t.name);
            h += '<li><a href="' + href + '">' + esc(t.name) + "</a><span>" + esc(t.src || "") + "</span></li>";
          });
          h += "</ul>";
        } else {
          h += '<p class="q-note">Nothing went wrong in that run.</p>';
        }
        h += '<div class="q-actions"><button type="button" class="btn primary" id="q-again">Another run</button></div></div>';
        body.innerHTML = h;
        byId("q-again").addEventListener("click", startScreen);
      }
    }
  }

  /* ---------- timetable ---------- */
  function viewTimetable() {
    var ex = nextExam();
    var list = examList();
    var html = crumbs([{ label: "Home", href: "#/" }, { label: "Exam timetable" }]) + backLink("#/", "subjects");
    html += '<p class="eyebrow"><span class="dot"></span>Fall 2026</p>';
    html += "<h1>Exam timetable</h1>";
    html += '<p class="lede">Published 16 December: six of the seven exams, 26 December to 17 January. English sits on 23 December.</p>';

    if (ex) {
      html += '<div class="exam-hero"><span class="lbl">Next exam \u00b7 ' + esc(countdownPhrase()) + '</span>' +
        '<div class="who">' + esc(ex.course) + " \u00b7 " + esc(ex.code) + "</div>" +
        '<div class="when">' + esc(ex.day_label) + " \u00b7 " + esc(ex.time_label) + "</div>" +
        (ex.halls ? '<details class="ex-halls hero"><summary>Halls \u00b7 ' + (ex.students ? ex.students + " students" : "rooms") + '</summary><p>' + esc(ex.halls) + "</p></details>" : "") +
        (ex.note ? '<div class="note">' + esc(ex.note) + "</div>" : "") +
        (ex.id === "eng" ? '<div class="row"><span class="chip his">His sitting</span></div>' : "") + "</div>";
    }
    html += '<div class="sechead"><h2>Full schedule</h2></div>';
    html += '<div class="sched">';
    list.forEach(function (e) {
      var isNext = ex && e.id === ex.id;
      html += '<div class="ex' + (isNext ? " next" : "") + (e.date ? "" : " pend") + '">' +
        '<span class="c">' + esc(e.course) + "</span>" +
        '<span class="m"><span>' + esc(e.code) + "</span>" +
        (e.date
          ? '<span class="dotsep">\u00b7</span><b>' + esc(e.day_label) + "</b>" +
            '<span class="dotsep">\u00b7</span><span>' + esc(e.time_label) + "</span>"
          : '<span class="dotsep">\u00b7</span><span>date not announced</span>') +
        "</span>" +
        (e.halls ? '<details class="ex-halls"><summary>Halls \u00b7 ' + (e.students ? e.students + " students" : "rooms") + '</summary><p>' + esc(e.halls) + "</p></details>" : "") +
        (e.note ? '<span class="hnote">' + esc(e.note) + "</span>" : "") +
        "</div>";
    });
    html += "</div>";
    html += englishSittings();
    html += '<p class="tnote">' + (TT.footnote || "") + "</p>";

    html += foot();
    app.innerHTML = html;
  }

  function englishSittings() {
    var rows = (TT.levels && TT.levels.rows) || [];
    if (!rows.length) return "";
    var html = '<section class="sittings" aria-label="English sittings, every level">' +
      '<h2 class="sit-head">All levels \u00b7 21 to 23 December</h2>' +
      '<table class="sit-table"><thead><tr><th>Day</th><th>Time</th><th>Level and faculties</th></tr></thead><tbody>';
    rows.forEach(function (r) {
      html += "<tr><td>" + esc(r[0] || "\u2014") + "</td><td>" + esc(r[1] || "\u2014") + "</td><td>" + esc(r[2] || "") + "</td></tr>";
    });
    html += "</tbody></table></section>";
    return html;
  }

  function statusChip(e) {
    if (e.status === "confirmed") return '<span class="chip done">Confirmed</span>';
    if (e.status === "window") return '<span class="chip warm">Window only</span>';
    return '<span class="chip mute">Not announced</span>';
  }

  /* ---------- search ---------- */
  function runSearch(q, scope) {
    q = q.trim().toLowerCase();
    if (q.length < 2) return [];
    var words = q.split(/\s+/);
    var out = [];
    for (var i = 0; i < INDEX.length; i++) {
      var it = INDEX[i];
      if (scope && it.s.id !== scope) continue;
      var ok = true;
      for (var w = 0; w < words.length; w++) if (it.key.indexOf(words[w]) === -1) { ok = false; break; }
      if (ok) out.push(it);
    }
    out.sort(function (a, b) {
      var an = a.f.name.toLowerCase(), bn = b.f.name.toLowerCase();
      var ai = an.indexOf(q), bi = bn.indexOf(q);
      if (ai !== bi) return (ai === -1 ? 9999 : ai) - (bi === -1 ? 9999 : bi);
      return an < bn ? -1 : 1;
    });
    return out;
  }

  function resultsHtml(items, q) {
    if (!items.length) return '<div class="empty" role="status"><b>No matching files</b><p>Try a shorter title, a subject code or another word.</p></div>';
    return '<p class="res-count" role="status">' + items.length + ' result' + (items.length === 1 ? '' : 's') + '</p>' + pageRows('results', items);
  }

  function wireSearch(inputId, where, s, sec) {
    var box = document.querySelector('[data-search="' + inputId + '"]');
    if (!box) return;
    var basePage = document.documentElement.getAttribute("data-page");
    var input = byId(inputId), timer;
    var target = byId(where === "home" ? "home-search-res" : where === "subject" ? "subject-search-res" : "section-search-res");
    var rest = byId(where === "home" ? "home-rest" : where === "subject" ? "subject-rest" : "sec-body");
    function update(sync) {
      if (!input.isConnected) return;
      var q = input.value.slice(0,160);
      var key = "#" + active.path + (q ? "?q=" + encodeURIComponent(q) : "");
      if (sync && active.key !== key) {
        if (active.q.trim().length < 2) remember();
        history.replaceState(null, "", key);
        active.q = q; active.key = key;
      }
      box.classList.toggle("has", !!q);
      var searching = q.trim().length >= 2;
      if (rest) rest.hidden = searching;
      if (!searching) {
        if (DECOR === "3" && basePage) document.documentElement.setAttribute("data-page", basePage);
        target.innerHTML = '';
        if (sync && rest) {
          var plain = routeState(active.key);
          rest.querySelectorAll('details[data-state]').forEach(function(d) { d.open = !!plain.opened[d.dataset.state]; });
        }
        return;
      }
      var hits = runSearch(q, where === "home" ? null : s.id);
      if (where === "section") hits = hits.filter(function (it) { return it.sec.id === sec.id; });
      if (DECOR === "3") document.documentElement.setAttribute("data-page", hits.length ? "search" : "empty");
      target.innerHTML = resultsHtml(hits, q);
    }
    input.addEventListener('input', function() { clearTimeout(timer); timer = setTimeout(function(){ update(true); },100); });
    input.addEventListener('keydown', function(e) { if (e.key === 'Enter') { clearTimeout(timer); update(true); } });
    box.querySelector('.clr').addEventListener('click', function() { clearTimeout(timer); input.value=''; update(true); input.focus(); });
    update(false);
  }

  /* ---------- misc ---------- */
  function prettyDate(iso) {
    var m = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var d = /^([0-9]{4})-([0-9]{2})-([0-9]{2})/.exec(iso);
    return d && m[+d[2]-1] ? (+d[3] + " " + m[+d[2]-1] + " " + d[1]) : "Date not listed";
  }

  /* One fixed line per page, picked from the path so it never changes between visits. */
  /* Not rendered: every line in this list was written by the agent, not by him,
     so it is out of the build until he approves specific lines. Kept here so
     nothing is lost. */
  var FOOT_LINES = [
    "You don't have to understand it all tonight. There's always a next page.",
    "Confusion is what learning feels like from the inside.",
    "Small repeated effort beats one heroic night.",
    "Done badly today is still further than perfect tomorrow.",
    "You are allowed to start again as many times as it takes.",
    "The page you are avoiding is usually the one that matters.",
    "Nobody remembers the night you almost gave up.",
    "Understanding arrives late, and then all at once.",
    "Reading it twice is not a waste. It is the work.",
    "You are further along than you think, and slower than you hoped. Both are fine.",
    "A mark is a measurement, not a verdict.",
    "Come back to it tomorrow with a clearer head.",
    "The hour you put in counts, even when it does not feel like it did.",
    "If it is not clicking, the explanation is often the problem, not you.",
    "Ask the question you think is too simple to ask.",
    "Leave tomorrow's you a note: what you got, and what you did not."
  ];
  function footLine() {
    var path = (active && active.path) || (location.hash || "#/").replace(/[?#].*$/, "");
    var h = 0;
    for (var i = 0; i < path.length; i++) { h = (h * 31 + path.charCodeAt(i)) % 1000003; }
    return FOOT_LINES[h % FOOT_LINES.length];
  }
  function foot() {
    return '<footer class="foot"><div class="foot-block">' +
      '<img class="foot-mh" src="./assets/mh-mark-ink.svg" alt="MH">' +
      '<span class="foot-rule" aria-hidden="true"></span>' +
      '<p class="foot-extra"><a href="#/more">Extra <span class="fx-sub">GPA \u00b7 Games</span></a></p></div></footer>' + sheetStamp();
  }

  function viewMore() {
    var html = crumbs([{ label: "Home", href: "#/" }, { label: "Extra" }]) + backLink("#/", "subjects");
    html += '<p class="eyebrow"><span class="dot"></span>Extra</p>';
    html += "<h1>Extra</h1>";
    html += '<p class="lede">Three tools that are not part of the daily route through the hub.</p>';
    html += '<div class="more-grid">' +
      '<a class="exams-card" href="#/videos"><span class="exams-card-lbl">VIDEOS</span>' +
      '<span class="exams-card-main"><b>All videos</b><span>Every video on the site in one flat list, newest first.</span></span>' +
      '<span class="go">Open \u203a</span></a>' +
      '<a class="exams-card" href="#/gpa"><span class="exams-card-lbl">GPA</span>' +
      '<span class="exams-card-main"><b>GPA</b><span>Your final-exam weights and marks, worked out on this device only.</span></span>' +
      '<span class="go">Open \u203a</span></a>' +
      '<a class="exams-card" href="#/games"><span class="exams-card-lbl">GAMES</span>' +
      '<span class="exams-card-main"><b>Games</b><span>Question drills built from the lectures and sheets, with scores kept on this device.</span></span>' +
      '<span class="go">Open \u203a</span></a>' +
      '</div>';
    html += foot();
    app.innerHTML = html;
  }

  /* only the rows that really are videos: a PDF filed in a group called
     "Lectures & Videos" is not one */
  function isRealVideo(f) {
    return f.kind === "video" || !!f.video || /\.(mp4|mov|m4v|webm)$/i.test(String(f.name || ""));
  }
  /* one flat list of every video on the site, newest first, nothing to open */
  function viewAllVideos() {
    var items = [];
    CAT.subjects.forEach(function (s) {
      s.sections.forEach(function (sec) {
        sec.groups.forEach(function (g) {
          g.files.forEach(function (f) {
            if (isRealVideo(f)) items.push({ f: f, s: s, sec: sec });
          });
        });
      });
    });
    items.sort(function (a, b) {
      var da = String(a.f.date || ""), db = String(b.f.date || "");
      if (da !== db) return da < db ? 1 : -1;
      return videoTitle(a.f, a.s).localeCompare(videoTitle(b.f, b.s));
    });
    var rows = items.map(function (it) {
      var f = it.f, s = it.s;
      var href = "#/f/" + encodeURIComponent(f.id) + "?from=" + encodeURIComponent(active.key);
      var shot = f.thumb
        ? '<img class="fshot" src="./' + esc(f.thumb) + BUILDQ + '" alt="" loading="lazy" decoding="async">'
        : "";
      return '<a class="frow k-' + esc(f.kind || "video") + '" href="' + esc(href) + '">' + shot +
        '<span class="fmain"><span class="fname">' + esc(videoTitle(f, s)) + '</span>' +
        '<span class="fpath">' + esc(s.name + " \u203a " + it.sec.title) + '</span>' +
        '<span class="fsub">' + esc(f.date ? prettyDate(f.date) : "Date not listed") + '</span></span>' +
        badge(f) + '</a>';
    }).join("");
    var html = crumbs([{ label: "Home", href: "#/" }, { label: "All videos" }]) + backLink("#/", "subjects");
    html += '<p class="eyebrow"><span class="dot"></span>\u0643\u0644 \u0627\u0644\u0641\u064a\u062f\u064a\u0648\u0647\u0627\u062a</p>';
    html += "<h1>All videos</h1>";
    html += '<p class="lede">' + items.length + ' videos, newest first, no folders. Every one of them on this page; tap a row to play it.</p>';
    html += '<div class="flist">' + rows + "</div>";
    html += foot();
    app.innerHTML = html;
  }

  /* ================= Chemistry study page ================= */
  /* Every row is found in the catalogue by name, so nothing is invented: a row
     whose file is not in the library says so instead of linking nowhere. */
  var CHEM_STEPS = [
    { n: "49", title: "Unit 1 \u00b7 the lesson", film: "49 - Chemistry - Video", docs: ["Chemistry - 01 - Lubrication and Lubricants"] },
    { n: "47", title: "Unit 1 \u00b7 the tests and the properties", film: "47 - Chemistry - Unit 1 - The tests", docs: ["Chemistry - 02 - Lubrication and lubricants - Part 02"] },
    { n: "48", title: "Unit 1 \u00b7 what a lubricant is", film: "Chemistry - Unit 01 - What a lubricant is", docs: ["Chemistry - 01 - Lubrication and lubricants - Part 01"] },
    { n: "45", title: "Unit 1 \u00b7 greases and practice", film: "Chemistry - Unit 01 - Greases", docs: ["Chemistry - 10 - Lubricant (slides)", "Chemistry - 09 - Lubricant 2 (slides)"] },
    { n: "52", title: "Unit 2 \u00b7 from the kiln to the indices", film: "52 - Chemistry - Unit 2 - From the kiln", docs: ["Chemistry - 03 - Building materials mortar and cement - Part 01"] },
    { n: "53", title: "Unit 2 \u00b7 mortar and cement", film: "53 - Chemistry - Unit 2 - Mortar", docs: ["Chemistry - 04 - Building materials mortar and cement - Part 02"] },
    { n: "55", title: "Unit 2 \u00b7 the tests and the other cements", film: "Chemistry - Unit 02 - The tests", docs: ["Chemistry - 02 - Building Materials - Mortar and Cement"] },
    { n: "56", title: "Unit 3 \u00b7 gases 01 \u00b7 variables and laws", film: "", docs: ["Chemistry - 02 - Ideal Gases, Gas Laws", "Chemistry - 05 - Ideal gases - Part 01"] },
    { n: "57", title: "Unit 3 \u00b7 gases 02 \u00b7 mixtures, water vapour and air", film: "", docs: ["Chemistry - 04 - Ideal Gases, Daltons Law", "Chemistry - 05 - Humidity and Relative Humidity", "Chemistry - 06 - Ideal gases - Part 02"] },
    { n: "58", title: "Unit 3 \u00b7 gases 03 \u00b7 Graham and real gases", film: "", docs: ["Chemistry - 07 - Ideal gases - Part 03", "Chemistry - 06 - Real Gases", "Chemistry - 09 - Real Gases - Vander"] },
    { n: "59", title: "Unit 4 \u00b7 01 \u00b7 heat and combustion", film: "Chemistry - Unit 04 - Thermochemistry", docs: ["07 - Thermochemistry and Combustion", "Chemistry - 04 - Thermochemistry and Combustion"] },
    { n: "60", title: "Unit 4 \u00b7 02 \u00b7 combustion heat and Hess", film: "", docs: ["10 - Thermochemistry and Combustion"] },
    { n: "61", title: "Unit 4 \u00b7 03 \u00b7 material balance with air", film: "", docs: ["10 - Thermochemistry and Combustion"] }
  ];
  var CHEM_AC = {
    film: "57",
    pages: { file: "Chemistry (BSE008n) - Solved Sheets - typeset PDF", page: 33, span: "pages 33 to 37, problems 61 to 64" },
    rows: [
      { prefix: "Chemistry - 08 - Ideal gases - Part 04 - Air Conditioning", note: "The explanation: the air-conditioning lecture" },
      { prefix: "Chemistry - 08 - Section 05 - Ideal Gases (Air conditioning)", note: "The problems themselves, unsolved" }
    ]
  };
  var CHEM_PROBLEMS = [
    { prefix: "50 - Chemistry - Video", note: "Six Unit 1 problems solved in full" },
    { prefix: "51 - Chemistry - Video", note: "The ten-question Unit 1 test, with the reason under each option" },
    { prefix: "54 - Chemistry - Unit 2 - The example", note: "The worked cement example" },
    { prefix: "Chemistry (BSE008n) - Solved Sheets - typeset PDF", note: "306 solved items, typeset" },
    { prefix: "Extra - Solved sheets and practice index", note: "The index into those solutions" }
  ];
  var CHEM_MISSING = [
    "No solved-problems film exists for the Unit 2, Unit 3 or Unit 4 sheets, and none for any past paper. Unit 1 is the only unit with one.",
    "The air-conditioning problems have no film of their own: two of the four are in the last minutes of film 57, and two exist only in the solved PDF.",
    "No film covers Sheet 1, Sheet 2, Sheet 3, the thermochemistry sheet, the two cement quizzes or the eight past papers.",
    "Films 56, 57, 58, 60 and 61 (gases 01 to 03, combustion heat and Hess, material balance) are not in the library yet, so those steps show their lecture notes only."
  ];
  function chemSubject() { return SUBJ.chem; }
  function chemFiles() {
    var s = chemSubject(), out = [];
    s.sections.forEach(function (sec) { sec.groups.forEach(function (g) { g.files.forEach(function (f) { out.push({ f: f, s: s, sec: sec, g: g }); }); }); });
    return out;
  }
  function chemFind(prefix) {
    if (!prefix) return null;
    var hit = chemFiles().filter(function (it) { return it.f.name.indexOf(prefix) === 0; });
    if (hit.length) return hit[0];
    hit = chemFiles().filter(function (it) { return it.f.name.indexOf(prefix) >= 0; });
    return hit.length ? hit[0] : null;
  }
  function chemRow(it, label) {
    return '<a class="c-row" href="#/f/' + encodeURIComponent(it.f.id) + '">' +
      '<span class="c-main"><span class="c-title">' + esc(label || shownName(it.f)) + "</span>" +
      '<span class="c-meta">' + esc(it.f.date ? prettyDate(it.f.date) : "") + "</span></span>" +
      '<span class="c-badge">' + esc(it.f.label || (isVideoFile(it.f, it.g && it.g.name) ? "MP4" : "PDF")) + "</span></a>";
  }
  function chemMissingRow(text) {
    return '<div class="c-row c-row-missing"><span class="c-main"><span class="c-title">' + esc(text) + "</span></span></div>";
  }
  function viewChem() {
    var s = chemSubject();
    var html = crumbs([{ label: "Home", href: "#/" }, { label: "Chemistry" }]);
    html += '<p class="eyebrow">BSE008n \u00b7 Chemistry</p>';
    html += "<h1>Chemistry, in the order you study it</h1>";
    html += '<p class="lede">The explanation first, all of it, in teaching order. Then the problems that matter, air conditioning first, each with its solution underneath. Where something is missing, the page says so.</p>';
    html += '<nav class="c-jump"><a href="#/chem-e">Explanation</a><a href="#/chem-p">Problems</a><a href="#/chem-m">What is missing</a></nav>';

    html += '<h2 class="c-h2" id="chem-e">1 \u00b7 Explanation, in teaching order</h2>';
    CHEM_STEPS.forEach(function (st) {
      html += '<section class="c-step"><div class="c-step-head"><span class="c-n">' + esc(st.n) + "</span><b>" + esc(st.title) + "</b></div>";
      var film = st.film ? chemFind(st.film) : null;
      if (film) html += chemRow(film, "Film " + st.n + " \u00b7 " + st.title);
      else html += chemMissingRow("Film " + st.n + " is not in the library yet \u2014 the notes below cover this step.");
      st.docs.forEach(function (p) { var it = chemFind(p); if (it) html += chemRow(it); });
      html += "</section>";
    });

    html += '<h2 class="c-h2" id="chem-p">2 \u00b7 The problems, air conditioning first</h2>';
    html += '<section class="c-step c-step-ac"><div class="c-step-head"><span class="c-n">AC</span><b>Air conditioning and psychrometry</b></div>';
    html += chemMissingRow("The air-conditioning film, 57, is not in the library yet. Two of the four problems are in its last minutes; all four are in the solved PDF, pages 33 to 37.");
    CHEM_AC.rows.forEach(function (r) { var it = chemFind(r.prefix); if (it) html += chemRow(it, r.note + " \u00b7 " + shownName(it.f)); });
    var sol = chemFind(CHEM_AC.pages.file);
    if (sol) {
      html += '<a class="c-row c-row-deep" href="#/r/' + esc(sol.f.id) + '">' +
        '<span class="c-main"><span class="c-title">Solutions \u00b7 ' + esc(CHEM_AC.pages.span) + "</span>" +
        '<span class="c-meta">' + esc(shownName(sol.f)) + " \u00b7 opens on the page, not at the start</span></span>" +
        '<span class="c-badge">PDF</span></a>';
    }
    html += "</section>";
    CHEM_PROBLEMS.forEach(function (p) {
      var it = chemFind(p.prefix);
      if (it) html += chemRow(it, p.note + " \u00b7 " + shownName(it.f));
    });
    html += '<p class="c-note">Film 46 is a shorter cut of the same ten questions as 51, and 62 is the short version of 59 to 61, so neither is listed here.</p>';
    var blanks = chemFiles().filter(function (it) { return it.sec.id === "02" && it.g.name === "02 - Unsolved Questions" && /SHEET|Sheet|Section|Ideal gas|quiz/i.test(it.f.name); });
    if (blanks.length) {
      html += '<h3 class="c-h3">The blank sheets \u00b7 unsolved, to attempt</h3>';
      blanks.forEach(function (it) { html += chemRow(it); });
    }

    html += '<h2 class="c-h2" id="chem-m">3 \u00b7 What is missing</h2><ul class="c-missing">' +
      CHEM_MISSING.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>";
    html += foot();
    app.innerHTML = html;
  }


  /* ---------- full-screen reader: one surface, its own scroll ---------- */
  function readerPagesHtml(f) {
    var imgs = "";
    for (var pi = 1; pi <= f.pages; pi++) {
      imgs += '<img class="rpage" id="rp' + pi + '" src="./pages/' + encodeURIComponent(f.id) + '/page-' +
        ("00" + pi).slice(-3) + '.jpg' + BUILDQ + '" alt="Page ' + pi + ' of ' + f.pages + '" loading="' + (pi < 3 ? "eager" : "lazy") + '">';
    }
    return '<div class="rpages" data-pages="' + f.pages + '">' + imgs + "</div>";
  }
  /* A citation can point at a page: ?p=42 opens the reader on page 42. */
  function pageParam() {
    var m = /[?&]p=(\d+)/.exec(location.search) || /[?&]p=(\d+)/.exec(location.hash);
    return m ? Number(m[1]) : 0;
  }
  function viewReader(id) {
    var hit = fileById(id);
    if (!hit) { viewNotFound(); return; }
    var f = hit.f, s = hit.s;
    var title = headingName(f);
    var isVideo = !!(f.video || f.kind === "video");
    var back = "#/f/" + encodeURIComponent(f.id);
    var body, bar = "";
    if (f.video) {
      body = '<div class="rmedia"><video controls playsinline autoplay preload="metadata"' +
        (f.thumb ? ' poster="./' + esc(f.thumb) + BUILDQ + '"' : '') + '>' +
        '<source src="' + esc(mediaSrc(f.video)) + '" type="video/mp4">Your browser cannot play this video.</video></div>';
    } else if (f.pages) {
      body = readerPagesHtml(f);
      bar = '<div class="rbar"><button type="button" class="rbtn" data-rp="-1" aria-label="Previous page">&#8593;</button>' +
        '<span class="rcount"><b id="rcur">1</b> / ' + f.pages + '</span>' +
        '<button type="button" class="rbtn" data-rp="1" aria-label="Next page">&#8595;</button></div>';
    } else {
      body = '<iframe class="rframe" src="' + esc(f.web) + '" title="' + esc(title) + '" allowfullscreen loading="eager"></iframe>';
    }
    var html = '<div class="reader" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
      '<div class="rhead"><button type="button" class="rclose" data-rclose aria-label="Close the reader">&#10005;</button>' +
      '<span class="rtitle">' + esc(title) + '</span>' +
      '<img class="reader-mh" src="./assets/mh-mark-ink.svg" alt="MH" aria-hidden="true">' +
      '<a class="rdl" href="' + esc(f.download) + '" target="_blank" rel="noopener" download aria-label="Download">&#8595;</a></div>' +
      '<div class="rbody" id="rbody">' + body + '</div>' + bar + '</div>';
    app.innerHTML = html;
    document.body.classList.add("reader-on");
    var rb = document.getElementById("rbody");
    var cur = document.getElementById("rcur");
    function close() {
      if (cameFrom && cameFrom.indexOf("#/f/") === 0) history.back();
      else location.replace(back);
    }
    app.querySelectorAll("[data-rclose]").forEach(function (b) { b.addEventListener("click", close); });
    document.addEventListener("keydown", function esc(ev) {
      if (ev.key === "Escape") { document.removeEventListener("keydown", esc); close(); }
    });
    if (f.pages && rb) {
      var total = f.pages, at = 1;
      function topOf(el) { return el.getBoundingClientRect().top - rb.getBoundingClientRect().top + rb.scrollTop; }
      function jump(n) {
        at = Math.max(1, Math.min(total, n));
        var el = document.getElementById("rp" + at);
        if (el) {
          rb.scrollTo({ top: topOf(el), behavior: "smooth" });
          el.classList.remove("turned");
          void el.offsetWidth;
          el.classList.add("turned");
        }
        if (cur) cur.textContent = at;
      }
      app.querySelectorAll("[data-rp]").forEach(function (b) {
        b.addEventListener("click", function () { jump(at + Number(b.getAttribute("data-rp"))); });
      });
      var want = pageParam();
      var seatLock = false;
      if (want > 1) {
        seatLock = true;
        at = Math.max(1, Math.min(total, want));
        /* page images have no height until they load, so re-seat the page
           once they arrive, and stop as soon as he scrolls himself */
        var settleOn = true;
        function settle() {
          if (!settleOn) return;
          at = Math.max(1, Math.min(total, want));
          var el2 = document.getElementById("rp" + at);
          if (el2) rb.scrollTop = topOf(el2);
          if (cur) cur.textContent = at;
        }
        ["wheel", "touchstart", "keydown", "mousedown"].forEach(function (ev) {
          rb.addEventListener(ev, function () { settleOn = false; seatLock = false; }, { passive: true });
        });
        settle();
        Array.prototype.forEach.call(rb.querySelectorAll("img"), function (im) {
          if (!im.complete) im.addEventListener("load", settle, { once: true });
        });
        window.addEventListener("load", settle, { once: true });
        setTimeout(settle, 400);
        setTimeout(settle, 1200);
        setTimeout(function () { seatLock = false; }, 1800);
      }
      var ticking = false;
      rb.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          ticking = false;
          /* while a ?p= link is being seated, the page under the finger is not
             the page he asked for; do not let the scroll recount overwrite it */
          if (seatLock) return;
          var mid = rb.scrollTop + rb.clientHeight * 0.35, n = 1;
          for (var i = 1; i <= total; i++) {
            var el = document.getElementById("rp" + i);
            if (el && topOf(el) <= mid) n = i;
          }
          at = n;
          if (cur) cur.textContent = n;
        });
      }, { passive: true });
    }
  }

  function viewNotFound() {
    app.innerHTML = crumbs([{ label: "Home", href: "#/" }, { label: "Not found" }]) +
      '<div class="empty">That page is not here. <a href="#/">Back to the hub</a>.</div>' + foot();
  }


  /* ---------- the four steps every video follows ---------- */
  var HOW_KEY = "acu.howto.dismissed";
  function howtoEls() {
    return { wrap: document.getElementById("howto"), bubble: document.getElementById("howto-bubble"),
             card: document.getElementById("howto-card"), back: document.getElementById("howto-backdrop"),
             x: document.getElementById("howto-x") };
  }
  function subjectHasVideo(s) {
    return s.sections.some(function (sec) {
      return sec.groups.some(function (g) { return g.files.some(function (f) { return f.video || f.kind === "video"; }); });
    });
  }
  function sectionHasVideo(sec) {
    return sec.groups.some(function (g) { return g.files.some(function (f) { return f.video || f.kind === "video"; }); });
  }
  function howtoWanted(state) {
    var parts = state.path.split("/").filter(Boolean);
    if (parts[0] === "f" && parts[1]) {
      var hit = fileById(parts[1]);
      return !!(hit && (hit.f.video || hit.f.kind === "video"));
    }
    return false;
  }
  function howtoClose(remember) {
    var e = howtoEls();
    if (!e.wrap) return;
    e.card.hidden = true; e.back.hidden = true;
    e.bubble.setAttribute("aria-expanded", "false");
    if (remember) {
      try { localStorage.setItem(HOW_KEY, "1"); } catch (err) {}
      e.wrap.hidden = true;
      document.body.classList.remove("howto-on");
    }
  }
  function howtoOpen() {
    var e = howtoEls();
    e.card.hidden = false; e.back.hidden = false;
    e.bubble.setAttribute("aria-expanded", "true");
  }
  function placeHowto() {
    var e = howtoEls();
    if (!e.wrap || e.wrap.hidden || !e.bubble) return;
    var BASE = 14, GAP = 10, H = e.bubble.offsetHeight || 44;
    var v = document.querySelector(".player video");
    var bottom = BASE;
    if (v) {
      var r = v.getBoundingClientRect();
      var bandTop = r.bottom - 56, bandBottom = r.bottom;
      var vh = window.innerHeight;
      var collides = bandBottom > vh - BASE - H && bandTop < vh - BASE;
      if (collides) {
        var lifted = vh - bandTop + GAP;
        var maxBottom = vh - 84 - H;
        bottom = Math.max(BASE, Math.min(maxBottom, lifted));
        if (bottom < BASE + 1) bottom = BASE;
      }
    }
    e.bubble.style.bottom = Math.round(bottom) + "px";
  }
  function syncHowto(state) {
    var e = howtoEls();
    if (!e.wrap) return;
    var dismissed = false;
    try { dismissed = localStorage.getItem(HOW_KEY) === "1"; } catch (err) {}
    if (dismissed || !howtoWanted(state)) {
      e.wrap.hidden = true; e.card.hidden = true; e.back.hidden = true;
      e.bubble.setAttribute("aria-expanded", "false");
      document.body.classList.remove("howto-on");
      return;
    }
    e.wrap.hidden = false;
    document.body.classList.add("howto-on");
    placeHowto();
  }
  (function () {
    var e = howtoEls();
    if (!e.wrap) return;
    e.bubble.addEventListener("click", function () {
      if (e.card.hidden) howtoOpen(); else howtoClose(false);
    });
    e.x.addEventListener("click", function () { howtoClose(true); });
    e.back.addEventListener("click", function () { howtoClose(false); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !e.card.hidden) howtoClose(false); });
    /* while a lecture is playing the bubble steps out of the way of the player controls */
    document.addEventListener("play", function (ev) { if (ev.target && ev.target.tagName === "VIDEO") document.body.classList.add("howto-hide"); }, true);
    document.addEventListener("pause", function (ev) { if (ev.target && ev.target.tagName === "VIDEO") document.body.classList.remove("howto-hide"); }, true);
    document.addEventListener("ended", function (ev) { if (ev.target && ev.target.tagName === "VIDEO") document.body.classList.remove("howto-hide"); }, true);
    window.addEventListener("scroll", placeHowto, { passive: true });
    window.addEventListener("resize", placeHowto);
  })();

  /* ---------- router ---------- */
  function route() {
    if (!CAT) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduce) document.startViewTransition(routeBody);
    else routeBody();
  }
  function routeBody() {
    if (!CAT) return;
    var state = readRoute(location.hash);
    if (active && active.key === state.key && active.from === state.from) return;
    var prev = active;
    remember();
    cameFrom = prev && prev.key || "";
    active = state; pagers = Object.create(null);
    var parts = state.path.split("/").filter(Boolean);
    setMotif(parts[0] === "s" && SUBJ[parts[1]] ? SUBJ[parts[1]].id : "hub");
    document.body.classList.remove("reader-on");
    if (DECOR === "3") {
      var pageName = !parts.length ? "home"
        : parts[0] === "timetable" ? "timetable"
        : parts[0] === "f" || parts[0] === "r" ? "file"
        : parts[0] === "s" && SUBJ[parts[1]] ? (parts.length === 2 ? "subject" : "section")
        : parts[0] === "x" && SUBJ[parts[1]] ? "section" : "empty";
      document.documentElement.setAttribute("data-page", pageName);
    }
    setTab(!parts.length ? 'home'
      : (parts[0] === 's' || parts[0] === 'courses' || parts[0] === 'x' || parts[0] === 'chem' || parts[0] === 'english' || parts[0] === 'videos' || parts[0] === 'f' || parts[0] === 'r') ? 'courses'
      : parts[0] === 'quizzes' ? 'quizzes'
      : (parts[0] === 'exams' || parts[0] === 'finals' || parts[0] === 'timetable' || parts[0] === 'gpa') ? 'exams'
      : parts[0] === 'library' ? 'library' : 'home');
    if (!parts.length) viewHome();
    else if (parts[0] === 'courses' && parts.length === 1) viewCourses();
    else if (parts[0] === 'quizzes' && parts.length === 1) viewQuizzes();
    else if (parts[0] === 'exams' && parts.length === 1) viewExams();
    else if (parts[0] === 'library' && parts.length === 1) viewLibrary();
    else if (parts[0] === 'timetable' && parts.length === 1) viewTimetable();
    else if (parts[0] === 'gpa' && parts.length === 1) viewGpa();
    else if (parts[0] === 'games' && parts.length === 1) viewGames();
    else if (parts[0] === 'finals' && parts.length === 1) viewFinals();
    else if (parts[0] === 'finals' && parts.length === 2) viewFinalsSet(parts[1]);
    else if (parts[0] === 'more' && parts.length === 1) viewMore();
    else if (parts[0] === 'chem' && parts.length === 1) viewChem();
    else if (parts[0] === 'videos' && parts.length === 1) viewAllVideos();
    else if (parts[0] === 'english' && parts.length === 1) viewEnglish();
    else if (parts[0] === 'f' && parts.length === 2) viewFile(parts[1]);
    else if (parts[0] === 'r' && parts.length === 2) viewReader(parts[1]);
    else if (parts[0] === 's' && SUBJ[parts[1]]) {
      var sub = SUBJ[parts[1]];
      var sec = sub.sections.find(function(x) { return x.id === parts[2]; }) ||
        (SHELF_SUBJECTS[sub.id] ? shelvesFor(sub).find(function(x) { return x.id === parts[2]; }) : null);
      if (parts.length === 2) viewWorkspace(sub);
      else if (parts.length === 3 && sec) viewSection(sub, sec);
      else viewNotFound();
    } else if (parts[0] === 'x' && SUBJ[parts[1]] && SUBJ[parts[1]].extras[+parts[2]] && parts.length === 3) {
      viewExtra(SUBJ[parts[1]], SUBJ[parts[1]].extras[+parts[2]], +parts[2]);
    } else viewNotFound();
    syncHowto(state);
    wireReveal();
    paintBarCount();
    scheduleCountdown();
    saveResume(state);
    var y = routeState(state.key).y;
    window.scrollTo(0, y);
    var renderedY = window.scrollY;
    requestAnimationFrame(function() { if (active === state && window.scrollY === renderedY && renderedY !== y) window.scrollTo(0,y); });
  }

  function viewExtra(s, x, idx) {
    var parent = "#/s/" + s.id;
    var html = crumbs([{ label: "Home", href: "#/" }, { label: s.name, href: parent }, { label: x.name }]) + backLink(parent,s.name);
    html += '<p class="eyebrow">' + esc(s.num + ' · ' + s.name) + '</p><h1>' + esc(x.name) + '</h1>';
    html += '<p class="lede">' + esc(s.name) + ' · ' + x.count + ' files</p>';
    html += searchBox('q-sec', 'Search in this folder', active.q);
    html += '<div id="section-search-res"></div><div id="sec-body">';
    x.groups.forEach(function (g,i) {
      if (g.name) html += '<h2 class="grouphead">' + esc(g.name) + '</h2>';
      html += renderFileList(g.files,'extra-'+i);
    });
    html += '</div>' + foot();
    app.innerHTML = html;
    wireSearch('q-sec','section',s,{id:'x'+idx,title:x.name});
  }

  function setTab(name) {
    var tabs = document.querySelectorAll("[data-tab]");
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].setAttribute("aria-current", tabs[i].getAttribute("data-tab") === name ? "true" : "false");
    }
  }
  /* the theme is a real setting, kept on the device; dark is the default */
  (function () {
    var KEY = "acu.theme";
    function apply(t) {
      document.documentElement.setAttribute("data-theme", t === "light" ? "light" : "dark");
    }
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    apply(saved || "dark");
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
    });
    var searchBtn = document.getElementById("bar-search");
    if (searchBtn) searchBtn.addEventListener("click", function () {
      if (location.hash !== "#/" && location.hash !== "") location.hash = "#/";
      setTimeout(function () {
        var box = document.getElementById("q-home");
        if (box) { box.focus(); box.scrollIntoView({ block: "center", behavior: "smooth" }); }
      }, 260);
    });
  })();

  app.addEventListener('click', function(e) {
    var chip = e.target.closest('[data-fin]');
    if (chip) {
      finFilter = chip.getAttribute('data-fin');
      document.querySelectorAll('[data-fin]').forEach(function (b) {
        var on = b.getAttribute('data-fin') === finFilter;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? "true" : "false");
      });
      renderFinals();
      return;
    }
    var more = e.target.closest('[data-more]');
    if (more) {
      var id = more.dataset.more, box = more.closest('[data-pagebox]'), batch = pagers[id], data = routeState(active.key);
      if (!batch || !box) return;
      var before = data.pages[id] || PAGE, tail = Math.min(batch.length, before + PAGE);
      data.pages[id] = tail;
      var holder = more.parentNode;
      holder.insertAdjacentHTML('beforebegin', batch.slice(before, tail).map(function(it) { return fileRow(it, !!it.s); }).join(''));
      if (tail < batch.length) more.innerHTML = 'Load more <span>(' + (batch.length - tail) + ' left)</span>';
      else { var last = holder.previousElementSibling; holder.remove(); if (last) last.focus({preventScroll:true}); }
      return;
    }
    var back = e.target.closest('[data-back]');
    if (back && !e.metaKey && !e.ctrlKey) {
      clearResume();
      skipResumeSave = true;
      if (back.getAttribute('href') === cameFrom) { e.preventDefault(); history.back(); }
    }
  });
  /* The mark is a real link to the site root; clicking it also forgets the resume point,
     so the reload lands on home rather than reopening the page he left. */
  var brandLink = document.querySelector(".brand");
  if (brandLink) {
    brandLink.addEventListener("click", function () {
      try { localStorage.removeItem("acu.resume"); } catch (e) {}
      try { sessionStorage.removeItem("acu-view-state"); } catch (e) {}
    });
  }
  window.addEventListener('pagehide', remember);
  window.addEventListener("hashchange", route);
  resumeOnFreshVisit();
  load().then(function () {
    route();
    document.documentElement.setAttribute("data-ready", "1");
  }).catch(function (e) {
    app.innerHTML = '<div class="empty" role="alert"><b>The hub could not load</b><p>Refresh to try again.</p><button type="button" id="retry">Reload</button></div>'; byId("retry").addEventListener("click", function(){ location.reload(); });
  });
})();
