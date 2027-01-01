/* برمجها صح — صفحة الدرس على تشريح كيرو: خطوات + حوار + هيا نجرّب + النقاط الأساسية */
(function () {
  "use strict";

  var COURSES = window.COURSES || [];
  var BANK = window.QUESTION_BANK || {};
  var TEACHER = "المهندس علي";
  var STUDENT = "فيو";
  var OWL = '<img class="ls-owl" src="vio-read.png" alt="فيو">';
  var ALI = '<img class="ls-ali" src="ali-logo.png" alt="المهندس علي">';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function plain(html) { return String(html == null ? "" : html).replace(/<[^>]*>/g, "").trim(); }

  /* نص كيرو المنسوخ حرفيًا: بنسمح بالوسوم اللي جوه النص (bold/code) وباقي الحروف بتتهرّب */
  function rich(s) {
    return esc(s).replace(/\n/g, "<br>").replace(/&lt;b&gt;/g, "<b>").replace(/&lt;\/b&gt;/g, "</b>").replace(/&lt;code&gt;/g, "<code>").replace(/&lt;\/code&gt;/g, "</code>");
  }

  function flat() {
    var out = [];
    COURSES.forEach(function (c) {
      c.units.forEach(function (u, ui) {
        u.lessons.forEach(function (l) { out.push({ course: c, unit: u, lesson: l, unitIndex: ui }); });
      });
    });
    return out;
  }

  var state = { id: null, step: 0, bubbles: 0, answered: false, picked: -1, done: false };

  function findLesson(id) {
    var all = flat();
    for (var i = 0; i < all.length; i++) if (all[i].lesson.id === id) return { item: all[i], index: i, all: all };
    return null;
  }

  function objectives(l) {
    if (l.dros && l.dros.length > 1) return l.dros.slice(0, 6);
    var intro = (l.intro || []).map(plain).filter(Boolean);
    if (intro.length) return intro.slice(0, 6);
    if (l.dros && l.dros.length) return l.dros.slice(0, 6);
    return [l.title];
  }

  function dialogue(l) {
    var intro = (l.intro || []).map(plain).filter(Boolean);
    var lines = [];
    var t1 = intro[0] || ("النهارده هنتعلم " + l.title + ".");
    lines.push({ who: "t", text: t1 });
    if (intro[1]) {
      lines.push({ who: "s", text: "طيب يعني إيه بالظبط؟" });
      lines.push({ who: "t", text: intro[1] });
    }
    if (intro[2]) lines.push({ who: "t", text: intro[2] });
    lines.push({ who: "s", text: "تمام، أجرّب بنفسي؟" });
    lines.push({ who: "t", text: "أيوه. بص على الكود اللي تحت، وبعدها اكتبه بإيدك وشغّله." });
    return lines;
  }

  function mcqFor(l) {
    var bank = BANK[l.id] || [];
    for (var i = 0; i < bank.length; i++) {
      var q = bank[i];
      if (Array.isArray(q)) return { q: q[0], opts: q[1], a: q[2] };
      if (q.type === "mcq") return { q: q.q, opts: q.opts, a: q.a };
    }
    return null;
  }

  function bubble(who, text) {
    var isT = who === "t";
    return '<div class="ls-bub ' + (isT ? "t" : "s") + '">' +
      '<div class="ls-ava' + (isT ? " t" : " s") + '">' + (isT ? ALI : OWL) + "</div>" +
      '<div class="ls-msg"><div class="ls-who">' + (isT ? TEACHER : STUDENT) + "</div><div>" + esc(text) + "</div></div>" +
      "</div>";
  }


  var STEP_NAMES = ["ما ستتعلمه", "الحوار", "سؤال", "هيا نجرّب", "النقاط الأساسية", "خلاص"];
  function stepBar(step, names) {
    names = names || STEP_NAMES;
    return '<div class="ls-steps">' + names.map(function (n, i) {
      return '<span class="ls-stepdot' + (i < step ? " done" : i === step ? " now" : "") + '" data-jump="' + i + '" title="' + n + '">' + (i + 1) + "</span>";
    }).join("") + "</div>";
  }

  var Q = window.Q_LESSONS || {};

  /* برامج علي الحقيقية — أيقوناتها من أصلان ستور */
  var APPS = [
    { k: "wird", n: "وِرد", u: "https://wird-islam.pages.dev/", i: "icon-wird.png" },
    { k: "derasaty", n: "دراستي", u: "https://derasaty.pages.dev/", i: "icon-derasaty.png" },
    { k: "violingo", n: "ڤيولينجو", u: "https://violingo.pages.dev/", i: "icon-violingo.png" },
    { k: "aslan", n: "أصلان ستور", u: "https://aslan-store.pages.dev/", i: "icon-aslan.png" },
    { k: "modaty", n: "موداتي", u: "https://modaty.pages.dev/", i: "icon-modaty.png" },
    { k: "targemo", n: "ترجمو", u: "https://targemo.pages.dev/", i: "icon-targemo.png" },
    { k: "melfy", n: "ملفي", u: "https://melfy.pages.dev/", i: "icon-melfy.png" },
    { k: "matbakhy", n: "مطبخي", u: "https://matbakhy-app.pages.dev/", i: "icon-matbakhy.png" },
    { k: "tamrini", n: "تمريني", u: "https://tamrini-app.pages.dev/", i: "icon-tamrini.png" }
  ];
  function appGrid(games) {
    var list = APPS.slice();
    if (games) {
      list.sort(function (a, b) { return (b.k === "modaty" ? 1 : 0) - (a.k === "modaty" ? 1 : 0); });
    }
    return '<div class="ls-apps">' + list.map(function (a) {
      return '<a class="ls-app" href="' + a.u + '" target="_blank" rel="noopener"><img src="' + a.i + '" alt="' + a.n + '"><span>' + a.n + "</span></a>";
    }).join("") + "</div>";
  }

  function bubbleRich(who, html) {
    var isT = who === "t";
    return '<div class="ls-bub ' + (isT ? "t" : "s") + '">' +
      '<div class="ls-ava' + (isT ? " t" : " s") + '">' + (isT ? ALI : OWL) + "</div>" +
      '<div class="ls-msg"><div class="ls-who">' + (isT ? TEACHER : STUDENT) + "</div><div>" + html + "</div></div>" +
      "</div>";
  }

  function qCard(q, uid) {
    return '<div class="ls-qbox"><div class="ls-q">' + rich(q.text) + "</div>" +
      '<div class="ls-opts">' + q.opts.map(function (o, i) {
        return '<button class="ls-opt" data-q="' + uid + '" data-i="' + i + '">' + rich(o.l) + "</button>";
      }).join("") + "</div>" +
      '<div class="ls-after" id="' + uid + 'After"></div></div>';
  }

  function renderQ(found) {
    var l = found.item.lesson, c = found.item.course, d = Q[l.id];
    var host = document.getElementById("viewBody");
    var crumb = document.getElementById("qxCrumb");
    if (crumb) crumb.textContent = "الصفحة الرئيسية › الفصل " + (l.ch || 1) + " › " + l.title;
    var langEl = document.getElementById("qxLang");
    if (langEl) langEl.textContent = c.title;
    var titleEl = document.getElementById("viewTitle");
    if (titleEl) titleEl.textContent = l.title;

    var names = [], secs = [];
    function add(n, h) { names.push(n); secs.push(h); }

    if (d.obj && d.obj.length) {
      add("ما ستتعلمه", '<div class="ls-card"><h2 class="ls-h">ما ستتعلمه في هذا الدرس</h2><ul class="ls-objs">' +
        d.obj.map(function (o) { return "<li>" + rich(o) + "</li>"; }).join("") + "</ul></div>");
    }

    var dlg = (d.dlg || []).map(function (it) {
      if (it.w) return bubbleRich(it.w, rich(it.x));
      if (it.k === "apps") return '<div class="ls-supcard"><div class="ls-h">' + rich(it.title || "") + "</div>" + appGrid(it.games) + "</div>";
      if (it.k === "sup") return '<div class="ls-supcard"><img class="ls-vio sm" src="' + esc(it.img || "vio-read.png") + '" alt="فيو"><div class="ls-h">' + rich(it.title || "") + "</div></div>";
      if (it.k === "code") return '<div class="ls-code"><pre>' + esc(it.code) + "</pre></div>";
      if (it.k === "q") return qCard(it.q, "lsQx" + (it.q.text || "").length + "x" + (it.q.opts || []).length);
      return "";
    }).join("");
    add("الحوار", '<div class="ls-card"><h2 class="ls-h">حوار بين ' + TEACHER + " و" + STUDENT + '</h2><div class="ls-dialog">' + dlg + "</div></div>");

    if (d.q) add("سؤال", '<div class="ls-card">' + qCard(d.q, "lsQmain") + "</div>");

    if (d.trys && d.trys.length) {
      var tryHtml = d.trys.map(function (t, i) {
        var model = t.model ? '<div class="ls-sub">أدخل نفس البرنامج كما في الأسفل</div><div class="ls-code"><pre>' + esc(t.model) + "</pre></div>" : "";
        var out = t.out ? '<div class="ls-out"><div class="ls-out-t">مثال: النتيجة</div><pre>' + esc(t.out) + "</pre></div>" : "";
        return '<div class="ls-try" data-try="' + i + '"><div class="ls-task">' + rich(t.text) + "</div>" +
          (t.guide ? '<div class="ls-sub">' + rich(t.guide) + "</div>" : "") + model + out +
          '<div class="ls-row"><button class="btn small" data-hint="' + i + '">تلميحات</button><span class="muted" id="lsHint' + i + '"></span></div>' +
          '<textarea class="ls-editor" id="lsEd' + i + '" spellcheck="false" placeholder="اكتب الكود هنا..."></textarea>' +
          '<div class="ls-row"><button class="btn primary" id="lsRun' + i + '" disabled>▶ تشغيل الكود</button></div>' +
          '<div class="ls-console"><div class="ls-out-t">وحدة النتائج</div><pre id="lsOut' + i + '">—</pre></div>' +
          '<div class="ls-fb" id="lsFb' + i + '"></div></div>';
      }).join("");
      add("هيا نجرّب", '<div class="ls-card"><img class="ls-vio sm" src="vio-thumbsup.png" alt="فيو"><h2 class="ls-h">هيا نجرّب!</h2>' + tryHtml + "</div>");
    }

    if (d.pts && d.pts.length) {
      add("النقاط الأساسية", '<div class="ls-card"><img class="ls-vio sm" src="vio-idea.png" alt="فيو"><h2 class="ls-h">تحقق من النقاط الأساسية</h2><ul class="ls-objs">' +
        d.pts.map(function (p) { return "<li>" + rich(p.q) + (p.a ? "<br>" + rich(p.a) : "") + "</li>"; }).join("") +
        '</ul><button class="btn primary" id="lsGot">فهمت</button></div>');
    }

    var prev = found.index > 0 ? found.all[found.index - 1].lesson : null;
    var next = found.index + 1 < found.all.length ? found.all[found.index + 1].lesson : null;
    add("خلاص", '<div class="ls-card"><img class="ls-vio" src="vio-celebrate.png" alt="فيو"><h2 class="ls-h">خلصت الدرس ✅</h2>' +
      '<p class="muted">تقدر تراجع الدرس بالاختبار من صفحة الفصل، أو تكمل للدرس اللي بعده.</p><div class="ls-row">' +
      (prev ? '<button class="btn" data-open="' + prev.id + '">← الدرس السابق</button>' : "") +
      '<button class="btn" data-open-back="1">رجوع للفصل</button>' +
      (next ? '<button class="btn primary" data-open="' + next.id + '">الدرس التالي →</button>' : "") + "</div></div>");

    var stepsBox = document.getElementById("qxSteps");
    if (stepsBox) stepsBox.innerHTML = stepBar(state.step, names);
    host.innerHTML = '<div class="ls-wrap">' + secs.map(function (h, i) {
      return '<section class="ls-sec" id="lsSec' + i + '" data-i="' + i + '">' + h + "</section>";
    }).join("") + "</div>";
    try { window.scrollTo(0, 0); } catch (e) {}
    var sc0 = scrollParent(host);
    if (sc0) sc0.scrollTop = 0;
    wireQ(l, d);
    bindSpy();
    calcSpy();
  }

  function wireQ(l, d) {
    var host = document.getElementById("viewBody");
    host.querySelectorAll("[data-open]").forEach(function (b) {
      b.addEventListener("click", function () { open(b.dataset.open); });
    });
    var back = host.querySelector("[data-open-back]");
    if (back) back.addEventListener("click", function () { if (window.go) go("chapters"); });

    function wireQCard(q, uid) {
      if (!q) return;
      var box = document.getElementById(uid + "After");
      host.querySelectorAll('.ls-opt[data-q="' + uid + '"]').forEach(function (b) {
        b.addEventListener("click", function () {
          var i = Number(b.dataset.i);
          host.querySelectorAll('.ls-opt[data-q="' + uid + '"]').forEach(function (x) { x.classList.toggle("sel", x === b); });
          var o = q.opts[i];
          if (box) box.innerHTML = (o && o.after ? o.after.map(function (a) { return bubbleRich(a.w, rich(a.x)); }).join("") : "");
          calcSpy();
        });
      });
    }
    wireQCard(d.q, "lsQmain");
    (d.dlg || []).forEach(function (it) {
      if (it.k === "q") wireQCard(it.q, "lsQx" + (it.q.text || "").length + "x" + (it.q.opts || []).length);
    });

    (d.trys || []).forEach(function (t, i) {
      var hint = host.querySelector('[data-hint="' + i + '"]');
      if (hint) hint.addEventListener("click", function () {
        var b = document.getElementById("lsHint" + i);
        if (b) b.textContent = (t.hints || []).join(" · ");
      });
      var ed = document.getElementById("lsEd" + i), run = document.getElementById("lsRun" + i);
      if (ed && run) {
        ed.addEventListener("input", function () { run.disabled = ed.value.trim().length === 0; });
        run.addEventListener("click", function () {
          var out = document.getElementById("lsOut" + i);
          if (out) out.textContent = "بشغّل…";
          var lang = (t.lang === "python") ? "python" : "js";
          if (!window.sharhRunCode) { if (out) out.textContent = "التشغيل مش متاح دلوقتي."; return; }
          window.sharhRunCode(lang, ed.value).then(function (r) {
            if (r && r.error) { if (out) out.textContent = "خطأ: " + r.error; return; }
            var got = (r.logs || []).join("\n");
            if (out) out.textContent = got || "(مفيش طباعة)";
            var want = String(t.out || "").trim();
            var fb = document.getElementById("lsFb" + i);
            var ok = want && got.trim() === want;
            if (fb) fb.innerHTML = ok ? '<span class="ok">برافو! الناتج مظبوط ✅</span>' : "";
          });
        });
      }
    });

    var got = document.getElementById("lsGot");
    if (got) got.addEventListener("click", function () {
      var key = "sharh_done", list = [];
      try { list = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
      if (list.indexOf(l.id) < 0) list.push(l.id);
      try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) {}
      got.textContent = "تم ✅ الدرس خلص";
      got.disabled = true;
      var last = document.getElementById("lsSec" + (document.querySelectorAll("#viewBody .ls-sec").length - 1));
      if (last) { try { last.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) { last.scrollIntoView(); } }
      setTimeout(calcSpy, 420);
    });
  }

  function render() {
    var found = findLesson(state.id);
    if (!found) return;
    var l = found.item.lesson, c = found.item.course, u = found.item.unit;
    if (Q[l.id]) { renderQ(found); return; }
    var host = document.getElementById("viewBody");
    var crumb = document.getElementById("qxCrumb");
    if (crumb) crumb.textContent = "الصفحة الرئيسية › الفصل " + (l.ch || 1) + " › " + l.title;
    var langEl = document.getElementById("qxLang");
    if (langEl) langEl.textContent = c.title;
    var stepsBox = document.getElementById("qxSteps");
    if (stepsBox) stepsBox.innerHTML = stepBar(state.step);
    var title = document.getElementById("viewTitle");
    if (title) title.textContent = l.emoji ? l.emoji + " " + l.title : l.title;

    var steps = [];
    var L = dialogue(l);

    /* 1 — الأهداف */
    steps.push(
      '<div class="ls-card"><h2 class="ls-h">ما ستتعلمه في هذا الدرس</h2>' +
        '<ul class="ls-objs">' + objectives(l).map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul>" +
        "</div>"
    );

    /* 2 — الحوار */
    steps.push(
      '<div class="ls-card"><h2 class="ls-h">حوار بين ' + TEACHER + " و" + STUDENT + "</h2>" +
        '<div class="ls-dialog">' + L.map(function (b) { return bubble(b.who, b.text); }).join("") + "</div>" +
        "</div>"
    );

    /* 3 — سؤال داخل الحوار */
    var q = mcqFor(l);
    var qHtml = q
      ? '<h2 class="ls-h">سؤال</h2><div class="ls-q">' + esc(q.q) + "</div>" +
        '<div class="ls-opts">' + q.opts.map(function (o, i) { return '<button class="ls-opt" data-i="' + i + '">' + esc(o) + "</button>"; }).join("") + "</div>" +
        '<div class="ls-fb" id="lsFb"></div>'
      : '<p class="muted">مفيش سؤال في الدرس ده.</p>';
    steps.push(
      '<div class="ls-card">' + bubble("t", "قبل ما نجرّب، سؤال سريع:") + qHtml + "</div>"
    );

    /* 4 — هيا نجرّب */
    steps.push(
      '<div class="ls-card"><img class="ls-vio sm" src="vio-thumbsup.png" alt="فيو"><h2 class="ls-h">هيا نجرّب!</h2>' +
        '<div class="ls-sub">أدخل نفس البرنامج كما في الأسفل</div>' +
        '<div class="ls-code"><pre id="lsCode">' + esc(l.example || "") + '</pre><button class="btn small" id="lsCopy">نسخ النص</button></div>' +
        '<div class="ls-task">' + (l.task || "") + "</div>" +
        '<div class="ls-row"><button class="btn" id="lsHint">تلميحات</button><span class="muted" id="lsHintBox"></span></div>' +
        '<div class="ls-out"><div class="ls-out-t">مثال: النتيجة</div><pre>' + esc(l.expected || "") + "</pre></div>" +
        '<textarea class="ls-editor" id="lsEditor" spellcheck="false" placeholder="اكتب الكود هنا..."></textarea>' +
        '<div class="ls-row"><button class="btn primary" id="lsRun" disabled>▶ تشغيل الكود</button><button class="btn" id="lsRetry">أعد المحاولة</button></div>' +
        '<div class="ls-console"><div class="ls-out-t">وحدة النتائج</div><pre id="lsOut">—</pre></div>' +
        '<div class="ls-fb" id="lsFb2"></div></div>'
    );

    /* 5 — النقاط الأساسية */
    steps.push(
      '<div class="ls-card"><img class="ls-vio sm" src="vio-idea.png" alt="فيو"><h2 class="ls-h">تحقق من النقاط الأساسية</h2>' +
        '<ul class="ls-objs">' + (l.intro || []).map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>" +
        '<button class="btn primary" id="lsGot">فهمت</button></div>'
    );

    /* 6 — خلاص */
    var prev = found.index > 0 ? found.all[found.index - 1].lesson : null;
    var next = found.index + 1 < found.all.length ? found.all[found.index + 1].lesson : null;
    steps.push(
      '<div class="ls-card"><img class="ls-vio" src="vio-celebrate.png" alt="فيو"><h2 class="ls-h">خلصت الدرس ✅</h2>' +
        '<p class="muted">تقدر تراجع الدرس بالاختبار من صفحة الفصل، أو تكمل للدرس اللي بعده.</p>' +
        '<div class="ls-row">' +
          (prev ? '<button class="btn" data-open="' + prev.id + '">← الدرس السابق</button>' : "") +
          '<button class="btn" data-open-back="1">رجوع للفصل</button>' +
          (next ? '<button class="btn primary" data-open="' + next.id + '">الدرس التالي →</button>' : "") +
        "</div></div>"
    );

    host.innerHTML = '<div class="ls-wrap">' + steps.map(function (h, i) {
      return '<section class="ls-sec" id="lsSec' + i + '" data-i="' + i + '">' + h + "</section>";
    }).join("") + "</div>";
    try { window.scrollTo(0, 0); } catch (e) {}
    var sc0 = scrollParent(host);
    if (sc0) sc0.scrollTop = 0;
    wire(l);
    bindSpy();
    calcSpy();
  }

  function wire(l) {
    var host = document.getElementById("viewBody");
    host.querySelectorAll("[data-open]").forEach(function (b) {
      b.addEventListener("click", function () { open(b.dataset.open); });
    });
    var back = host.querySelector("[data-open-back]");
    if (back) back.addEventListener("click", function () { if (window.go) go("chapters"); });

    /* سؤال */
    var opts = host.querySelectorAll(".ls-opt");
    opts.forEach(function (b) {
      b.addEventListener("click", function () {
        var i = Number(b.dataset.i);
        opts.forEach(function (x) { x.classList.toggle("sel", x === b); });
        state.picked = i;
        var q = mcqFor(l);
        var fb = document.getElementById("lsFb");
        var ok = q && i === q.a;
        if (fb) fb.innerHTML = ok ? '<span class="ok">صح ✅</span>' : '<span class="no">مش مظبوط — فكر تاني وجرب اختيار تاني</span>';
        var nx = document.getElementById("lsQNext");
        if (nx && ok) nx.disabled = false;
      });
    });

    /* نسخ النص */
    var copy = document.getElementById("lsCopy");
    if (copy) copy.addEventListener("click", function () {
      var t = l.example || "";
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { copy.textContent = "اتنسخ ✅"; });
    });

    /* تلميحات */
    var hint = document.getElementById("lsHint");
    if (hint) hint.addEventListener("click", function () {
      var box = document.getElementById("lsHintBox");
      if (box) box.textContent = (l.hints || []).join(" · ");
    });

    /* المحرر */
    var ed = document.getElementById("lsEditor");
    var run = document.getElementById("lsRun");
    if (ed && run) {
      ed.addEventListener("input", function () { run.disabled = ed.value.trim().length === 0; });
      run.addEventListener("click", function () {
        var out = document.getElementById("lsOut");
        if (out) out.textContent = "بشغّل…";
        var lang = l.lang === "python" ? "python" : "js";
        if (!window.sharhRunCode) { if (out) out.textContent = "التشغيل مش متاح دلوقتي."; return; }
        window.sharhRunCode(lang, ed.value).then(function (r) {
          if (r && r.error) { if (out) out.textContent = "خطأ: " + r.error; return; }
          var got = (r.logs || []).join("\n");
          if (out) out.textContent = got || "(مفيش طباعة)";
          var want = String(l.expected || "").trim();
          var fb = document.getElementById("lsFb2");
          var ok = want && got.trim() === want;
          if (fb) fb.innerHTML = ok ? '<span class="ok">برافو! الناتج مظبوط ✅</span>' : "";
        });
      });
    }
    var retry = document.getElementById("lsRetry");
    if (retry) retry.addEventListener("click", function () {
      if (ed) ed.value = "";
      if (run) run.disabled = true;
      var out = document.getElementById("lsOut"); if (out) out.textContent = "—";
      var fb = document.getElementById("lsFb2"); if (fb) fb.innerHTML = "";
    });

    var got = document.getElementById("lsGot");
    if (got) got.addEventListener("click", function () {
      var key = "sharh_done";
      var list = [];
      try { list = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
      if (list.indexOf(l.id) < 0) list.push(l.id);
      try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) {}
      got.textContent = "تم ✅ الدرس خلص";
      got.disabled = true;
      var last = document.getElementById("lsSec5");
      if (last) { try { last.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) { last.scrollIntoView(); } }
      setTimeout(calcSpy, 420);
    });
  }


  /* ====== صفحة واحدة بتسكرول: مؤشر الخطوات بيتحرك مع السكرول ====== */
  var spyBound = false, spyRaf = 0;

  function scrollParent(el) {
    var p = el && el.parentElement;
    while (p && p !== document.body && p !== document.documentElement) {
      var st = getComputedStyle(p);
      if (/(auto|scroll|overlay)/.test(st.overflowY) && p.scrollHeight > p.clientHeight + 4) return p;
      p = p.parentElement;
    }
    return null;
  }

  function setDots(cur) {
    var box = document.getElementById("qxSteps");
    if (!box) return;
    box.querySelectorAll(".ls-stepdot").forEach(function (d, i) {
      d.classList.toggle("now", i === cur);
      d.classList.toggle("done", i < cur);
    });
    var act = box.querySelector(".ls-stepdot.now");
    if (act && box.scrollWidth > box.clientWidth + 2) {
      try { act.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); } catch (e) {}
    }
  }

  function calcSpy() {
    var secs = [].slice.call(document.querySelectorAll("#viewBody .ls-sec"));
    if (!secs.length) return;
    var vh = window.innerHeight || 700;
    var mid = vh * 0.42, cur = 0;
    secs.forEach(function (s, i) { if (s.getBoundingClientRect().top <= mid) cur = i; });
    var doc = document.scrollingElement || document.documentElement;
    if (doc.scrollTop <= 4) { setDots(0); return; }
    var sc = scrollParent(document.getElementById("viewBody"));
    if (sc) { if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 6) cur = secs.length - 1; }
    else if (doc.scrollTop + vh >= doc.scrollHeight - 6) cur = secs.length - 1;
    setDots(cur);
  }

  function onSpyScroll() {
    if (spyRaf) return;
    spyRaf = requestAnimationFrame(function () { spyRaf = 0; calcSpy(); });
  }

  function bindSpy() {
    if (!spyBound) {
      spyBound = true;
      window.addEventListener("scroll", onSpyScroll, { passive: true });
      document.addEventListener("scroll", onSpyScroll, true);
      window.addEventListener("resize", onSpyScroll);
    }
    var box = document.getElementById("qxSteps");
    if (box) {
      box.querySelectorAll("[data-jump]").forEach(function (d) {
        d.onclick = function () {
          var t = document.getElementById("lsSec" + d.dataset.jump);
          if (t) { try { t.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) { t.scrollIntoView(); } }
        };
      });
    }
  }

  function open(id) {
    state = { id: id, step: 0, bubbles: 0, answered: false, picked: -1, done: false };
    if (window.go) go("lesson-view");
    render();
  }

  window.sharhOpenLessonView = open;
  window.openRealLesson = open;
})();
