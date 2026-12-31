/* شرح — شاشتين على طريقة كيرو: اختيار القسم، والفصول والدروس */
(function () {
  "use strict";

  var COURSES = window.COURSES || [{ id: "js", title: "JavaScript", emoji: "🟨", units: window.UNITS || [] }];

  var state = { course: COURSES[0] ? COURSES[0].id : "js", unit: 0, term: 0, chosen: false };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function course(id) { var c = null; COURSES.forEach(function (x) { if (x.id === id) c = x; }); return c || COURSES[0]; }
  function isPy(c) { return /py|python/i.test(c.id + " " + c.title); }

  /* ---------- علامة «اتشرح» (شغل الأستاذ على الجهاز) ---------- */
  var DONE_KEY = "sharh_done";
  function doneList() {
    try { var a = JSON.parse(localStorage.getItem(DONE_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function isDone(id) { return doneList().indexOf(id) >= 0; }
  function toggleDone(id) {
    var a = doneList(), i = a.indexOf(id);
    if (i >= 0) a.splice(i, 1); else a.push(id);
    try { localStorage.setItem(DONE_KEY, JSON.stringify(a)); } catch (e) {}
    return i < 0;
  }
  function unitDoneCount(u) { return u.lessons.filter(function (l) { return isDone(l.id); }).length; }

  /* ---------- 1) شاشة اختيار القسم ---------- */
  var SHAPES = [
    { c: "sq", s: "width:190px;height:190px;left:-40px;top:-30px" },
    { c: "sq2", s: "width:150px;height:150px;right:-30px;top:40px" },
    { c: "tri", s: "width:120px;height:110px;left:60px;bottom:70px" },
    { c: "tri2", s: "width:130px;height:130px;right:90px;bottom:20px" },
    { c: "dot", s: "width:70px;height:70px;left:34%;top:18px" },
    { c: "sq", s: "width:60px;height:60px;right:26%;top:60%;border-radius:18px" },
    { c: "tri", s: "width:80px;height:70px;left:14%;top:26%" },
    { c: "sq2", s: "width:110px;height:110px;left:44%;bottom:-40px;border-radius:28px" }
  ];

  function codeWin(lines) { return '<div class="bar"><i></i><i></i><i></i></div><pre>' + esc(lines) + "</pre>"; }

  window.sharhRenderLangs = function () {
    var host = document.getElementById("qCards");
    if (!host) return;
    var bg = document.getElementById("qShapes");
    if (bg && !bg.childNodes.length) {
      bg.innerHTML = SHAPES.map(function (s) { return '<span class="qshape ' + s.c + '" style="' + s.s + '"></span>'; }).join("");
    }
    host.innerHTML = COURSES.map(function (c) {
      var py = isPy(c);
      var code = py ? "x = 5\nprint(x + 3)" : 'const x = 5;\nconsole.log(x + 3);';
      var code2 = py ? "for i in range(3):\n    print(i)" : 'for (let i = 0;\ni < 3; i++)\n  console.log(i);';
      return '<button class="qcard ' + (py ? "py" : "js") + '" onclick="sharhOpenCourse(\'' + c.id + '\')">' +
        '<div class="qc-name">' + esc(c.title) + "</div>" +
        '<div class="qc-win a">' + codeWin(code) + "</div>" +
        '<div class="qc-win b">' + codeWin(code2) + "</div>" +
        "</button>";
    }).join("");
  };

  window.sharhOpenCourse = function (id) {
    state.course = id; state.unit = 0; state.term = 0; state.chosen = true;
    window.sharhRenderFlow();
    window.scrollTo(0, 0);
  };
  window.sharhBackToPick = function () {
    state.chosen = false;
    window.sharhRenderFlow();
  };

  /* ---------- شاشة واحدة: اختيار القسم + الفصول والدروس ---------- */
  window.sharhRenderFlow = function () {
    var pick = document.getElementById("qPick"), flow = document.getElementById("qFlow");
    if (!pick || !flow) return;
    if (!state.chosen) { pick.hidden = false; flow.hidden = true; window.sharhRenderLangs(); return; }
    pick.hidden = true; flow.hidden = false;
    var sw = document.getElementById("qSwitch");
    if (sw) {
      sw.innerHTML = COURSES.map(function (c) {
        return '<button class="qsw' + (c.id === state.course ? " active" : "") + '" onclick="sharhOpenCourse(\'' + c.id + '\')">' + esc(c.title) + "</button>";
      }).join("");
    }
    window.sharhRenderChapters();
  };
  window.sharhSetTerm = function (t) {
    state.term = t; state.unit = 0;
    window.sharhRenderChapters();
  };

  /* ---------- 2) شاشة الفصول والدروس ---------- */
  window.sharhOpenUnit = function (i) {
    state.unit = i;
    window.sharhRenderChapters();
  };

  window.sharhRenderChapters = function () {
    var c = course(state.course);
    var side = document.getElementById("qSide");
    var main = document.getElementById("qMain");
    if (!side || !main) return;
    var units = window.sharhUnitsOf ? window.sharhUnitsOf(c, state.term) : c.units;
    var offset = c.units.length - units.length === 0 ? 0 : (state.term === 0 ? 0 : Math.ceil(c.units.length / 2));
    if (state.unit >= units.length) state.unit = 0;

    var tabs = document.getElementById("termTabs");
    if (tabs) {
      tabs.innerHTML = [0, 1].map(function (t) {
        return '<button class="qterm' + (t === state.term ? " active" : "") + '" onclick="sharhSetTerm(' + t + ')">' +
          (t === 0 ? "الترم الأول" : "الترم الثاني") + "</button>";
      }).join("");
    }

    var defs = window.sharhExamDefs ? window.sharhExamDefs(c, state.term) : [];
    var afterMap = {};
    defs.forEach(function (d) { (afterMap[d.after] = afterMap[d.after] || []).push(d); });
    var tLessons = window.sharhTermLessons ? window.sharhTermLessons(c, state.term) : [];
    var idxOf = {};
    tLessons.forEach(function (x, i) { idxOf[x.lesson.id] = i; });

    side.innerHTML = '<div class="qside-head">الوحدات</div>' +
      units.map(function (u, i) {
        var d = unitDoneCount(u), locked = d === 0;
        return '<div class="qside-item' + (i === state.unit ? " active" : "") + '" onclick="sharhOpenUnit(' + i + ')">' +
          '<span class="qs-lock">' + (locked ? "🔒" : "") + "</span>" +
          '<span class="qs-title">' + esc(u.title) + "</span>" +
          '<span class="qs-num">' + (offset + i + 1) + "</span></div>";
      }).join("");

    var u = units[state.unit];
    var head = '<div class="qchead"><div><h2>' + esc(u.title) + '</h2><small>' + esc(u.subtitle || "") + " · " + esc(c.title) + " · " + u.lessons.length + ' فصول</small></div></div>';

    var next = -1;
    tLessons.forEach(function (x, i) { if (next < 0 && !isDone(x.lesson.id)) next = i; });
    var rows = u.lessons.map(function (l, i) {
      var ti = idxOf[l.id];
      var done = isDone(l.id), open = !done && ti === next;
      var cls = done ? "done" : (open ? "open" : "locked");
      var row = '<div class="qrow ' + cls + '" onclick="sharhOpenLesson(\'' + l.id + '\')">' +
        '<span class="qnum">' + (l.ch || (ti + 1)) + "</span>" +
        '<span class="qt">' + esc(l.title) + "</span>" +
        '<span class="qcheck">' + (done ? "✓" : "") + "</span></div>";
      (afterMap[ti] || []).forEach(function (d) { row += window.sharhExamRow(d); });
      return row;
    }).join("");

    main.innerHTML = head + (rows || '<div class="qempty">لا توجد دروس في هذا الفصل.</div>');
  };

  window.sharhOpenLesson = function (id) {
    if (typeof window.openRealLesson === "function") window.openRealLesson(id);
  };

  /* ---------- زر «اتشرح» جوه وضع الشرح ---------- */
  var origOpen = window.openRealLesson;
  if (typeof origOpen === "function") {
    window.openRealLesson = function (id) {
      origOpen(id);
      var body = document.getElementById("viewBody");
      if (!body) return;
      // اعرف الفصل بتاع الدرس عشان الرجوع يودّي مكانه
      var c = null, ui = 0;
      COURSES.forEach(function (co) {
        co.units.forEach(function (u, i) {
          u.lessons.forEach(function (l) { if (l.id === id) { c = co; ui = i; } });
        });
      });
      if (c) { state.course = c.id; state.unit = ui; }
      var bar = document.createElement("div");
      bar.className = "toolbar";
      bar.style.marginBottom = "14px";
      bar.innerHTML = '<button class="btn" onclick="sharhGoChapters()">← رجوع للفصل</button>' +
        '<button class="btn ' + (isDone(id) ? "primary" : "") + '" id="doneBtn" onclick="sharhMarkDone(\'' + id + '\')">' + (isDone(id) ? "✓ اتشرح" : "✓ علّمه كإنه اتشرح") + "</button>";
      body.insertBefore(bar, body.firstChild);
    };
  }
  window.sharhGoChapters = function () { window.go("chapters"); };
  window.sharhMarkDone = function (id) {
    var now = toggleDone(id);
    var b = document.getElementById("doneBtn");
    if (b) {
      b.textContent = now ? "✓ اتشرح" : "✓ علّمه كإنه اتشرح";
      b.className = "btn" + (now ? " primary" : "");
    }
    if (window.toast) toast(now ? "تمام، الدرس اتعلّم كإنه اتشرح" : "شيلنا علامة الشرح");
  };

  /* ---------- عناوين الصفحات الجديدة ---------- */
  var origGo = window.go;
  if (typeof origGo === "function") {
    window.go = function (p) {
      origGo(p);
      var t = { langs: "الشرح", books: "الكتب" }[p];
      if (t) { var el = document.getElementById("topTitle"); if (el) el.textContent = t; }
      if (p === "board" && window.sharhBoardFit) setTimeout(window.sharhBoardFit, 40);
    };
  }


  /* ---------- ملء الشاشة ---------- */
  function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function enterFs(el) {
    var fn = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (!fn) return null;
    try { var r = fn.call(el); return (r && r.then) ? r : Promise.resolve(); } catch (e) { return null; }
  }
  function exitFs() {
    var fn = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if (!fn) return;
    try { fn.call(document); } catch (e) {}
  }
  function afterFs() {
    var btn = document.getElementById("fsBtn");
    if (btn) btn.textContent = fsEl() ? "⛶ خروج من ملء الشاشة" : "⛶ ملء الشاشة";
    document.body.classList.toggle("isfs", !!fsEl());
    if (window.sharhBoardFit) setTimeout(window.sharhBoardFit, 120);
    window.dispatchEvent(new Event("resize"));
  }
  window.sharhToggleFullscreen = function () {
    if (fsEl()) { exitFs(); setTimeout(afterFs, 150); return; }
    var p = enterFs(document.documentElement);
    if (p) p.then(function () { setTimeout(afterFs, 150); }).catch(function () { fakeFs(); });
    else fakeFs();
  };
  function fakeFs() {
    document.body.classList.toggle("isfs");
    var btn = document.getElementById("fsBtn");
    if (btn) btn.textContent = document.body.classList.contains("isfs") ? "⛶ خروج من ملء الشاشة" : "⛶ ملء الشاشة";
    if (window.sharhBoardFit) setTimeout(window.sharhBoardFit, 120);
  }
  window.toggleFullscreen = window.sharhToggleFullscreen;
  document.addEventListener("fullscreenchange", afterFs);
  document.addEventListener("webkitfullscreenchange", afterFs);
  window.addEventListener("load", function () {
    var btns = document.querySelectorAll("header .topbtn");
    for (var i = 0; i < btns.length; i++) {
      if (/ملء الشاشة/.test(btns[i].textContent)) { btns[i].id = "fsBtn"; btns[i].setAttribute("onclick", "window.sharhToggleFullscreen()"); break; }
    }
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { window.sharhRenderLangs(); });
  else window.sharhRenderLangs();
})();
