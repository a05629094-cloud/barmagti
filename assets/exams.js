/* شرح — الترمين والامتحانات: امتحان بعد كل درسين + نص السنة + آخر السنة */
(function () {
  "use strict";

  var COURSES = window.COURSES || [];
  var BANK = window.QUESTION_BANK || {};
  var RES_KEY = "sharh_exam_results";

  function course(id) { var c = null; COURSES.forEach(function (x) { if (x.id === id) c = x; }); return c || COURSES[0]; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- الترمين ---------- */
  window.sharhUnitsOf = function (c, term) {
    if (!c) return [];
    var half = Math.ceil(c.units.length / 2);
    return term === 0 ? c.units.slice(0, half) : c.units.slice(half);
  };
  function unitOffset(c, term) { return term === 0 ? 0 : Math.ceil(c.units.length / 2); }

  function termLessons(c, term) {
    var out = [];
    window.sharhUnitsOf(c, term).forEach(function (u, ui) {
      u.lessons.forEach(function (l) { out.push({ lesson: l, unit: u, ui: ui }); });
    });
    return out;
  }
  window.sharhTermLessons = termLessons;

  /* ---------- تعريفات الامتحانات ---------- */
  function examDefs(c, term) {
    var L = termLessons(c, term);
    var n = L.length;
    var defs = [];
    for (var k = 0; k * 2 < n; k++) {
      var pair = L.slice(k * 2, k * 2 + 2);
      defs.push({
        id: "q:" + c.id + ":" + term + ":" + k,
        kind: "quiz",
        title: "اختبار منتصف الطريق — الدرسين: " + pair.map(function (x) { return x.lesson.title; }).join(" + "),
        short: "اختبار منتصف الطريق",
        pair: "الدرسين " + (k * 2 + 1) + " و" + (k * 2 + 2),
        lessons: pair.map(function (x) { return x.lesson; }),
        after: k * 2 + 1
      });
    }
    var halfIdx = Math.floor(n / 2) - 1;
    defs.push({
      id: "m:" + c.id + ":" + term,
      kind: "mid",
      title: "امتحان نص السنة — " + c.title + " (الترم " + (term === 0 ? "الأول" : "التاني") + ")",
      short: "امتحان نص السنة",
      lessons: L.slice(0, Math.max(2, Math.floor(n / 2))).map(function (x) { return x.lesson; }),
      after: halfIdx
    });
    defs.push({
      id: "f:" + c.id + ":" + term,
      kind: "final",
      title: "امتحان آخر السنة — " + c.title + " (الترم " + (term === 0 ? "الأول" : "التاني") + ")",
      short: "امتحان آخر السنة",
      lessons: L.map(function (x) { return x.lesson; }),
      after: n - 1
    });
    return defs;
  }
  window.sharhExamDefs = examDefs;

  function defById(id) {
    for (var i = 0; i < COURSES.length; i++) {
      for (var t = 0; t < 2; t++) {
        var d = examDefs(COURSES[i], t);
        for (var j = 0; j < d.length; j++) if (d[j].id === id) return d[j];
      }
    }
    return null;
  }

  function results() { try { return JSON.parse(localStorage.getItem(RES_KEY) || "{}") || {}; } catch (e) { return {}; } }
  var PROG_KEY = "sharh_exam_progress";
  function progressAll() { try { return JSON.parse(localStorage.getItem(PROG_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function progressOf(id) { return progressAll()[id] || null; }
  function saveProgress(id, obj) {
    var all = progressAll();
    if (obj) all[id] = obj; else delete all[id];
    try { localStorage.setItem(PROG_KEY, JSON.stringify(all)); } catch (e) {}
  }
  function saveResult(id, score, total) {
    var r = results();
    var old = r[id];
    if (!old || score > old.score) r[id] = { score: score, total: total, at: new Date().toISOString() };
    else r[id].total = total;
    try { localStorage.setItem(RES_KEY, JSON.stringify(r)); } catch (e) {}
  }
  window.sharhExamResult = function (id) { return results()[id] || null; };

  /* ---------- الأسئلة: اختيار + كود ---------- */
  var AR_DIGITS = { "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9" };
  function toAsciiDigits(s) { return String(s == null ? "" : s).replace(/[٠-٩]/g, function (d) { return AR_DIGITS[d]; }); }
  function normOut(s) {
    return toAsciiDigits(s).replace(/\r/g, "").replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{2,}/g, "\n").trim();
  }
  function normCode(s) {
    return toAsciiDigits(s).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"')
      .replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{2,}/g, "\n").trim();
  }
  function looseCode(s) { return normCode(s).toLowerCase().replace(/\s+/g, "").replace(/;+$/gm, ""); }

  /* يحوّل أي سؤال لشكل واحد: {type, q, opts, a, code, out, must, accept, why} */
  function normQ(raw) {
    if (Array.isArray(raw)) return { type: "mcq", q: raw[0], opts: raw[1], a: raw[2] };
    var o = raw || {};
    return { type: o.type || "mcq", q: o.q || "", opts: o.opts, a: o.a || 0, code: o.code, out: o.out, must: o.must, accept: o.accept, why: o.why, tmpl: o.tmpl, answer: o.answer, hint: o.hint };
  }

  var TYPE_LABEL = {
    mcq: "اختيار من متعدد",
    pickcode: "اختار الكود الصح",
    predict: "إيه اللي الكود ده بيطبعه؟",
    fill: "أكمل الكود",
    fix: "صلّح الغلط",
    write: "اكتب الكود كله"
  };

  function shuffleOrder(n, seed) {
    var order = [];
    for (var i = 0; i < n; i++) order.push(i);
    var x = seed * 9301 + 49297;
    for (var j = n - 1; j > 0; j--) {
      x = (x * 9301 + 49297) % 233280;
      var k = Math.floor((x / 233280) * (j + 1));
      var t = order[j]; order[j] = order[k]; order[k] = t;
    }
    return order;
  }

  function shuffleQ(raw, seed) {
    var q = normQ(raw);
    if (q.type === "mcq" || q.type === "pickcode") {
      var order = shuffleOrder(q.opts.length, seed);
      q.opts = order.map(function (oi) { return q.opts[oi]; });
      var correct = order.indexOf(q.a);
      q.a = correct < 0 ? 0 : correct;
    }
    return q;
  }

  function isCodeType(t) { return t === "predict" || t === "fill" || t === "fix" || t === "write"; }

  /* اختيار الأسئلة: يخلط الأنواع عشان كل امتحان فيه كود مش اختيار بس */
  function pickFor(lessons, seedBase, want, hard) {
    var pool = [];
    lessons.forEach(function (l) {
      (BANK[l.id] || []).forEach(function (raw, qi) {
        pool.push({ lesson: l.title, raw: raw, t: normQ(raw).type, qi: qi });
      });
    });
    var chosen = [];
    function take(pred, limit) {
      var got = 0;
      for (var i = 0; i < pool.length && chosen.length < want && got < (limit || want); i++) {
        var c = pool[i];
        if (c.used) continue;
        if (pred(c)) { c.used = true; chosen.push(c); got++; }
      }
    }
    var lim = hard ? { write: 4, fix: 4, fill: 4, predict: 3, pickcode: 2 } : { write: 2, fix: 2, fill: 2, predict: 2, pickcode: 1 };
    take(function (c) { return c.t === "write"; }, lim.write);
    take(function (c) { return c.t === "fix"; }, lim.fix);
    take(function (c) { return c.t === "fill"; }, lim.fill);
    take(function (c) { return c.t === "predict"; }, lim.predict);
    take(function (c) { return c.t === "pickcode"; }, lim.pickcode);
    take(function (c) { return c.t === "mcq"; }, want);
    var order = shuffleOrder(chosen.length, seedBase);
    return order.map(function (oi, k) {
      var c = chosen[oi];
      return { lesson: c.lesson, q: shuffleQ(c.raw, seedBase + k + 1) };
    });
  }

  function questionsFor(def) {
    var seedBase = 0;
    def.id.split("").forEach(function (ch) { seedBase = (seedBase * 31 + ch.charCodeAt(0)) % 99991; });
    var want = def.kind === "quiz" ? 8 : def.kind === "mid" ? 14 : 20;
    return pickFor(def.lessons, seedBase, want, def.kind !== "quiz");
  }

  /* تقدير النتيجة: PERFECT / CLEAR / RETRY زي كيرو */
  function grade(score, total, kind) {
    if (kind === "quiz") {
      if (score >= 8) return "PERFECT";
      if (score === 7) return "CLEAR";
      return "RETRY";
    }
    var pct = total ? score / total : 0;
    if (pct >= 0.95) return "PERFECT";
    if (pct >= 0.75) return "CLEAR";
    return "RETRY";
  }
  function diamonds(score, total) {
    var n = 5, filled = total ? Math.round((score / total) * n) : 0;
    var out = "";
    for (var i = 0; i < n; i++) out += '<span class="dm' + (i < filled ? " on" : "") + '">◆</span>';
    return out;
  }

  /* ---------- تشغيل الكود للتصحيح ---------- */
  function runCode(lang, code) {
    if (!window.sharhRunCode) return Promise.resolve({ error: "runner-unavailable" });
    return window.sharhRunCode(lang, code);
  }

  function gradeTyped(q, ans, lang) {
    var code = (ans && ans.text) || "";
    if (!code.trim()) return Promise.resolve({ ok: false, got: "" });
    var want = Array.isArray(q.out) ? q.out : [q.out];
    function matchOut(got) {
      var g = normOut(got);
      return want.some(function (w) { return normOut(w) === g; });
    }
    function mustOk() {
      if (!q.must || !q.must.length) return true;
      var c = normCode(code);
      return q.must.every(function (m) { return c.indexOf(m) >= 0; });
    }
    function acceptOk() {
      if (!q.accept || !q.accept.length) return false;
      var c = looseCode(code);
      return q.accept.some(function (a) { return looseCode(a) === c; });
    }
    if (q.type === "predict") {
      return Promise.resolve({ ok: matchOut(code), got: code });
    }
    return runCode(lang, code).then(function (r) {
      if (r && !r.error) {
        var got = (r.logs || []).join("\n");
        return { ok: matchOut(got) && mustOk(), got: got, ran: true };
      }
      return { ok: acceptOk() && mustOk(), got: code, ran: false };
    });
  }

  function gradeOne(item, ans, lang) {
    var q = item.q;
    if (!isCodeType(q.type)) {
      var ok = ans && ans.oi === q.a;
      return Promise.resolve({ ok: !!ok, got: ok ? "" : (ans && q.opts && q.opts[ans.oi]) || "" });
    }
    return gradeTyped(q, ans, lang);
  }

  /* ---------- واجهة الامتحان ---------- */
  var cur = null;

  window.sharhStartExam = function (id, mode) {
    var def = defById(id);
    if (!def) return;
    var qs = questionsFor(def);
    if (!qs.length) { if (window.toast) toast("مفيش أسئلة للامتحان ده"); return; }
    var lang = "js";
    COURSES.forEach(function (c) { if (def.id.indexOf(":" + c.id + ":") > 0 || def.id.indexOf(c.id + ":") >= 0) lang = c.lang || "js"; });
    var prog = progressOf(id);
    if (mode !== "resume" && prog && prog.i > 0 && prog.i < qs.length) {
      cur = null;
      window.go("exam");
      var host0 = document.getElementById("examHost");
      if (host0) host0.innerHTML = '<div class="ex-wrap"><div class="ex-card ex-resume">' +
        '<div class="ex-title">' + esc(def.title) + '</div>' +
        '<div class="ex-sub">وقفت عند سؤال ' + (prog.i + 1) + ' من ' + qs.length + '</div>' +
        '<div class="ex-actions">' +
          '<button class="btn primary" onclick="sharhStartExam(\'' + def.id + '\', \'resume\')">أكمل من حيث توقفت</button>' +
          '<button class="btn" onclick="sharhRestartExam(\'' + def.id + '\')">ابدأ من البداية</button>' +
        '</div></div></div>';
      return;
    }
    cur = { def: def, qs: qs, i: 0, answers: [], lang: lang };
    if (mode === "resume" && prog) { cur.i = Math.min(prog.i, qs.length - 1); cur.answers = prog.answers || []; }
    saveProgress(id, { i: cur.i, answers: cur.answers });
    window.go("exam");
    render();
  };
  window.sharhRestartExam = function (id) { saveProgress(id, null); window.sharhStartExam(id, "restart"); };

  function codeBlock(text, title) {
    return '<div class="ex-code">' + (title ? '<div class="ex-code-t">' + esc(title) + "</div>" : "") + "<pre>" + esc(text) + "</pre></div>";
  }

  function render() {
    var host = document.getElementById("examHost");
    if (!host || !cur) return;
    var item = cur.qs[cur.i], q = item.q, total = cur.qs.length;
    var pct = Math.round((cur.i / total) * 100);
    var saved = cur.answers[cur.i];
    var body = "";

    if (q.type === "mcq" || q.type === "pickcode") {
      body = '<div class="ex-opts' + (q.type === "pickcode" ? " codeopts" : "") + '">' + q.opts.map(function (opt, oi) {
        return '<button class="ex-opt' + (q.type === "pickcode" ? " codeopt" : "") + (saved && saved.oi === oi ? " sel" : "") + '" data-oi="' + oi + '">' +
          (q.type === "pickcode" ? "<pre>" + esc(opt) + "</pre>" : esc(opt)) + "</button>";
      }).join("") + "</div>";
    } else if (q.type === "predict") {
      body = codeBlock(q.code, "الكود") +
        '<label class="ex-lab">اكتب الناتج زي ما هيطلع في وحدة التحكم</label>' +
        '<textarea class="ex-input" id="exText" rows="4" placeholder="الناتج...">' + esc(saved && saved.text || "") + "</textarea>";
    } else if (q.type === "fill") {
      body = codeBlock(q.code, "الكود الناقص (____ مكان الفراغ)") +
        '<label class="ex-lab">اكتب الكود كامل بعد ما تكمّل الفراغ</label>' +
        '<textarea class="ex-input code" id="exText" rows="6" placeholder="اكتب الكود هنا...">' + esc(saved && saved.text || q.tmpl || "") + "</textarea>";
    } else if (q.type === "fix") {
      body = codeBlock(q.code, "الكود الغلط — صلّحه") +
        '<label class="ex-lab">اكتب الكود بعد التصليح</label>' +
        '<textarea class="ex-input code" id="exText" rows="6" placeholder="الكود المصحح...">' + esc(saved && saved.text || q.tmpl || "") + "</textarea>";
    } else if (q.type === "write") {
      body = '<label class="ex-lab">' + (q.hint ? esc(q.hint) : "") + '</label>' +
        '<textarea class="ex-input code" id="exText" rows="8" placeholder="اكتب الكود هنا...">' + esc(saved && saved.text || "") + "</textarea>";
    }

    var crE = document.getElementById("qxCrumbE");
    if (crE) crE.textContent = "الصفحة الرئيسية › " + cur.def.title;
    var lgE = document.getElementById("qxLangE");
    if (lgE) lgE.textContent = /py/i.test(cur.lang || "") ? "Python" : "JavaScript";
    host.innerHTML =
      '<div class="ex-wrap">' +
        '<div class="ex-head">' +
          '<div class="ex-title">' + esc(cur.def.title) + "</div>" +
          '<div class="ex-sub">سؤال ' + (cur.i + 1) + " من " + total + " · " + esc(TYPE_LABEL[q.type] || "") + "</div>" +
          '<div class="ex-bar"><span style="width:' + pct + '%"></span></div>' +
        "</div>" +
        '<div class="ex-card">' +
          '<div class="ex-q">' + esc(q.q) + "</div>" +
          body +
          '<div class="ex-actions"><button class="btn primary" id="exNext">' + (cur.i + 1 < total ? "التالي" : "خلّص وصحّح") + "</button>" +
          '<button class="btn" onclick="sharhExitExam()">خروج</button></div>' +
        "</div>" +
      "</div>";

    var picked = saved && typeof saved.oi === "number" ? saved.oi : -1;
    host.querySelectorAll(".ex-opt").forEach(function (b) {
      b.addEventListener("click", function () {
        picked = Number(b.dataset.oi);
        host.querySelectorAll(".ex-opt").forEach(function (x) { x.classList.toggle("sel", x === b); });
      });
    });
    var next = document.getElementById("exNext");
    if (next) next.addEventListener("click", function () {
      var ta = document.getElementById("exText");
      if (picked < 0 && !ta) return;
      cur.answers[cur.i] = ta ? { text: ta.value } : { oi: picked };
      saveProgress(cur.def.id, { i: cur.i, answers: cur.answers });
      if (ta && !ta.value.trim()) { if (window.toast) toast("اكتب إجابتك الأول"); return; }
      if (cur.i + 1 < cur.qs.length) { cur.i++; render(); }
      else finish();
    });
  }

  function finish() {
    var host = document.getElementById("examHost");
    if (!host || !cur) return;
    host.innerHTML = '<div class="ex-wrap"><div class="ex-card ex-result"><div class="ex-pct">بصحح… استنى شوية</div></div></div>';
    var res = [];
    var seq = function (i) {
      if (i >= cur.qs.length) { showResult(res); return; }
      gradeOne(cur.qs[i], cur.answers[i], cur.lang).then(function (r) { res.push(r); seq(i + 1); });
    };
    var showResult = function (res) {
      var score = 0;
      res.forEach(function (r) { if (r.ok) score++; });
      var total = cur.qs.length;
      saveResult(cur.def.id, score, total);
      saveProgress(cur.def.id, null);
      var pct = Math.round((score / total) * 100);
      var g = grade(score, total, cur.def.kind);
      var msg = g === "PERFECT" ? "أداء كامل" : g === "CLEAR" ? "عدّيت" : "محتاج محاولة تانية";
      var target = cur.def.kind === "quiz" ? '<div class="ex-target">هدفك: 7 أو أكثر</div>' : "";
      var review = cur.qs.map(function (item, i) {
        var q = item.q, r = res[i], a = cur.answers[i];
        var mine, right;
        if (isCodeType(q.type)) {
          mine = a && a.text ? "<pre>" + esc(a.text) + "</pre>" : "—";
          right = "<pre>" + esc(q.type === "predict" ? (Array.isArray(q.out) ? q.out[0] : q.out) : (q.answer || q.tmpl || (q.accept && q.accept[0]) || "")) + "</pre>";
          if (q.type === "predict") right = "<pre>" + esc(Array.isArray(q.out) ? q.out[0] : q.out) + "</pre>";
        } else {
          mine = esc((q.opts && q.opts[a && a.oi]) || "—");
          right = "<b>" + esc(q.opts[q.a]) + "</b>";
        }
        var optsList = "";
        if (q.opts) {
          optsList = '<div class="ex-rev-opts">' + q.opts.map(function (o, oi) {
            var isRight = oi === q.a, isMine = a && a.oi === oi;
            return '<div class="ex-rev-opt' + (isRight ? " right" : isMine ? " wrong" : "") + '">' +
              (isRight ? "✓ " : isMine ? "✗ " : "· ") + esc(o) + "</div>";
          }).join("") + "</div>";
        }
        return '<div class="ex-rev ' + (r.ok ? "ok" : "no") + '">' +
          '<div class="ex-rev-q">' + (i + 1) + ". " + esc(q.q) + ' <span class="ex-type">' + esc(TYPE_LABEL[q.type] || "") + "</span></div>" +
          '<div class="ex-rev-a">إجابتك: <b>' + mine + "</b>" + (r.ok ? "" : " · الصح: <b>" + right + "</b>") + "</div>" +
          optsList +
          '<div class="ex-why"><button class="ex-why-btn" data-i="' + i + '">عرض الشرح</button>' +
            '<div class="ex-why-box" id="exWhy' + i + '">' +
              (q.why ? esc(q.why) : "") +
              (right ? '<div class="ex-why-a">الإجابة الصح: ' + right + "</div>" : "") +
            "</div></div>" +
          '<div class="ex-rev-l">من درس: ' + esc(item.lesson) + "</div></div>";
      }).join("");
      host.innerHTML =
        '<div class="ex-wrap"><div class="ex-head"><div class="ex-title">' + esc(cur.def.title) + "</div></div>" +
        '<div class="ex-card ex-result">' +
          '<div class="ex-score">' + score + " / " + total + "</div>" +
          '<div class="ex-grade ' + g + '">' + g + "</div>" +
          '<div class="ex-diamonds">' + diamonds(score, total) + "</div>" +
          '<div class="ex-pct">' + pct + "% — " + msg + "</div>" +
          target +
          '<div class="ex-actions">' +
            '<button class="btn primary" onclick="sharhRetryExam(\'' + cur.def.id + '\')">إعادة المحاولة</button>' +
            '<button class="btn" onclick="sharhExitExam()">رجوع للفصل</button>' +
          "</div>" +
        "</div>" +
        '<div class="ex-review">' + review + "</div></div>";
      host.querySelectorAll(".ex-why-btn").forEach(function (b) {
        b.addEventListener("click", function () {
          var box = document.getElementById("exWhy" + b.dataset.i);
          if (!box) return;
          var open = box.classList.toggle("show");
          b.textContent = open ? "إخفاء الشرح" : "عرض الشرح";
        });
      });
    };
    seq(0);
  }

  window.sharhRetryExam = function (id) { window.sharhStartExam(id); };
  window.sharhExitExam = function () { window.go("chapters"); };
  window.sharhRenderExam = render;

  /* ---------- صفوف الامتحانات في قايمة الدروس ---------- */
  window.sharhExamRow = function (def) {
    var r = results()[def.id];
    var icon = def.kind === "quiz" ? "؟" : def.kind === "mid" ? "◈" : "★";
    return '<div class="qrow examrow ' + def.kind + '" onclick="sharhStartExam(\'' + def.id + '\')">' +
      '<span class="qnum">' + icon + "</span>" +
      '<span class="qt">' + esc(def.short) + '<small class="exsmall">' + (def.pair ? " · " + esc(def.pair) : "") + " · 10 أسئلة · تصحيح تلقائي</small></span>" +
      (r ? '<span class="exscore">' + r.score + "/" + r.total + "</span>" : '<span class="exstart">ابدأ</span>') +
      "</div>";
  };

  /* عناوين الصفحة */
  var origGo = window.go;
  if (typeof origGo === "function") {
    window.go = function (p) {
      origGo(p);
      if (p === "exam") { var el = document.getElementById("topTitle"); if (el) el.textContent = "امتحان"; }
      if (p === "exam" && cur) render();
    };
  }
})();
