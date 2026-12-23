(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "House lights" : "Lights down"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("library-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["li", "#libraries"], ["re", "#records"], ["th", "#themes"], ["sa", "#sampled"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* the library sleeve: six original cues; tap one to hear it, "Loop the break" drops everything but the drums */
  var lp = $("lp");
  if (lp) {
    var cbtn = [].slice.call(lp.querySelectorAll(".lp-c")), brk = $("lp-break"), stp = $("lp-stop"), fine = $("lp-fine"), now = $("lp-now");
    var CUES = [
      {n: "A1", t: "Steel Town", bpm: 100, root: 55, k: "x..x..x.x..x..x.", s: "....x.......x...", h: "x.xxx.xxx.xxx.xx",
       b: "0 . 0 . 0 . 3 . 5 . 5 . 3 . 0 . 0 . 0 . 7 . 5 . 3 . . . 3 . 2 .", l: "12 . . . . . . . 10 . . . . . . . 12 . . . . . . . 15 . . . 14 . . .", lt: "square", lv: .05},
      {n: "A2", t: "Tea at Four", bpm: 88, root: 65.41, k: "x.......x.......", s: "................", h: "..x...x...x...x.",
       b: "0 . . . 7 . . . 5 . . . 7 . . . 0 . . . 7 . . . 9 . . . 7 . . .", l: "24 . 26 . 28 . 31 . 28 . 26 . 24 . . . 28 . 26 . 24 . 21 . 19 . 21 . 24 . . .", lt: "triangle", lv: .12},
      {n: "A3", t: "Night Desk", bpm: 76, root: 55, k: "x.........x.....", s: "........x.......", h: "x...x...x...x...",
       b: "0 . . . . . . . 1 . . . . . . . 0 . . . . . . . -2 . . . . . . .", l: "15 . . . 14 . . . 12 . . . 11 . . . 15 . . . 17 . . . 18 . . . . . . .", lt: "sine", lv: .14},
      {n: "B1", t: "Go Kart", bpm: 132, root: 61.74, k: "x...x...x...x...", s: "....x.......x.x.", h: "xxxxxxxxxxxxxxxx",
       b: "0 0 12 0 0 12 0 12 5 5 17 5 7 7 19 7 0 0 12 0 0 12 0 12 5 5 17 5 7 . 7 .", l: "12 . 16 . 19 . 24 . 19 . 16 . 19 . . . 17 . 21 . 24 . 29 . 24 . 21 . 19 . . .", lt: "square", lv: .045},
      {n: "B2", t: "Glass Atrium", bpm: 96, root: 58.27, k: "x.....x...x.....", s: "....x.......x...", h: ".x.x.x.x.x.x.x.x",
       b: "0 . . 0 . . 7 . 5 . . 5 . . 3 . 0 . . 0 . . 7 . 8 . . 8 . . 7 .", l: "12 19 24 19 12 19 24 19 10 17 22 17 10 17 22 17 12 19 24 19 12 19 24 19 8 15 20 15 7 14 19 14", lt: "sine", lv: .09},
      {n: "B3", t: "Breaker", bpm: 94, root: 55, k: "x.x.......xx....", s: "....x..x.x..x..x", h: "x.x.x.x.x.x.x.x.",
       b: "0 . . 0 . . 10 . 0 . . . 7 . 10 . 0 . . 0 . . 10 . 12 . . 10 . 7 5 .", l: ". . . . . . . . . . . . . . . . . . . . . . . . . . . . 15 . 12 .", lt: "square", lv: .045}
    ];
    CUES.forEach(function (q) { q.B = q.b.split(" "); q.L = q.l.split(" "); });
    var ac = null, out = null, bus = null, noise = null, cur = -1, step = 0, next = 0, timer = null, breakOnly = false;
    function ctx() {
      if (ac) return;
      ac = new (window.AudioContext || window.webkitAudioContext)();
      out = ac.createGain(); out.gain.value = .55; out.connect(ac.destination);
      noise = ac.createBuffer(1, ac.sampleRate * .4, ac.sampleRate);
      var d = noise.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    function env(node, t, v, dur) { var g = ac.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); node.connect(g); g.connect(bus); return g; }
    function kick(t) { var o = ac.createOscillator(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + .14); env(o, t, .9, .32); o.start(t); o.stop(t + .35); }
    function hit(t, f, v, d) { var n = ac.createBufferSource(); n.buffer = noise; var h = ac.createBiquadFilter(); h.type = "highpass"; h.frequency.value = f; n.connect(h); env(h, t, v, d); n.start(t); n.stop(t + d + .02); }
    function snare(t) { hit(t, 1400, .45, .16); var o = ac.createOscillator(); o.type = "triangle"; o.frequency.value = 190; env(o, t, .25, .1); o.start(t); o.stop(t + .12); }
    function tone(t, f, type, v, d) { var o = ac.createOscillator(); o.type = type; o.frequency.value = f; var g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g); g.connect(bus); o.start(t); o.stop(t + d + .03); }
    function play(q, t, i) {
      var j = i % 16;
      if (q.k[j] === "x") kick(t);
      if (q.s[j] === "x") snare(t);
      if (q.h[j] === "x") hit(t, 7500, .12, .045);
      if (breakOnly) return;
      var sd = 60 / q.bpm / 4, b = q.B[i % q.B.length], l = q.L[i % q.L.length];
      if (b && b !== ".") tone(t, q.root * Math.pow(2, +b / 12), "triangle", .32, sd * 1.7);
      if (l && l !== ".") tone(t, q.root * 2 * Math.pow(2, +l / 12), q.lt, q.lv, sd * (q.lt === "square" ? 1.3 : 2.6));
    }
    function sched() {
      if (cur < 0 || !bus) return;
      var q = CUES[cur], sd = 60 / q.bpm / 4;
      if (next < ac.currentTime + .03) next = ac.currentTime + .05;
      while (next < ac.currentTime + .14) { play(q, next, step); step = (step + 1) % 32; next += sd; }
      timer = setTimeout(sched, 25);
    }
    function label() {
      if (cur < 0) { fine.textContent = "Original cues. Tap one to listen."; now.textContent = "LIB 028"; return; }
      var q = CUES[cur];
      now.textContent = q.n;
      fine.textContent = breakOnly ? "The break: drums only, two bars on loop." : "Now playing " + q.n + " " + q.t + " - " + q.bpm + " BPM";
    }
    function stop() {
      clearTimeout(timer); timer = null;
      if (bus) { var old = bus; try { old.gain.setTargetAtTime(0, ac.currentTime, .03); } catch (e) {} setTimeout(function () { try { old.disconnect(); } catch (e) {} }, 200); }
      bus = null; cur = -1; lp.classList.remove("on");
      cbtn.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      label();
    }
    function start(k) {
      try { ctx(); if (ac.state === "suspended") ac.resume(); } catch (e) { return; }
      clearTimeout(timer);
      if (bus) { var old = bus; old.gain.setTargetAtTime(0, ac.currentTime, .02); setTimeout(function () { try { old.disconnect(); } catch (e) {} }, 150); }
      bus = ac.createGain(); bus.connect(out);
      cur = k; step = 0; next = 0; lp.classList.add("on");
      cbtn.forEach(function (b, n) { b.setAttribute("aria-pressed", n === k ? "true" : "false"); });
      label(); sched();
    }
    cbtn.forEach(function (b, n) { b.addEventListener("click", function () { if (cur === n) stop(); else start(n); }); });
    brk.addEventListener("click", function () {
      breakOnly = !breakOnly; brk.setAttribute("aria-pressed", breakOnly ? "true" : "false");
      if (cur < 0) start(5); else { step = step - (step % 16); label(); }
    });
    stp.addEventListener("click", stop);
    document.addEventListener("visibilitychange", function () { if (document.hidden && cur >= 0) stop(); });
  }
  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
