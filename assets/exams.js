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
  function saveResult(id, score, total) {
    var r = results();
    var old = r[id];
    if (!old || score > old.score) r[id] = { score: score, total: total, at: new Date().toISOString() };
    else r[id].total = total;
    try { localStorage.setItem(RES_KEY, JSON.stringify(r)); } catch (e) {}
  }
  window.sharhExamResult = function (id) { return results()[id] || null; };

  /* ---------- أسئلة الامتحان ---------- */
  function shuffleQ(q, seed) {
    var order = [0, 1, 2, 3];
    var x = seed * 9301 + 49297;
    for (var i = order.length - 1; i > 0; i--) {
      x = (x * 9301 + 49297) % 233280;
      var j = Math.floor((x / 233280) * (i + 1));
      var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    }
    var opts = order.map(function (oi) { return q[1][oi]; });
    var correct = order.indexOf(q[2]);
    return [q[0], opts, correct < 0 ? 0 : correct];
  }

  function questionsFor(def) {
    var qs = [];
    var seedBase = 0;
    def.id.split("").forEach(function (ch) { seedBase = (seedBase * 31 + ch.charCodeAt(0)) % 99991; });
    if (def.kind === "quiz") {
      def.lessons.forEach(function (l) {
        (BANK[l.id] || []).slice(0, 5).forEach(function (q) { qs.push({ lesson: l.title, q: shuffleQ(q, seedBase + qs.length + 1) }); });
      });
    } else {
      var idx = 0;
      while (qs.length < 10 && idx < 40) {
        def.lessons.forEach(function (l) {
          var bank = BANK[l.id] || [];
          var pick = bank[idx];
          if (pick && qs.length < 10) qs.push({ lesson: l.title, q: shuffleQ(pick, seedBase + qs.length + 1) });
        });
        idx++;
      }
    }
    return qs.slice(0, 10);
  }

  /* ---------- واجهة الامتحان ---------- */
  var cur = null;   // { def, qs, i, answers }

  window.sharhStartExam = function (id) {
    var def = defById(id);
    if (!def) return;
    var qs = questionsFor(def);
    if (!qs.length) { if (window.toast) toast("مفيش أسئلة للامتحان ده"); return; }
    cur = { def: def, qs: qs, i: 0, answers: [] };
    window.go("exam");
    render();
  };

  function render() {
    var host = document.getElementById("examHost");
    if (!host || !cur) return;
    var q = cur.qs[cur.i], total = cur.qs.length;
    var pct = Math.round((cur.i / total) * 100);
    host.innerHTML =
      '<div class="ex-wrap">' +
        '<div class="ex-head">' +
          '<div class="ex-title">' + esc(cur.def.title) + "</div>" +
          '<div class="ex-sub">سؤال ' + (cur.i + 1) + " من " + total + "</div>" +
          '<div class="ex-bar"><span style="width:' + pct + '%"></span></div>' +
        "</div>" +
        '<div class="ex-card">' +
          '<div class="ex-q">' + esc(q.q[0]) + "</div>" +
          '<div class="ex-opts">' + q.q[1].map(function (opt, oi) {
            return '<button class="ex-opt" data-oi="' + oi + '">' + esc(opt) + "</button>";
          }).join("") + "</div>" +
          '<div class="ex-actions"><button class="btn primary" id="exNext" disabled>التالي</button>' +
          '<button class="btn" onclick="sharhExitExam()">خروج</button></div>' +
        "</div>" +
      "</div>";

    var picked = -1;
    host.querySelectorAll(".ex-opt").forEach(function (b) {
      b.addEventListener("click", function () {
        picked = Number(b.dataset.oi);
        host.querySelectorAll(".ex-opt").forEach(function (x) { x.classList.toggle("sel", x === b); });
        var nx = document.getElementById("exNext");
        if (nx) nx.disabled = false;
      });
    });
    var next = document.getElementById("exNext");
    if (next) next.addEventListener("click", function () {
      if (picked < 0) return;
      cur.answers[cur.i] = picked;
      if (cur.i + 1 < cur.qs.length) { cur.i++; render(); }
      else finish();
    });
  }

  function finish() {
    var host = document.getElementById("examHost");
    if (!host || !cur) return;
    var score = 0;
    cur.qs.forEach(function (item, i) { if (cur.answers[i] === item.q[2]) score++; });
    var total = cur.qs.length;
    saveResult(cur.def.id, score, total);
    var pct = Math.round((score / total) * 100);
    var msg = pct >= 90 ? "ممتاز" : pct >= 75 ? "جيد جدًا" : pct >= 50 ? "مقبول — راجع الأخطاء" : "محتاج مراجعة تاني";
    var review = cur.qs.map(function (item, i) {
      var ok = cur.answers[i] === item.q[2];
      return '<div class="ex-rev ' + (ok ? "ok" : "no") + '">' +
        '<div class="ex-rev-q">' + (i + 1) + ". " + esc(item.q[0]) + "</div>" +
        '<div class="ex-rev-a">إجابتك: <b>' + esc(item.q[1][cur.answers[i]] || "—") + "</b>" + (ok ? "" : " · الصح: <b>" + esc(item.q[1][item.q[2]]) + "</b>") + "</div>" +
        '<div class="ex-rev-l">من درس: ' + esc(item.lesson) + "</div></div>";
    }).join("");
    host.innerHTML =
      '<div class="ex-wrap"><div class="ex-head"><div class="ex-title">' + esc(cur.def.title) + "</div></div>" +
      '<div class="ex-card ex-result">' +
        '<div class="ex-score">' + score + " / " + total + "</div>" +
        '<div class="ex-pct">' + pct + "% — " + msg + "</div>" +
        '<div class="ex-actions">' +
          '<button class="btn primary" onclick="sharhRetryExam(\'' + cur.def.id + '\')">إعادة المحاولة</button>' +
          '<button class="btn" onclick="sharhExitExam()">رجوع للفصل</button>' +
        "</div>" +
      "</div>" +
      '<div class="ex-review">' + review + "</div></div>";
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
