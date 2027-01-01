/* برمجها صح — مجسّمات 3D خفيفة (CSS 3D + JS بسيط، من غير مكتبات) */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- أدوات ---------- */
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function watch(node, onIn, onOut) {
    if (!("IntersectionObserver" in window)) { onIn(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { en.isIntersecting ? onIn() : onOut(); });
    }, { threshold: 0.05 });
    io.observe(node);
  }

  /* ---------- ١) محرر 3D بيكتب لوحده ---------- */
  var CODE_LINE = 'console.log("مرحبًا")';
  function editor3d() {
    var w = el("div", "td3 td3-editor");
    w.innerHTML =
      '<div class="td3-win">' +
        '<div class="td3-bar"><i></i><i></i><i></i></div>' +
        '<pre class="td3-code"><span class="td3-typed"></span><span class="td3-caret">▌</span></pre>' +
        '<div class="td3-out"><b>الناتج</b><span class="td3-res">—</span></div>' +
      "</div>";
    var typed = w.querySelector(".td3-typed"), res = w.querySelector(".td3-res");
    var i = 0, timer = null, alive = false;
    function tick() {
      if (!alive) return;
      if (i <= CODE_LINE.length) {
        typed.textContent = CODE_LINE.slice(0, i++);
        timer = setTimeout(tick, 95);
      } else {
        res.textContent = "مرحبًا";
        res.classList.add("on");
        timer = setTimeout(function () {
          i = 0; typed.textContent = ""; res.textContent = "—"; res.classList.remove("on");
          if (alive) timer = setTimeout(tick, 500);
        }, 2200);
      }
    }
    function start() { if (alive || reduce) return; alive = true; tick(); }
    function stop() { alive = false; clearTimeout(timer); }
    watch(w, start, stop);
    return w;
  }

  /* ---------- ٢) مكعب أكواد بيلف ويفتح الفصول ---------- */
  function cube3d() {
    var w = el("div", "td3 td3-cubeWrap");
    var faces = ["{ }", "</>", "if", "for", "()", "=>"];
    w.innerHTML = '<div class="td3-cube" role="button" tabindex="0" aria-label="افتح الفصول">' +
      faces.map(function (f, n) { return '<div class="td3-face f' + n + '">' + f + "</div>"; }).join("") +
      "</div><div class=\"td3-cubeHint\">دوس على المكعب</div>";
    var cube = w.querySelector(".td3-cube");
    function open() { if (window.go) go("langs"); }
    cube.addEventListener("click", open);
    cube.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") open(); });
    return w;
  }

  /* ---------- ٣) فيو بيطير ---------- */
  function vio3d(small) {
    var w = el("div", "td3 td3-vio" + (small ? " sm" : ""));
    w.innerHTML = '<img src="vio-wave.png" alt="فيو">';
    return w;
  }

  /* ---------- ٤) كيبورد 3D بيضغط لوحده ---------- */
  function keyboard3d() {
    var w = el("div", "td3 td3-kb");
    var rows = [["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"], ["a", "s", "d", "f", "g", "h", "j", "k"], ["z", "x", "c", "v", "b", "n", "m"]];
    var html = '<div class="td3-kbScreen"><span></span></div><div class="td3-kbBody">';
    rows.forEach(function (r) {
      html += '<div class="td3-kbRow">' + r.map(function (k) { return '<b data-k="' + k + '">' + k + "</b>"; }).join("") + "</div>";
    });
    html += "</div>";
    w.innerHTML = html;
    var keys = [].slice.call(w.querySelectorAll("b"));
    var scr = w.querySelector(".td3-kbScreen span");
    var word = "print(1)", idx = 0, alive = false, t = null;
    function step() {
      if (!alive) return;
      var ch = word.charAt(idx % word.length);
      var k = keys.filter(function (b) { return b.dataset.k === ch; })[0] || keys[(idx * 3) % keys.length];
      if (k) {
        k.classList.add("hit");
        setTimeout(function () { k.classList.remove("hit"); }, 160);
      }
      scr.textContent = word.slice(0, (idx % word.length) + 1);
      idx++;
      if (idx % word.length === 0) { scr.textContent = ""; }
      t = setTimeout(step, 210);
    }
    function start() { if (alive || reduce) return; alive = true; step(); }
    function stop() { alive = false; clearTimeout(t); }
    watch(w, start, stop);
    return w;
  }

  /* ---------- ٥) بلوكات كود بتتراكم ---------- */
  function blocks3d() {
    var w = el("div", "td3 td3-blocks");
    var lines = ["let x = 5", "if (x > 3) {", "  print(x)", "}", "// جاهز"];
    w.innerHTML = lines.map(function (l, i) {
      return '<div class="td3-block b' + i + '" style="--d:' + i + '">' + l.replace(/</g, "&lt;") + "</div>";
    }).join("");
    var on = false;
    function start() {
      if (on) return; on = true;
      w.classList.add("run");
    }
    function stop() { on = false; w.classList.remove("run"); }
    watch(w, start, stop);
    return w;
  }

  /* ---------- ٦) مصباح مكتب بينوّر الدرس ---------- */
  function lamp3d() {
    var w = el("div", "td3 td3-lamp");
    w.innerHTML =
      '<div class="td3-lampHead"><span class="td3-bulb"></span></div>' +
      '<div class="td3-lampArm"></div>' +
      '<div class="td3-lampBase"></div>' +
      '<div class="td3-glow"></div>';
    return w;
  }

  /* ---------- التركيب ---------- */
  /* الكيبورد مكشوف كمان عشان صفحة محرر الأكواد تعمل نسخة ليها، واللي في صفحة الأقسام يفضل مكانه */
  window.td3Keyboard = keyboard3d;
  function strip(cls, items) {
    var s = el("div", "td3-strip " + cls);
    items.forEach(function (n) { s.appendChild(n); });
    return s;
  }

  function mount() {
    var home = document.getElementById("page-home");
    if (home && !home.querySelector(".td3-strip")) {
      var s = strip("on-home", [editor3d(), cube3d(), vio3d(false)]);
      var anchor = home.querySelector(".sectionhead");
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(s, anchor);
      else home.appendChild(s);
    }
    var langs = document.getElementById("page-langs");
    if (langs && !langs.querySelector(".td3-strip")) {
      var s2 = strip("on-langs", [keyboard3d(), blocks3d()]);
      var body = langs.querySelector(".qp-body") || langs;
      var cards = langs.querySelector("#qCards");
      if (cards && cards.parentNode) cards.parentNode.insertBefore(s2, cards.nextSibling);
      else body.appendChild(s2);
    }
    var lv = document.getElementById("page-lesson-view");
    if (lv && !lv.querySelector(".td3-lamp")) {
      lv.appendChild(lamp3d());
      var v = vio3d(true);
      v.classList.add("td3-lessonVio");
      lv.appendChild(v);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
  window.addEventListener("load", mount);
  document.addEventListener("visibilitychange", function () {
    document.documentElement.classList.toggle("td3-hidden", document.hidden);
  });
})();
