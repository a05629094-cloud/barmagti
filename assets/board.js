/* شرح — السبورة الذكية: صفحة كبيرة، صفحات متعددة، ألوان وسماكات */
(function () {
  "use strict";

  var COLORS = ["#111827", "#ef4444", "#f59e0b", "#22c55e", "#0ea5e9", "#6366f1", "#ec4899", "#64748b"];
  var WIDTHS = [{ w: 2, label: "رفيع" }, { w: 5, label: "وسط" }, { w: 12, label: "عريض" }];
  var KEY = "sharh_board_v1";

  var pages = [{ strokes: [] }];
  var cur = 0;
  var tool = "pen";
  var color = COLORS[0];
  var width = WIDTHS[1].w;

  var canvas = null, ctx = null, host = null, strip = null;

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (d && Array.isArray(d.pages) && d.pages.length) {
        pages = d.pages.map(function (p) { return { strokes: Array.isArray(p.strokes) ? p.strokes : [] }; });
        cur = Math.min(d.cur || 0, pages.length - 1);
      }
    } catch (e) {}
  }
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(KEY, JSON.stringify({ pages: pages, cur: cur })); } catch (e) {}
    }, 400);
  }

  function page() { return pages[cur] || pages[0]; }

  function paintAll() {
    if (!ctx || !canvas) return;
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.width / dpr, h = canvas.height / dpr;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    page().strokes.forEach(drawStroke);
  }

  function drawStroke(s) {
    if (!ctx || !s.points || s.points.length < 2) {
      if (ctx && s.points && s.points.length === 1) {
        ctx.save();
        ctx.globalCompositeOperation = s.erase ? "destination-out" : "source-over";
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.points[0].x, s.points[0].y, s.width / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      return;
    }
    ctx.save();
    ctx.globalCompositeOperation = s.erase ? "destination-out" : "source-over";
    ctx.strokeStyle = s.color;
    ctx.lineWidth = s.width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(s.points[0].x, s.points[0].y);
    for (var i = 1; i < s.points.length; i++) ctx.lineTo(s.points[i].x, s.points[i].y);
    ctx.stroke();
    ctx.restore();
  }

  function fitCanvas() {
    if (!canvas) return;
    var box = canvas.parentNode.getBoundingClientRect();
    var dpr = window.devicePixelRatio || 1;
    var w = Math.max(320, Math.round(box.width)), h = Math.max(280, Math.round(box.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintAll();
  }

  function pos(e) {
    var r = canvas.getBoundingClientRect();
    return { x: Math.round((e.clientX - r.left) * 10) / 10, y: Math.round((e.clientY - r.top) * 10) / 10 };
  }

  var drawing = false, stroke = null;

  function bindCanvas() {
    canvas.addEventListener("pointerdown", function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      drawing = true;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      stroke = { color: color, width: width, erase: tool === "eraser", points: [pos(e)] };
      page().strokes.push(stroke);
      drawStroke(stroke);
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!drawing || !stroke) return;
      var p = pos(e);
      var last = stroke.points[stroke.points.length - 1];
      if (Math.abs(p.x - last.x) < 0.6 && Math.abs(p.y - last.y) < 0.6) return;
      stroke.points.push(p);
      drawStroke({ color: stroke.color, width: stroke.width, erase: stroke.erase, points: [last, p] });
    });
    function end() { if (!drawing) return; drawing = false; stroke = null; save(); }
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
    canvas.addEventListener("pointerleave", end);
  }

  /* ---------- الواجهة ---------- */
  function ui() {
    host.innerHTML =
      '<div class="btop">' +
        '<button class="btool active" data-tool="pen" title="قلم">✎</button>' +
        '<button class="btool" data-tool="eraser" title="ممحاة">⌫</button>' +
        '<span class="bsep"></span>' +
        '<div class="bpal">' + COLORS.map(function (c) {
          return '<button class="bsw' + (c === color ? " active" : "") + '" data-color="' + c + '" style="background:' + c + '" title="' + c + '"></button>';
        }).join("") +
        '<input type="color" class="bmore" id="bMoreColor" value="' + color + '" title="لون تاني">' +
        "</div>" +
        '<span class="bsep"></span>' +
        '<div class="bwidths">' + WIDTHS.map(function (o) {
          return '<button class="bw' + (o.w === width ? " active" : "") + '" data-w="' + o.w + '" title="' + o.label + '"><span style="width:' + (o.w + 3) + 'px;height:' + (o.w + 3) + 'px"></span></button>';
        }).join("") + "</div>" +
        '<span class="bsep"></span>' +
        '<button class="btool" id="bUndo" title="تراجع (Ctrl+Z)">↶</button>' +
        '<button class="btool" id="bClear" title="مسح الصفحة">🗑</button>' +
        '<button class="btool" id="bSavePng" title="حفظ الصفحة صورة">⤓</button>' +
        '<button class="btool" id="bAdd" title="صفحة جديدة">＋ صفحة</button>' +
        '<span class="bspacer"></span>' +
        '<span class="bhint" id="bHint">صفحة 1</span>' +
      "</div>" +
      '<div class="bcanvas"><canvas id="boardCanvas"></canvas></div>' +
      '<div class="bpages" id="bPages"></div>';

    canvas = document.getElementById("boardCanvas");
    ctx = canvas.getContext("2d");
    strip = document.getElementById("bPages");
    bindCanvas();

    host.querySelectorAll(".btool[data-tool]").forEach(function (b) {
      b.addEventListener("click", function () {
        tool = b.dataset.tool;
        host.querySelectorAll(".btool[data-tool]").forEach(function (x) { x.classList.toggle("active", x === b); });
        canvas.style.cursor = tool === "eraser" ? "cell" : "crosshair";
      });
    });
    host.querySelectorAll(".bsw").forEach(function (b) {
      b.addEventListener("click", function () {
        color = b.dataset.color;
        tool = "pen";
        host.querySelectorAll(".bsw").forEach(function (x) { x.classList.toggle("active", x === b); });
        var m = document.getElementById("bMoreColor"); if (m) m.value = color;
        host.querySelectorAll(".btool[data-tool]").forEach(function (x) { x.classList.toggle("active", x.dataset.tool === "pen"); });
      });
    });
    var more = document.getElementById("bMoreColor");
    if (more) more.addEventListener("input", function () { color = more.value; tool = "pen"; host.querySelectorAll(".bsw").forEach(function (x) { x.classList.remove("active"); }); });
    host.querySelectorAll(".bw").forEach(function (b) {
      b.addEventListener("click", function () {
        width = Number(b.dataset.w);
        host.querySelectorAll(".bw").forEach(function (x) { x.classList.toggle("active", x === b); });
      });
    });
    document.getElementById("bUndo").addEventListener("click", undo);
    document.getElementById("bClear").addEventListener("click", function () {
      if (!page().strokes.length) return;
      if (!confirm("مسح كل اللي في الصفحة دي؟")) return;
      page().strokes = [];
      paintAll(); save(); renderStrip();
    });
    document.getElementById("bSavePng").addEventListener("click", savePng);
    document.getElementById("bAdd").addEventListener("click", addPage);

    renderStrip();
    setTimeout(fitCanvas, 60);
    if (window.ResizeObserver) {
      try { new ResizeObserver(function () { fitCanvas(); }).observe(canvas.parentNode); } catch (e) {}
    }
    window.addEventListener("resize", function () { fitCanvas(); });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === "z" || e.key === "Z")) { e.preventDefault(); undo(); }
    });
  }

  function undo() {
    if (!page().strokes.length) return;
    page().strokes.pop();
    paintAll(); save(); renderStrip();
  }

  function addPage() {
    pages.push({ strokes: [] });
    cur = pages.length - 1;
    paintAll(); save(); renderStrip();
  }

  function goPage(i) {
    cur = i;
    paintAll(); save(); renderStrip();
  }

  function delPage(i) {
    if (pages.length === 1) { pages[0].strokes = []; cur = 0; }
    else { pages.splice(i, 1); if (cur >= pages.length) cur = pages.length - 1; }
    paintAll(); save(); renderStrip();
  }

  function renderStrip() {
    if (!strip) return;
    var hint = document.getElementById("bHint");
    if (hint) hint.textContent = "صفحة " + (cur + 1) + " من " + pages.length;
    strip.innerHTML = pages.map(function (p, i) {
      return '<div class="bpage' + (i === cur ? " active" : "") + '" data-i="' + i + '" title="صفحة ' + (i + 1) + '">' +
        '<span class="bpn">' + (i + 1) + "</span>" +
        '<button class="bpx" data-del="' + i + '" title="حذف الصفحة">×</button></div>';
    }).join("") + '<button class="bpageadd" id="bPageAdd" title="صفحة جديدة">＋</button>';
    strip.querySelectorAll(".bpage").forEach(function (el) {
      el.addEventListener("click", function (e) {
        if (e.target.dataset && e.target.dataset.del !== undefined) return;
        goPage(Number(el.dataset.i));
      });
    });
    strip.querySelectorAll(".bpx").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        var i = Number(b.dataset.del);
        if (!confirm("حذف الصفحة " + (i + 1) + "؟")) return;
        delPage(i);
      });
    });
    var add = document.getElementById("bPageAdd");
    if (add) add.addEventListener("click", addPage);
  }

  function savePng() {
    var tmp = document.createElement("canvas");
    tmp.width = canvas.width; tmp.height = canvas.height;
    var t = tmp.getContext("2d");
    t.fillStyle = "#ffffff";
    t.fillRect(0, 0, tmp.width, tmp.height);
    t.drawImage(canvas, 0, 0);
    var a = document.createElement("a");
    a.download = "sharh-board-" + (cur + 1) + ".png";
    a.href = tmp.toDataURL("image/png");
    a.click();
  }

  function boot() {
    host = document.getElementById("boardHost");
    if (!host) return;
    load();
    ui();
  }

  window.sharhBoardFit = function () { fitCanvas(); };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
