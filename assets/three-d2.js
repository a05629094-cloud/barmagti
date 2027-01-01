/* برمجها صح — ستة مجسّمات 3D جداد: تيرمنال، أصفار وواحدات، حشرة، فلو تشارت، قفل، موبايل وِرد
   CSS 3D + JS بسيط، من غير أي مكتبات. كل واحد بيقف شغله لما يخرج من الشاشة. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function watch(node, onIn, onOut) {
    if (!("IntersectionObserver" in window)) { onIn(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { en.isIntersecting ? onIn() : onOut(); });
    }, { threshold: 0.05 });
    io.observe(node);
  }

  /* ---------- ١) تيرمنال بيكتب أوامر لوحده ---------- */
  var SCRIPT = [
    { t: "$ python app.py", c: "cmd" },
    { t: "> running…", c: "dim" },
    { t: "> done ✓", c: "ok" }
  ];
  function terminal3d() {
    var w = el("div", "td3b td3b-term");
    w.innerHTML =
      '<div class="td3b-termWin">' +
        '<div class="td3b-termBar"><i></i><i></i><i></i><span>bash</span></div>' +
        '<div class="td3b-termBody"><span class="td3b-lines"></span><span class="td3b-caret">▌</span></div>' +
      "</div>";
    var box = w.querySelector(".td3b-lines");
    var alive = false, t = null, line = 0, ch = 0;
    function render(done) {
      var out = "";
      for (var i = 0; i < line; i++) out += '<span class="' + SCRIPT[i].c + '">' + SCRIPT[i].t + "</span>\n";
      if (line < SCRIPT.length) {
        out += '<span class="' + SCRIPT[line].c + '">' + SCRIPT[line].t.slice(0, ch) + "</span>";
      }
      box.innerHTML = out;
      if (done) return;
    }
    function tick() {
      if (!alive) return;
      if (line >= SCRIPT.length) {
        t = setTimeout(function () {
          line = 0; ch = 0; render(); if (alive) t = setTimeout(tick, 600);
        }, 2400);
        return;
      }
      if (ch < SCRIPT[line].t.length) { ch++; render(); t = setTimeout(tick, 60); }
      else { line++; ch = 0; render(); t = setTimeout(tick, 420); }
    }
    function start() { if (alive || reduce) return; alive = true; line = 0; ch = 0; render(); t = setTimeout(tick, 400); }
    function stop() { alive = false; clearTimeout(t); }
    watch(w, start, stop);
    return w;
  }

  /* ---------- ٢) أصفار وواحدات طايرة ---------- */
  function bits3d() {
    var w = el("div", "td3b td3b-bits");
    var html = "", spots = [
      [10, 14], [46, 2], [78, 20], [22, 54], [58, 44], [86, 66],
      [8, 96], [40, 104], [72, 116], [26, 140]
    ];
    for (var i = 0; i < spots.length; i++) {
      html += '<b style="left:' + spots[i][0] + "%;top:" + spots[i][1] + "px;animation-delay:" + (i * 0.37).toFixed(2) + 's">' + (i % 2 ? "1" : "0") + "</b>";
    }
    w.innerHTML = html;
    return w;
  }

  /* ---------- ٣) حشرة 3D بتمشي ---------- */
  function bug3d() {
    var w = el("div", "td3b td3b-bug");
    w.innerHTML =
      '<svg viewBox="0 0 140 110" aria-label="حشرة">' +
        '<g class="td3b-legs" stroke="#c4b5fd" stroke-width="4" stroke-linecap="round" fill="none">' +
          '<path class="leg a" d="M46 44 L26 30"/>' +
          '<path class="leg b" d="M44 56 L20 56"/>' +
          '<path class="leg c" d="M46 68 L26 84"/>' +
          '<path class="leg d" d="M92 44 L112 30"/>' +
          '<path class="leg e" d="M94 56 L118 56"/>' +
          '<path class="leg f" d="M92 68 L112 84"/>' +
        "</g>" +
        '<g class="td3b-ant" stroke="#a78bfa" stroke-width="2.4" stroke-linecap="round" fill="none">' +
          '<path d="M22 44 C14 36 12 30 14 24"/>' +
          '<path d="M22 52 C12 50 8 46 6 40"/>' +
        "</g>" +
        '<ellipse cx="69" cy="56" rx="26" ry="21" fill="url(#bugbody)"/>' +
        '<path d="M69 35 L69 77" stroke="#3b0f7a" stroke-width="2" opacity=".55"/>' +
        '<circle cx="27" cy="48" r="14" fill="url(#bughead)"/>' +
        '<circle cx="22" cy="44" r="3.6" fill="#fff"/><circle cx="22.6" cy="44.4" r="1.6" fill="#1b0836"/>' +
        '<circle cx="33" cy="42" r="3" fill="#fff"/><circle cx="33.5" cy="42.4" r="1.3" fill="#1b0836"/>' +
        '<defs>' +
          '<radialGradient id="bugbody" cx="35%" cy="28%" r="75%">' +
            '<stop offset="0" stop-color="#c4b5fd"/><stop offset="55%" stop-color="#8b5cf6"/><stop offset="1" stop-color="#4c1d95"/>' +
          "</radialGradient>" +
          '<radialGradient id="bughead" cx="38%" cy="30%" r="80%">' +
            '<stop offset="0" stop-color="#ddd6fe"/><stop offset="70%" stop-color="#7c3aed"/><stop offset="1" stop-color="#4c1d95"/>' +
          "</radialGradient>" +
        "</defs>" +
      "</svg>";
    var on = false;
    function start() { if (on) return; on = true; w.classList.add("run"); }
    function stop() { on = false; w.classList.remove("run"); }
    watch(w, start, stop);
    return w;
  }

  /* ---------- ٤) فلو تشارت بعُقد بتتحرك وبتوصل بعض ---------- */
  function flow3d() {
    var w = el("div", "td3b td3b-flow");
    w.innerHTML =
      '<svg viewBox="0 0 260 170" aria-hidden="true">' +
        '<path d="M80 29 C120 29 120 81 96 81"/>' +
        '<path d="M170 81 C210 81 210 29 170 29"/>' +
        '<path d="M96 81 C70 81 60 118 80 135"/>' +
      "</svg>" +
      '<div class="td3b-node n0">start</div>' +
      '<div class="td3b-node n1">if x &gt; 3</div>' +
      '<div class="td3b-node n2">print</div>' +
      '<div class="td3b-node n3">end</div>';
    return w;
  }

  /* ---------- ٥) قفل بيتفتح لما الكود يشتغل صح ---------- */
  function lock3d() {
    var w = el("div", "td3b td3b-lock");
    w.innerHTML =
      '<div class="td3b-lockCode">print(1+1) ✓</div>' +
      '<div class="td3b-lockWrap"><div class="td3b-shackle"></div>' +
      '<div class="td3b-lockBody"><span class="td3b-keyhole"></span><span class="td3b-lockGlow"></span></div></div>';
    var alive = false, t = null;
    function cycle() {
      if (!alive) return;
      w.classList.toggle("open");
      t = setTimeout(cycle, w.classList.contains("open") ? 2000 : 1600);
    }
    function start() { if (alive || reduce) return; alive = true; t = setTimeout(cycle, 500); }
    function stop() { alive = false; clearTimeout(t); w.classList.remove("open"); }
    watch(w, start, stop);
    return w;
  }

  /* ---------- ٦) موبايل 3D وعليه تطبيق وِرد ---------- */
  function phone3d() {
    var w = el("div", "td3b td3b-phone");
    w.innerHTML =
      '<div class="td3b-phoneBody">' +
        '<div class="td3b-notch"></div>' +
        '<div class="td3b-screen">' +
          '<img src="icon-wird.png" alt="تطبيق وِرد">' +
          '<div class="td3b-appName">وِرد</div>' +
          '<div class="td3b-appSub">قرآن وأذكار ومواقيت الصلاة</div>' +
          '<div class="td3b-phoneBar"><i></i><i></i><i></i></div>' +
        "</div>" +
        '<div class="td3b-phoneTag">wird-islam.pages.dev</div>' +
      "</div>";
    return w;
  }

  function strip(cls, items) {
    var s = el("div", "td3b-strip " + cls);
    items.forEach(function (n) { if (n) s.appendChild(n); });
    return s;
  }

  function placeOn(page, cls, nodes) {
    if (!page || !nodes.length) return null;
    var s = strip(cls, nodes);
    var head = page.querySelector(".sectionhead");
    if (head && head.parentNode) head.parentNode.insertBefore(s, head.nextSibling);
    else page.insertBefore(s, page.firstChild);
    return s;
  }

  function take(root, sel) {
    if (!root) return null;
    var n = root.querySelector(sel);
    return n || null;
  }

  /* توزيع المجسّمات: عنصرين لكل صفحة كتير */
  function mount() {
    var home = document.getElementById("page-home");
    var lessons = document.getElementById("page-lessons");
    var editorPage = document.getElementById("page-editor");
    var books = document.getElementById("page-books");
    var certs = document.getElementById("page-certificates");
    var exam = document.getElementById("page-exam");

    var homeStrip = home ? home.querySelector(".td3-strip.on-home") : null;
    var langsStrip = document.querySelector(".td3-strip.on-langs");

    /* ١) الرئيسية: المحرر الذاتي + فيو */
    if (homeStrip) {
      var t = homeStrip.querySelector(".td3b-term");
      if (t) t.parentNode.removeChild(t);
      var ed = homeStrip.querySelector(".td3-editor");
      if (!ed) {
        /* لو المحرر اتحرك قبل كده، رجّعه */
        var back = document.querySelector(".td3b-strip.on-exam .td3-editor");
        if (back) homeStrip.insertBefore(back, homeStrip.firstChild);
      }
      homeStrip.classList.add("pair");
    }

    /* ٢) الدروس: المكعب + الفلو تشارت */
    if (lessons && !lessons.querySelector(".td3b-strip.on-lessons")) {
      placeOn(lessons, "on-lessons", [take(homeStrip, ".td3-cubeWrap"), flow3d()]);
    }

    /* ٣) محرر الأكواد: الكيبورد + الحشرة + بلوكات الكود
       الكيبورد اللي في صفحة الأقسام يفضل مكانه زي ما كان قبل التوزيع، واللي هنا نسخة جديدة */
    if (editorPage && !editorPage.querySelector(".td3b-strip.on-editor")) {
      var kbEditor = window.td3Keyboard ? window.td3Keyboard() : null;
      placeOn(editorPage, "on-editor", [kbEditor, bug3d(), take(langsStrip, ".td3-blocks")]);
    }

    /* ٤) الكتب: الموبايل + الأصفار والواحدات */
    if (books && !books.querySelector(".td3b-strip.on-books")) {
      placeOn(books, "on-books", [phone3d(), bits3d()]);
    }

    /* ٥) الشهادات: القفل */
    if (certs && !certs.querySelector(".td3b-strip.on-certs")) {
      placeOn(certs, "on-certs", [lock3d()]);
    }

    /* ٦) صفحة الامتحان: التيرمنال + حالة فاضية واضحة */
    if (exam && !exam.querySelector(".td3b-strip.on-exam")) {
      var tStrip = strip("on-exam", [terminal3d()]);
      tStrip.appendChild(el("div", "td3b-cap", "تيرمنال بيشغّل الكود لوحده"));
      var host = document.getElementById("examHost");
      if (host && host.parentNode) host.parentNode.insertBefore(tStrip, host);
      else exam.appendChild(tStrip);
      if (host) {
        var hint = el("div", "td3b-empty", "مفيش امتحان مفتوح دلوقتي — افتح امتحان من صفحة الدروس.");
        host.parentNode.insertBefore(hint, host.nextSibling);
        var sync = function () {
          var empty = !host.children.length && !(host.textContent || "").trim();
          hint.style.display = empty ? "" : "none";
          tStrip.style.display = empty ? "" : "none";
          exam.classList.toggle("td3b-ex-empty", empty);
        };
        sync();
        if ("MutationObserver" in window) new MutationObserver(sync).observe(host, { childList: true, subtree: true, characterData: true });
      }
    }
    if (langsStrip && !langsStrip.children.length) langsStrip.style.display = "none";
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
  window.addEventListener("load", mount);
  document.addEventListener("visibilitychange", function () {
    document.documentElement.classList.toggle("td3-hidden", document.hidden);
  });
})();
