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
    { c: "sq", s: "width:150px;height:150px;left:-46px;top:-34px" },
    { c: "sq2", s: "width:120px;height:120px;right:-38px;top:34px" },
    { c: "tri", s: "width:96px;height:88px;left:52px;bottom:96px" },
    { c: "tri2", s: "width:104px;height:104px;right:64px;bottom:60px" },
    { c: "dot", s: "width:54px;height:54px;left:32%;top:10px" },
    { c: "sq", s: "width:46px;height:46px;right:24%;top:66%;border-radius:14px" },
    { c: "tri", s: "width:64px;height:58px;left:11%;top:22%" },
    { c: "sq2", s: "width:88px;height:88px;left:42%;bottom:-34px;border-radius:26px" },
    { c: "sq", s: "width:70px;height:70px;right:6%;bottom:16%" },
    { c: "dot", s: "width:40px;height:40px;left:22%;bottom:8%" }
  ];

  /* بناء هيكل شاشة الأقسام (زي كيرو) لو مش موجود في الصفحة */
  function ensureChrome() {
    var pick = document.getElementById("qPick");
    if (pick && !pick.querySelector(".qp-bar")) {
      pick.innerHTML =
        '<div class="qp-bar">' +
          '<div class="qp-brand"><img src="ali-logo.png" alt="برمجها صح"><span>برمجها صح</span></div>' +
          '<div class="qp-user"><span class="qp-num">ع</span><span class="qp-id">أستاذ علي</span></div>' +
          '<button class="qp-out" onclick="go(\'home\')" title="خروج">خروج <span class="qp-outi">⏻</span></button>' +
        '</div>' +
        '<div class="qp-body"><div id="qShapes"></div><div class="qcards" id="qCards"></div></div>';
    }
    var flow = document.getElementById("qFlow");
    if (flow && !flow.querySelector(".qkq-top")) {
      var top = document.createElement("div");
      top.className = "qkq-top";
      top.innerHTML = '<div class="l"><span class="chip">ع</span><span class="crumb" id="qCrumb"></span></div>' +
        '<div class="r"><img src="ali-logo.png" alt=""><span class="nm">برمجها صح</span><span class="lang" id="qLangName">JavaScript</span><span class="termslot" id="qTermSlot"></span></div>';
      flow.insertBefore(top, flow.firstChild);
    }
    if (flow && !document.getElementById("qBand")) {
      var b = document.createElement("div");
      b.className = "qband"; b.id = "qBand"; b.hidden = true; b.textContent = "قائمة الفصول";
      flow.parentNode.insertBefore(b, flow);
    }
  }

  function codeWin(lines) { return '<div class="bar"><i></i><i></i><i></i></div><pre>' + esc(lines) + "</pre>"; }

  window.sharhRenderLangs = function () {
    ensureChrome();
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
        '<img class="qc-av" src="vio-wave.png" alt="">' +
        "</button>";
    }).join("");
    /* قايمة الفصول تحت الكارتين اتشالت بطلب علي (1 يناير 2027) — الصفحة: الكارتين + الكيبورد وبس.
       الدالة renderPickUnits سايبينها هنا عشان لو رجع احتاجها، بس مش بتتنادى. */
  };

  /* ---------- محتوى الصفحة: فصول كل لغة تحت الكارتين (نفس ألوان التصميم) ---------- */
  function renderPickUnits() {
    var body = document.querySelector(".qp-body");
    if (!body) return;
    var old = body.querySelector(".qp-units");
    if (old) old.parentNode.removeChild(old);
    var wrap = document.createElement("div");
    wrap.className = "qp-units";
    wrap.innerHTML = COURSES.map(function (c) {
      var units = c.units || [];
      var lessons = units.reduce(function (n, u) { return n + ((u.lessons || []).length); }, 0);
      var rows = units.map(function (u, i) {
        return '<button class="qpu-item" onclick="sharhOpenCourse(\'' + c.id + '\');sharhOpenUnit(' + i + ')">' +
          '<span class="qpu-n">' + (i + 1) + '</span>' +
          '<span class="qpu-t">' + esc(u.title || "") + '</span>' +
          '<span class="qpu-c">' + ((u.lessons || []).length) + '</span>' +
          '</button>';
      }).join("");
      return '<div class="qpu-col ' + (isPy(c) ? "py" : "js") + '">' +
        '<div class="qpu-head"><b>' + esc(c.title) + '</b>' +
        '<span class="qpu-sum">' + units.length + ' فصل · ' + lessons + ' درس</span></div>' +
        '<div class="qpu-list">' + rows + '</div>' +
        '</div>';
    }).join("");
    body.appendChild(wrap);
  }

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
    ensureChrome();
    var pick = document.getElementById("qPick"), flow = document.getElementById("qFlow"), band = document.getElementById("qBand");
    if (!pick || !flow) return;
    if (band) band.hidden = !state.chosen;
    if (state.chosen) document.body.classList.add("qflowmode"); else document.body.classList.remove("qflowmode");
    if (!state.chosen) { pick.hidden = false; flow.hidden = true; document.body.classList.add("qpickmode"); window.sharhRenderLangs(); return; }
    document.body.classList.remove("qpickmode");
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
    var c = course(state.course);
    var units = window.sharhUnitsOf ? window.sharhUnitsOf(c, state.term) : c.units;
    var u = units[i];
    if (u && u.lessons[0]) state.lessonId = u.lessons[0].id;
    window.sharhRenderChapters();
  };

  window.sharhPickChapter = function (id) {
    state.lessonId = id;
    window.sharhRenderChapters();
  };

  window.sharhRenderChapters = function () {
    var c = course(state.course);
    var side = document.getElementById("qSide");
    var main = document.getElementById("qMain");
    if (!side || !main) return;

    var tabs = document.getElementById("termTabs");
    if (tabs) {
      tabs.innerHTML = [0, 1].map(function (t) {
        return '<button class="qterm' + (t === state.term ? " active" : "") + '" onclick="sharhSetTerm(' + t + ')">' +
          (t === 0 ? "الترم الأول" : "الترم الثاني") + "</button>";
      }).join("");
    }

    var slot = document.getElementById("qTermSlot"), tt = document.getElementById("termTabs");
    if (slot && tt && tt.parentNode !== slot) slot.appendChild(tt);
    var ln = document.getElementById("qLangName");
    if (ln) ln.textContent = c.title;
    var tLessons = window.sharhTermLessons ? window.sharhTermLessons(c, state.term) : [];
    var tUnits = window.sharhUnitsOf ? window.sharhUnitsOf(c, state.term) : [];
    var unitOf = {}, unitIdxOf = {}, absIdx = {};
    (c.units || []).forEach(function (u, ui) { u.lessons.forEach(function (l) { absIdx[l.id] = ui + 1; }); });
    tUnits.forEach(function (u, ui) { u.lessons.forEach(function (l) { unitOf[l.id] = u; unitIdxOf[l.id] = ui; }); });
    if (!tLessons.length) { side.innerHTML = ""; main.innerHTML = '<div class="qempty">لا توجد فصول.</div>'; return; }

    var has = false;
    tLessons.forEach(function (x) { if (x.lesson.id === state.lessonId) has = true; });
    if (!has) {
      var firstUndone = null;
      tLessons.forEach(function (x) { if (!firstUndone && !isDone(x.lesson.id)) firstUndone = x; });
      state.lessonId = (firstUndone || tLessons[0]).lesson.id;
    }

    var defs = window.sharhExamDefs ? window.sharhExamDefs(c, state.term) : [];
    var afterMap = {};
    defs.forEach(function (d) { (afterMap[d.after] = afterMap[d.after] || []).push(d); });

    var lastDoneIdx = -1;
    tLessons.forEach(function (x, i) { if (isDone(x.lesson.id)) lastDoneIdx = i; });
    var sideRows = (tUnits.length ? tUnits : tLessons.map(function (x) { return { title: x.lesson.title, lessons: [x.lesson] }; })).map(function (u, i) {
      var first = u.lessons[0];
      var done = isDone(first.id);
      var active = unitOf[state.lessonId] === u;
      var prevDone = i === 0 ? true : isDone(tUnits[i - 1].lessons[0].id);
      var locked = i > 0 && !prevDone && !done;
      var isRev = /^مراجعة/.test(u.title || "");
      return '<div class="qside-item' + (active ? " active" : "") + (isRev ? " rev-ch" : "") + '" onclick="sharhPickChapter(\'' + first.id + '\')">' +
        (done && i === lastDoneIdx ? '<span class="qs-badge">CLEAR</span>' : "") +
        (active ? '<span class="qs-chev">◀</span>' : locked ? '<span class="qs-lock">🔒</span>' : '<span class="qs-lock" style="opacity:0">🔒</span>') +
        '<span class="qs-title">' + esc(u.title) + "</span>" +
        '<span class="qs-num">' + (absIdx[first.id] || (i + 1)) + "</span></div>";
    }).join("");
    side.innerHTML = '<div class="qside-head">قائمة الفصول</div>' + sideRows;

    var cur = null, curIdx = 0;
    tLessons.forEach(function (x, i) { if (x.lesson.id === state.lessonId) { cur = x; curIdx = i; } });
    var l = cur.lesson;

    var chDm = "";
    for (var dmi = 0; dmi < 5; dmi++) chDm += '<span class="chdm' + (chapDone ? " on" : "") + '">◆</span>';
    var uTitle = unitOf[l.id] ? unitOf[l.id].title : l.title;
    var chNum = absIdx[l.id] || (unitIdxOf[l.id] != null ? unitIdxOf[l.id] + 1 : (l.ch || curIdx + 1));
    var chLabel = /^مراجعة/.test(uTitle) ? esc(uTitle) : "الفصل " + chNum + " " + esc(uTitle);
    var cr = document.getElementById("qCrumb");
    if (cr) cr.innerHTML = '<a onclick="sharhBackToPick()">الصفحة الرئيسية</a><span class="sep">›</span><b>' + chLabel + '</b>';
    var head = '<div class="qchead qchead2">' +
      '<div class="qch-band"><span class="qch-dm">' + chDm + "</span>" +
      '<span class="qch-t">' + chLabel + "</span></div>" +
      '<div class="qch-desc"><div class="qch-txt">دعنا نتعلم ' + esc(uTitle) + " في " + esc(c.title) + ".</div>" +
      '<img class="qch-av" src="vio-wave.png" alt=""></div></div>';

    var chapDone = isDone(l.id);
    var chapLocked = curIdx > 0 && !isDone(tLessons[curIdx - 1].lesson.id) && !chapDone;
    var unitLessons = (unitOf[l.id] && unitOf[l.id].lessons) || [];
    var dros = (unitLessons.length > 1 ? unitLessons.map(function (ul) { return { t: ul.title, id: ul.id, done: isDone(ul.id) }; })
                                       : (l.dros || []).map(function (d) { return { t: d, id: l.id, done: chapDone }; })).map(function (row, i) {
      var cls = row.done ? "done" : chapLocked ? "locked" : (i === 0 ? "open" : "locked");
      return '<div class="qrow ' + cls + '" onclick="sharhOpenLesson(\'' + row.id + '\')">' +
        '<span class="qnum">' + (i + 1) + "</span>" +
        '<span class="qt">' + esc(row.t) + '</span><span class="qcheck">' + (row.done ? "✓" : "") + "</span></div>";
    }).join("");

    var reviewRow = unitLessons.length > 1 ? "" : '<div class="qrow reviewrow' + (chapDone ? " done" : chapLocked ? " locked" : "") + '" onclick="sharhOpenLesson(\'' + l.id + '\')">' +
      '<span class="qnum">' + ((l.dros || []).length + 1) + '</span><span class="qt">مراجعة الفصل</span><span class="qcheck">' + (chapDone ? "✓" : "") + '</span></div>';

    var examRows = (afterMap[curIdx] || []).map(function (d) { return window.sharhExamRow(d); }).join("");

    /* شريط الكورس: ألماسات + ابدأ التعلم + المحرر الحر */
    var doneN = tLessons.filter(function (x) { return isDone(x.lesson.id); }).length;
    var totN = tLessons.length;
    var filled = totN ? Math.round((doneN / totN) * 10) : 0, dm = "";
    for (var di = 0; di < 10; di++) dm += '<span class="cdm' + (di < filled ? " on" : "") + '">◆</span>';
    var nextUndone = null;
    tLessons.forEach(function (x) { if (!nextUndone && !isDone(x.lesson.id)) nextUndone = x; });
    var startId = (nextUndone || tLessons[0]).lesson.id;
    var bar = '<div class="qcoursebar">' +
      '<div class="qcb-left"><span class="qcb-lab">تقدمك في ' + esc(c.title) + '</span>' +
      '<span class="qcb-dm">' + dm + "</span>" +
      '<span class="qcb-num">' + doneN + " / " + totN + " فصل</span></div>" +
      '<div class="qcb-right">' +
      '<button class="btn primary" onclick="sharhOpenLesson(\'' + startId + '\')">' +
      (doneN ? "كمّل التعلم ←" : "ابدأ التعلم ←") + "</button>" +
      '<button class="btn" onclick="sharhFreeEditor(\'' + (isPy(c) ? "python" : "javascript") + '\')">افتح المحرر الحر</button>' +
      "</div></div>";

    main.innerHTML = head + (dros || '<div class="qempty">الفصل ده شرح بس.</div>') + reviewRow + examRows;
  };

  /* ---------- المحرر الحر ---------- */
  window.sharhFreeEditor = function (lang) {
    var old = document.getElementById("freeEd");
    if (old) old.parentNode.removeChild(old);
    var d = document.createElement("div");
    d.id = "freeEd"; d.className = "freemask";
    d.innerHTML = '<div class="freebox">' +
      '<div class="freehead"><b>المحرر الحر</b>' +
      '<select id="freeLang"><option value="javascript"' + (lang === "javascript" ? " selected" : "") + '>JavaScript</option>' +
      '<option value="python"' + (lang === "python" ? " selected" : "") + '>Python</option></select>' +
      '<button class="iconbtn" onclick="document.getElementById(\'freeEd\').remove()">✕</button></div>' +
      '<textarea id="freeCode" spellcheck="false">' + (lang === "python" ? "x = 5\nprint(x + 3)" : "const x = 5;\nconsole.log(x + 3);") + '</textarea>' +
      '<div class="freefoot"><button class="btn primary" id="freeRun">▶ شغّل الكود</button>' +
      '<span id="freeState" class="freestate"></span></div>' +
      '<pre id="freeOut" class="freeout">النتيجة هتظهر هنا.</pre></div>';
    document.body.appendChild(d);
    d.addEventListener("click", function (e) { if (e.target === d) d.remove(); });
    document.getElementById("freeLang").addEventListener("change", function () {
      document.getElementById("freeCode").value = this.value === "python" ? "x = 5\nprint(x + 3)" : "const x = 5;\nconsole.log(x + 3);";
    });
    document.getElementById("freeRun").addEventListener("click", function () {
      var out = document.getElementById("freeOut"), st = document.getElementById("freeState");
      var lg = document.getElementById("freeLang").value;
      if (!window.sharhRunCode) { out.textContent = "التشغيل مش متاح دلوقتي."; return; }
      st.textContent = "بيشتغل…"; out.textContent = "";
      window.sharhRunCode(lg, document.getElementById("freeCode").value).then(function (r) {
        st.textContent = "";
        if (r && r.error) { out.textContent = "خطأ: " + r.error; return; }
        var lines = (r && r.logs) ? r.logs.slice() : [];
        (r && r.results || []).forEach(function (v) { lines.push(String(v)); });
        out.textContent = lines.length ? lines.join("\n") : "(الكود اشتغل من غير طباعة)";
      }).catch(function (e) { st.textContent = ""; out.textContent = "خطأ: " + e; });
    });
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
      var slot = document.querySelector("#page-lesson-view .qx-l");
      var oldAct = document.querySelector("#page-lesson-view .qx-acts");
      if (oldAct) oldAct.remove();
      var bar = document.createElement("span");
      bar.className = "qx-acts";
      bar.innerHTML = '<button class="qx-pill' + (isDone(id) ? " on" : "") + '" id="doneBtn" onclick="sharhMarkDone(\'' + id + '\')">' + (isDone(id) ? "✓ اتشرح" : "✓ علّمه كإنه اتشرح") + "</button>";
      if (slot) slot.appendChild(bar);
    };
  }
  window.sharhGoChapters = function () { window.go("chapters"); };
  window.sharhMarkDone = function (id) {
    var now = toggleDone(id);
    var b = document.getElementById("doneBtn");
    if (b) {
      b.textContent = now ? "✓ اتشرح" : "✓ علّمه كإنه اتشرح";
      b.className = "qx-pill" + (now ? " on" : "");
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

/* زرار «خروج» في شاشة اختيار القسم:
   كان بينقلك للرئيسية وبس، وكلاس qpickmode بيفضل على البودي، فالهيدر والسايدبار بيفضلوا مخفيين
   والصفحة تطلع من غير قائمة خالص. هنا بنشيل كلاسات وضع الاختيار قبل ما نخرج. */
(function () {
  var baseGo = window.go;
  if (typeof baseGo !== "function") return;
  window.go = function (p) {
    if (p !== "langs") {
      document.body.classList.remove("qpickmode", "qflowmode");
      window.scrollTo(0, 0);
    }
    return baseGo.apply(this, arguments);
  };
})();

/* زرار «خروج» بتاع شاشة الأقسام:
   مسك على مستوى الصفحة (capture) عشان يشتغل مهما كان اللي اتحمّل من نسخة قديمة للـonclick،
   ومعاه دالة واحدة بتنضّف كلاسات وضع الاختيار وترجّع الرئيسية. */
window.sharhExitPick = function () {
  document.body.classList.remove("qpickmode", "qflowmode");
  try { window.scrollTo(0, 0); } catch (e) {}
  if (typeof window.go === "function") window.go("home");
};
document.addEventListener("click", function (e) {
  var t = e.target;
  if (!t || !t.closest) return;
  if (t.closest(".qp-out")) { e.preventDefault(); window.sharhExitPick(); }
}, true);
