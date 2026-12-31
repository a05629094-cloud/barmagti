/* برمجها صح — صفحة الدرس على تشريح كيرو: خطوات + حوار + هيا نجرّب + النقاط الأساسية */
(function () {
  "use strict";

  var COURSES = window.COURSES || [];
  var BANK = window.QUESTION_BANK || {};
  var TEACHER = "علي";
  var STUDENT = "فيو";
  var OWL = '<img class="ls-owl" src="vio-avatar.png" alt="فيو">';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function plain(html) { return String(html == null ? "" : html).replace(/<[^>]*>/g, "").trim(); }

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
      '<div class="ls-ava' + (isT ? " t" : " s") + '">' + (isT ? '<span class="ls-ini">ع</span>' : OWL) + "</div>" +
      '<div class="ls-msg"><div class="ls-who">' + (isT ? TEACHER : STUDENT) + "</div><div>" + esc(text) + "</div></div>" +
      "</div>";
  }

  function stepBar(step) {
    var names = ["ما ستتعلمه", "الحوار", "سؤال", "هيا نجرّب", "النقاط الأساسية", "خلاص"];
    return '<div class="ls-steps">' + names.map(function (n, i) {
      return '<span class="ls-stepdot' + (i < step ? " done" : i === step ? " now" : "") + '">' + (i + 1) + "</span>";
    }).join("") + "</div>";
  }

  function render() {
    var found = findLesson(state.id);
    if (!found) return;
    var l = found.item.lesson, c = found.item.course, u = found.item.unit;
    var host = document.getElementById("viewBody");
    var title = document.getElementById("viewTitle");
    if (title) title.textContent = l.emoji ? l.emoji + " " + l.title : l.title;

    var steps = [];
    var L = dialogue(l);

    /* 1 — الأهداف */
    steps.push(
      '<div class="ls-card"><div class="ls-head"><div class="ls-crumb">' + "الصفحة الرئيسية › الفصل " + (l.ch || 1) + " › " + esc(l.title) + "</div>" + stepBar(0) + '</div><h2 class="ls-h">ما ستتعلمه في هذا الدرس</h2>' +
        '<ul class="ls-objs">' + objectives(l).map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul>" +
        '<button class="btn primary ls-next">التالي ←</button></div>'
    );

    /* 2 — الحوار */
    steps.push(
      '<div class="ls-card"><div class="ls-head"><div class="ls-crumb">' + "الصفحة الرئيسية › الفصل " + (l.ch || 1) + " › " + esc(l.title) + "</div>" + stepBar(1) + '</div><h2 class="ls-h">حوار بين ' + TEACHER + " و" + STUDENT + "</h2>" +
        '<div class="ls-dialog">' + L.map(function (b) { return bubble(b.who, b.text); }).join("") + "</div>" +
        '<button class="btn primary ls-next">التالي ←</button></div>'
    );

    /* 3 — سؤال داخل الحوار */
    var q = mcqFor(l);
    var qHtml = q
      ? '<h2 class="ls-h">سؤال</h2><div class="ls-q">' + esc(q.q) + "</div>" +
        '<div class="ls-opts">' + q.opts.map(function (o, i) { return '<button class="ls-opt" data-i="' + i + '">' + esc(o) + "</button>"; }).join("") + "</div>" +
        '<div class="ls-fb" id="lsFb"></div><button class="btn primary ls-next" id="lsQNext" disabled>التالي ←</button>'
      : '<p class="muted">مفيش سؤال في الدرس ده.</p><button class="btn primary ls-next">التالي ←</button>';
    steps.push(
      '<div class="ls-card"><div class="ls-head"><div class="ls-crumb">' + "الصفحة الرئيسية › الفصل " + (l.ch || 1) + " › " + esc(l.title) + "</div>" + stepBar(2) + '</div>' + bubble("t", "قبل ما نجرّب، سؤال سريع:") + qHtml + "</div>"
    );

    /* 4 — هيا نجرّب */
    steps.push(
      '<div class="ls-card"><div class="ls-head"><div class="ls-crumb">' + "الصفحة الرئيسية › الفصل " + (l.ch || 1) + " › " + esc(l.title) + "</div>" + stepBar(3) + '</div><h2 class="ls-h">هيا نجرّب!</h2>' +
        '<div class="ls-sub">أدخل نفس البرنامج كما في الأسفل</div>' +
        '<div class="ls-code"><pre id="lsCode">' + esc(l.example || "") + '</pre><button class="btn small" id="lsCopy">نسخ النص</button></div>' +
        '<div class="ls-task">' + (l.task || "") + "</div>" +
        '<div class="ls-row"><button class="btn" id="lsHint">تلميحات</button><span class="muted" id="lsHintBox"></span></div>' +
        '<div class="ls-out"><div class="ls-out-t">مثال: النتيجة</div><pre>' + esc(l.expected || "") + "</pre></div>" +
        '<textarea class="ls-editor" id="lsEditor" spellcheck="false" placeholder="اكتب الكود هنا..."></textarea>' +
        '<div class="ls-row"><button class="btn primary" id="lsRun" disabled>▶ تشغيل الكود</button><button class="btn" id="lsRetry">أعد المحاولة</button></div>' +
        '<div class="ls-console"><div class="ls-out-t">وحدة النتائج</div><pre id="lsOut">—</pre></div>' +
        '<div class="ls-fb" id="lsFb2"></div><button class="btn primary ls-next">التالي ←</button></div>'
    );

    /* 5 — النقاط الأساسية */
    steps.push(
      '<div class="ls-card"><div class="ls-head"><div class="ls-crumb">' + "الصفحة الرئيسية › الفصل " + (l.ch || 1) + " › " + esc(l.title) + "</div>" + stepBar(4) + '</div><h2 class="ls-h">تحقق من النقاط الأساسية</h2>' +
        '<ul class="ls-objs">' + (l.intro || []).map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>" +
        '<button class="btn primary" id="lsGot">فهمت</button></div>'
    );

    /* 6 — خلاص */
    var prev = found.index > 0 ? found.all[found.index - 1].lesson : null;
    var next = found.index + 1 < found.all.length ? found.all[found.index + 1].lesson : null;
    steps.push(
      '<div class="ls-card"><div class="ls-head"><div class="ls-crumb">' + "الصفحة الرئيسية › الفصل " + (l.ch || 1) + " › " + esc(l.title) + "</div>" + stepBar(5) + '</div><h2 class="ls-h">خلصت الدرس ✅</h2>' +
        '<p class="muted">تقدر تراجع الدرس بالاختبار من صفحة الفصل، أو تكمل للدرس اللي بعده.</p>' +
        '<div class="ls-row">' +
          (prev ? '<button class="btn" data-open="' + prev.id + '">← الدرس السابق</button>' : "") +
          '<button class="btn" data-open-back="1">رجوع للفصل</button>' +
          (next ? '<button class="btn primary" data-open="' + next.id + '">الدرس التالي →</button>' : "") +
        "</div></div>"
    );

    host.innerHTML = '<div class="ls-wrap">' + steps[state.step] + "</div>";
    wire(l);
  }

  function wire(l) {
    var host = document.getElementById("viewBody");
    host.querySelectorAll(".ls-next").forEach(function (b) {
      b.addEventListener("click", function () { state.step = Math.min(5, state.step + 1); render(); });
    });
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
      state.step = 5; render();
    });
  }

  function open(id) {
    state = { id: id, step: 0, bubbles: 0, answered: false, picked: -1, done: false };
    if (window.go) go("lesson-view");
    render();
  }

  window.sharhOpenLessonView = open;
  window.openRealLesson = open;
})();
