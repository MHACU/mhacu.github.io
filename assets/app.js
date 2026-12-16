/* ACU course hub — static, generated from the Drive catalogue. */
(function () {
  "use strict";

  var CAT = null, TT = null, SUBJ = {}, INDEX = [];
  var app = document.getElementById("app");
  var HOME_SEARCH = "";

  var ICON = {
    search: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>',
    arrow: '<span class="arrow" aria-hidden="true">\u203a</span>'
  };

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
      fetch("./catalogue.json").then(function (r) { return r.json(); }),
      fetch("./data/timetable.json").then(function (r) { return r.json(); })
    ]).then(function (res) {
      CAT = res[0]; TT = res[1];
      CAT.subjects.forEach(function (s) {
        SUBJ[s.id] = s;
        s.sections.forEach(function (sec) {
          sec.groups.forEach(function (g) {
            g.files.forEach(function (f) {
              INDEX.push({ f: f, s: s, sec: sec, key: (f.name + " " + s.name + " " + s.code + " " + sec.title + " " + (f.group || "")).toLowerCase() });
            });
          });
        });
        s.extras.forEach(function (x) {
          x.groups.forEach(function (g) {
            g.files.forEach(function (f) {
              INDEX.push({ f: f, s: s, sec: { num: "", title: x.name, id: "" }, key: (f.name + " " + s.name + " " + s.code + " " + x.name).toLowerCase() });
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

  function examList() {
    var list = (TT.exams || []).slice();
    list.sort(function (a, b) {
      if (!a.date && !b.date) return a.order - b.order;
      if (!a.date) return 1;
      if (!b.date) return -1;
      return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
    });
    return list;
  }
  function nextExam() {
    var today = new Date().toISOString().slice(0, 10);
    var ex = examList();
    for (var i = 0; i < ex.length; i++) if (ex[i].date && ex[i].date >= today) return ex[i];
    return ex[0] || null;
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

  function fileRow(item, showPath) {
    var f = item.f;
    var sub = showPath
      ? item.s.name + " \u203a " + item.sec.title + (f.group ? " \u203a " + f.group : "")
      : "";
    return '<a class="frow k-' + esc(f.kind) + '" href="#/f/' + f.id + '">' +
      badge(f) +
      '<span class="fmain"><span class="fname">' + esc(f.name) + "</span>" +
      '<span class="fsub">' + (sub ? esc(sub) + " \u00b7 " : "") + esc(f.date_label || "") + "</span></span></a>";
  }

  function sectionRow(s, sec) {
    var inner = '<span class="num">' + esc(sec.num) + "</span>" +
      '<span class="main"><span class="t">' + esc(sec.title) +
      (sec.count ? "" : ' <span class="chip warm">\u0642\u064a\u062f \u0627\u0644\u0625\u0639\u062f\u0627\u062f</span>') +
      "</span><span class=\"d\">" + esc(sec.blurb) + "</span></span>" +
      (sec.count ? '<span class="cnt">' + sec.count + " file" + (sec.count === 1 ? "" : "s") + "</span>" + ICON.arrow : "");
    if (!sec.count) return '<div class="r soon">' + inner + "</div>";
    return '<a class="r" href="#/s/' + s.id + "/" + sec.id + '">' + inner + "</a>";
  }

  function englishExamsCard() {
    var rows = (TT.levels && TT.levels.rows) || [];
    if (!rows.length) return '';
    function examRow(r) {
      var label = (r[2] || 'Level not listed').split(/\s+[\u2013\u2014]\s+/);
      return '<div class="english-exam-row"><b>' + esc(label[0]) + '</b>' +
        '<span class="english-exam-time">' + esc(r[0] || 'Date not listed') + ' \u00b7 ' + esc(r[1] || 'Time not listed') + '</span>' +
        (label[1] ? '<span class="english-exam-meta">' + esc(label[1]) + '</span>' : '') +
        '<span class="english-exam-meta">Format: ' + esc(r[3] || 'not listed in the timetable') + '</span></div>';
    }
    return '<section class="next next-english" aria-label="English exam sittings">' +
      '<div class="english-exam-heading"><span class="lbl">Next exams \u00b7 English</span><span class="english-exam-count">' + rows.length + ' sittings</span></div>' +
      '<div class="english-exam-first">' + examRow(rows[0]) + '</div>' +
      (rows.length > 1 ? '<details class="english-exam-list"><summary>' + (rows.length - 1) + ' more sittings</summary><div class="english-exam-items">' + rows.slice(1).map(examRow).join('') + '</div></details>' : '') +
      '</section>';
  }

  /* ---------- home ---------- */
  function viewHome() {
    var ex = nextExam();
    var total = CAT.subjects.reduce(function (n, s) { return n + s.count; }, 0);
    var html = "";
    html += '<div class="home-heading"><div class="home-heading-copy">';
    html += '<p class="eyebrow"><span class="dot"></span>Engineering Hub</p>';
    html += "<h1>Every subject, one place.</h1>";
    html += '<p class="lede">First year \u00b7 Fall 2026 \u00b7 ' + total + " files from the Drive.</p>";
    html += '</div><div class="home-mark"><img class="signature-mark" src="./assets/mh-signature-small-36-48px-ink.svg" alt="MH"></div></div>';
    html += introBlock();
    html += searchBox("q-home", "Search every subject, section and file", HOME_SEARCH);
    html += '<div id="home-search-res"></div>';

    var english = englishExamsCard();
    if (english) html += english;
    else if (ex) {
      html += '<a class="next" href="#/timetable">' +
        '<span class="main"><span class="lbl">Next exam</span>' +
        '<span class="who">' + esc(ex.course) + " \u00b7 " + esc(ex.code) + "</span>" +
        '<span class="when">' + esc(ex.day_label) + " \u00b7 " + esc(ex.time_label) + "</span></span>" +
        '<span class="go">' + (ex.status === "confirmed" ? "Confirmed" : "Not confirmed") + " \u203a</span></a>";
    }

    html += '<div class="sechead"><h2>Your subjects</h2><span class="n">\u00b7 07</span></div>';
    html += '<div class="subj-grid">';
    CAT.subjects.forEach(function (s) {
      html += '<a class="subj" href="#/s/' + s.id + '">' +
        '<span class="n">' + esc(s.num) + "</span>" +
        '<span class="nm">' + esc(s.name) + "</span>" +
        '<span class="cd">' + esc(s.code) + "</span>" +
        '<span class="ct">' + s.count + " files</span></a>";
    });
    html += "</div>";

    html += foot();
    app.innerHTML = html;
    wireSearch("q-home", "home");
    wireIntro();
  }

  function introBlock() {
    return '<div class="intro">' +
      '<button class="intro-row" type="button" id="intro-toggle" aria-expanded="false">' +
      '<img class="intro-thumb" src="./assets/poster.jpg" alt="" width="56" height="34">' +
      '<span class="intro-meta"><b>Start here</b>' +
      '<span>The two-minute tour of the Drive</span></span>' +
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
      stage.innerHTML = '<video controls playsinline preload="metadata" poster="./assets/poster.jpg">' +
        '<source src="./intro.mp4" type="video/mp4">Your browser cannot play this video.</video>';
      stage.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      var v2 = stage.querySelector("video");
      var p = v2.play();
      if (p && p.catch) p.catch(function () {});
    });
  }

  /* ---------- subject ---------- */
  function viewSubject(s) {
    document.documentElement.style.setProperty("--accent", s.accent);
    var html = crumbs([{ label: "Home", href: "#/" }, { label: s.name }]);
    html += '<p class="eyebrow"><span class="dot"></span>Subject ' + esc(s.num) + "</p>";
    html += '<h1>' + esc(s.name) + ' <span class="code">' + esc(s.code) + "</span></h1>";
    html += '<p class="lede">' + esc(s.full) + "</p>";
    html += '<div class="statrow"><span><b>' + s.sections.length + "</b> sections</span>" +
      "<span><b>" + s.count + "</b> files</span>" +
      (s.updated ? "<span>Updated <b>" + esc(prettyDate(s.updated)) + "</b></span>" : "") + "</div>";
    html += searchBox("q-sub", "Search in " + s.name, "");

    html += '<div class="rows" id="sub-rows">';
    s.sections.forEach(function (sec) { html += sectionRow(s, sec); });
    html += "</div>";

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
      html += '<div class="sechead" style="margin-top:22px"><h2>Subject files</h2></div><div class="flist">';
      s.files_at_root.forEach(function (f) {
        html += '<a class="frow k-' + esc(f.kind) + '" href="#/f/' + f.id + '">' + badge(f) +
          '<span class="fmain"><span class="fname">' + esc(f.name) + "</span>" +
          '<span class="fsub">' + esc(f.date_label) + "</span></span></a>";
      });
      html += "</div>";
    }
    html += '<p class="hint">Every file stays where it is in the Drive. Opening one shows a preview here with a link out.</p>';
    html += foot();
    app.innerHTML = html;
    wireSearch("q-sub", "subject", s);
  }

  /* ---------- section ---------- */
  function viewSection(s, sec) {
    document.documentElement.style.setProperty("--accent", s.accent);
    var html = crumbs([
      { label: "Home", href: "#/" },
      { label: s.name, href: "#/s/" + s.id },
      { label: sec.title }
    ]);
    html += '<p class="eyebrow"><span class="dot"></span>' + esc(s.name) + "</p>";
    html += "<h1>" + esc(sec.num + " \u2014 " + sec.title) + "</h1>";
    html += '<p class="lede">' + esc(sec.blurb) + " \u00b7 " + sec.count + " file" + (sec.count === 1 ? "" : "s") + "</p>";
    html += searchBox("q-sec", "Search in this section", "");

    html += '<div id="sec-body">';
    sec.groups.forEach(function (g) {
      if (g.name) html += '<div class="grouphead">' + esc(g.name) + "</div>";
      html += renderFileList(g.files);
    });
    html += "</div>";
    if (!sec.count) html = html.replace('<div id="sec-body"></div>', "");
    html += '<p class="hint">Rows open a preview inside this page. The Drive copy is untouched.</p>';
    html += foot();
    app.innerHTML = html;
    wireSearch("q-sec", "section", s, sec);
  }

  function renderFileList(files) {
    var out = '<div class="flist">';
    var prev = [];
    files.forEach(function (f) {
      if (f.previous) { prev.push(f); return; }
      out += fileRow({ f: f }, false);
    });
    out += "</div>";
    if (prev.length) {
      out += '<details class="versions"><summary>' + prev.length + " previous version" +
        (prev.length === 1 ? "" : "s") + "</summary>";
      prev.forEach(function (f) { out += fileRow({ f: f }, false); });
      out += "</details>";
    }
    return out;
  }

  /* ---------- viewer ---------- */
  function viewFile(id) {
    var hit = fileById(id);
    if (!hit) { viewNotFound(); return; }
    var f = hit.f, s = hit.s, sec = hit.sec;
    document.documentElement.style.setProperty("--accent", s.accent);
    var back = sec.id ? "#/s/" + s.id + "/" + sec.id : "#/s/" + s.id;
    var trail = [
      { label: "Home", href: "#/" },
      { label: s.name, href: "#/s/" + s.id }
    ];
    if (sec.id) trail.push({ label: sec.title, href: back });
    var html = crumbs(trail);
    html += '<p class="eyebrow"><span class="dot"></span>' + esc(s.name) + "</p>";
    html += '<h1 class="viewer-title">' + esc(f.name) + "</h1>";
    html += '<p class="viewer-meta">' + esc(sec.title) +
      (f.group ? " \u203a " + esc(f.group) : "") + " \u00b7 " + esc(f.label) +
      (f.date_label ? " \u00b7 " + esc(f.date_label) : "") + "</p>";
    html += '<div class="actions">' +
      '<a class="btn primary" href="' + esc(f.web) + '" target="_blank" rel="noopener">Open in Drive</a>' +
      '<a class="btn" href="' + esc(f.download) + '" target="_blank" rel="noopener">Download</a>' +
      '<a class="btn" href="' + back + '">\u2190 Back</a></div>';
    html += '<div class="frame">' +
      '<div class="pv-head"><span class="live" aria-hidden="true"></span>' +
      '<span class="lbl">Preview</span><span class="nm">' + esc(f.name) + "</span>" +
      '<a class="pv-btn" href="' + esc(f.preview) + '" target="_blank" rel="noopener">Full preview</a></div>' +
      '<a class="pv-shot" href="' + esc(f.web) + '" target="_blank" rel="noopener" ' +
      'aria-label="Open ' + esc(f.name) + ' in Drive">' +
      '<img src="https://drive.google.com/thumbnail?id=' + esc(f.id) + '&sz=w1000" alt="" loading="lazy" ' +
      'onerror="this.parentNode.classList.add(\'fail\')"></a>' +
      '<div class="pv-cap">' +
      (f.kind === "video" ? "Opening frame"
        : /^(archive|text|page|html)$/.test(f.kind) ? "This file has no page image"
        : "First page") +
      " \u00b7 tap to open the whole file in Drive</div></div>";
    html += foot();
    app.innerHTML = html;
    window.scrollTo(0, 0);
  }


  /* ---------- timetable ---------- */
  function viewTimetable() {
    var ex = nextExam();
    var list = examList();
    var html = crumbs([{ label: "Home", href: "#/" }, { label: "Exam timetable" }]);
    html += '<p class="eyebrow"><span class="dot"></span>Fall 2026</p>';
    html += "<h1>Exam timetable</h1>";
    html += '<p class="lede">' + esc(TT.intro || "") + "</p>";

    if (ex) {
      html += '<div class="exam-hero"><span class="lbl">Next exam</span>' +
        '<div class="who">' + esc(ex.course) + " \u00b7 " + esc(ex.code) + "</div>" +
        '<div class="when">' + esc(ex.day_label) + " \u00b7 " + esc(ex.time_label) + "</div>" +
        (ex.note ? '<div class="note">' + esc(ex.note) + "</div>" : "") +
        '<div class="row"><span class="chip ' + (ex.status === "confirmed" ? "done" : "warm") + '">' +
        (ex.status === "confirmed" ? "Confirmed" : "Not confirmed") + "</span></div></div>";
    }

    html += '<div class="sechead"><h2>Full schedule</h2><span class="n">\u00b7 07</span></div>';
    html += '<div class="sched">';
    list.forEach(function (e) {
      var isNext = ex && e.id === ex.id;
      html += '<div class="ex' + (isNext ? " next" : "") + (e.date ? "" : " pend") + '">' +
        '<span class="c">' + esc(e.course) + "</span>" +
        '<span class="st">' + statusChip(e) + "</span>" +
        '<span class="m"><span>' + esc(e.code) + "</span>" +
        (e.date
          ? '<span class="dotsep">\u00b7</span><b>' + esc(e.day_label) + "</b>" +
            '<span class="dotsep">\u00b7</span><span>' + esc(e.time_label) + "</span>"
          : '<span class="dotsep">\u00b7</span><span>date not announced</span>') +
        "</span></div>";
    });
    html += "</div>";
    html += '<p class="tnote">' + (TT.footnote || "") + "</p>";

    if (TT.levels && TT.levels.rows && TT.levels.rows.length) {
      html += '<details class="levels"><summary>' + esc(TT.levels.title) + "</summary><table><thead><tr>";
      TT.levels.cols.forEach(function (c) { html += "<th>" + esc(c) + "</th>"; });
      html += "</tr></thead><tbody>";
      TT.levels.rows.forEach(function (r) {
        html += "<tr>";
        r.forEach(function (c) { html += "<td>" + esc(c) + "</td>"; });
        html += "</tr>";
      });
      html += "</tbody></table></details>";
    }
    html += foot();
    app.innerHTML = html;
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
    if (!items.length) return '<p class="res-count">Nothing matches \u201c' + esc(q) + "\u201d.</p>";
    var html = '<p class="res-count">' + items.length + " result" + (items.length === 1 ? "" : "s") +
      (items.length >= 40 ? " \u00b7 showing the first 40" : "") + "</p>";
    html += '<div class="res">';
    items.slice(0, 40).forEach(function (it) {
      html += '<a class="r" href="#/f/' + it.f.id + '"><span class="t">' + esc(it.f.name) + "</span>" +
        '<span class="p"><span class="s" style="background:' + it.s.accent + '"></span>' +
        esc(it.s.name) + " \u203a " + esc(it.sec.title) + (it.f.group ? " \u203a " + esc(it.f.group) : "") +
        " \u00b7 " + esc(it.f.label) + "</span></a>";
    });
    html += "</div>";
    return html;
  }

  function wireSearch(inputId, where, s, sec) {
    var box = document.querySelector('[data-search="' + inputId + '"]');
    if (!box) return;
    var input = byId(inputId);
    var target = byId("home-search-res") || byId("sub-rows") || byId("sec-body");
    var timer = null;

    function update() {
      var q = input.value;
      box.classList.toggle("has", !!q);
      if (where === "home") HOME_SEARCH = q;
      if (q.trim().length < 2) {
        if (where === "home") { target.innerHTML = ""; byId("home-rest").hidden = false; }
        else if (where === "subject") { viewSubject(s); byId("q-sub").value = q; byId("q-sub").focus(); }
        else { viewSection(s, sec); byId("q-sec").value = q; byId("q-sec").focus(); }
        return;
      }
      var scope = where === "subject" ? s.id : null;
      var hits = runSearch(q, scope);
      if (where === "section") hits = hits.filter(function (it) { return it.sec.id === sec.id; });
      target.innerHTML = resultsHtml(hits, q);
      if (where === "home") { var rest = byId("home-rest"); if (rest) rest.hidden = hits.length > 0; }
    }

    input.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(update, 120);
    });
    var clr = box.querySelector(".clr");
    if (clr) clr.addEventListener("click", function () {
      input.value = "";
      clearTimeout(timer);
      update();
      input.focus();
    });
  }

  /* ---------- misc ---------- */
  function prettyDate(iso) {
    var m = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var p = iso.split("-");
    return parseInt(p[2], 10) + " " + m[parseInt(p[1], 10) - 1] + " " + p[0];
  }

  function foot() {
    return '<footer class="foot">Generated from the study Drive on <b>' + esc(CAT.generated_label) +
      "</b>. File names, dates and folders are shown exactly as they are in the Drive; nothing was moved, renamed or re-uploaded. " +
      "Five sections per subject, and the intro video walks the same five.</footer>";
  }

  function viewNotFound() {
    app.innerHTML = crumbs([{ label: "Home", href: "#/" }, { label: "Not found" }]) +
      '<div class="empty">That page is not here. <a href="#/">Back to the hub</a>.</div>' + foot();
  }

  /* ---------- router ---------- */
  function route() {
    var h = (location.hash || "#/").replace(/^#/, "");
    var parts = h.split("/").filter(Boolean);
    document.documentElement.style.setProperty("--accent", "#12151c");
    document.body.scrollTop = 0;

    if (parts[0] === "timetable") { setTab("timetable"); viewTimetable(); return; }
    if (parts[0] === "f" && parts[1]) { setTab("home"); viewFile(parts[1]); return; }
    if (parts[0] === "s" && parts[1]) {
      var s = SUBJ[parts[1]];
      if (!s) { setTab("home"); viewNotFound(); return; }
      setTab("home");
      if (parts[2]) {
        var sec = null;
        for (var i = 0; i < s.sections.length; i++) if (s.sections[i].id === parts[2]) sec = s.sections[i];
        if (sec) { viewSection(s, sec); return; }
      }
      viewSubject(s); return;
    }
    if (parts[0] === "x" && parts[1]) {
      var sx = SUBJ[parts[1]], idx = parseInt(parts[2], 10);
      if (sx && sx.extras[idx]) { setTab("home"); viewExtra(sx, sx.extras[idx]); return; }
    }
    setTab("home");
    viewHome();
  }

  function viewExtra(s, x) {
    document.documentElement.style.setProperty("--accent", s.accent);
    var html = crumbs([{ label: "Home", href: "#/" }, { label: s.name, href: "#/s/" + s.id }, { label: x.name }]);
    html += "<h1>" + esc(x.name) + "</h1>";
    html += '<p class="lede">' + esc(s.name) + " \u00b7 " + x.count + " files</p>";
    html += searchBox("q-sec", "Search in this folder", "");
    html += '<div id="sec-body">';
    x.groups.forEach(function (g) {
      if (g.name) html += '<div class="grouphead">' + esc(g.name) + "</div>";
      html += renderFileList(g.files);
    });
    html += "</div>" + foot();
    app.innerHTML = html;
    wireSearch("q-sec", "section", s, { id: "", title: x.name });
  }

  function setTab(name) {
    var tabs = document.querySelectorAll(".tabs a");
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].setAttribute("aria-current", tabs[i].getAttribute("data-tab") === name ? "true" : "false");
    }
  }

  window.addEventListener("hashchange", route);
  load().then(function () {
    route();
    document.documentElement.setAttribute("data-ready", "1");
  }).catch(function (e) {
    app.innerHTML = '<div class="empty">The catalogue could not be loaded.<br>' + esc(e.message) + "</div>";
  });
})();
