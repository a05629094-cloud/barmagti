/* شرح — صفحة الكتب: كتاب JavaScript وكتاب Python (شرح من غير تمارين) */
(function () {
  "use strict";

  var COURSES = window.COURSES || [{ id: "js", title: "JavaScript", emoji: "🟨", units: window.UNITS || [] }];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function isPy(c) { return /py|python/i.test(c.id + " " + c.title); }
  function lessonCount(c) { return c.units.reduce(function (a, u) { return a + u.lessons.length; }, 0); }

  function renderLibrary() {
    var host = document.getElementById("booksHost");
    if (!host) return;
    host.innerHTML =
      '<div class="bk-lib">' + COURSES.map(function (c, i) {
        var py = isPy(c);
        return '<div class="bk-card ' + (py ? "py" : "js") + '" onclick="sharhOpenBook(' + i + ')">' +
          '<div class="bk-spine"></div>' +
          '<div class="bk-cover">' +
            '<div class="bk-t">' + esc(c.title) + "</div>" +
            '<div class="bk-sub">شرح كامل للمنهج</div>' +
            '<div class="bk-author">إعداد: علي أحمد</div>' +
          "</div>" +
          '<div class="bk-meta">' + c.units.length + " وحدات · " + lessonCount(c) + " درس</div>" +
          "</div>";
      }).join("") + "</div>" +
      '<p class="muted" style="margin-top:14px">الكتب للشرح والقراءة بس — مفيش تمارين جواها.</p>';
  }

  function renderBook(i) {
    var c = COURSES[i];
    if (!c) return;
    var host = document.getElementById("booksHost");
    var toc = c.units.map(function (u, ui) {
      return '<li><b>' + esc(u.title) + "</b> — " + u.lessons.map(function (l) { return esc(l.title); }).join(" · ") + "</li>";
    }).join("");
    var body = c.units.map(function (u, ui) {
      return '<section class="bk-unit"><h2 class="bk-unit-h">الوحدة ' + (ui + 1) + ": " + esc(u.title) + "</h2>" +
        (u.subtitle ? '<p class="bk-unit-sub">' + esc(u.subtitle) + "</p>" : "") +
        u.lessons.map(function (l, li) {
          return '<article class="bk-lesson"><h3>' + (ui + 1) + "." + (li + 1) + " " + esc(l.title) + "</h3>" +
            (l.intro || []).map(function (p) { return "<p>" + p + "</p>"; }).join("") +
            (l.example ? '<div class="bk-code"><div class="bk-code-t">مثال</div><pre>' + esc(l.example) + "</pre></div>" : "") +
            "</article>";
        }).join("") + "</section>";
    }).join("");

    host.innerHTML =
      '<div class="bk-toolbar"><button class="btn" onclick="sharhBooksBack()">← رجوع للكتب</button>' +
      '<button class="btn primary" onclick="window.print()">🖨 طباعة / حفظ PDF</button></div>' +
      '<div class="bk-paper">' +
        '<div class="bk-head"><div class="bk-head-t">' + esc(c.title) + '</div><div class="bk-head-s">شرح كامل للمنهج — ' + lessonCount(c) + ' درس في ' + c.units.length + ' وحدات</div><div class="bk-head-a">إعداد: علي أحمد</div></div>' +
        '<h2 class="bk-h2">المحتويات</h2><ol class="bk-toc">' + toc + "</ol>" +
        body +
        '<div class="bk-end">إعداد: علي أحمد · شرح</div>' +
      "</div>";
    window.scrollTo(0, 0);
  }

  window.sharhOpenBook = function (i) { renderBook(i); };
  window.sharhBooksBack = function () { renderLibrary(); };
  window.sharhRenderBooks = function () { renderLibrary(); };

  function boot() { renderLibrary(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
