/* شرح — صفحة الكتب: كتاب JavaScript وكتاب Python (نفس ملفات الكتب، شرح من غير تمارين) */
(function () {
  "use strict";

  var BOOKS = [
    {
      id: "js",
      title: "جافاسكريبت",
      sub: "شرح كامل — من أول console.log لحد المصفوفات والدوال",
      meta: "54 فصل · 3 وحدات",
      file: "assets/javascript-study-book.pdf"
    },
    {
      id: "py",
      title: "بايثون",
      sub: "شرح كامل لأكواد المنهج، سطر بسطر",
      meta: "25 فصل · 8 وحدات",
      file: "assets/python-bac2-arabic-book.pdf"
    }
  ];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function renderLibrary() {
    var host = document.getElementById("booksHost");
    if (!host) return;
    host.innerHTML =
      '<div class="bk-lib">' + BOOKS.map(function (b, i) {
        return '<div class="bk-card ' + b.id + '" onclick="sharhOpenBook(' + i + ')">' +
          '<div class="bk-spine"></div>' +
          '<div class="bk-cover">' +
            '<div class="bk-t">' + esc(b.title) + "</div>" +
            '<div class="bk-sub">' + esc(b.sub) + "</div>" +
            '<div class="bk-author">إعداد: علي أحمد</div>' +
          "</div>" +
          '<div class="bk-meta">' + esc(b.meta) + "</div>" +
          "</div>";
      }).join("") + "</div>" +
      '<p class="muted" style="margin-top:14px">دي نفس ملفات الكتب — بتتقرا هنا، وتتحمل، وتتطبع PDF. مفيش تمارين جواها.</p>';
  }

  function renderBook(i) {
    var b = BOOKS[i];
    if (!b) return;
    var host = document.getElementById("booksHost");
    host.innerHTML =
      '<div class="bk-toolbar">' +
        '<button class="btn" onclick="sharhBooksBack()">← رجوع للكتب</button>' +
        '<a class="btn primary" href="' + esc(b.file) + '" target="_blank" rel="noopener">↗ فتح في تاب (للطباعة)</a>' +
        '<a class="btn" href="' + esc(b.file) + '" download>⬇ تحميل PDF</a>' +
      "</div>" +
      '<div class="bk-viewer">' +
        '<iframe class="bk-frame" src="' + esc(b.file) + '#view=FitH" title="' + esc(b.title) + '"></iframe>' +
      "</div>" +
      '<p class="muted" style="margin-top:10px">لو الكتاب مش ظاهر على الموبايل، دوس «فتح في تاب» أو «تحميل PDF».</p>';
    window.scrollTo(0, 0);
  }

  window.sharhOpenBook = function (i) { renderBook(i); };
  window.sharhBooksBack = function () { renderLibrary(); };
  window.sharhRenderBooks = function () { renderLibrary(); };

  function boot() { renderLibrary(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
