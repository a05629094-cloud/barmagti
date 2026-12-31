/* شرح — ربط استوديو التدريس بدروس المنهج الحقيقية (أداة للأستاذ) */
(function () {
  "use strict";

  var COURSES = window.COURSES || [{ id: "js", title: "JavaScript", emoji: "🟨", units: window.UNITS || [] }];
  var REAL = [];
  COURSES.forEach(function (c) {
    c.units.forEach(function (u) {
      u.lessons.forEach(function (l) { l._course = c; l._unit = u; REAL.push(l); });
    });
  });

  var current = null;      // الدرس المفتوح من المنهج

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function myLessons() { try { return lessons || []; } catch (e) { return []; } }
  function certCount() { try { return (certs || []).length; } catch (e) { return 0; } }
  function unitCount() { return COURSES.reduce(function (a, c) { return a + c.units.length; }, 0); }

  /* ---------- أرقام الأستاذ في الرئيسية ---------- */
  function renderStats() {
    var host = document.getElementById("page-home");
    if (!host) return;
    var box = document.getElementById("sharhStats");
    if (!box) {
      box = document.createElement("div");
      box.id = "sharhStats";
      var hero = host.querySelector(".hero");
      if (hero && hero.nextSibling) host.insertBefore(box, hero.nextSibling);
      else host.appendChild(box);
    }
    box.innerHTML =
      '<div class="sectionhead"><h2>أرقامك</h2><span class="muted">من محتوى الاستوديو</span></div>' +
      '<div class="grid">' +
      '<div class="card"><h3 style="color:var(--blue);font-size:26px">' + REAL.length + '</h3><p>درس جاهز للشرح</p></div>' +
      '<div class="card"><h3 style="color:var(--blue);font-size:26px">' + unitCount() + '</h3><p>وحدة دراسية</p></div>' +
      '<div class="card"><h3 style="color:var(--blue);font-size:26px">' + certCount() + '</h3><p>قالب شهادة</p></div>' +
      "</div>";
  }

  /* ---------- إدارة الدروس: دروسك + دروس المنهج ---------- */
  window.renderLessons = function () {
    var box = document.getElementById("lessonList");
    if (!box) return;
    var mine = myLessons();
    var mineHtml = "";
    if (mine.length) {
      mineHtml = '<div class="sectionhead" style="margin:0 0 8px"><h2 style="font-size:17px">✍️ دروسي اللي كتبتها</h2><span class="muted">' + mine.length + ' درس</span></div>' +
        '<div class="list" style="margin-bottom:18px">' + mine.map(function (l, i) {
          return '<div class="item"><div><strong>' + esc(l.name) + "</strong><small>" + esc(l.desc || "بدون وصف") + "</small></div>" +
            '<div class="itemactions"><button class="smallbtn" onclick="openLesson(' + i + ')">فتح وشرح</button>' +
            '<button class="smallbtn" onclick="editLesson(' + i + ')">تعديل</button>' +
            '<button class="smallbtn" onclick="deleteLesson(' + i + ')">حذف</button></div></div>';
        }).join("") + "</div>";
    }
    var courseHtml = COURSES.map(function (co) {
      var units = co.units.map(function (u, ui) {
        var rows = u.lessons.map(function (l, li) {
          return '<div class="item"><div><strong>' + l.emoji + " " + esc(l.title) + "</strong>" +
            "<small>" + esc(u.title) + " · الدرس " + (li + 1) + "</small></div>" +
            '<div class="itemactions"><button class="smallbtn" onclick="openRealLesson(\'' + l.id + '\')">فتح وشرح</button></div></div>';
        }).join("");
        return '<div style="margin:0 0 12px"><div class="item" style="background:#0b1a2c;border-color:#31567c"><strong>' + u.emoji + " " + esc(u.title) + '</strong><small>' + esc(u.subtitle || "") + " · " + u.lessons.length + " دروس</small></div>" +
          '<div class="list" style="margin-top:8px">' + rows + "</div></div>";
      }).join("");
      return '<div class="sectionhead" style="margin:16px 0 8px"><h2 style="font-size:17px">' + co.emoji + " " + esc(co.title) + '</h2><span class="muted">' + co.units.reduce(function (a, u) { return a + u.lessons.length; }, 0) + " درس</span></div>" + units;
    }).join("");
    box.innerHTML = mineHtml + (courseHtml || '<div class="empty">لا توجد دروس.</div>');
  };

  /* ---------- وضع الشرح ---------- */
  window.openRealLesson = function (id) {
    var l = null;
    REAL.forEach(function (x) { if (x.id === id) l = x; });
    if (!l) return;
    current = l;
    document.getElementById("viewTitle").textContent = l.emoji + " " + l.title;
    document.getElementById("viewBody").innerHTML =
      '<p class="muted" style="font-size:13px">' + esc(l._course.title) + " · " + esc(l._unit.title) + "</p>" +
      (l.intro || []).map(function (p) { return "<p>" + p + "</p>"; }).join("") +
      '<h2>المثال</h2><pre style="background:#050b14;border:1px solid #254361;border-radius:9px;padding:14px;direction:ltr;text-align:left;overflow:auto;font:14px/1.7 Consolas,monospace;color:#d9efff;unicode-bidi:plaintext">' + esc(l.example) + "</pre>" +
      '<h2>المهمة</h2><p>' + l.task + "</p>" +
      '<h2>تلميحات</h2><ul>' + (l.hints || []).map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
      '<p class="muted">افتح محرر الأكواد من الزرار اللي على الشمال، اكتب الحل، واضغط «تحقق من الحل».</p>';
    document.getElementById("drawerCode").value = l.starter || "";
    document.querySelectorAll(".drawer").forEach(function (d) { d.classList.remove("show"); });
    var out = document.getElementById("drawerOut");
    if (out) out.textContent = "";
    window.go("lesson-view");
  };

  /* لو فتح درس من دروسه هو، نفضّي الدرس الحالي عشان التصحيح ما يختلطش */
  var origOpenLesson = window.openLesson;
  if (typeof origOpenLesson === "function") {
    window.openLesson = function (i) {
      current = null;
      var code = document.getElementById("drawerCode");
      if (code) code.value = "";
      var out = document.getElementById("drawerOut");
      if (out) out.textContent = "";
      return origOpenLesson(i);
    };
  }

  /* ---------- محرر الدرس: تشغيل + تصحيح ---------- */
  function runnerMain() {
    self.onmessage = function (e) {
      var code = e.data.code || "", tests = e.data.tests || [], out = [];
      function fmt(v) {
        if (typeof v === "string") return v;
        if (v === null) return "null";
        if (v === undefined) return "undefined";
        if (typeof v === "number" || typeof v === "boolean") return String(v);
        try { return JSON.stringify(v); } catch (x) { return String(v); }
      }
      var con = { log: function () { out.push(Array.prototype.slice.call(arguments).map(fmt).join(" ")); } };
      con.info = con.warn = con.error = con.log;
      var res = [];
      try {
        var src = code + "\n;return [" + tests.map(function (t) {
          return "(function(){try{return {ok:true,value:(" + t.call + ")};}catch(err){return {ok:false,error:String((err&&err.message)||err)};}})()";
        }).join(",") + "];";
        res = (new Function("console", src))(con) || [];
      } catch (err) {
        self.postMessage({ ok: false, logs: out, error: String((err && err.message) || err) });
        return;
      }
      self.postMessage({ ok: true, logs: out, results: res });
    };
  }
  function pyRunnerMain() {
    var ready = null;
    function get() {
      if (!ready) {
        importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.0/full/pyodide.js");
        ready = loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.0/full/" });
      }
      return ready;
    }
    self.onmessage = function (e) {
      var code = e.data.code || "", tests = e.data.tests || [];
      get().then(function (py) {
        var out = [], res = [];
        try { py.setStdout({ batched: function (s) { out.push(s); } }); py.setStderr({ batched: function (s) { out.push(s); } }); } catch (x) {}
        try { py.runPython(code); }
        catch (err) { self.postMessage({ ok: false, logs: out, error: String((err && err.message) || err) }); return; }
        tests.forEach(function (t) {
          try { var v = py.runPython(t.call); res.push({ ok: true, value: (typeof v === "number" || typeof v === "boolean") ? v : String(v) }); }
          catch (err) { res.push({ ok: false, error: String((err && err.message) || err) }); }
        });
        self.postMessage({ ok: true, logs: out, results: res });
      }).catch(function () { self.postMessage({ ok: false, logs: [], error: "__pyodide__" }); });
    };
  }
  var jsWorker = null, pyWorker = null, pyQueue = [];
  function getJS() {
    if (!jsWorker) jsWorker = new Worker(URL.createObjectURL(new Blob(["(" + runnerMain.toString() + ")();"], { type: "application/javascript" })));
    return jsWorker;
  }
  function getPY() {
    if (!pyWorker) {
      pyWorker = new Worker(URL.createObjectURL(new Blob(["(" + pyRunnerMain.toString() + ")();"], { type: "application/javascript" })));
      pyWorker.onmessage = function (ev) { var cb = pyQueue.shift(); if (cb) cb(ev.data); };
      pyWorker.onerror = function () { var cb = pyQueue.shift(); pyWorker = null; if (cb) cb({ error: "__pyodide__", logs: [] }); };
    }
    return pyWorker;
  }
  function runJS(code, tests) {
    return new Promise(function (resolve) {
      var w = getJS(), done = false;
      var t = setTimeout(function () { if (done) return; done = true; w.terminate(); jsWorker = null; resolve({ error: "الكود أخد وقت طويل — يمكن فيه حلقة مش بتوقف." }); }, 5000);
      w.onmessage = function (ev) { if (done) return; done = true; clearTimeout(t); resolve(ev.data); };
      w.onerror = function (e) { if (done) return; done = true; clearTimeout(t); resolve({ error: e.message || "خطأ" }); };
      w.postMessage({ code: code, tests: tests || [] });
    });
  }
  function runPY(code, tests) {
    return new Promise(function (resolve) {
      var w = getPY(), done = false;
      var t = setTimeout(function () { if (done) return; done = true; pyQueue.shift(); try { w.terminate(); } catch (e) {} pyWorker = null; resolve({ error: "بايثون أخد وقت طويل. جرّب تاني." }); }, 90000);
      pyQueue.push(function (d) { if (done) return; done = true; clearTimeout(t); resolve(d); });
      w.postMessage({ code: code, tests: tests || [] });
    });
  }
  function norm(t) { return String(t == null ? "" : t).replace(/\r/g, "").split("\n").map(function (x) { return x.trim(); }).join("\n").replace(/\n+$/g, ""); }
  function arErr(m) {
    m = String(m || "");
    if (/__pyodide__/.test(m)) return "مش قادر أحمّل بايثون. اتأكد من الإنترنت وجرّب تاني.";
    if (/is not defined|NameError/.test(m)) return "في اسم مش موجود — يمكن غلطة في الحروف أو نسيت تعرّفه.";
    if (/Unexpected end of input/.test(m)) return "الكود ناقص — يمكن نسيت تقفل قوس أو علامة تنصيص.";
    if (/Unexpected token|invalid syntax|SyntaxError/i.test(m)) return "في علامة مش مفهومة — راجع الأقواس والاقتباسات.";
    if (/IndentationError|expected an indented block/.test(m)) return "في بايثون الأوامر اللي جوه الشرط لازم تكون متزحزحة 4 مسافات.";
    if (/is not a function|TypeError/.test(m)) return "بتستخدم حاجة بشكل غلط — راجع الاسم أو نوع القيمة.";
    if (/Cannot read propert|ZeroDivisionError/.test(m)) return "في قيمة فاضية أو قسمة على صفر.";
    return "خطأ: " + m;
  }

  function check() {
    var out = document.getElementById("drawerOut");
    if (!out) return;
    if (!current) { out.textContent = "افتح درس من «إدارة الدروس» الأول، وبعدها اكتب الحل هنا واضغط تحقق."; return; }
    var code = document.getElementById("drawerCode").value;
    var isPy = current.lang === "python";
    out.textContent = isPy && !pyWorker ? "بجّهز بايثون أول مرة… استنى شوية" : "بصحح…";
    var tests = current.mode === "tests" ? current.tests : [];
    (isPy ? runPY : runJS)(code, tests).then(function (r) {
      if (r.error) { out.textContent = "⚠️ " + arErr(r.error); return; }
      var lines = (r.logs || []).slice();
      if (current.mode === "tests") {
        var fails = [];
        (r.results || []).forEach(function (res, i) {
          var t = current.tests[i];
          var ok = res && res.ok && (typeof t.expect === "number" ? Number(res.value) === t.expect : String(res.value).trim() === String(t.expect).trim());
          if (!ok) fails.push(t.label);
        });
        if (fails.length) { out.textContent = "لسه مش مظبوط:\n" + fails.join("\n") + (lines.length ? "\n\nالطباعة:\n" + lines.join("\n") : ""); return; }
      } else {
        var got = norm((r.logs || []).join("\n")), want = norm(current.expected);
        if (got !== want) { out.textContent = "قريب… المطلوب:\n" + want + "\n\nاللي طلع:\n" + (got || "(مفيش طباعة)"); return; }
      }
      out.textContent = "✅ صح! الحل مظبوط." + (lines.length ? "\n\nالطباعة:\n" + lines.join("\n") : "");
      if (window.toast) toast("صح! الحل مظبوط");
    });
  }
  function runOnly() {
    var out = document.getElementById("drawerOut");
    if (!out) return;
    var code = document.getElementById("drawerCode").value;
    if (!current) { out.textContent = "الكود: " + (code.trim() || "(فاضي)"); return; }
    out.textContent = current.lang === "python" ? "بشغّل بايثون…" : "بشغّل…";
    (current.lang === "python" ? runPY : runJS)(code, []).then(function (r) {
      if (r.error) { out.textContent = "⚠️ " + arErr(r.error); return; }
      out.textContent = (r.logs || []).join("\n") || "(الكود اشتغل من غير طباعة)";
    });
  }

  /* ---------- تشغيل ---------- */
  function boot() {
    var drawer = document.getElementById("editorDrawer");
    if (drawer && !document.getElementById("drawerOut")) {
      var body = drawer.querySelector(".drawerbody");
      var bar = document.createElement("div");
      bar.className = "toolbar";
      bar.innerHTML = '<button class="btn primary" onclick="window.sharhCheck()">✓ تحقق من الحل</button>';
      var pre = document.createElement("pre");
      pre.id = "drawerOut";
      pre.style.cssText = "background:#050b14;border:1px solid #254361;border-radius:9px;padding:12px;min-height:80px;direction:ltr;text-align:left;white-space:pre-wrap;font:13px/1.7 Consolas,monospace;color:#9ff2c9;margin-top:10px";
      body.appendChild(bar);
      body.appendChild(pre);
      var runBtn = body.querySelector("button.btn.blue");
      if (runBtn) runBtn.setAttribute("onclick", "window.sharhRun()");
    }
    renderStats();
    window.renderLessons();
    window.renderCerts();
  }
  window.sharhCheck = check;
  window.sharhRun = runOnly;

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
