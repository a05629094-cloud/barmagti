/* برمجتي — لوحة الأستاذ */
(function () {
  "use strict";
  var app = document.getElementById("app");
  var toastEl = document.getElementById("toast");
  var UNITS = window.UNITS || [];
  var FLAT = [];
  UNITS.forEach(function (u) { u.lessons.forEach(function (l) { l._unit = u; FLAT.push(l); }); });
  var students = [];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toast(m) {
    toastEl.textContent = m; toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }
  async function hash(s) {
    try {
      var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("barmagti:" + s));
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    } catch (e) { return "p:" + s; }
  }

  /* ---------- بوابة الكود ---------- */
  function gate() {
    var saved = localStorage.getItem("bm.pin");
    if (!saved) return setupPin();
    app.innerHTML =
      '<div class="gate">' +
      '<img src="ali-logo.png" alt="">' +
      "<h2>لوحة الأستاذ</h2>" +
      "<p>اكتب الكود السري بتاعك.</p>" +
      '<input id="pin" class="field" type="password" inputmode="numeric" placeholder="الكود السري" style="text-align:center;letter-spacing:8px">' +
      '<button class="btn btn-primary" id="go" style="width:100%">دخول</button>' +
      '<p style="margin-top:14px;font-size:12px">لو نسيت الكود: امسح بيانات الموقع من إعدادات المتصفح وهيتعمل من جديد.</p>' +
      "</div>";
    var go = async function () {
      var v = document.getElementById("pin").value;
      if ((await hash(v)) === saved) { sessionStorage.setItem("bm.teacher", "1"); dashboard(); }
      else toast("الكود غلط");
    };
    document.getElementById("go").onclick = go;
    document.getElementById("pin").onkeydown = function (e) { if (e.key === "Enter") go(); };
    document.getElementById("pin").focus();
  }

  function setupPin() {
    app.innerHTML =
      '<div class="gate">' +
      '<img src="ali-logo.png" alt="">' +
      "<h2>اعمل كود الأستاذ</h2>" +
      "<p>الكود ده هيقفل اللوحة، عشان الطلبة ميشوفوهاش. اكتبه مرتين.</p>" +
      '<input id="p1" class="field" type="password" inputmode="numeric" placeholder="الكود الجديد" style="text-align:center;letter-spacing:8px">' +
      '<input id="p2" class="field" type="password" inputmode="numeric" placeholder="اكتبه تاني" style="text-align:center;letter-spacing:8px">' +
      '<button class="btn btn-primary" id="go" style="width:100%">حفظ</button>' +
      "</div>";
    document.getElementById("go").onclick = async function () {
      var a = document.getElementById("p1").value.trim();
      var b = document.getElementById("p2").value.trim();
      if (a.length < 4) { toast("خليه 4 أرقام على الأقل"); return; }
      if (a !== b) { toast("الكودين مش زي بعض"); return; }
      localStorage.setItem("bm.pin", await hash(a));
      sessionStorage.setItem("bm.teacher", "1");
      toast("تمام، الكود اتحفظ");
      dashboard();
    };
  }

  /* ---------- البيانات ---------- */
  function collect() {
    var map = {};
    BM.allLocal().forEach(function (s) { map[s.id] = s; });
    return BM.pullRemote().then(function (rows) {
      if (rows && rows.length) {
        rows.forEach(function (r) {
          var s = r.data || null;
          if (!s) {
            s = { id: r.id, name: r.name, avatar: r.avatar, xp: r.xp || 0, progress: {}, streak: { count: 0 }, updated_at: r.updated_at };
          }
          var old = map[s.id];
          if (!old || new Date(s.updated_at || 0) > new Date(old.updated_at || 0)) map[s.id] = s;
        });
      }
      students = Object.keys(map).map(function (k) { return map[k]; });
      students.sort(function (a, b) { return (b.xp || 0) - (a.xp || 0); });
      return students;
    });
  }

  function doneOf(s) {
    var p = s.progress || {}, n = 0;
    Object.keys(p).forEach(function (k) { if (p[k].done) n++; });
    return n;
  }
  function when(s) {
    if (!s.updated_at) return "—";
    var d = new Date(s.updated_at);
    return d.toLocaleDateString("ar-EG", { day: "numeric", month: "short" }) + " · " +
      d.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
  }

  /* ---------- اللوحة ---------- */
  function dashboard() {
    collect().then(function (list) {
      var totalDone = list.reduce(function (a, s) { return a + doneOf(s); }, 0);
      var avg = list.length ? Math.round(list.reduce(function (a, s) { return a + (s.xp || 0); }, 0) / list.length) : 0;
      var syncNote = BM.syncOn()
        ? '<div class="note">✅ المزامنة شغالة: تقدم أي طالب بيفتح على أي جهاز.</div>'
        : '<div class="note">ℹ️ دلوقتي التقدم بيتسجل على نفس الجهاز اللي الطالب بيشتغل عليه (زي تابلت الفصل). عشان تشوف تقدمهم من أي جهاز، لازم خطوة ربط بسيطة — قولّي وأنا أعملها.</div>';

      var rows = list.map(function (s, i) {
        var d = doneOf(s), pct = Math.round((d / FLAT.length) * 100);
        return "<tr>" +
          "<td>" + (i + 1) + "</td>" +
          '<td><div class="stu"><span class="av2">' + esc(s.avatar || "🦉") + "</span>" + esc(s.name) + "</div></td>" +
          "<td><b>" + (s.xp || 0) + "</b></td>" +
          "<td>" + d + " / " + FLAT.length + '<div class="mini-bar" style="margin-top:4px"><i style="width:' + pct + '%"></i></div></td>' +
          "<td>" + ((s.streak || {}).count || 0) + " 🔥</td>" +
          "<td>" + when(s) + "</td>" +
          '<td><button class="btn btn-ghost btn-sm" data-open="' + s.id + '">التفاصيل</button></td>' +
          "</tr>";
      }).join("");

      app.innerHTML =
        '<h2 style="margin:6px 0 14px;font-size:22px">تقدم الطلبة</h2>' + syncNote +
        '<div class="stats">' +
        '<div class="stat"><b>' + list.length + '</b><span>طالب</span></div>' +
        '<div class="stat"><b>' + totalDone + '</b><span>درس مكتمل</span></div>' +
        '<div class="stat"><b>' + avg + '</b><span>متوسط النقاط</span></div>' +
        '<div class="stat"><b>' + FLAT.length + '</b><span>درس في المنهج</span></div>' +
        "</div>" +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">' +
        '<button class="btn btn-ghost btn-sm" id="csv">⬇ تصدير CSV</button>' +
        '<button class="btn btn-ghost btn-sm" id="refresh">↻ تحديث</button>' +
        '<button class="btn btn-ghost btn-sm" id="logout">🔒 خروج</button>' +
        "</div>" +
        '<div class="table-wrap">' +
        (list.length
          ? "<table><thead><tr><th>#</th><th>الطالب</th><th>النقاط</th><th>الدروس</th><th>الستريك</th><th>آخر نشاط</th><th></th></tr></thead><tbody>" + rows + "</tbody></table>"
          : '<div class="empty-state">لسه مفيش طلبة. افتح صفحة الطالب واكتب اسمك، وهتلاقي التقدم هنا.</div>') +
        "</div>" +
        '<div id="detail"></div>';

      document.getElementById("refresh").onclick = function () { dashboard(); toast("اتحدّث"); };
      document.getElementById("logout").onclick = function () { sessionStorage.removeItem("bm.teacher"); gate(); };
      document.getElementById("csv").onclick = function () { exportCsv(list); };
      Array.prototype.forEach.call(app.querySelectorAll("[data-open]"), function (b) {
        b.onclick = function () { detail(b.getAttribute("data-open")); };
      });
    });
  }

  function detail(id) {
    var s = null;
    students.forEach(function (x) { if (x.id === id) s = x; });
    if (!s) return;
    var box = document.getElementById("detail");
    var units = UNITS.map(function (u) {
      var d = u.lessons.filter(function (l) { return s.progress && s.progress[l.id] && s.progress[l.id].done; }).length;
      var pct = Math.round((d / u.lessons.length) * 100);
      var stars = u.lessons.map(function (l) {
        var p = s.progress && s.progress[l.id];
        return '<span title="' + esc(l.title) + '">' + (p && p.done ? "★".repeat(p.stars || 1) + "☆".repeat(3 - (p.stars || 1)) : "·") + "</span>";
      }).join(" ");
      return '<div style="padding:10px 0;border-bottom:1px solid var(--line)">' +
        '<div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700"><span>' + u.emoji + " " + esc(u.title) + "</span><span>" + d + "/" + u.lessons.length + "</span></div>" +
        '<div class="bar" style="margin:6px 0"><i style="width:' + pct + "%;background:" + u.color + '"></i></div>' +
        '<div style="font-size:12px;color:#E3B866;letter-spacing:1px">' + stars + "</div></div>";
    }).join("");
    box.innerHTML =
      '<div class="panel" style="margin-top:16px">' +
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="font-size:28px">' + esc(s.avatar || "🦉") + "</span>" +
      "<div><b style=\"font-size:17px\">" + esc(s.name) + "</b><div style=\"font-size:12.5px;color:#6B7392\">" + (s.xp || 0) + " نقطة · " + doneOf(s) + " درس · آخر نشاط " + when(s) + "</div></div></div>" +
      units + "</div>";
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function exportCsv(list) {
    var lines = ["الاسم,النقاط,الدروس المكتملة,الستريك,آخر نشاط"];
    list.forEach(function (s) {
      lines.push([s.name, s.xp || 0, doneOf(s), (s.streak || {}).count || 0, when(s)].join(","));
    });
    var blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "barmagti-progress.csv";
    a.click();
    toast("نزّل الملف");
  }

  if (sessionStorage.getItem("bm.teacher") === "1") dashboard(); else gate();
})();
