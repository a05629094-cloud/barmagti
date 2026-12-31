/* برمجتي — تطبيق الطالب */
(function () {
  "use strict";

  var UNITS = window.UNITS || [];
  var FLAT = [];
  UNITS.forEach(function (u) {
    u.lessons.forEach(function (l, i) {
      l._unit = u; l._i = i; l._n = u.lessons.length;
      FLAT.push(l);
    });
  });

  var app = document.getElementById("app");
  var topStats = document.getElementById("topStats");
  var toastEl = document.getElementById("toast");
  var student = null;
  var soundOn = BM.read("bm.sound", true);
  var AVATARS = ["🦉", "🚀", "🐱", "🐼", "🦊", "🐧", "🤖", "⭐", "🍀", "🎯"];

  /* ---------- أدوات ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }
  var actx = null;
  function beep(kind) {
    if (!soundOn) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var t = actx.currentTime;
      function tone(f, start, dur, type, vol) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = type || "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + start);
        g.gain.exponentialRampToValueAtTime(vol || 0.16, t + start + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + start + dur);
        o.connect(g); g.connect(actx.destination);
        o.start(t + start); o.stop(t + start + dur + 0.02);
      }
      if (kind === "ok") { tone(660, 0, 0.14, "sine"); tone(880, 0.11, 0.2, "sine"); }
      else if (kind === "win") { tone(660, 0, 0.12); tone(880, 0.1, 0.12); tone(1100, 0.2, 0.25); }
      else { tone(220, 0, 0.18, "triangle", 0.12); tone(180, 0.12, 0.2, "triangle", 0.1); }
    } catch (e) {}
  }

  /* ---------- مشغل الكود ---------- */
  function runnerMain() {
    self.onmessage = function (e) {
      var code = e.data.code || "";
      var tests = e.data.tests || [];
      var out = [];
      function fmt(v) {
        if (typeof v === "string") return v;
        if (v === null) return "null";
        if (v === undefined) return "undefined";
        if (typeof v === "number" || typeof v === "boolean") return String(v);
        try { return JSON.stringify(v); } catch (x) { return String(v); }
      }
      var con = {
        log: function () { out.push(Array.prototype.slice.call(arguments).map(fmt).join(" ")); },
        info: function () { con.log.apply(null, arguments); },
        warn: function () { con.log.apply(null, arguments); },
        error: function () { con.log.apply(null, arguments); },
        table: function (v) { con.log(v); }
      };
      var res = [];
      try {
        var src = code + "\n;return [" + tests.map(function (t) {
          return "(function(){try{return {ok:true,value:(" + t.call + ")};}catch(err){return {ok:false,error:String((err&&err.message)||err)};}})()";
        }).join(",") + "];";
        var fn = new Function("console", src);
        res = fn(con) || [];
      } catch (err) {
        self.postMessage({ ok: false, logs: out, error: String((err && err.message) || err) });
        return;
      }
      self.postMessage({ ok: true, logs: out, results: res });
    };
  }
  var RUNNER_SRC = "(" + runnerMain.toString() + ")();";

  function runCode(code, tests) {
    return new Promise(function (resolve) {
      var url, w;
      try {
        url = URL.createObjectURL(new Blob([RUNNER_SRC], { type: "application/javascript" }));
        w = new Worker(url);
      } catch (e) {
        resolve({ error: "المتصفح مش قادر يشغّل الكود هنا.", logs: [] });
        return;
      }
      var done = false;
      var timer = setTimeout(function () {
        if (done) return; done = true;
        try { w.terminate(); } catch (e) {}
        resolve({ error: "__timeout__", logs: [] });
      }, 5000);
      w.onmessage = function (ev) {
        if (done) return; done = true; clearTimeout(timer);
        try { w.terminate(); URL.revokeObjectURL(url); } catch (e) {}
        resolve(ev.data);
      };
      w.onerror = function (err) {
        if (done) return; done = true; clearTimeout(timer);
        try { w.terminate(); } catch (e) {}
        resolve({ error: (err && err.message) || "خطأ غير متوقع", logs: [] });
      };
      w.postMessage({ code: code, tests: tests || [] });
    });
  }

  function arError(msg) {
    var m = String(msg || "");
    if (m === "__timeout__") return "الكود أخد وقت طويل جدًا. غالبًا فيه حلقة (loop) مش بتوقف — اتأكد إن العداد بيزيد جوه الحلقة.";
    if (/is not defined/.test(m)) return "في اسم مش موجود. يا إما فيه غلطة في الحروف، يا إما نسيت تعرّفه بـ let قبل ما تستخدمه.";
    if (/Unexpected end of input/.test(m)) return "الكود ناقص. غالبًا نسيت تقفل قوس ) أو } أو علامة تنصيص.";
    if (/Unexpected token|Invalid or unexpected token/.test(m)) return "في علامة مش مفهومة في الكود. راجع الأقواس وعلامات التنصيص \" \".";
    if (/is not a function/.test(m)) return "بتستخدم حاجة كأنها دالة وهي مش دالة. راجع الاسم والاسم اللي قبله.";
    if (/Cannot read propert|of undefined|of null/.test(m)) return "بتقرأ من قيمة فاضية (undefined). اتأكد إن المتغير أو المصفوفة فيها قيمة فعلًا.";
    if (/Assignment to constant/.test(m)) return "مينفعش تغيّر قيمة متغير معمول بـ const. استخدم let.";
    if (/Missing initializer|Missing /.test(m)) return "فيه متغير من غير قيمة. اكتب = وبعدها القيمة.";
    if (/Invalid left-hand side/.test(m)) return "شكل سطر التعيين غلط. اتأكد إنك بتكتب اسم المتغير = القيمة.";
    if (/has already been declared/.test(m)) return "الاسم ده متعرّف قبل كده مرتين. غيّر اسم واحد منهم.";
    if (/Unexpected identifier/.test(m)) return "فيه كلمة زيادة في مكان مش مكانها. راجع السطر ده.";
    return "فيه خطأ في الكود: " + m;
  }

  /* ---------- الحالة والتقدم ---------- */
  function load() {
    var id = BM.currentId();
    student = id ? BM.getState(id) : null;
    if (student && !student.progress) student.progress = {};
  }
  function save() { if (student) BM.saveState(student); }

  function lessonDone(id) { return !!(student && student.progress[id] && student.progress[id].done); }
  function isUnlocked(l) {
    var idx = FLAT.indexOf(l);
    if (idx <= 0) return true;
    return lessonDone(FLAT[idx - 1].id);
  }
  function doneCount() { return Object.keys(student.progress || {}).filter(function (k) { return student.progress[k].done; }).length; }
  function level() { return Math.floor((student.xp || 0) / 60) + 1; }
  function todayStr() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function touchStreak() {
    var t = todayStr();
    var s = student.streak || { last: "", count: 0 };
    if (s.last === t) return;
    var y = new Date(); y.setDate(y.getDate() - 1);
    var ys = y.getFullYear() + "-" + (y.getMonth() + 1) + "-" + y.getDate();
    s.count = s.last === ys ? (s.count || 0) + 1 : 1;
    s.last = t;
    student.streak = s;
  }
  var BADGES = [
    { id: "first", label: "أول خطوة", emoji: "🌱", test: function () { return doneCount() >= 1; } },
    { id: "five", label: "5 دروس", emoji: "🔥", test: function () { return doneCount() >= 5; } },
    { id: "ten", label: "10 دروس", emoji: "💪", test: function () { return doneCount() >= 10; } },
    { id: "unit", label: "وحدة كاملة", emoji: "🏅", test: function () { return UNITS.some(function (u) { return u.lessons.every(function (l) { return lessonDone(l.id); }); }); } },
    { id: "perfect", label: "3 نجوم", emoji: "⭐", test: function () { return Object.keys(student.progress || {}).some(function (k) { return student.progress[k].stars === 3; }); } },
    { id: "streak3", label: "3 أيام ورا بعض", emoji: "📅", test: function () { return (student.streak || {}).count >= 3; } },
    { id: "all", label: "خلّصت المنهج", emoji: "👑", test: function () { return doneCount() >= FLAT.length; } }
  ];

  /* ---------- الهيدر ---------- */
  function renderTop() {
    if (!student) { topStats.innerHTML = ""; return; }
    topStats.innerHTML =
      '<span class="pill gold">⚡ ' + (student.xp || 0) + ' نقطة</span>' +
      '<span class="pill">🏅 المستوى ' + level() + '</span>' +
      '<span class="pill streak">🔥 ' + ((student.streak || {}).count || 0) + ' يوم</span>' +
      '<button class="icon-btn" id="soundBtn" title="الصوت">' + (soundOn ? "🔊" : "🔇") + "</button>";
    var sb = document.getElementById("soundBtn");
    if (sb) sb.onclick = function () { soundOn = !soundOn; BM.write("bm.sound", soundOn); renderTop(); };
  }

  /* ---------- شاشة الاسم ---------- */
  function renderGate() {
    app.innerHTML =
      '<div class="gate">' +
      '<img src="ali-logo.png" alt="شعار">' +
      "<h2>أهلاً بيك في برمجتي</h2>" +
      "<p>اكتب اسمك وهنبدأ نتعلم البرمجة سوا، درس ورا درس.</p>" +
      '<input id="nameInput" class="field" placeholder="اسمك" maxlength="24" autocomplete="off">' +
      '<div class="avatars" id="avatars">' +
      AVATARS.map(function (a, i) {
        return '<button class="av' + (i === 0 ? " sel" : "") + '" data-av="' + a + '">' + a + "</button>";
      }).join("") +
      "</div>" +
      '<button class="btn btn-primary" id="startBtn" style="width:100%">يلا نبدأ 🚀</button>' +
      '<p style="margin-top:14px;font-size:12px;color:#6B7392">تقدمك بيتسجل على الجهاز ده، ولو فيه أكتر من طالب هيقدروا يبدّلوا بينهم من فوق.</p>' +
      "</div>";

    var chosen = AVATARS[0];
    var wrapAv = document.getElementById("avatars");
    wrapAv.onclick = function (e) {
      var b = e.target.closest(".av");
      if (!b) return;
      chosen = b.getAttribute("data-av");
      Array.prototype.forEach.call(wrapAv.children, function (c) { c.classList.remove("sel"); });
      b.classList.add("sel");
    };
    function go() {
      var nm = (document.getElementById("nameInput").value || "").trim();
      if (!nm) { toast("اكتب اسمك الأول 🙂"); return; }
      var s = BM.blank(nm, chosen);
      BM.setCurrent(s.id);
      BM.saveState(s);
      student = s;
      beep("ok");
      location.hash = "#/";
      render();
    }
    document.getElementById("startBtn").onclick = go;
    document.getElementById("nameInput").onkeydown = function (e) { if (e.key === "Enter") go(); };
    document.getElementById("nameInput").focus();
  }

  /* ---------- الرئيسية ---------- */
  function renderHome() {
    var total = FLAT.length, done = doneCount();
    var pct = total ? Math.round((done / total) * 100) : 0;
    var circ = 2 * Math.PI * 44;
    var off = circ - (circ * pct) / 100;

    var hero =
      '<section class="hero">' +
      '<img class="owl" src="vio1.webp" alt="">' +
      '<div class="txt">' +
      "<h1>أهلاً يا " + esc(student.name) + " 👋</h1>" +
      "<p>" + (done === 0 ? "أول درس مستنيك. ابدأ بخطوة صغيرة وهتلاقي نفسك بتكتب كود." :
        done >= total ? "خلّصت كل الدروس! جرّب تعيد اللي فات أو ساعد صاحبك." :
        "فاضل " + (total - done) + " درس وتكون خلّصت المنهج. كمّل!") + "</p>" +
      "</div>" +
      '<div class="ring"><svg width="104" height="104"><circle cx="52" cy="52" r="44" stroke="rgba(255,255,255,.18)" stroke-width="9" fill="none"/>' +
      '<circle cx="52" cy="52" r="44" stroke="#E3B866" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + off + '"/></svg>' +
      '<div class="num">' + pct + '%<small>' + done + "/" + total + " درس</small></div></div>" +
      "</section>";

    var earned = BADGES.filter(function (b) { try { return b.test(); } catch (e) { return false; } });
    var badges = earned.length
      ? '<div class="section-title">شاراتك <span class="line"></span></div><div style="display:flex;gap:8px;flex-wrap:wrap">' +
        earned.map(function (b) {
          return '<span class="pill" style="background:#FFF8E9;border-color:#F0DDB4">' + b.emoji + " " + b.label + "</span>";
        }).join("") + "</div>"
      : "";

    var units = UNITS.map(function (u, ui) {
      var uDone = u.lessons.filter(function (l) { return lessonDone(l.id); }).length;
      var upct = Math.round((uDone / u.lessons.length) * 100);
      var rows = u.lessons.map(function (l, li) {
        var d = lessonDone(l.id), unlocked = isUnlocked(l);
        var gi = FLAT.indexOf(l) + 1;
        return '<a class="lesson-row ' + (d ? "done " : "") + (!unlocked ? "locked" : "") + '" ' +
          (unlocked ? 'href="#/lesson/' + l.id + '"' : 'data-locked="1"') + ">" +
          '<span class="n">' + (d ? "✓" : gi) + "</span>" +
          "<span>" + esc(l.title) + "</span>" +
          '<span class="st">' + (d ? "خلصته" : unlocked ? "+" + l.xp + " نقطة" : "🔒") + "</span></a>";
      }).join("");
      return '<div class="unit">' +
        '<div class="unit-top" style="background:linear-gradient(135deg,' + u.color + "," + u.color + 'cc)">' +
        '<div class="ic">' + u.emoji + "</div>" +
        "<div><h3>" + esc(u.title) + "</h3><p>" + esc(u.subtitle) + "</p></div>" +
        '<span class="cnt">' + uDone + "/" + u.lessons.length + "</span></div>" +
        '<div class="unit-body"><div class="bar"><i style="width:' + upct + "%;background:" + u.color + '"></i></div>' +
        '<div class="lessons">' + rows + "</div></div></div>";
    }).join("");

    app.innerHTML = hero + badges +
      '<div class="section-title">الوحدات <span class="line"></span></div>' +
      '<div class="units">' + units + "</div>" +
      '<div class="section-title">مين بيلعب هنا؟ <span class="line"></span></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      BM.roster().map(function (r) {
        return '<button class="pill" data-switch="' + r.id + '" style="' + (r.id === student.id ? "background:#FFF8E9;border-color:#EBCB84" : "") + '">' + (r.avatar || "🦉") + " " + esc(r.name) + "</button>";
      }).join("") +
      '<button class="pill" id="addStudent">＋ طالب جديد</button></div>';

    var sw = app.querySelectorAll("[data-switch]");
    Array.prototype.forEach.call(sw, function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-switch");
        if (id === student.id) return;
        BM.setCurrent(id); load(); render();
      };
    });
    var add = document.getElementById("addStudent");
    if (add) add.onclick = function () { BM.setCurrent(null); student = null; render(); };

    Array.prototype.forEach.call(app.querySelectorAll('[data-locked="1"]'), function (a) {
      a.onclick = function (e) { e.preventDefault(); toast("اخلص الدرس اللي قبله الأول 🙂"); };
    });
  }

  /* ---------- الدرس ---------- */
  function renderLesson(id) {
    var l = null, unit = null;
    for (var i = 0; i < FLAT.length; i++) { if (FLAT[i].id === id) { l = FLAT[i]; unit = l._unit; } }
    if (!l) { location.hash = "#/"; return; }
    if (!isUnlocked(l)) { toast("اخلص الدرس اللي قبله الأول 🙂"); location.hash = "#/"; return; }

    var prev = student.progress[l.id];
    var idx = FLAT.indexOf(l);

    app.innerHTML =
      '<div class="lesson-head">' +
      '<a class="back" href="#/">← رجوع</a>' +
      '<div><div class="crumb">' + esc(unit.title) + " · درس " + (idx + 1) + " من " + FLAT.length + "</div>" +
      "<h2>" + l.emoji + " " + esc(l.title) + "</h2></div>" +
      "</div>" +

      '<section class="panel">' +
      "<h4>💡 الشرح</h4>" +
      l.intro.map(function (p) { return "<p>" + p + "</p>"; }).join("") +
      "</section>" +

      '<section class="panel">' +
      "<h4>👀 مثال</h4>" +
      '<div class="codeblock" id="exampleCode">' + esc(l.example) + "</div>" +
      '<div class="runline"><button class="btn btn-ghost btn-sm" id="runExample">▶ شغّل المثال</button></div>' +
      '<div class="console" id="exampleOut"><span class="empty">النتيجة هتظهر هنا…</span></div>' +
      "</section>" +

      '<section class="panel">' +
      "<h4>✍️ دورك انت</h4>" +
      '<div class="task-box">' + l.task + "</div>" +
      '<div class="editor-wrap"><div class="editor-bar"><span class="dot" style="background:#F26B6B"></span><span class="dot" style="background:#F2C14E"></span><span class="dot" style="background:#5BC98C"></span><span style="margin-inline-start:8px">script.js</span></div>' +
      '<div class="editor"><div class="gutter" id="gutter">1</div><textarea id="code" class="code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" dir="ltr"></textarea></div></div>' +
      '<div class="runline">' +
      '<button class="btn btn-primary" id="runBtn">▶ شغّل الكود</button>' +
      '<button class="btn btn-gold" id="checkBtn">✓ تحقق من الحل</button>' +
      '<button class="btn btn-ghost" id="hintBtn">💡 تلميح</button>' +
      "</div>" +
      '<div class="console" id="out"><span class="empty">مفيش نتيجة لسه — دوس «شغّل الكود».</span></div>' +
      '<div id="hintBox"></div>' +
      '<div id="resultBox"></div>' +
      "</section>" +

      '<div style="display:flex;justify-content:space-between;gap:10px;margin-top:6px">' +
      (idx > 0 ? '<a class="btn btn-ghost btn-sm" href="#/lesson/' + FLAT[idx - 1].id + '">← الدرس السابق</a>' : "<span></span>") +
      (idx < FLAT.length - 1 ? '<a class="btn btn-ghost btn-sm" href="#/lesson/' + FLAT[idx + 1].id + '">الدرس التالي →</a>' : "<span></span>") +
      "</div>";

    var ta = document.getElementById("code");
    var gutter = document.getElementById("gutter");
    var out = document.getElementById("out");
    var hintBox = document.getElementById("hintBox");
    var resultBox = document.getElementById("resultBox");
    var hintIdx = 0;
    var usedHint = prev ? !!prev.usedHint : false;
    var attempts = prev ? prev.attempts || 0 : 0;

    ta.value = (prev && prev.code) ? prev.code : l.starter || "";
    function syncGutter() {
      var n = ta.value.split("\n").length;
      var s = "";
      for (var i = 1; i <= Math.max(n, 1); i++) s += i + "\n";
      gutter.textContent = s;
    }
    syncGutter();
    ta.addEventListener("input", syncGutter);
    ta.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        e.preventDefault();
        var s = ta.selectionStart, en = ta.selectionEnd;
        ta.value = ta.value.slice(0, s) + "  " + ta.value.slice(en);
        ta.selectionStart = ta.selectionEnd = s + 2;
        syncGutter();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); doCheck(); }
    });

    function showLogs(logs, error) {
      var html = '<div class="head">النتيجة</div>';
      if (error) {
        html += '<div class="err">⚠️ ' + esc(arError(error)) + "</div>";
      }
      if (logs && logs.length) {
        html += logs.map(function (x) { return '<div class="okline">' + esc(x) + "</div>"; }).join("");
      } else if (!error) {
        html += '<div class="empty">الكود اشتغل بس ماطبعش حاجة. استخدم console.log عشان تشوف نتيجة.</div>';
      }
      out.innerHTML = html;
    }

    document.getElementById("runExample").onclick = function () {
      var box = document.getElementById("exampleOut");
      box.innerHTML = '<span class="empty">بشغّل…</span>';
      runCode(l.example, []).then(function (r) {
        if (r.error) { box.innerHTML = '<div class="err">⚠️ ' + esc(arError(r.error)) + "</div>"; return; }
        box.innerHTML = (r.logs && r.logs.length)
          ? r.logs.map(function (x) { return '<div class="okline">' + esc(x) + "</div>"; }).join("")
          : '<span class="empty">مفيش طباعة في المثال.</span>';
      });
    };

    document.getElementById("runBtn").onclick = function () {
      out.innerHTML = '<span class="empty">بشغّل…</span>';
      runCode(ta.value, []).then(function (r) { showLogs(r.logs, r.error); });
    };

    document.getElementById("hintBtn").onclick = function () {
      if (hintIdx >= l.hints.length) { toast("مفيش تلميحات تانية — جرب تحل بنفسك 💪"); return; }
      usedHint = true;
      var h = l.hints[hintIdx++];
      hintBox.innerHTML += '<div class="hint">💡 ' + esc(h) + "</div>";
    };

    function norm(t) {
      return String(t == null ? "" : t).replace(/\r/g, "").split("\n").map(function (s) { return s.trim(); })
        .join("\n").replace(/\n+$/g, "");
    }
    function same(a, b) {
      if (typeof b === "number") return Number(a) === b;
      if (Array.isArray(b)) return JSON.stringify(a) === JSON.stringify(b);
      return String(a).trim() === String(b).trim();
    }

    function doCheck() {
      attempts++;
      out.innerHTML = '<span class="empty">بصحح…</span>';
      resultBox.innerHTML = "";
      var tests = l.mode === "tests" ? l.tests : [];
      runCode(ta.value, tests).then(function (r) {
        if (r.error) {
          showLogs(r.logs, r.error);
          beep("bad");
          resultBox.innerHTML = '<div class="result-card bad"><span class="big">🤔</span><div><div class="msg">لسه فيه خطأ في الكود</div><div class="sub">اقرأ الرسالة تحت الكود وحاول تصلّحها.</div></div></div>';
          return;
        }
        if (l.mode === "tests") {
          var fails = [];
          (r.results || []).forEach(function (res, i) {
            var t = l.tests[i];
            if (!res || !res.ok) { fails.push(t.label + " — حصل خطأ وقت التجربة"); return; }
            if (!same(res.value, t.expect)) {
              fails.push(t.label + " — طلع: " + JSON.stringify(res.value === undefined ? "undefined" : res.value));
            }
          });
          showLogs(r.logs, null);
          if (fails.length) {
            beep("bad");
            resultBox.innerHTML = '<div class="result-card bad"><span class="big">🧪</span><div><div class="msg">الاختبارات مش عدّت كلها</div><div class="sub">' +
              fails.map(function (f) { return esc(f); }).join("<br>") + "</div></div></div>";
            return;
          }
          finish(3);
        } else {
          var got = norm((r.logs || []).join("\n"));
          var want = norm(l.expected);
          showLogs(r.logs, null);
          if (got !== want) {
            beep("bad");
            resultBox.innerHTML = '<div class="result-card bad"><span class="big">🔍</span><div><div class="msg">قريب… بس مش مظبوط</div>' +
              '<div class="sub">المطلوب:<br><b style="font-family:monospace;direction:ltr;display:block;white-space:pre-wrap">' + esc(want) + "</b>" +
              "اللي طلع منك:<br><b style=\"font-family:monospace;direction:ltr;display:block;white-space:pre-wrap\">" + (got ? esc(got) : "(مفيش طباعة)") + "</b></div></div></div>";
            return;
          }
          finish(usedHint ? (attempts > 4 ? 1 : 2) : (attempts <= 2 ? 3 : 2));
        }
      });
    }
    document.getElementById("checkBtn").onclick = doCheck;

    function finish(stars) {
      beep(stars === 3 ? "win" : "ok");
      var first = !prev || !prev.done;
      var gain = first ? (l.xp + stars * 2) : 0;
      if (first) {
        student.xp = (student.xp || 0) + gain;
        touchStreak();
      }
      student.progress[l.id] = {
        done: true, stars: Math.max(stars, (prev && prev.stars) || 0),
        attempts: attempts, usedHint: usedHint, code: ta.value, ts: new Date().toISOString()
      };
      save(); renderTop();
      var nextIdx = FLAT.indexOf(l) + 1;
      var next = nextIdx < FLAT.length ? FLAT[nextIdx] : null;
      resultBox.innerHTML = '<div class="result-card ok">' +
        '<span class="big">🎉</span>' +
        '<div><div class="msg">' + (first ? "صح! الدرس خلص" : "حل صح تاني") + "</div>" +
        '<div class="sub">' + (first ? "+" + gain + " نقطة" : "من غير نقاط جديدة (الدرس محسوب قبل كده)") + " · محاولاتك: " + attempts + "</div>" +
        '<div class="stars">' + "★".repeat(stars) + "☆".repeat(3 - stars) + "</div></div>" +
        '<div class="spacer"></div>' +
        (next ? '<a class="btn btn-primary" href="#/lesson/' + next.id + '">الدرس التالي →</a>' : '<a class="btn btn-gold" href="#/">شوف شاراتك 🏆</a>') +
        "</div>";
      resultBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  /* ---------- التوجيه ---------- */
  function render() {
    if (!student) { renderTop(); renderGate(); return; }
    renderTop();
    var h = location.hash || "#/";
    var m = h.match(/^#\/lesson\/(.+)$/);
    if (m) renderLesson(m[1]);
    else renderHome();
  }

  window.addEventListener("hashchange", function () {
    render();
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  });

  load();
  render();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
