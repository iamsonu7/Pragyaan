/* Pragyan 2026 · Sponsorship Board · layout and behaviour.
   Content: js/content.js. Drawings: js/art.js. */
(function () {
  "use strict";

  var C = window.CONTENT, ART = window.ART;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------------------------------------------------------
     MAP LAYOUT (logical units; the map is scaled to the card width)
     --------------------------------------------------------------- */
  var W = 1576, H = 1000;
  var BW = 168, BH = 124;
  var ROW = { A: 200, B: 440, C: 680 };
  var X = { s1: 32, s2: 244, pro: 492, out: 704, s5: 952, s6: 1164, s7: 1376 };
  var WARM_Y = 860;
  var ROAD_VAR = { A: "var(--road-a)", B: "var(--road-b)", C: "var(--road-c)", N: "var(--neutral)" };

  var LAYOUT = [
    { id: "s1", x: X.s1, y: ROW.B - BH / 2, order: 0 },
    { id: "s2", x: X.s2, y: ROW.B - BH / 2, order: 2 },
    { id: "A-pro", x: X.pro, y: ROW.A - BH / 2, road: "A", order: 4 },
    { id: "B-pro", x: X.pro, y: ROW.B - BH / 2, road: "B", order: 4 },
    { id: "C-pro", x: X.pro, y: ROW.C - BH / 2, road: "C", order: 4 },
    { id: "A-out", x: X.out, y: ROW.A - BH / 2, road: "A", order: 6 },
    { id: "B-out", x: X.out, y: ROW.B - BH / 2, road: "B", order: 6 },
    { id: "C-out", x: X.out, y: ROW.C - BH / 2, road: "C", order: 6 },
    { id: "s5", x: X.s5, y: ROW.B - BH / 2, order: 8 },
    { id: "s6", x: X.s6, y: ROW.B - BH / 2, order: 10 },
    { id: "s7", x: X.s7, y: ROW.B - BH / 2, order: 12 },
    { id: "side", x: X.s2, y: ROW.C - BH / 2, minor: true, order: 9 },
    { id: "warm", x: X.pro, y: WARM_Y, w: X.out + BW - X.pro, h: 96, minor: true, order: 9 }
  ];
  var ORDER = ["s1", "s2", "A-pro", "A-out", "B-pro", "B-out", "C-pro", "C-out", "warm", "s5", "s6", "s7", "side"];
  function L(id) { return LAYOUT.filter(function (l) { return l.id === id; })[0]; }
  function accentOf(id) { var l = L(id); return l && l.road ? ROAD_VAR[l.road] : ROAD_VAR.N; }

  function roadPaths() {
    var r = X.s2 + BW, l = X.pro, mid = (r + l) / 2;
    var r2 = X.out + BW, l2 = X.s5, mid2 = (r2 + l2) / 2;
    var cx1 = X.s1 + BW / 2, cx7 = X.s7 + BW / 2, topY = ROW.B - BH / 2;
    var top = 48, rad = 22;
    var p = [
      { d: "M" + (X.s1 + BW) + " " + ROW.B + " H" + X.s2, cls: "shared", order: 1 },
      { d: "M" + (X.s5 + BW) + " " + ROW.B + " H" + X.s6, cls: "shared", order: 9 },
      { d: "M" + (X.s6 + BW) + " " + ROW.B + " H" + X.s7, cls: "shared", order: 11 },
      { d: "M" + cx7 + " " + topY + " V" + (top + rad) + " Q" + cx7 + " " + top + " " + (cx7 - rad) + " " + top +
           " H" + (cx1 + rad) + " Q" + cx1 + " " + top + " " + cx1 + " " + (top + rad) + " V" + topY,
        cls: "return", order: 13 },
      { d: "M" + (X.s2 + BW / 2) + " " + (ROW.B + BH / 2) + " V" + (ROW.C - BH / 2), cls: "link", order: 9 },
      { d: "M" + (X.pro + BW / 2) + " " + (ROW.C + BH / 2) + " V" + WARM_Y, cls: "link", order: 9 }
    ];
    ["A", "B", "C"].forEach(function (k) {
      var y = ROW[k];
      p.push({ d: "M" + r + " " + ROW.B + " C" + mid + " " + ROW.B + " " + mid + " " + y + " " + l + " " + y, road: k, order: 3 });
      p.push({ d: "M" + (X.pro + BW) + " " + y + " H" + X.out, road: k, order: 5 });
      p.push({ d: "M" + r2 + " " + y + " C" + mid2 + " " + y + " " + mid2 + " " + ROW.B + " " + l2 + " " + ROW.B, road: k, order: 7 });
    });
    return p;
  }

  /* ---------------------------------------------------------------
     HELPERS
     --------------------------------------------------------------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmt(s) {
    var h = esc(s);
    h = h.replace(/`([^`]+)`/g, "<code>$1</code>");
    h = h.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, label, href) {
      var ph = href.charAt(0) === "#";
      return '<a href="' + href + '"' + (ph ? ' class="ph" data-ph title="Placeholder link, not set yet"' : ' class="ext" target="_blank" rel="noopener"') + ">" + label + "</a>";
    });
    h = h.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    h = h.replace(/(^|[^*\w])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
    h = h.replace(/\[VERIFY([^\]]*)\]/g, function (_, rest) { return '<span class="tag verify">verify' + rest.toLowerCase() + "</span>"; });
    h = h.replace(/TO-DO/g, '<span class="tag todo">To-do</span>');
    return h;
  }
  function plain(s) { return String(s).replace(/\*\*|`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"); }
  function itemText(it) { return typeof it === "string" ? it : it.t; }
  function listHTML(items) {
    if (!items || !items.length) return "";
    return '<ul class="list">' + items.map(function (it) {
      return "<li>" + fmt(itemText(it)) + (it.sub ? listHTML(it.sub) : "") + "</li>";
    }).join("") + "</ul>";
  }
  function tableHTML(t) {
    return '<div class="t-wrap"><table class="t"><thead><tr>' + t.head.map(function (h) { return "<th>" + fmt(h) + "</th>"; }).join("") +
      "</tr></thead><tbody>" + t.rows.map(function (r) {
        return "<tr>" + r.map(function (c) { return "<td>" + fmt(c) + "</td>"; }).join("") + "</tr>";
      }).join("") + "</tbody></table></div>";
  }
  var secSeq = 0;
  function sectionsHTML(sections, openFirst) {
    return sections.map(function (s, i) {
      var open = s.open || (openFirst && i === 0);
      var id = "sec-" + (++secSeq);
      return '<div class="sec' + (open ? " open" : "") + '">' +
        '<button class="sec-head" aria-expanded="' + open + '" aria-controls="' + id + '">' +
          '<span class="sec-name">' + fmt(s.title) + "</span>" +
          (s.todo ? '<span class="tag todo">To-do</span>' : "") +
          '<span class="chev" aria-hidden="true">' + ART.icons.expand + "</span>" +
        "</button>" +
        '<div class="sec-body" id="' + id + '"><div><div class="sec-content">' +
          (s.note ? '<p class="note">' + fmt(s.note) + "</p>" : "") +
          (s.table ? tableHTML(s.table) : "") +
          listHTML(s.items) +
        "</div></div></div></div>";
    }).join("");
  }
  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0; }
    return (h >>> 0).toString(36);
  }
  function dur(ms) { return reduceMotion.matches ? 1 : ms; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------------------------------------------------------------
     TASKS (the To-do panel) and progress per stage
     --------------------------------------------------------------- */
  var todoPanel = C.panels.filter(function (x) { return x.type === "todo"; })[0];
  var TASKS = [];
  (todoPanel ? todoPanel.groups : []).forEach(function (g) {
    if (g.parked) return;
    g.items.forEach(function (it) {
      var t = itemText(it);
      TASKS.push({ item: it, text: t, key: "pragyan.todo." + hashStr(t), stage: it.stage || [], highlight: !!g.highlight });
    });
  });
  function isDone(t) { return store.get(t.key) === "1"; }
  function tasksFor(id) { return TASKS.filter(function (t) { return t.stage.indexOf(id) !== -1; }); }
  function progress(id) {
    var ts = id ? tasksFor(id) : TASKS;
    return { done: ts.filter(isDone).length, total: ts.length };
  }
  function openCount() { return TASKS.filter(function (t) { return !isDone(t); }).length; }

  function ringSVG(p, size, stroke) {
    size = size || 36; stroke = stroke || 3.2;
    var r = (size - stroke) / 2 - 0.5, c = 2 * Math.PI * r;
    var frac = p.total ? p.done / p.total : 0;
    var label = p.total ? p.done + "/" + p.total : "–";
    return '<svg class="ring' + (p.total && p.done === p.total ? " full" : "") + (p.total ? "" : " empty") + '" viewBox="0 0 ' + size + " " + size + '" width="' + size + '" height="' + size + '">' +
      '<circle class="ring-bg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke + '"/>' +
      '<circle class="ring-fg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke + '"' +
        ' stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + (c * (1 - frac)).toFixed(2) + '"' +
        ' transform="rotate(-90 ' + size / 2 + " " + size / 2 + ')"/>' +
      '<text x="50%" y="50%" dominant-baseline="central" text-anchor="middle">' + label + "</text></svg>";
  }

  function taskChecks(tasks) {
    return tasks.map(function (t) {
      return '<label class="check"><input type="checkbox" data-key="' + t.key + '"' + (isDone(t) ? " checked" : "") + ">" +
        '<span class="check-text">' + fmt(t.text) + (t.item.sub ? listHTML(t.item.sub) : "") + "</span></label>";
    }).join("");
  }

  /* ---------------------------------------------------------------
     SHELL
     --------------------------------------------------------------- */
  var main = $("main"), mainScroll = $("mainScroll"), mapScroll = $("mapScroll"), viewport = $("mapViewport"), map = $("map");
  var detail = $("detail"), detailInner = $("detailInner");
  var panel = $("panel"), panelInner = $("panelInner");
  var festDate = new Date(C.meta.festDate);

  $("brandTitle").textContent = C.meta.title;
  $("brandSub").textContent = C.meta.version;
  $("goal").textContent = C.meta.goal;
  $("ownerMark").textContent = C.meta.owner.label;
  $("ownerMark").href = C.meta.owner.href;
  $("heroArt").innerHTML = ART.skyline;
  $("heroKicker").textContent = C.meta.title + " · " + C.meta.board;
  (function () {
    var h = new Date().getHours();
    var part = h < 5 ? "Working late" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
    $("heroTitle").textContent = part + ", " + (C.meta.leader || "boss") + ".";
  })();
  $("heroSub").textContent = C.meta.goal;
  $("heroNote").innerHTML = fmt("Countdown to " + C.meta.festDateNote);
  $("mapHint").textContent = "Click a stage and " + C.guide.name + " opens it. Click anywhere else and he walks over.";

  $("legend").innerHTML = ["A", "B", "C"].map(function (k) {
    return '<span style="--c:' + ROAD_VAR[k] + '"><i></i>' + esc(C.roads[k].name) + "</span>";
  }).join("") + '<span style="--c:var(--neutral)"><i></i>Shared</span>';

  /* Countdown */
  var cd = $("countdown");
  cd.innerHTML = ["days", "hours", "min", "sec"].map(function (u) {
    return '<div class="cd-cell"><span class="cd-num" data-u="' + u + '">00</span><span class="cd-lab">' + u + "</span></div>";
  }).join("");
  var cdNums = {};
  cd.querySelectorAll(".cd-num").forEach(function (n) { cdNums[n.dataset.u] = n; });
  function daysLeft() { return Math.max(0, Math.ceil((festDate - Date.now()) / 864e5)); }
  function tick() {
    var ms = Math.max(0, festDate - Date.now());
    var v = { days: Math.floor(ms / 864e5), hours: Math.floor(ms / 36e5) % 24, min: Math.floor(ms / 6e4) % 60, sec: Math.floor(ms / 1e3) % 60 };
    Object.keys(v).forEach(function (u) {
      var s = u === "days" ? String(v[u]) : String(v[u]).padStart(2, "0");
      if (cdNums[u].textContent !== s) {
        cdNums[u].textContent = s;
        if (!reduceMotion.matches) { cdNums[u].classList.remove("flip"); void cdNums[u].offsetWidth; cdNums[u].classList.add("flip"); }
      }
    });
  }
  tick();
  setInterval(tick, 1000);

  /* Tiles: overall progress, next up, the numbers */
  function renderTiles() {
    var p = progress();
    var next = TASKS.filter(function (t) { return !isDone(t); })[0];
    var pct = p.total ? Math.round(p.done / p.total * 100) : 0;
    $("tiles").innerHTML =
      '<div class="tile tile-progress">' +
        '<div class="tile-ring">' + ringSVG(p, 64, 6) + "</div>" +
        '<div><div class="tile-label">Overall progress</div><div class="tile-big">' + pct + '%</div>' +
        '<div class="tile-sub">' + p.done + " of " + p.total + " tasks done</div></div></div>" +
      '<button class="tile tile-next" data-open-panel="todo">' +
        '<div class="tile-label">' + ART.icons.spark + " Next up</div>" +
        '<div class="tile-next-text">' + (next ? fmt(plain(next.text).replace(/ Ask them, in short:$/, "")) : "Everything is ticked. Count the rupees.") + "</div>" +
        '<div class="tile-sub">Open To-do →</div></button>' +
      '<div class="tile tile-stats">' + C.meta.stats.map(function (s, i) {
        return '<div class="stat" style="--i:' + i + '"><div class="stat-num">' + esc(s.value) + '</div><div class="stat-lab">' + esc(s.label) + "</div></div>";
      }).join("") + "</div>";
  }
  renderTiles();

  /* Sidebar */
  var tools = $("tools");
  tools.innerHTML = C.panels.map(function (p) {
    return '<button class="tool" data-panel="' + p.id + '" aria-pressed="false">' +
      '<span class="tool-ic">' + (ART.icons[ART.panelIcon[p.id]] || ART.icons.spark) + "</span>" +
      '<span class="tool-name">' + esc(p.label) + "</span>" +
      (p.type === "todo" ? '<span class="count" data-todo-count></span>' : "") + "</button>";
  }).join("");

  /* ---------------------------------------------------------------
     MAP
     --------------------------------------------------------------- */
  map.style.width = W + "px";
  map.style.height = H + "px";
  var svg = $("roads");
  svg.setAttribute("viewBox", "0 0 " + W + " " + H);
  svg.setAttribute("width", W);
  svg.setAttribute("height", H);

  var svgHTML = roadPaths().map(function (p) {
    var c = p.road ? ROAD_VAR[p.road] : ROAD_VAR.N;
    var d = '<path class="road ' + (p.cls || "") + '" d="' + p.d + '" style="--c:' + c + '" data-order="' + p.order + '"/>';
    if (p.road) d += '<path class="road-flow" d="' + p.d + '" style="--c:' + c + '"/>';
    return d;
  }).join("");
  ["A", "B", "C"].forEach(function (k) {
    svgHTML += '<text class="road-name" x="' + X.pro + '" y="' + (ROW[k] - BH / 2 - 14) + '" style="fill:rgb(' + ROAD_VAR[k] + ')">' +
      k + " · " + esc(C.roads[k].name) + "</text>";
  });
  svgHTML += '<text class="road-label" x="' + (W / 2) + '" y="36" text-anchor="middle">return road · this year\u2019s data feeds next year\u2019s Stage 1</text>';
  svg.innerHTML = svgHTML;

  var nodesEl = $("nodes");
  function nodeHTML(Lo) {
    var n = C.nodes[Lo.id];
    var c = Lo.road ? ROAD_VAR[Lo.road] : ROAD_VAR.N;
    return '<button class="node' + (Lo.minor ? " minor" : "") + '" data-id="' + Lo.id + '" data-order="' + Lo.order + '"' +
      ' style="--c:' + c + ";left:" + Lo.x + "px;top:" + Lo.y + "px;width:" + (Lo.w || BW) + "px;height:" + (Lo.h || BH) + 'px"' +
      ' aria-label="' + esc(n.kicker + ": " + n.title + ". " + (n.tagline || "")) + '">' +
      '<span class="node-top"><span class="node-ic">' + ART.icons[ART.nodeIcon[Lo.id]] + "</span>" +
      '<span class="node-kicker">' + esc(n.kicker.replace(/^Road [A-Z] · /, "")) + "</span></span>" +
      '<span class="node-ring" data-ring="' + Lo.id + '">' + ringSVG(progress(Lo.id), 34, 3) + "</span>" +
      '<span class="node-title">' + esc(n.title) + "</span>" +
      '<span class="node-tag">' + esc(n.tagline || "") + "</span>" +
      "</button>";
  }
  nodesEl.innerHTML = LAYOUT.map(nodeHTML).join("");

  function refreshProgress() {
    nodesEl.querySelectorAll("[data-ring]").forEach(function (el) { el.innerHTML = ringSVG(progress(el.dataset.ring), 34, 3); });
    var dr = detail.querySelector("[data-detail-ring]");
    if (dr) dr.innerHTML = ringSVG(progress(dr.dataset.detailRing), 52, 5);
    renderTiles();
    var el = tools.querySelector("[data-todo-count]");
    var left = openCount();
    if (el) el.textContent = left ? String(left) : "";
  }
  refreshProgress();

  /* Fit the map to the card width */
  var scale = 1;
  function fit() {
    var aw = mapScroll.clientWidth - 24;
    var min = window.innerWidth < 760 ? 0.62 : 0.5;
    scale = Math.max(min, Math.min(1.1, aw / W));
    map.style.transform = "scale(" + scale + ")";
    viewport.style.width = Math.round(W * scale) + "px";
    viewport.style.height = Math.round(H * scale) + "px";
    if (guide) guide.place();
  }

  /* Road draw-in on first load */
  function drawIn() {
    var step = 75;
    var nodes = nodesEl.querySelectorAll(".node");
    var paths = svg.querySelectorAll(".road");
    if (reduceMotion.matches) return;
    map.classList.add("is-loading");
    paths.forEach(function (p) {
      if (p.classList.contains("return") || p.classList.contains("link")) {
        p.style.opacity = "0";
      } else {
        var len = p.getTotalLength();
        p.style.strokeDasharray = len + " " + len;
        p.style.strokeDashoffset = len;
      }
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        paths.forEach(function (p) {
          var delay = +p.dataset.order * step;
          if (p.style.opacity === "0") {
            p.style.transition = "opacity 700ms var(--ease) " + delay + "ms";
            p.style.opacity = "";
          } else {
            p.style.transition = "stroke-dashoffset 620ms cubic-bezier(.5,0,.2,1) " + delay + "ms";
            p.style.strokeDashoffset = "0";
          }
        });
        nodes.forEach(function (n) {
          setTimeout(function () { n.classList.add("is-shown"); }, +n.dataset.order * step);
        });
        setTimeout(function () { map.classList.remove("is-loading"); map.classList.add("is-live"); }, 14 * step + 800);
        setTimeout(function () {
          paths.forEach(function (p) { p.style.strokeDasharray = ""; p.style.strokeDashoffset = ""; p.style.transition = ""; });
          nodes.forEach(function (n) { n.classList.remove("is-shown"); });
        }, 14 * step + 900);
      });
    });
  }

  /* ---------------------------------------------------------------
     THE GUIDE (mascot)
     --------------------------------------------------------------- */
  var G = C.guide;
  function fill(s) { return String(s).replace(/\{days\}/g, daysLeft()).replace(/\{left\}/g, openCount()); }

  function makeBubble(el) {
    var nameEl = el.querySelector(".b-name"), textEl = el.querySelector(".b-text");
    nameEl.textContent = G.name + " · " + G.role;
    var typer = null, hider = null;
    return {
      say: function (text, after) {
        clearInterval(typer); clearTimeout(hider);
        el.hidden = false;
        el.classList.remove("in"); void el.offsetWidth; el.classList.add("in");
        text = fill(text);
        if (reduceMotion.matches) { textEl.textContent = text; }
        else {
          var i = 0;
          textEl.textContent = "";
          typer = setInterval(function () {
            i += 2;
            textEl.textContent = text.slice(0, i);
            if (i >= text.length) clearInterval(typer);
          }, 22);
        }
        hider = setTimeout(function () { el.classList.remove("in"); setTimeout(function () { el.hidden = true; }, 220); }, Math.max(4200, text.length * 70));
        if (after) after(el);
      },
      hide: function () { clearInterval(typer); clearTimeout(hider); el.hidden = true; }
    };
  }

  var guide = null;
  var guideOn = store.get("pragyan.guide") !== "0";

  function Guide() {
    var el = document.createElement("div");
    el.className = "guide";
    el.innerHTML = '<div class="bubble" hidden><div class="b-name"></div><div class="b-text"></div></div>' +
      '<button class="guide-body" aria-label="' + esc(G.name) + ', ask for a tip">' + ART.mascot + "</button>";
    viewport.appendChild(el);
    var bubbleEl = el.querySelector(".bubble");
    var bubble = makeBubble(bubbleEl);
    var self = this;
    var pos = { x: X.s1 + 60, y: ROW.C + 150 };
    var moving = null;
    this.el = el;
    this.busy = false;
    this.lastSay = 0;
    this.tourIndex = 0;

    function flipBubble() {
      var vr = mapScroll.getBoundingClientRect();
      var gx = pos.x * scale;
      bubbleEl.classList.toggle("left", gx - mapScroll.scrollLeft > vr.width - 290);
    }

    this.place = function () {
      el.style.transform = "translate(" + (pos.x * scale - 26).toFixed(1) + "px," + (pos.y * scale - 74).toFixed(1) + "px)";
    };
    this.pos = function () { return { x: pos.x, y: pos.y }; };

    this.say = function (text) {
      self.lastSay = Date.now();
      flipBubble();
      bubble.say(text);
      el.classList.add("talking");
      clearTimeout(self._tk);
      self._tk = setTimeout(function () { el.classList.remove("talking"); }, Math.min(2600, text.length * 40));
    };
    this.hush = function () { bubble.hide(); };

    this.goTo = function (x, y, run) {
      if (moving) cancelAnimationFrame(moving.raf);
      x = Math.max(20, Math.min(W - 20, x));
      y = Math.max(90, Math.min(H - 4, y));
      return new Promise(function (resolve) {
        var dx = x - pos.x, dy = y - pos.y, dist = Math.hypot(dx, dy);
        if (dist < 2 || reduceMotion.matches) { pos.x = x; pos.y = y; self.place(); resolve(); return; }
        var speed = (run ? 1500 : 240) / Math.max(scale, 0.5); // logical units per second
        var t = dist / speed;
        if (run) t = Math.min(t, 0.75);
        var sx = pos.x, sy = pos.y, start = performance.now();
        el.classList.toggle("facing-left", dx < 0);
        el.classList.add(run ? "running" : "walking");
        moving = { raf: 0 };
        function step(now) {
          var k = Math.min(1, (now - start) / (t * 1000));
          var e = run ? 1 - Math.pow(1 - k, 2) : k;
          pos.x = sx + dx * e; pos.y = sy + dy * e;
          self.place();
          if (k < 1) { moving.raf = requestAnimationFrame(step); }
          else { moving = null; el.classList.remove("walking", "running"); resolve(); }
        }
        moving.raf = requestAnimationFrame(step);
      });
    };
    this.moving = function () { return !!moving; };

    this.tap = function (btn) {
      if (reduceMotion.matches) return Promise.resolve();
      el.classList.add("tapping");
      return wait(170).then(function () {
        btn.classList.add("tapped");
        return wait(170);
      }).then(function () {
        el.classList.remove("tapping");
        setTimeout(function () { btn.classList.remove("tapped"); }, 300);
      });
    };
    this.hop = function () {
      el.classList.remove("hop"); void el.offsetWidth; el.classList.add("hop");
    };

    el.querySelector(".guide-body").addEventListener("click", function (e) {
      e.stopPropagation();
      touch();
      self.hop();
      self.say(pick(G.tips));
    });
    this.place();
  }

  function standFor(id) {
    var l = L(id);
    if (id === "warm") return { x: l.x - 40, y: l.y + l.h };
    var h = l.h || BH;
    return { x: l.x + 34, y: l.y + h + 80 / Math.max(scale, 0.5) };
  }

  /* Dock: the guide's spot while a stage or a tool is open */
  var dock = $("dock"), dockFace = $("dockFace");
  dockFace.innerHTML = ART.mascot;
  var dockBubble = makeBubble($("dockBubble"));
  function sayDock(text) { dockBubble.say(text); }
  dockFace.addEventListener("click", function () { sayDock(pick(G.tips)); });

  function showDock(on) {
    if (!guideOn) { dock.hidden = true; return; }
    dock.hidden = !on;
    if (guide) guide.el.style.visibility = on ? "hidden" : "";
    if (!on) dockBubble.hide();
  }

  var lastTouch = Date.now();
  function touch() { lastTouch = Date.now(); }

  /* Idle tour: when you leave him alone, he walks the pipeline and briefs each stage */
  function tour() {
    if (!guide || !guideOn || seq || current || currentPanel || guide.moving()) return;
    if (Date.now() - lastTouch < 15000 || Date.now() - guide.lastSay < 9000) return;
    var id = ORDER[guide.tourIndex % ORDER.length];
    guide.tourIndex++;
    var st = standFor(id);
    guide.goTo(st.x, st.y, false).then(function () {
      if (current || currentPanel || seq) return;
      var b = nodesEl.querySelector('[data-id="' + id + '"]');
      if (b) { b.classList.add("briefing"); setTimeout(function () { b.classList.remove("briefing"); }, 3200); }
      guide.say(G.nodes[id] || "");
    });
  }
  setInterval(tour, 1000);

  /* Turning him on and off */
  var gToggle = $("guideToggle");
  $("guideToggleName").textContent = G.name;
  gToggle.querySelector(".gt-face").innerHTML = ART.mascot;
  function applyGuide() {
    gToggle.setAttribute("aria-pressed", guideOn ? "true" : "false");
    $("guideToggleState").textContent = guideOn ? "Guide on" : "Guide off";
    if (guide) guide.el.hidden = !guideOn;
    if (!guideOn) { dock.hidden = true; if (guide) guide.hush(); }
    else if (current || currentPanel) showDock(true);
  }
  gToggle.addEventListener("click", function () {
    guideOn = !guideOn;
    store.set("pragyan.guide", guideOn ? null : "0");
    applyGuide();
    if (guideOn && guide && !current && !currentPanel) { guide.hop(); guide.say("Back on duty, boss."); }
  });

  /* ---------------------------------------------------------------
     DETAIL: zoom a stage to fill the screen
     --------------------------------------------------------------- */
  var current = null, busy = false, seq = false;

  function renderDetail(id) {
    var n = C.nodes[id];
    var road = (L(id) || {}).road;
    detail.style.setProperty("--accent", accentOf(id));
    var ts = tasksFor(id);
    var html = '<div class="v-head">' +
      '<div class="v-ic">' + ART.icons[ART.nodeIcon[id]] + "</div>" +
      '<div class="v-head-text">' +
        '<div class="v-kicker">' + esc(n.kicker) + (road ? " · " + esc(C.roads[road].name) : "") + "</div>" +
        '<h1 class="v-title" id="detailTitle">' + esc(n.title) + "</h1>" +
        '<div class="v-tag">' + esc(n.tagline || "") + "</div></div>" +
      '<div class="v-ring" data-detail-ring="' + id + '">' + ringSVG(progress(id), 52, 5) + "</div>" +
      "</div>" +
      '<div class="v-actions">' +
        '<button class="btn" data-close>' + ART.icons.back + "Map<kbd>Esc</kbd></button>" +
        '<button class="btn" data-expand>' + ART.icons.expand + "Expand all</button>" +
        '<button class="btn primary" data-pdf="stage" data-arg="' + id + '">' + ART.icons.pdf + "Download PDF</button>" +
      "</div>";
    if (ts.length) {
      html += '<div class="task-card"><div class="task-card-head">' + ART.icons.todo + " Tasks for this stage</div>" + taskChecks(ts) + "</div>";
    }
    html += '<div class="secs">' + sectionsHTML(n.sections, true) + "</div>";
    if (n.includeOutreachCommon) {
      html += '<div class="group-title">' + esc(C.outreachCommon.title) + '</div><div class="secs">' + sectionsHTML(C.outreachCommon.sections, false) + "</div>";
    }
    detailInner.innerHTML = html;
    detail.scrollTop = 0;
  }

  function relRect(el) {
    var m = main.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { left: r.left - m.left, top: r.top - m.top, width: r.width, height: r.height };
  }

  function makeFrame(accent) {
    var f = document.createElement("div");
    f.className = "zoom-frame";
    f.style.setProperty("--accent", accent);
    main.appendChild(f);
    return f;
  }

  function openNode(id) {
    if (busy || current) return;
    closePanel(true);
    var btn = nodesEl.querySelector('[data-id="' + id + '"]');
    if (!btn) return;
    busy = true;
    current = id;
    var from = relRect(btn);
    var full = { left: 0, top: 0, width: main.clientWidth, height: main.clientHeight };

    var sr = mainScroll.getBoundingClientRect(), br = btn.getBoundingClientRect();
    mainScroll.style.transformOrigin = (br.left - sr.left + br.width / 2) + "px " + (br.top - sr.top + mainScroll.scrollTop + br.height / 2) + "px";
    mainScroll.style.transitionDuration = dur(520) + "ms";
    mainScroll.style.transform = "scale(1.06)";
    mainScroll.style.opacity = "0";

    renderDetail(id);
    var frame = makeFrame(accentOf(id));
    var anim = frame.animate([
      { left: from.left + "px", top: from.top + "px", width: from.width + "px", height: from.height + "px", borderRadius: "16px" },
      { left: full.left + "px", top: full.top + "px", width: full.width + "px", height: full.height + "px", borderRadius: "0px" }
    ], { duration: dur(520), easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" });

    anim.onfinish = function () {
      detail.hidden = false;
      mainScroll.setAttribute("aria-hidden", "true");
      showDock(true);
      requestAnimationFrame(function () {
        detail.classList.add("is-in");
        frame.remove();
        var c = detail.querySelector("[data-close]");
        if (c) c.focus({ preventScroll: true });
        busy = false;
        if (guideOn) setTimeout(function () { sayDock(G.nodes[id] || ""); }, dur(300));
      });
    };
  }

  function closeNode() {
    if (busy || !current) return;
    busy = true;
    var id = current;
    var btn = nodesEl.querySelector('[data-id="' + id + '"]');
    detail.classList.remove("is-in");
    showDock(false);

    setTimeout(function () {
      detail.hidden = true;
      mainScroll.removeAttribute("aria-hidden");
      var frame = makeFrame(accentOf(id));
      var prev = mainScroll.style.transition;
      mainScroll.style.transition = "none";
      mainScroll.style.transform = "";
      var to = relRect(btn);
      mainScroll.style.transform = "scale(1.06)";
      mainScroll.style.opacity = "0";
      void mainScroll.offsetWidth;
      mainScroll.style.transition = prev;
      mainScroll.style.transitionDuration = dur(480) + "ms";
      mainScroll.style.transform = "";
      mainScroll.style.opacity = "";

      var anim = frame.animate([
        { left: "0px", top: "0px", width: main.clientWidth + "px", height: main.clientHeight + "px", borderRadius: "0px", opacity: 1 },
        { left: to.left + "px", top: to.top + "px", width: to.width + "px", height: to.height + "px", borderRadius: "16px", opacity: 1, offset: 0.9 },
        { left: to.left + "px", top: to.top + "px", width: to.width + "px", height: to.height + "px", borderRadius: "16px", opacity: 0 }
      ], { duration: dur(500), easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" });
      anim.onfinish = function () {
        frame.remove();
        current = null;
        busy = false;
        touch();
        btn.focus({ preventScroll: true });
      };
    }, dur(160));
  }

  /* Click a stage: the guide runs over, taps it, and it opens */
  function requestOpen(id) {
    touch();
    if (seq || busy || current) return;
    var btn = nodesEl.querySelector('[data-id="' + id + '"]');
    if (!guide || !guideOn || reduceMotion.matches) { openNode(id); return; }
    seq = true;
    guide.hush();
    var st = standFor(id);
    guide.goTo(st.x, st.y, true).then(function () { return guide.tap(btn); }).then(function () {
      seq = false;
      openNode(id);
    });
  }

  nodesEl.addEventListener("click", function (e) {
    var b = e.target.closest(".node");
    if (b) { e.stopPropagation(); requestOpen(b.dataset.id); }
  });

  /* Click empty map: he walks there */
  map.addEventListener("click", function (e) {
    if (e.target.closest(".node") || e.target.closest(".guide")) return;
    touch();
    if (!guide || !guideOn || seq) return;
    var r = map.getBoundingClientRect();
    var x = (e.clientX - r.left) / scale, y = (e.clientY - r.top) / scale;
    guide.goTo(x, y + 30 / scale, true).then(function () { guide.say(pick(G.empty)); });
  });

  /* ---------------------------------------------------------------
     PANELS (sidebar)
     --------------------------------------------------------------- */
  var currentPanel = null;

  function downloadsHTML(p) {
    var stages = ORDER.map(function (id) {
      var n = C.nodes[id];
      return '<button class="chip" data-pdf="stage" data-arg="' + id + '" style="--c:' + accentOf(id) + '">' +
        ART.icons[ART.nodeIcon[id]] + esc(n.kicker.replace(/^Road ([A-Z]) · Stage \d/, "$1 ·").replace(/^Stage (\d)/, "$1 ·") + " " + n.title) + "</button>";
    }).join("");
    var roads = ["A", "B", "C"].map(function (k) {
      return '<button class="chip" data-pdf="road" data-arg="' + k + '" style="--c:' + ROAD_VAR[k] + '">' + ART.icons.people + "Road " + k + " · " + esc(C.roads[k].name) + "</button>";
    }).join("");
    function card(cls, title, desc, body, wm) {
      return '<div class="dl ' + cls + '"><div class="dl-cover"><span class="dl-band"></span><span class="dl-lines"><i></i><i></i><i></i></span>' +
        (wm ? '<span class="dl-wm">iamsonu7</span>' : '<span class="dl-clean">no watermark</span>') + "</div>" +
        '<div class="dl-body"><h3>' + title + "</h3><p>" + desc + "</p>" + body + "</div></div>";
    }
    return '<div class="callout">' + fmt(p.intro) + "</div>" +
      '<div class="dl-grid">' +
      card("dl-board", "Whole board", "Every stage and every tool in one file, with a cover page.",
        '<button class="btn primary" data-pdf="board">' + ART.icons.pdf + "Download board PDF</button>", true) +
      card("dl-stage", "One stage", "Hand a single stage to a volunteer. Every opened stage also has this button.",
        '<div class="chips">' + stages + "</div>", true) +
      card("dl-road", "Volunteer sheets", "Per road (2–3 pages): where to find leads, how to reach out, the rules and a checklist. Written for beginners.",
        '<div class="chips">' + roads + "</div>", true) +
      card("dl-pitch", "Sponsor pitch brochure", "8 pages for brands: the hook, the numbers, the night angle, packages and a call to action.",
        '<button class="btn primary" data-pdf="pitch">' + ART.icons.pdf + "Download pitch PDF</button>" +
        '<div class="dl-checks"><div class="dl-checks-t">Before you send it</div>' + listHTML(C.pitch.checks) + "</div>", false) +
      "</div>";
  }

  function renderPanel(p) {
    panel.style.setProperty("--accent", "var(--neutral)");
    var hasSecs = p.sections && p.sections.length > 1;
    var html = '<div class="v-head">' +
      '<div class="v-ic">' + (ART.icons[ART.panelIcon[p.id]] || ART.icons.spark) + "</div>" +
      '<div class="v-head-text"><div class="v-kicker">Tools</div>' +
      '<h1 class="v-title" id="panelTitle">' + esc(p.title) + "</h1>" +
      (p.intro && p.type !== "prompts" && p.type !== "downloads" ? '<div class="v-tag">' + fmt(p.intro) + "</div>" : "") +
      "</div></div>" +
      '<div class="v-actions"><button class="btn" data-close>' + ART.icons.back + "Close<kbd>Esc</kbd></button>" +
      (hasSecs ? '<button class="btn" data-expand>' + ART.icons.expand + "Expand all</button>" : "") +
      (p.type !== "downloads" ? '<button class="btn primary" data-pdf="panel" data-arg="' + p.id + '">' + ART.icons.pdf + "Download PDF</button>" : "") +
      "</div>";

    if (p.type === "prompts") {
      html += '<div class="callout">' + fmt(p.intro) + "</div>";
      html += p.prompts.map(function (pr, i) {
        return '<div class="prompt"><div class="prompt-head"><div class="prompt-title">' + fmt(pr.title) +
          (pr.when ? '<div class="prompt-when">' + fmt(pr.when) + "</div>" : "") + "</div>" +
          '<button class="btn" data-copy="' + i + '">Copy</button></div>' +
          "<pre>" + esc(pr.text) + "</pre>" +
          (pr.notes ? listHTML(pr.notes) : "") + "</div>";
      }).join("");
    } else if (p.type === "todo") {
      var pr = progress();
      html += '<div class="todo-progress"><div class="bar"><i style="width:' + (pr.total ? pr.done / pr.total * 100 : 0) + '%"></i></div><span>' + pr.done + " of " + pr.total + " done</span></div>";
      html += p.groups.map(function (g) {
        if (g.parked) {
          return '<div class="todo-group parked"><div class="group-title">' + fmt(g.title) + "</div>" + listHTML(g.items) + "</div>";
        }
        var ts = TASKS.filter(function (t) { return g.items.indexOf(t.item) !== -1; });
        return '<div class="todo-group' + (g.highlight ? " hl" : "") + '"><div class="group-title">' + fmt(g.title) + "</div>" + taskChecks(ts) + "</div>";
      }).join("");
    } else if (p.type === "downloads") {
      html += downloadsHTML(p);
    } else {
      html += '<div class="secs">' + sectionsHTML(p.sections, true) + "</div>";
    }
    panelInner.innerHTML = html;
    panel.scrollTop = 0;
  }

  function openPanel(id) {
    var p = C.panels.filter(function (x) { return x.id === id; })[0];
    if (!p || busy || seq) return;
    touch();
    if (current) instantCloseNode();
    if (currentPanel === id) { closePanel(); return; }
    currentPanel = id;
    renderPanel(p);
    tools.querySelectorAll(".tool").forEach(function (t) { t.setAttribute("aria-pressed", t.dataset.panel === id ? "true" : "false"); });
    var wasOpen = !panel.hidden;
    panel.hidden = false;
    mainScroll.setAttribute("aria-hidden", "true");
    if (wasOpen) { panel.classList.remove("is-in"); void panel.offsetWidth; }
    requestAnimationFrame(function () { panel.classList.add("is-in"); });
    showDock(true);
    if (guideOn && G.panels[id]) setTimeout(function () { sayDock(G.panels[id]); }, dur(250));
  }

  function closePanel(instant) {
    if (panel.hidden) return;
    var id = currentPanel;
    currentPanel = null;
    tools.querySelectorAll(".tool").forEach(function (t) { t.setAttribute("aria-pressed", "false"); });
    panel.classList.remove("is-in");
    mainScroll.removeAttribute("aria-hidden");
    var done = function () { if (!currentPanel) panel.hidden = true; };
    if (instant) done(); else {
      setTimeout(done, dur(220));
      showDock(false);
      touch();
      var t = tools.querySelector('[data-panel="' + id + '"]');
      if (t) t.focus({ preventScroll: true });
    }
  }

  function instantCloseNode() {
    detail.classList.remove("is-in");
    detail.hidden = true;
    mainScroll.style.transitionDuration = "0ms";
    mainScroll.style.transform = "";
    mainScroll.style.opacity = "";
    mainScroll.removeAttribute("aria-hidden");
    current = null;
  }

  tools.addEventListener("click", function (e) {
    var b = e.target.closest(".tool");
    if (b) openPanel(b.dataset.panel);
  });
  $("tiles").addEventListener("click", function (e) {
    var b = e.target.closest("[data-open-panel]");
    if (b) openPanel(b.dataset.openPanel);
  });

  /* ---------------------------------------------------------------
     SHARED INTERACTIONS
     --------------------------------------------------------------- */
  function onContentClick(e) {
    var head = e.target.closest(".sec-head");
    if (head) {
      var sec = head.parentElement;
      var open = !sec.classList.contains("open");
      sec.classList.toggle("open", open);
      head.setAttribute("aria-expanded", open);
      return;
    }
    if (e.target.closest("[data-close]")) {
      if (this === detail) closeNode(); else closePanel();
      return;
    }
    var ex = e.target.closest("[data-expand]");
    if (ex) {
      var secs = this.querySelectorAll(".sec");
      var allOpen = Array.prototype.every.call(secs, function (s) { return s.classList.contains("open"); });
      secs.forEach(function (s) {
        s.classList.toggle("open", !allOpen);
        s.querySelector(".sec-head").setAttribute("aria-expanded", !allOpen);
      });
      ex.lastChild.textContent = allOpen ? "Expand all" : "Collapse all";
      return;
    }
    var cp = e.target.closest("[data-copy]");
    if (cp) {
      var pp = C.panels.filter(function (x) { return x.type === "prompts"; })[0];
      copyText(pp.prompts[+cp.dataset.copy].text, cp);
      if (guideOn) sayDock("Copied. Paste it into your research tool, then check every source.");
      return;
    }
    var pdf = e.target.closest("[data-pdf]");
    if (pdf) { downloadPDF(pdf.dataset.pdf, pdf.dataset.arg); return; }
    var ph = e.target.closest("a[data-ph]");
    if (ph) { e.preventDefault(); if (guideOn) sayDock("That link is a placeholder. Add the real one in content.js."); }
  }
  detail.addEventListener("click", onContentClick);
  panel.addEventListener("click", onContentClick);

  function onCheck(e) {
    var cb = e.target;
    if (!cb.matches('input[type="checkbox"][data-key]')) return;
    store.set(cb.dataset.key, cb.checked ? "1" : null);
    document.querySelectorAll('input[data-key="' + cb.dataset.key + '"]').forEach(function (o) { o.checked = cb.checked; });
    refreshProgress();
    if (currentPanel === "todo") {
      var pr = progress();
      var bar = panel.querySelector(".todo-progress");
      if (bar) { bar.querySelector("i").style.width = (pr.total ? pr.done / pr.total * 100 : 0) + "%"; bar.querySelector("span").textContent = pr.done + " of " + pr.total + " done"; }
    }
    if (cb.checked) {
      var lab = cb.closest(".check");
      if (lab && !reduceMotion.matches) { lab.classList.remove("pop"); void lab.offsetWidth; lab.classList.add("pop"); }
    }
    if (guideOn) sayDock(cb.checked ? (openCount() ? pick(G.taskDone) : G.allDone) : G.taskUndone);
  }
  detail.addEventListener("change", onCheck);
  panel.addEventListener("change", onCheck);

  function copyText(text, btn) {
    function ok() {
      btn.textContent = "Copied";
      btn.classList.add("copied");
      setTimeout(function () { btn.textContent = "Copy"; btn.classList.remove("copied"); }, 1600);
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); ok(); } catch (e) { btn.textContent = "Select & copy"; }
      ta.remove();
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fallback);
    else fallback();
  }

  document.addEventListener("keydown", function (e) {
    touch();
    if (e.key !== "Escape") return;
    if (current) closeNode();
    else if (currentPanel) closePanel();
  });
  mainScroll.addEventListener("scroll", touch, { passive: true });

  /* ---------------------------------------------------------------
     PDF DOWNLOADS (browser print → Save as PDF)
     --------------------------------------------------------------- */
  var printRoot = $("print-root");
  var pageStyle = document.createElement("style");
  document.head.appendChild(pageStyle);

  function stamp() {
    var d = new Date();
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) + ", " +
      d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  }
  function wmTile() {
    var t = esc(C.meta.watermark);
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="170"><text x="20" y="110" transform="rotate(-28 130 85)" font-family="Helvetica, Arial, sans-serif" font-size="26" font-weight="700" fill="#4f52c8" fill-opacity="0.11">' + t + "</text></svg>";
    return "url('data:image/svg+xml," + encodeURIComponent(s).replace(/'/g, "%27") + "')";
  }
  function pSections(sections) {
    return sections.map(function (s) {
      return '<div class="p-sec"><h3>' + fmt(s.title) + (s.todo ? ' <span class="tag todo">To-do</span>' : "") + "</h3>" +
        (s.note ? '<p class="note">' + fmt(s.note) + "</p>" : "") + (s.table ? tableHTML(s.table) : "") + listHTML(s.items) + "</div>";
    }).join("");
  }
  function pTasks(ts) {
    if (!ts.length) return "";
    return '<div class="p-tasks"><h3>Tasks</h3>' + ts.map(function (t) {
      return '<div class="p-task"><span class="box' + (isDone(t) ? " on" : "") + '"></span><span>' + fmt(t.text) + (t.item.sub ? listHTML(t.item.sub) : "") + "</span></div>";
    }).join("") + "</div>";
  }
  function pStage(id, first) {
    var n = C.nodes[id], road = (L(id) || {}).road;
    var h = '<section class="p-stage' + (first ? "" : " brk") + '" style="--accent:' + accentOf(id) + '">' +
      '<div class="p-kicker">' + esc(n.kicker) + (road ? " · " + esc(C.roads[road].name) : "") + "</div>" +
      "<h2>" + esc(n.title) + '</h2><p class="p-tag">' + esc(n.tagline || "") + "</p>" +
      pTasks(tasksFor(id)) + pSections(n.sections);
    if (n.includeOutreachCommon) h += '<h4 class="p-group">' + esc(C.outreachCommon.title) + "</h4>" + pSections(C.outreachCommon.sections);
    return h + "</section>";
  }
  function pPanel(p, first) {
    var h = '<section class="p-stage' + (first ? "" : " brk") + '" style="--accent:var(--neutral)"><div class="p-kicker">Tools</div><h2>' + esc(p.title) + "</h2>" +
      (p.intro ? '<p class="p-tag">' + fmt(p.intro) + "</p>" : "");
    if (p.type === "prompts") {
      h += p.prompts.map(function (pr) {
        return '<div class="p-sec"><h3>' + fmt(pr.title) + "</h3>" + (pr.when ? '<p class="note">' + fmt(pr.when) + "</p>" : "") +
          '<pre class="p-pre">' + esc(pr.text) + "</pre>" + (pr.notes ? listHTML(pr.notes) : "") + "</div>";
      }).join("");
    } else if (p.type === "todo") {
      h += p.groups.map(function (g) {
        if (g.parked) return '<div class="p-sec"><h3>' + fmt(g.title) + "</h3>" + listHTML(g.items) + "</div>";
        return '<div class="p-sec"><h3>' + fmt(g.title) + "</h3>" + pTasks(TASKS.filter(function (t) { return g.items.indexOf(t.item) !== -1; })).replace("<h3>Tasks</h3>", "") + "</div>";
      }).join("");
    } else if (p.sections) {
      h += pSections(p.sections);
    }
    return h + "</section>";
  }
  function docHead(title, sub) {
    return '<header class="p-head"><div class="p-brand"><span class="p-mark">P</span>' + esc(C.meta.title) + " · " + esc(C.meta.board) + "</div>" +
      '<div class="p-stamp">Prepared by ' + esc(C.meta.watermark) + " · downloaded " + esc(stamp()) + "</div></header>" +
      '<div class="p-doc-title"><h1>' + esc(title) + "</h1>" + (sub ? "<p>" + fmt(sub) + "</p>" : "") + "</div>";
  }

  function buildBoard() {
    var h = '<section class="p-cover">' + docHead("Sponsorship Board", C.meta.version + " · " + C.meta.goal) +
      '<div class="p-art">' + ART.skyline + "</div>" +
      '<div class="p-stats">' + C.meta.stats.map(function (s) { return "<div><b>" + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>"; }).join("") + "</div>" +
      '<h3>The pipeline</h3><ol class="p-order">' + ["s1", "s2"].concat(["A", "B", "C"].map(function (k) { return "road-" + k; }), ["s5", "s6", "s7"]).map(function (id) {
        if (id.indexOf("road-") === 0) { var k = id.slice(5); return '<li style="--accent:' + ROAD_VAR[k] + '">Road ' + k + " · " + esc(C.roads[k].name) + ": Prospecting → Outreach</li>"; }
        return "<li>" + esc(C.nodes[id].kicker + " · " + C.nodes[id].title) + "</li>";
      }).join("") + "</ol>" +
      '<p class="note">Plus the shared Warm sources card and the Design ↔ Sponsorship side track. Progress: ' + progress().done + " of " + progress().total + " tasks done.</p></section>";
    ORDER.forEach(function (id) { h += pStage(id, false); });
    C.panels.forEach(function (p) { if (p.type !== "downloads") h += pPanel(p, false); });
    return h;
  }

  function buildRoad(k) {
    var pro = C.nodes[k + "-pro"], out = C.nodes[k + "-out"];
    var team = C.panels.filter(function (p) { return p.id === "team"; })[0];
    var roles = { A: "Company outreach and automation lead", B: "Design-to-sponsorship coordinator", C: "Vendor lead" };
    var roleLine = (team.sections[0].items.filter(function (i) { return itemText(i).indexOf(roles[k]) !== -1; })[0]) || "";
    var rulesP = C.panels.filter(function (p) { return p.id === "rules"; })[0];
    var rules = k === "C" ? rulesP.sections[0].items.concat(rulesP.sections[2].items.map(function (x) { return "**No-list:** " + x; }))
      : C.nodes.s5.sections[0].items.concat(["**No-list:** " + rulesP.sections[2].items[0]]);
    var ts = tasksFor(k + "-pro").concat(tasksFor(k + "-out").filter(function (t) { return tasksFor(k + "-pro").indexOf(t) === -1; }));
    var how = team.sections[1].items;
    return '<section class="p-road" style="--accent:' + ROAD_VAR[k] + '">' +
      docHead("Road " + k + " · " + C.roads[k].name, "Volunteer sheet. Read it once, then follow it every day.") +
      '<div class="p-cols">' +
        '<div class="p-box"><h3>Your role</h3>' + listHTML([roleLine].concat(how)) + "</div>" +
        '<div class="p-box"><h3>Where to find leads</h3>' + pSections(pro.sections) + "</div>" +
        '<div class="p-box"><h3>How to reach out</h3>' + pSections(out.sections) + "</div>" +
        '<div class="p-box"><h3>Every pitch</h3>' + pSections(C.outreachCommon.sections) + "</div>" +
        '<div class="p-box"><h3>Rules</h3>' + listHTML(rules) + "</div>" +
        '<div class="p-box"><h3>Checklist</h3>' + pTasks(ts).replace("<h3>Tasks</h3>", "") +
          '<div class="p-log"><div>Today\u2019s contacts: ____ / ____</div><div>Replies: ____</div><div>Meetings: ____</div><div>Rupees closed: ₹ ________</div></div></div>' +
      "</div></section>";
  }

  function buildPitch() {
    var P = C.pitch;
    function foot(n) {
      return '<footer class="pp-foot"><span>' + esc(P.contact) + "</span><span>" + esc(P.phone) + " · " + esc(P.email) + "</span><span>" + n + " / 8</span></footer>";
    }
    var pages = [];
    pages.push('<section class="pp pp-cover"><div class="pp-kicker">' + esc(P.cover.kicker) + "</div><h1>" + esc(P.cover.title) +
      "</h1><p class=\"pp-line\">" + esc(P.cover.line) + '</p><div class="pp-art">' + ART.skyline + "</div>" + foot(1) + "</section>");
    pages.push('<section class="pp pp-hook"><div class="pp-big">' + esc(P.hook.big) + '</div><div class="pp-label">' + esc(P.hook.label) +
      '</div><p class="pp-text">' + esc(P.hook.text) + "</p>" + foot(2) + "</section>");
    pages.push('<section class="pp pp-aud"><div class="pp-big">' + esc(P.audience.big) + '</div><div class="pp-label">' + esc(P.audience.label) +
      '</div><ul class="pp-points">' + P.audience.points.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" + foot(3) + "</section>");
    pages.push('<section class="pp pp-night"><div class="pp-big">' + esc(P.night.big) + '</div><div class="pp-label">' + esc(P.night.label) +
      '</div><p class="pp-text">' + esc(P.night.text) + '</p><div class="pp-moon"></div>' + foot(4) + "</section>");
    pages.push('<section class="pp pp-gets"><h2>' + esc(P.gets.title) + '</h2><ul class="pp-grid">' + P.gets.items.map(function (x, i) {
      return "<li><b>" + String(i + 1).padStart(2, "0") + "</b>" + esc(x) + "</li>";
    }).join("") + "</ul>" + foot(5) + "</section>");
    pages.push('<section class="pp pp-tiers"><h2>Packages</h2><div class="pp-tier-row">' + P.tiers.map(function (t) {
      return '<div class="pp-tier' + (t.featured ? " featured" : "") + '">' + (t.featured ? '<div class="pp-badge">Most chosen</div>' : "") +
        "<h3>" + esc(t.name) + '</h3><div class="pp-for">' + esc(t.for) + '</div><div class="pp-price">' + esc(t.price) + "</div><ul>" +
        t.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    }).join("") + '</div><p class="pp-small">Every package can be shaped around what your brand is pushing right now.</p>' + foot(6) + "</section>");
    pages.push('<section class="pp pp-past"><h2>' + esc(P.past.title) + '</h2><div class="pp-logos">' + P.past.names.map(function (x) {
      return "<div>" + esc(x) + "</div>";
    }).join("") + '</div><p class="pp-text">' + esc(P.past.note) + "</p>" + foot(7) + "</section>");
    pages.push('<section class="pp pp-cta"><div class="pp-big">' + esc(P.cta.big) + '</div><p class="pp-text">' + esc(P.cta.text) +
      '</p><div class="pp-contact"><div>' + esc(P.phone) + "</div><div>" + esc(P.email) + "</div><span>" + esc(P.contact) + "</span></div>" + foot(8) + "</section>");
    return pages.join("");
  }

  function downloadPDF(kind, arg) {
    var wm = kind !== "pitch";
    var title, body, fname;
    if (kind === "board") { body = buildBoard(); fname = "Pragyan2026-Sponsorship-Board"; }
    else if (kind === "stage") {
      body = docHead(C.nodes[arg].kicker + " · " + C.nodes[arg].title, C.nodes[arg].tagline) + pStage(arg, true);
      fname = "Pragyan2026-" + C.nodes[arg].title.replace(/[^\w]+/g, "-") + "-" + arg;
    } else if (kind === "panel") {
      var p = C.panels.filter(function (x) { return x.id === arg; })[0];
      body = docHead(p.title, "") + pPanel(p, true);
      fname = "Pragyan2026-" + p.title.replace(/[^\w]+/g, "-");
    } else if (kind === "road") { body = buildRoad(arg); fname = "Pragyan2026-Volunteer-Road-" + arg + "-" + C.roads[arg].name.replace(/[^\w]+/g, "-"); }
    else if (kind === "pitch") { body = buildPitch(); fname = "Pragyan2026-Sponsor-Pitch"; }
    else return;

    printRoot.className = "doc-" + kind + (wm ? " has-wm" : "");
    printRoot.innerHTML = (wm ? '<div class="wm" style="background-image:' + wmTile() + '"></div>' : "") + '<div class="doc">' + body + "</div>";
    var foot = esc(C.meta.watermark + " · downloaded " + stamp());
    pageStyle.textContent = wm
      ? '@page { size: A4; margin: 15mm 14mm 17mm; @bottom-left { content: "' + foot + '"; font: 8pt Helvetica, Arial, sans-serif; color: #8a8fa8; } @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 8pt Helvetica, Arial, sans-serif; color: #8a8fa8; } }'
      : "@page { size: A4; margin: 0; }";
    title = document.title;
    document.title = fname;
    if (guideOn) sayDock(kind === "pitch" ? G.pitch : G.pdf);
    setTimeout(function () {
      window.print();
      setTimeout(function () { document.title = title; }, 500);
    }, 60);
  }
  window.addEventListener("beforeprint", function () {
    if (!printRoot.innerHTML) downloadPDFSilent();
  });
  function downloadPDFSilent() {
    printRoot.className = "doc-board has-wm";
    printRoot.innerHTML = '<div class="wm" style="background-image:' + wmTile() + '"></div><div class="doc">' + buildBoard() + "</div>";
    pageStyle.textContent = '@page { size: A4; margin: 15mm 14mm 17mm; @bottom-left { content: "' + esc(C.meta.watermark + " · downloaded " + stamp()) + '"; font: 8pt Helvetica, Arial, sans-serif; color: #8a8fa8; } }';
  }
  window.PragyanBoard = { downloadPDF: downloadPDF };

  /* ---------------------------------------------------------------
     START
     --------------------------------------------------------------- */
  fit();
  window.addEventListener("resize", fit);
  guide = new Guide();
  fit();
  applyGuide();
  drawIn();
  setTimeout(function () {
    if (!guideOn || !guide) return;
    guide.hop();
    guide.say(pick(G.greeting));
  }, dur(1500));

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
