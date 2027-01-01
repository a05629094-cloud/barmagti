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

  /* كارت رسم توضيحي بسيط جوه الحوار (من غير شخصيات) */
  function illo(kind) {
    var art = {
      loop: '<svg viewBox="0 0 240 96" width="240" height="96"><rect x="0" y="0" width="240" height="96" rx="10" fill="#e9ebf1"/><rect x="18" y="22" width="86" height="52" rx="8" fill="#fff" stroke="#c9cede"/><text x="61" y="54" font-size="13" text-anchor="middle" fill="#5a6376">1</text><text x="61" y="70" font-size="10" text-anchor="middle" fill="#8b93a5">بداية</text><path d="M112 48h44" stroke="#8b93a5" stroke-width="2" fill="none" marker-end="url(#ar1)"/><defs><marker id="ar1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#8b93a5"/></marker></defs><rect x="162" y="22" width="62" height="52" rx="8" fill="#fff" stroke="#c9cede"/><text x="193" y="54" font-size="13" text-anchor="middle" fill="#5a6376">2</text><text x="193" y="70" font-size="10" text-anchor="middle" fill="#8b93a5">تاني</text><path d="M193 20c0-12-62-12-62 0" stroke="#8b93a5" stroke-width="2" fill="none"/></svg>',
      cond: '<svg viewBox="0 0 240 96" width="240" height="96"><rect x="0" y="0" width="240" height="96" rx="10" fill="#e9ebf1"/><path d="M120 16l34 30-34 30-34-30z" fill="#fff" stroke="#c9cede"/><text x="120" y="52" font-size="11" text-anchor="middle" fill="#5a6376">لو؟</text><path d="M86 46H40M154 46h46" stroke="#8b93a5" stroke-width="2"/><text x="34" y="42" font-size="10" fill="#8b93a5">أيوه</text><text x="196" y="42" font-size="10" fill="#8b93a5">لأ</text></svg>',
      array: '<svg viewBox="0 0 240 96" width="240" height="96"><rect x="0" y="0" width="240" height="96" rx="10" fill="#e9ebf1"/><g fill="#fff" stroke="#c9cede"><rect x="34" y="34" width="38" height="30" rx="6"/><rect x="80" y="34" width="38" height="30" rx="6"/><rect x="126" y="34" width="38" height="30" rx="6"/><rect x="172" y="34" width="38" height="30" rx="6"/></g><g font-size="12" fill="#5a6376" text-anchor="middle"><text x="53" y="54">0</text><text x="99" y="54">1</text><text x="145" y="54">2</text><text x="191" y="54">3</text></g><text x="120" y="80" font-size="10" text-anchor="middle" fill="#8b93a5">عناصر مرتبة</text></svg>',
      func: '<svg viewBox="0 0 240 96" width="240" height="96"><rect x="0" y="0" width="240" height="96" rx="10" fill="#e9ebf1"/><rect x="52" y="20" width="136" height="56" rx="10" fill="#fff" stroke="#c9cede"/><text x="120" y="44" font-size="12" text-anchor="middle" fill="#5a6376">function(x)</text><path d="M84 60h72" stroke="#dfe2ea" stroke-width="2"/><text x="120" y="70" font-size="10" text-anchor="middle" fill="#8b93a5">تدخل قيمة → تطلع نتيجة</text></svg>',
      var: '<svg viewBox="0 0 240 96" width="240" height="96"><rect x="0" y="0" width="240" height="96" rx="10" fill="#e9ebf1"/><rect x="58" y="24" width="124" height="48" rx="10" fill="#fff" stroke="#c9cede"/><text x="120" y="46" font-size="12" text-anchor="middle" fill="#5a6376">x = 5</text><text x="120" y="62" font-size="10" text-anchor="middle" fill="#8b93a5">اسم ← قيمة</text></svg>',
      code: '<svg viewBox="0 0 240 96" width="240" height="96"><rect x="0" y="0" width="240" height="96" rx="10" fill="#e9ebf1"/><rect x="40" y="18" width="160" height="60" rx="8" fill="#fff" stroke="#c9cede"/><g fill="#dfe2ea"><rect x="52" y="30" width="86" height="6" rx="3"/><rect x="52" y="44" width="120" height="6" rx="3"/><rect x="52" y="58" width="64" height="6" rx="3"/></g></svg>'
    };
    var k = art[kind] ? kind : "code";
    return '<div class="ls-illo">' + art[k] + "</div>";
  }

  function illoKind(l) {
    var t = (l.title || "") + " " + (l.example || "");
    if (/while|for\b|loop|حلق|تكرار|لف/i.test(t)) return "loop";
    if (/if|else|switch|شرط|شروط|مقارن/i.test(t)) return "cond";
    if (/array|list|مصفوف|قائم|عناصر/i.test(t)) return "array";
    if (/function|def |دال|وسيط|argument/i.test(t)) return "func";
    if (/متغير|variable|let |const |var /i.test(t)) return "var";
    return "code";
  }

  function stepBar(step) {
    var names = ["ما ستتعلمه", "الحوار", "سؤال", "هيا نجرّب", "النقاط الأساسية", "خلاص"];
    return '<div class="ls-steps">' + names.map(function (n, i) {
      return '<span class="ls-stepdot' + (i < step ? " done" : i === step ? " now" : "") + '" data-jump="' + i + '" title="' + n + '">' + (i + 1) + "</span>";
    }).join("") + "</div>";
  }

  function render() {
    var found = findLesson(state.id);
    if (!found) return;
    var l = found.item.lesson, c = found.item.course, u = found.item.unit;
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
        '<div class="ls-dialog">' + (function () {
          var out = [], k = illoKind(l), shown = false;
          L.forEach(function (b, i) {
            out.push(bubble(b.who, b.text));
            if (!shown && b.who === "t" && i > 0) { out.push(illo(k)); shown = true; }
            if (shown && b.who === "s" && i === L.length - 2) out.push(illo("code"));
          });
          return out.join("");
        })() + "</div>" +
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
