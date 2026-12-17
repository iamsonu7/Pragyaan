/* Pragyan 2026 · Sponsorship Board · layout and behaviour.
   Content: js/content.js. Drawings: js/art.js. */
(function () {
  "use strict";

  var C = window.CONTENT, ART = window.ART;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------------------------------------------------------
     MAP LAYOUT (logical units; the map is scaled to the card width)
     --------------------------------------------------------------- */
  var W = 1576, H = 1000, FLOOR_Y = 978;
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

  /* Streak: the days on which at least one task was ticked (this device) */
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function activeDays() { try { return JSON.parse(store.get("pragyan.days") || "[]"); } catch (e) { return []; } }
  function markToday() {
    var d = activeDays(), k = dayKey();
    if (d.indexOf(k) === -1) { d.push(k); store.set("pragyan.days", JSON.stringify(d.slice(-400))); }
  }
  function streak() {
    var d = activeDays(), n = 0, day = new Date();
    if (d.indexOf(dayKey(day)) === -1) day.setDate(day.getDate() - 1); /* not ticked yet today: yesterday still counts */
    while (d.indexOf(dayKey(day)) !== -1) { n++; day.setDate(day.getDate() - 1); }
    return n;
  }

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

  $("brandTitle").textContent = C.meta.room;
  $("brandSub").textContent = C.meta.title + " · " + C.meta.version;
  $("goal").textContent = C.meta.goal;
  $("ownerMark").textContent = C.meta.owner.label;
  $("ownerMark").href = C.meta.owner.href;
  $("tbKicker").textContent = C.meta.title + " · " + C.meta.board;
  (function () {
    var h = new Date().getHours();
    var part = h < 5 ? "Working late" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
    $("tbTitle").textContent = part + ", " + (C.meta.leader || "boss") + ".";
  })();
  $("tbStats").innerHTML = C.meta.stats.map(function (st) {
    return '<span class="chipstat"><b>' + esc(st.value) + "</b> " + esc(st.label) + "</span>";
  }).join("");
  $("tbNote").innerHTML = "to " + fmt(C.meta.festDateNote);
  $("mapHint").textContent = "Click anywhere and " + C.guide.name + " goes there. Click a stage and she opens it.";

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
      var t = u === "days" ? String(v[u]) : String(v[u]).padStart(2, "0");
      if (cdNums[u].textContent !== t) {
        cdNums[u].textContent = t;
        if (!reduceMotion.matches) { cdNums[u].classList.remove("flip"); void cdNums[u].offsetWidth; cdNums[u].classList.add("flip"); }
      }
    });
  }
  tick();
  setInterval(tick, 1000);

  function streakHTML() {
    var s = streak();
    return '<div class="tb-streak' + (s ? " hot" : "") + '" title="' + esc(C.ui.streakNone) + '">' + ART.icons.flame +
      (s ? "<b>" + s + "</b> " + esc(C.ui.streak) : esc(C.ui.streakNone)) + "</div>";
  }
  /* Top bar: progress and next up */
  function renderTop() {
    var p = progress();
    var next = TASKS.filter(function (t) { return !isDone(t); })[0];
    var pct = p.total ? Math.round(p.done / p.total * 100) : 0;
    $("tbProgress").innerHTML = '<div class="tb-ring">' + ringSVG(p, 58, 6) + '</div><div><div class="tb-label">Progress</div><div class="tb-big">' + pct + '%</div><div class="tb-sub">' + p.done + " of " + p.total + " tasks</div>" + streakHTML() + "</div>";
    $("tbNext").innerHTML = '<div class="tb-label">' + ART.icons.spark + ' Next up</div><div class="tb-next-text">' +
      (next ? fmt(plain(next.text).replace(/ Ask them, in short:$/, "")) : "Everything is ticked.") + '</div><div class="tb-sub">Open To-do →</div>';
  }
  renderTop();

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
      '<span class="next-tag">' + esc(C.ui.next) + "</span>" +
      '<span class="node-title">' + esc(n.title) + "</span>" +
      '<span class="node-tag">' + esc(n.tagline || "") + "</span>" +
      "</button>";
  }
  nodesEl.innerHTML = LAYOUT.map(nodeHTML).join("");
  var floorEl = $("floor");
  floorEl.style.top = FLOOR_Y + "px";
  floorEl.style.width = W + "px";

  function refreshProgress() {
    nodesEl.querySelectorAll("[data-ring]").forEach(function (el) { el.innerHTML = ringSVG(progress(el.dataset.ring), 34, 3); });
    /* the next stage to work on: the first, in path order, with open tasks */
    var nextId = ORDER.filter(function (id) { var q = progress(id); return q.total && q.done < q.total; })[0];
    nodesEl.querySelectorAll(".node").forEach(function (n) {
      var q = progress(n.dataset.id);
      n.classList.toggle("is-next", n.dataset.id === nextId);
      n.classList.toggle("is-done", !!q.total && q.done === q.total);
    });
    var dr = detail.querySelector("[data-detail-ring]");
    if (dr) dr.innerHTML = ringSVG(progress(dr.dataset.detailRing), 52, 5);
    renderTop();
    var el = tools.querySelector("[data-todo-count]");
    var left = openCount();
    if (el) el.textContent = left ? String(left) : "";
  }
  refreshProgress();

  /* Fit the map to the card width; on a phone it scrolls sideways */
  var scale = 1;
  function fit() {
    var aw = mapScroll.clientWidth - 24;
    var min = window.innerWidth < 760 ? 0.62 : 0.5;
    scale = Math.max(min, Math.min(1.1, aw / W));
    map.style.transform = "scale(" + scale + ")";
    viewport.style.width = Math.round(W * scale) + "px";
    viewport.style.height = Math.round(H * scale) + "px";
    if (walker) walker.place();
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
     RUMI (the kitten guide)
     Platforms are the tops of the stage boxes and the floor. She walks on
     them and climbs only by jumping; routes are planned, never flown.
     --------------------------------------------------------------- */
  var G = C.guide;
  var Sfx = window.Sfx || { angry: function () {}, happy: function () { return false; }, blip: function () {}, hop: function () {}, land: function () {}, hover: function () {}, chime: function () {}, fanfare: function () {}, paper: function () {}, sparkle: function () {}, drop: function () {}, thunk: function () {}, tick: function () {}, swoosh: function () {}, pop: function () {}, pat: function () {}, on: false, set: function () {} };
  var KK = window.Rumi.K;
  function fill(str) { return String(str).replace(/\{name\}/g, C.meta.leader || "boss").replace(/\{days\}/g, daysLeft()).replace(/\{left\}/g, openCount()); }
  var guideOn = store.get("pragyan.guide") !== "0";
  var mouse = { x: -1e4, y: -1e4 };
  document.addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  function Bubble(host) {
    var el = document.createElement("div");
    el.className = "bubble";
    el.hidden = true;
    host.appendChild(el);
    var typer = null, hider = null;
    return {
      el: el,
      say: function (text, ms) {
        clearInterval(typer); clearTimeout(hider);
        text = fill(text);
        el.hidden = false;
        Sfx.blip();
        el.classList.remove("in"); void el.offsetWidth; el.classList.add("in");
        if (reduceMotion.matches) el.textContent = text;
        else {
          var i = 0; el.textContent = "";
          typer = setInterval(function () { i++; el.textContent = text.slice(0, i); if (i >= text.length) clearInterval(typer); }, 28);
        }
        hider = setTimeout(function () { el.classList.remove("in"); setTimeout(function () { el.hidden = true; }, 240); }, ms || Math.max(2600, text.length * 85));
      },
      hide: function () { clearInterval(typer); clearTimeout(hider); el.classList.remove("in"); el.hidden = true; }
    };
  }

  /* Look toward the cursor; turn around if it stays behind her while she sits */
  function lookAt(cat, sx, sy, dt, canTurn) {
    var dx = mouse.x - sx, dy = mouse.y - sy;
    var far = Math.hypot(dx, dy) > 900;
    cat.look.x = far ? 0 : Math.max(-1, Math.min(1, dx * cat.facing / 160));
    cat.look.y = far ? 0 : Math.max(-1, Math.min(1, dy / 160));
    if (canTurn && !far && Math.abs(dx) > 70 && Math.sign(dx) !== cat.facing) {
      cat._turnT = (cat._turnT || 0) + dt;
      if (cat._turnT > .9) { cat.facing = Math.sign(dx); cat._turnT = 0; }
    } else cat._turnT = 0;
  }

  /* Small idle life: groom, yawn, glance around */
  function idleLife(cat, dt, sitting) {
    cat._idle = (cat._idle || 0) + dt;
    if (!sitting) return;
    if (cat._act) {
      cat._act.t -= dt;
      if (cat._act.t <= 0) { if (cat.state === "groom") cat.set("sit"); cat.expr = null; cat._act = null; }
      return;
    }
    cat._next = cat._next == null ? 6 + Math.random() * 5 : cat._next - dt;
    if (cat._next <= 0) {
      cat._next = 7 + Math.random() * 7;
      var r = Math.random();
      if (r < .45) { cat.set("groom"); cat._act = { t: 2.4 }; }
      else if (r < .7) { cat.say(); cat.talk = .7; cat.expr = "closed"; cat._act = { t: .7 }; }
      else { cat.squash(.06); cat._act = { t: .4 }; }
    }
  }

  /* --- angry mood ---
     Poke her 4 times in 2.5 s, or send her 6 places in 4 s, and she snaps.
     Arched back, ears flat, the owner's car sound, a short rant, then calm. */
  function Temper(n, win) { this.n = n; this.win = win; this.hits = []; this.last = -1e9; }
  Temper.prototype.hit = function () {
    var now = Date.now(), w = this.win;
    this.hits = this.hits.filter(function (t) { return now - t < w; });
    this.hits.push(now);
    if (this.hits.length >= this.n && now - this.last > 9000) { this.last = now; this.hits = []; return true; }
    return false;
  };
  /* happy mode: blush, hearts, happy eyes, and the owner's happy sound */
  function getHappy(cat) {
    if (cat.state === "angry") return false;
    cat.beHappy(4.4);
    return Sfx.happy();
  }
  function getAngry(cat, bubble, lines, onCalm) {
    cat._act = null; cat.expr = null;
    cat.set("angry");
    cat.squash(.16);
    Sfx.angry();
    if (guideOn) { cat.say(); bubble.say(pick(lines), 3000); }
    setTimeout(function () {
      if (cat.state === "angry") cat.set("sit");
      if (guideOn && Math.random() < .7) { cat.say(); bubble.say(pick(G.calm)); }
      if (onCalm) onCalm();
    }, 3400);
  }

  /* --- platforms and jump routes --- */
  var PLAT = LAYOUT.map(function (l) {
    var w = l.w || BW, h = l.h || BH;
    return { id: l.id, x1: l.x + 10, x2: l.x + w - 10, y: l.y, bottom: l.y + h, bx1: l.x, bx2: l.x + w };
  });
  PLAT.push({ id: "floor", x1: 14, x2: W - 14, y: FLOOR_Y, bottom: 1e9, bx1: 0, bx2: W });
  function plat(id) { return PLAT.filter(function (p) { return p.id === id; })[0]; }
  /* A jump is a parabola. Keep only jumps whose whole arc misses every box. */
  function arcH(y0, y1) {
    var apex = y1 < y0 - 8 ? y1 - 30 : y1 > y0 + 8 ? y0 - 20 : y0 - 32;
    return (y0 + y1) / 2 - apex;
  }
  function arcClear(P, Q, tx, lx) {
    var y0 = P.y, y1 = Q.y, h = arcH(y0, y1);
    for (var k = 1; k < 20; k++) {
      var u = k / 20, x = tx + (lx - tx) * u, y = y0 + (y1 - y0) * u - h * 4 * u * (1 - u);
      for (var n = 0; n < PLAT.length; n++) {
        var R = PLAT[n];
        if (R.id === "floor") continue;
        var top = (R === P || R === Q) ? R.y + 6 : R.y;
        if (x + 14 > R.bx1 && x - 14 < R.bx2 && y > top && y - 26 < R.bottom) return false;
      }
    }
    return true;
  }
  var EDGES = [];
  PLAT.forEach(function (P) {
    PLAT.forEach(function (Q) {
      if (P === Q) return;
      var dy = Q.y - P.y;
      if (dy < -262 || dy > 640) return;
      var maxH = Math.abs(dy) < 8 ? 150 : dy < 0 ? 170 : 300;
      [1, -1].forEach(function (dir) {
        var best = null;
        for (var tx = P.x1; tx <= P.x2 + .1; tx += Math.max(6, (P.x2 - P.x1) / 60)) {
          for (var lx = Q.x1; lx <= Q.x2 + .1; lx += Math.max(6, (Q.x2 - Q.x1) / 60)) {
            var d = (lx - tx) * dir;
            if (d < 14 || d > maxH) continue;
            /* a level hop must cross a real gap; a drop must leave its own box */
            if (Math.abs(dy) < 8 && !(dir > 0 ? Q.bx1 >= P.bx2 : Q.bx2 <= P.bx1)) continue;
            if (dy > 8 && !(dir > 0 ? lx > P.bx2 + 8 : lx < P.bx1 - 8)) continue;
            var cost = d + (dy > 0 ? Math.abs(lx - (dir > 0 ? P.bx2 + 30 : P.bx1 - 30)) * .3 : 0);
            if (best && cost >= best.cost) continue;
            if (!arcClear(P, Q, tx, lx)) continue;
            best = { cost: cost, tx: tx, lx: lx };
          }
        }
        if (best) EDGES.push({ from: P.id, to: Q.id, tx: best.tx, lx: best.lx, y0: P.y, y1: Q.y });
      });
    });
  });

  function route(fromId, fromX, toId, toX) {
    if (fromId === toId) return [];
    var best = null, dist = {}, open = [{ pid: fromId, x: fromX, cost: 0, path: [] }];
    while (open.length) {
      open.sort(function (a, b) { return a.cost - b.cost; });
      var n = open.shift();
      if (best && n.cost >= best.cost) break;
      if (n.pid === toId) {
        var total = n.cost + Math.abs(n.x - toX);
        if (!best || total < best.cost) best = { cost: total, path: n.path };
        continue;
      }
      EDGES.forEach(function (e, i) {
        if (e.from !== n.pid) return;
        var c2 = n.cost + Math.abs(n.x - e.tx) + 90 + Math.abs(e.y1 - e.y0) * .3;
        if (dist[i] == null || c2 < dist[i]) { dist[i] = c2; open.push({ pid: e.to, x: e.lx, cost: c2, path: n.path.concat([e]) }); }
      });
    }
    return best ? best.path : null;
  }

  function surfaceAt(px, py) {
    var c = PLAT.filter(function (p) { return px >= p.bx1 - 4 && px <= p.bx2 + 4 && p.y >= py - 46; });
    c.sort(function (a, b) { return a.y - b.y; });
    var P = c[0];
    if (!P) {
      var bestD = 1e9;
      PLAT.forEach(function (p) {
        var cx = Math.max(p.x1, Math.min(p.x2, px)), d = Math.hypot(cx - px, p.y - py);
        if (d < bestD) { bestD = d; P = p; }
      });
    }
    return { pid: P.id, x: Math.max(P.x1, Math.min(P.x2, px)) };
  }

  var SPEED = { walk: 48, trot: 110, run: 290 }; // screen px per second

  function Walker() {
    var w = this;
    w.wrap = document.createElement("div");
    w.wrap.className = "rumi-wrap";
    w.cat = window.Rumi.create({ state: "stand" });
    w.wrap.appendChild(w.cat.el);
    w.bubble = Bubble(w.wrap);
    viewport.appendChild(w.wrap);
    w.x = -40; w.y = FLOOR_Y; w.pid = "floor";
    w.plan = []; w.act = null; w.v = 0; w.onArrive = null; w.pending = null; w.mode = "trot";
    w.calm = 0; w.nudges = 0; w.sleeping = false; w.nudgeIdx = 0; w.started = false;
    w.cat.el.addEventListener("click", function (e) {
      e.stopPropagation();
      touch();
      w.wake();
      if (w.cat.state === "angry") { w.cat.squash(.1); return; }
      if (w.poke.hit()) { w.plan = []; w.act = null; w.onArrive = null; w.sulking = true; getAngry(w.cat, w.bubble, G.angry, function () { w.sulking = false; }); return; }
      if (w.act) return;
      w.cat.set("excited");
      if (!getHappy(w.cat)) Sfx.sparkle();
      w.cat.say();
      var tip = pick(G.tips);
      w.bubble.say(tip);
      setTimeout(function () { if (!w.act && w.cat.state === "excited") w.cat.set("sit"); }, 900);
    });
    w.poke = new Temper(4, 2500);
    w.drag = new Temper(6, 4000);
    w.sulking = false;
    w.cat.beforeUpdate = function (dt) { w.update(dt); };
  }
  Walker.prototype.snap = function () {
    var w = this;
    getAngry(w.cat, w.bubble, G.angryMove, function () { w.sulking = false; });
  };
  Walker.prototype.place = function () {
    this.wrap.style.transform = "translate(" + (this.x * scale - 34 * KK).toFixed(1) + "px," + (this.y * scale - 46 * KK).toFixed(1) + "px)";
    var vw = viewport.clientWidth, px = this.x * scale;
    this.bubble.el.classList.toggle("edge-l", px < 90);
    this.bubble.el.classList.toggle("edge-r", px > vw - 90);
  };
  Walker.prototype.say = function (t) { if (!guideOn) return; this.cat.say(); this.bubble.say(t); };
  Walker.prototype.wake = function () {
    this.calm = 0; this.nudges = 0;
    if (this.sleeping) { this.sleeping = false; this.cat.set("sit"); this.cat.squash(.12); this.say(G.wake); }
  };
  Walker.prototype.goTo = function (pid, x, mode, onArrive) {
    var w = this;
    w.wake();
    if (w.act && w.act.type === "jump") { w.pending = [pid, x, mode, onArrive]; return; }
    w.mode = mode || "run";
    w.onArrive = onArrive || null;
    w.act = null;
    if (reduceMotion.matches) {
      var P = plat(pid); w.pid = pid; w.x = x; w.y = P.y; w.plan = []; w.place();
      return;
    }
    var path = route(w.pid, w.x, pid, x);
    if (!path) { var cp = plat(w.pid); path = []; x = Math.max(cp.x1, Math.min(cp.x2, x)); pid = w.pid; }
    var plan = [];
    path.forEach(function (e) { plan.push({ type: "walk", x: e.tx }); plan.push({ type: "jump", e: e }); });
    plan.push({ type: "walk", x: x });
    w.plan = plan;
  };
  Walker.prototype.update = function (dt) {
    var w = this, cat = w.cat;
    if (!w.act && w.plan.length) {
      w.act = w.plan.shift(); w.act.t = 0; w.act.phase = "prep";
    }
    var a = w.act;
    if (a && a.type === "walk") {
      var dist = a.x - w.x, ad = Math.abs(dist);
      var nj = w.plan[0], flows = nj && nj.type === "jump" && nj.e.y1 >= nj.e.y0 - 8;
      if (ad < .6 || (flows && ad < w.v * dt)) { w.x = a.x; w.act = null; if (!flows) w.v = 0; }
      else {
        var vmax = SPEED[w.mode] / scale;
        var vDes = flows ? vmax : Math.min(vmax, ad * 4.5 + 10 / scale);
        w.v += (vDes - w.v) * (1 - Math.exp(-7 * dt));
        w.x += Math.sign(dist) * Math.min(w.v * dt, ad);
        cat.facing = Math.sign(dist);
        cat.speed = w.v * scale / KK;
        cat.set(w.v * scale > 100 ? "run" : "walk");
      }
    } else if (a && a.type === "jump") {
      var e = a.e;
      a.t += dt;
      if (a.phase === "prep") {
        cat.set("crouch"); cat.speed = 0;
        cat.facing = Math.sign(e.lx - e.tx) || cat.facing;
        var flow = w.v * scale > 120 && e.y1 >= e.y0 - 8;
        if (!flow) w.v = 0;
        if (flow || a.t > (w.mode === "run" ? .1 : .2)) {
          a.phase = "air"; a.t = 0;
          a.x0 = w.x; a.y0 = w.y; a.x1 = e.lx; a.y1 = e.y1;
          var dpx = Math.hypot(a.x1 - a.x0, a.y1 - a.y0) * scale;
          a.T = Math.max(.34, Math.min(.72, .26 + dpx / 820));
          a.h = arcH(a.y0, a.y1);
          cat.squash(-.14);
          Sfx.hop();
        }
      } else if (a.phase === "air") {
        var u = Math.min(1, a.t / a.T);
        var nx = a.x0 + (a.x1 - a.x0) * u;
        var ny = a.y0 + (a.y1 - a.y0) * u - a.h * 4 * u * (1 - u);
        var vy = (a.y1 - a.y0) / a.T - a.h * 4 * (1 - 2 * u) / a.T, vx = (a.x1 - a.x0) / a.T;
        w.x = nx; w.y = ny;
        cat.set("air"); cat.airVy = vy;
        cat.tiltT = Math.max(-32, Math.min(32, Math.atan2(vy, Math.abs(vx) + 1) * 180 / Math.PI * .55));
        cat.shadow = .15;
        if (u >= 1) {
          w.x = a.x1; w.y = a.y1; w.pid = e.to;
          cat.squash(.22); cat.shadow = 1;
          Sfx.land(e.y1 > e.y0 + 120);
          a.phase = "land"; a.t = 0;
          cat.set(e.y1 >= e.y0 - 8 && w.plan.length && w.v * scale > 120 ? "run" : "crouch");
        }
      } else if (a.phase === "land") {
        if (a.t > (e.y1 >= e.y0 - 8 && w.plan.length ? .06 : .13)) {
          w.act = null;
          if (w.pending) { var pd = w.pending; w.pending = null; w.goTo(pd[0], pd[1], pd[2], pd[3]); }
        }
      }
    } else {
      /* arrived and idle */
      if (w.madLater) { w.madLater = false; w.snap(); }
      if (w.onArrive) { var cb = w.onArrive; w.onArrive = null; cb(); }
      else if (cat.state === "walk" || cat.state === "run" || cat.state === "crouch") { cat.set("stand"); w.standT = 0; }
      if (cat.state === "stand") { w.standT = (w.standT || 0) + dt; if (w.standT > .55) cat.set("sit"); }
      idleLife(cat, dt, cat.state === "sit" || cat.state === "groom");
      w.behave(dt);
    }
    w.place();
    var vr = viewport.getBoundingClientRect();
    lookAt(cat, vr.left + w.x * scale + cat.facing * 9, vr.top + w.y * scale - 24, dt, !w.act && (cat.state === "sit" || cat.state === "stand"));
  };
  /* When left alone: nudge toward a stage that still has open tasks, then nap */
  Walker.prototype.behave = function (dt) {
    var w = this;
    if (!w.started || seq || current || currentPanel || !guideOn) { w.calm = 0; return; }
    w.calm += dt;
    if (w.sleeping) return;
    if (w.nudges < 2 && w.calm > 26) {
      var open = ORDER.filter(function (id) { var p = progress(id); return p.total && p.done < p.total && id !== w.pid; });
      if (!open.length) { w.nudges = 2; return; }
      var id = open[w.nudgeIdx++ % open.length], P = plat(id);
      w.calm = 0; w.nudges++;
      w.goTo(id, (P.x1 + P.x2) / 2, "trot", function () {
        var b = nodesEl.querySelector('[data-id="' + id + '"]');
        if (b) { b.classList.add("briefing"); setTimeout(function () { b.classList.remove("briefing"); }, 3000); }
        w.say(pick(G.nudge));
      });
      w.nudges = w.nudges; w.calm = 0;
    } else if (w.nudges >= 2 && w.calm > 24 && (w.cat.state === "sit" || w.cat.state === "stand")) {
      w.sleeping = true; w.cat.set("loaf"); w.bubble.hide();
    }
  };

  var walker = null;
  var lastTouch = Date.now();
  function touch() { lastTouch = Date.now(); if (walker) walker.wake(); }

  /* Dock: Rumi sits in the corner while a stage or a tool is open */
  var dock = $("dock");
  var dockCat = window.Rumi.create({ state: "sit" });
  dockCat.active = false;
  dock.appendChild(dockCat.el);
  var dockBubble = Bubble(dock);
  dockCat.beforeUpdate = function (dt) {
    if (dock.hidden) { dockCat.active = false; return; }
    dockCat.active = true;
    var r = dockCat.el.getBoundingClientRect();
    lookAt(dockCat, r.left + r.width / 2, r.top + 8, dt, true);
    idleLife(dockCat, dt, dockCat.state === "sit" || dockCat.state === "groom");
  };
  var dockPoke = new Temper(4, 2500);
  dockCat.el.addEventListener("click", function () {
    if (dockCat.state === "angry") { dockCat.squash(.1); return; }
    if (dockPoke.hit()) { getAngry(dockCat, dockBubble, G.angry); return; }
    var tip = pick(G.tips); dockCat.set("excited"); if (!getHappy(dockCat)) Sfx.sparkle(); dockCat.say(); dockBubble.say(tip);
    setTimeout(function () { dockCat.set("sit"); }, 900);
  });
  function sayDock(text) { if (!guideOn) return; dockCat.say(); dockBubble.say(text); }
  function showDock(on) {
    if (!guideOn) { dock.hidden = true; return; }
    var was = !dock.hidden;
    dock.hidden = !on;
    if (on && !was) { dockCat.facing = -1; dockCat.set("excited"); setTimeout(function () { dockCat.set("sit"); }, 600); }
    if (!on) dockBubble.hide();
  }

  /* Turning her on and off */
  /* soft tick on every button press */
  document.addEventListener("pointerdown", function (e) {
    if (e.target.closest("button, .chip, .check, a")) Sfx.tick();
  }, true);
  var sToggle = $("soundToggle");
  function applySound() {
    sToggle.setAttribute("aria-pressed", Sfx.on ? "true" : "false");
    $("soundState").textContent = Sfx.on ? "Sound on" : "Sound off";
  }
  sToggle.addEventListener("click", function () { Sfx.set(!Sfx.on); applySound(); });
  applySound();

  var gToggle = $("guideToggle");
  $("guideToggleName").textContent = G.name;
  function applyGuide() {
    gToggle.setAttribute("aria-pressed", guideOn ? "true" : "false");
    $("guideToggleState").textContent = guideOn ? "Guide on" : "Guide off";
    if (walker) walker.wrap.hidden = !guideOn;
    if (!guideOn) { dock.hidden = true; if (walker) walker.bubble.hide(); }
    else if (current || currentPanel) showDock(true);
  }
  gToggle.addEventListener("click", function () {
    guideOn = !guideOn;
    store.set("pragyan.guide", guideOn ? null : "0");
    applyGuide();
    if (guideOn && walker && !current && !currentPanel) { walker.cat.set("excited"); walker.say("hi again!"); setTimeout(function () { walker.cat.set("sit"); }, 800); }
  });

  /* ---------------------------------------------------------------
     DETAIL: zoom a stage to fill the screen
     --------------------------------------------------------------- */
  var current = null, busy = false, seq = false, seqId = null;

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
    Sfx.swoosh(1);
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
    Sfx.swoosh(-1);
    var cpo = detail.querySelector(".complete");
    if (cpo) cpo.remove();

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

  /* Click a stage: Rumi runs over (on foot, by jumps), paws it, it opens */
  function requestOpen(id, clickX) {
    touch();
    /* clicking the same stage again while she is on her way opens it at once */
    if (seq && seqId === id && !busy && !current) { seq = false; walker.plan = []; walker.act = null; walker.onArrive = null; walker.cat.set("sit"); openNode(id); return; }
    if (seq || busy || current) return;
    seqId = id;
    var btn = nodesEl.querySelector('[data-id="' + id + '"]');
    if (!walker || !guideOn || reduceMotion.matches || !walker.started) { openNode(id); return; }
    seq = true;
    walker.bubble.hide();
    var P = plat(id);
    var x = Math.max(P.x1, Math.min(P.x2, clickX == null ? (P.x1 + P.x2) / 2 : clickX));
    var safety = setTimeout(function () { if (seq) { seq = false; openNode(id); } }, 12000);
    walker.goTo(id, x, "run", function () {
      var cat = walker.cat;
      cat.set("pounce");
      walker.say(pick(G.opening));
      setTimeout(function () {
        cat.set("tap");
        setTimeout(function () { Sfx.pat(); }, 140);
        setTimeout(function () { btn.classList.add("tapped"); }, 140);
        setTimeout(function () {
          btn.classList.remove("tapped");
          cat.set("sit");
          clearTimeout(safety);
          if (seq) { seq = false; openNode(id); }
        }, 340);
      }, 380);
    });
  }

  nodesEl.addEventListener("pointerover", function (e) {
    var b = e.target.closest(".node");
    if (b && !b.contains(e.relatedTarget)) Sfx.hover();
  });
  nodesEl.addEventListener("click", function (e) {
    var b = e.target.closest(".node");
    if (!b) return;
    e.stopPropagation();
    var r = map.getBoundingClientRect();
    requestOpen(b.dataset.id, (e.clientX - r.left) / scale);
  });

  /* Click anywhere on the map: she goes there */
  map.addEventListener("click", function (e) {
    if (e.target.closest(".node") || e.target.closest(".rumi")) return;
    touch();
    if (!walker || !guideOn || seq || !walker.started) return;
    /* while she sulks she won't move; drag her around too fast and she snaps */
    if (walker.sulking) { walker.cat.squash(.1); return; }
    if (walker.drag.hit()) {
      walker.plan = []; walker.onArrive = null; walker.sulking = true;
      if (walker.act && walker.act.type === "jump") walker.madLater = true; /* snap once she lands */
      else { walker.act = null; walker.v = 0; walker.snap(); }
      return;
    }
    var r = map.getBoundingClientRect();
    var t = surfaceAt((e.clientX - r.left) / scale, (e.clientY - r.top) / scale);
    walker.bubble.hide();
    walker.goTo(t.pid, t.x, "run", function () { if (Math.random() < .6) walker.say(pick(G.arrive)); });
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
    if (panel.hidden) Sfx.swoosh(1);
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
    if (!instant) Sfx.swoosh(-1);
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
  $("tbNext").addEventListener("click", function () { openPanel("todo"); });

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
    if (e.target.closest("[data-cp-stay]")) {
      var cpl = detail.querySelector(".complete");
      if (cpl) { cpl.classList.remove("in"); setTimeout(function () { cpl.remove(); }, dur(240)); }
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
      Sfx.pop(true);
      sayDock(G.copied);
      return;
    }
    var pdf = e.target.closest("[data-pdf]");
    if (pdf) { downloadPDF(pdf.dataset.pdf, pdf.dataset.arg); return; }
    var ph = e.target.closest("a[data-ph]");
    if (ph) { e.preventDefault(); sayDock(G.placeholder); }
  }
  detail.addEventListener("click", onContentClick);
  panel.addEventListener("click", onContentClick);

  function onCheck(e) {
    var cb = e.target;
    if (!cb.matches('input[type="checkbox"][data-key]')) return;
    var cp0 = current ? progress(current) : null, wasFull = cp0 && cp0.total && cp0.done === cp0.total;
    store.set(cb.dataset.key, cb.checked ? "1" : null);
    if (cb.checked) markToday();
    if (!cb.checked) Sfx.pop(false);
    else {
      var happy = getHappy(dockCat);
      if (!openCount()) Sfx.fanfare();
      else if (!happy) Sfx.chime();
    }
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
    if (cb.checked && current && this === detail && !wasFull) {
      var sp = progress(current);
      if (sp.total && sp.done === sp.total) { var cid = current; setTimeout(function () { if (current === cid) showComplete(cid); }, dur(500)); }
    }
  }

  /* Stage complete: a short reward card over the stage */
  function showComplete(id) {
    var old = detail.querySelector(".complete");
    if (old) old.remove();
    var p = progress(id), all = progress(), boardDone = all.total && all.done === all.total;
    var conf = "";
    if (!reduceMotion.matches) {
      var cols = ["rgb(var(--road-a))", "rgb(var(--road-b))", "rgb(var(--road-c))", "#ffc21a", "rgb(var(--todo))"];
      for (var i = 0; i < 46; i++) {
        conf += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;background:" + cols[i % cols.length] +
          ";animation-delay:" + (Math.random() * .45).toFixed(2) + "s;animation-duration:" + (1.3 + Math.random()).toFixed(2) + "s;--r:" + Math.round(Math.random() * 720 - 360) + "deg;--dx:" + Math.round(Math.random() * 140 - 70) + 'px"></i>';
      }
    }
    var el = document.createElement("div");
    el.className = "complete";
    el.innerHTML = '<div class="confetti" aria-hidden="true">' + conf + "</div>" +
      '<div class="cp-card" role="status">' +
        '<div class="cp-trophy">' + ART.icons.trophy + "</div>" +
        '<h2 class="cp-title">' + esc(boardDone ? C.ui.boardDone : C.ui.stageDone) + "</h2>" +
        '<div class="cp-sub">' + esc(C.nodes[id].kicker + " · " + C.nodes[id].title) + "</div>" +
        '<div class="cp-stats">' +
          '<div class="cp-stat" style="--c:var(--road-a)"><b>' + p.done + "/" + p.total + "</b><span>" + esc(C.ui.statTasks) + "</span></div>" +
          '<div class="cp-stat" style="--c:var(--road-b)"><b>' + (all.total ? Math.round(all.done / all.total * 100) : 0) + "%</b><span>" + esc(C.ui.statBoard) + "</span></div>" +
          '<div class="cp-stat" style="--c:255, 150, 0"><b>' + streak() + "</b><span>" + esc(C.ui.statStreak) + "</span></div>" +
        "</div>" +
        '<div class="cp-actions"><button class="btn" data-cp-stay>' + esc(C.ui.stay) + "</button>" +
        '<button class="btn primary" data-close>' + ART.icons.back + esc(C.ui.backToMap) + "</button></div>" +
      "</div>";
    var mr = main.getBoundingClientRect();
    el.style.left = mr.left + "px"; el.style.top = mr.top + "px"; el.style.width = mr.width + "px"; el.style.height = mr.height + "px";
    detail.appendChild(el);
    requestAnimationFrame(function () { el.classList.add("in"); });
    if (!boardDone) Sfx.fanfare();
    dockCat.set("excited");
    setTimeout(function () { if (dockCat.state === "excited") dockCat.set("sit"); }, 1500);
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
    Sfx.paper();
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
     START SCREEN: "Pragyan command room". Swipe up or click to enter.
     --------------------------------------------------------------- */
  var intro = $("intro"), introInner = $("introInner"), titleWrap = $("introTitleWrap");
  $("introKicker").textContent = C.meta.title + " · " + C.meta.board;
  $("introTitle").textContent = C.meta.room;
  (function loadPhoto(list) {
    if (!list.length) return;
    var img = $("introImg");
    img.onload = function () { $("introPhoto").hidden = false; };
    img.onerror = function () { loadPhoto(list.slice(1)); };
    img.src = list[0];
  })(["img/intro.jpg", "img/intro.png"]);

  var introCat = window.Rumi.create({ state: "sit", facing: -1 });
  var introSeat = document.createElement("div");
  introSeat.className = "intro-seat";
  introSeat.appendChild(introCat.el);
  $("introTitle").appendChild(introSeat);
  var introBubble = Bubble(introSeat);
  introCat.beforeUpdate = function (dt) {
    if (intro.hidden) { introCat.active = false; return; }
    var r = introCat.el.getBoundingClientRect();
    lookAt(introCat, r.left + r.width / 2, r.top + 10, dt, !briefing && !entered);
    if (!entered) idleLife(introCat, dt, introCat.state === "sit" || introCat.state === "groom");
  };
  function introSide() {
    var r = introSeat.getBoundingClientRect();
    introBubble.el.classList.toggle("edge-r", r.right + 170 > window.innerWidth);
  }
  window.addEventListener("resize", introSide);
  setTimeout(function () { if (!entered) { introSide(); introCat.say(); introBubble.say(G.intro, 60000); } }, dur(900));

  var entered = false, briefing = false, briefTimers = [];
  function enter() {
    if (entered) return;
    entered = true;
    introCat._act = null; introCat.expr = null;
    introCat.set("excited");
    introCat.say();
    introBubble.say(G.introGo, 2000);
    later(function () { if (G.brief && G.brief.length) startBrief(); else finishBrief(); }, dur(1150));
  }
  function later(fn, ms) { briefTimers.push(setTimeout(fn, ms)); }

  /* Rumi sits in the middle and tells you what this is, as captions */
  var briefEl = $("introBrief"), capsEl = $("captions");
  $("briefSkip").textContent = G.briefSkip || "skip";
  function startBrief() {
    briefing = true;
    introBubble.hide();
    intro.classList.add("briefing");
    Sfx.swoosh(1);
    later(function () {
      titleWrap.hidden = true;
      $("introGo").hidden = true;
      $("briefStage").appendChild(introSeat);
      introCat.set("stand"); introCat.facing = 1;
      seatAt(startX(), 0);
      briefEl.hidden = false;
      requestAnimationFrame(function () { briefEl.classList.add("in"); });
      later(function () { Sfx.thunk(); }, dur(120));
      later(function () { Sfx.thunk(); }, dur(260));
      later(stunt, dur(900));
    }, dur(430));
  }
  /* place Rumi on the brief stage (px from the centre of the gap, px up) */
  function startX() {
    var st = $("briefStage"), lb = st.querySelector(".bblock.l");
    return lb ? lb.offsetLeft + lb.offsetWidth * .45 - st.clientWidth / 2 : -110;
  }
  function seatAt(x, y) { introSeat.style.transform = "translate(" + x.toFixed(1) + "px," + (-y).toFixed(1) + "px) scale(var(--seat-s))"; }
  /* the stunt: crouch on the left box, leap, land in a split across the gap */
  function stunt() {
    if (!briefing) return;
    introCat.set("crouch");
    later(function () {
      if (!briefing) return;
      Sfx.hop();
      var t0 = performance.now(), T = reduceMotion.matches ? 1 : 560, x0 = startX();
      introCat.set("air");
      (function fly(now) {
        if (!briefing) return;
        var u = Math.min(1, (now - t0) / T);
        var x = x0 * (1 - u), y = 74 * 4 * u * (1 - u);
        introCat.airVy = u < .5 ? -1 : 1;
        introCat.tiltT = u < .5 ? -14 : 10;
        seatAt(x, y);
        if (u < 1) requestAnimationFrame(fly);
        else {
          introCat.set("split"); introCat.squash(.24);
          Sfx.land(true);
          later(function () { introCat.shades = true; Sfx.drop(); }, dur(450));
          later(function () { caption(0); }, dur(1250));
        }
      })(t0);
    }, dur(320));
  }
  function caption(i) {
    if (!briefing) return;
    var lines = G.brief;
    if (i >= lines.length) { later(finishBrief, dur(1500)); return; }
    var words = fill(lines[i]).split(/\s+/);
    var old = capsEl.querySelectorAll(".cap");
    old.forEach(function (c, k) { c.classList.add("old"); if (k < old.length - 1) c.classList.add("gone"); });
    setTimeout(function () { capsEl.querySelectorAll(".cap.gone").forEach(function (c) { c.remove(); }); }, 500);
    var line = document.createElement("div");
    line.className = "cap";
    Sfx.blip();
    line.innerHTML = words.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join(" ");
    capsEl.appendChild(line);
    var spans = line.querySelectorAll("span"), step = reduceMotion.matches ? 0 : 230;
    spans.forEach(function (sp, k) { later(function () { sp.classList.add("on"); }, k * step + 20); });
    introCat.talk = Math.max(introCat.talk, (words.length * step) / 1000 + .2);
    if (i === 0) introCat.squash(.1);
    later(function () { caption(i + 1); }, words.length * (step || 330) + 520);
  }
  function finishBrief() {
    if (!entered || intro.classList.contains("leaving")) return;
    briefing = false;
    briefTimers.forEach(clearTimeout); briefTimers = [];
    Sfx.swoosh(1);
    intro.classList.add("leaving");
    document.body.classList.remove("intro-on");
    setTimeout(function () { intro.hidden = true; }, dur(760));
    startSite();
  }
  $("briefSkip").addEventListener("click", function (e) { e.stopPropagation(); finishBrief(); });

  var drag = null;
  intro.addEventListener("pointerdown", function (e) { drag = { y: e.clientY, dy: 0 }; });
  intro.addEventListener("pointermove", function (e) {
    if (!drag || entered) return;
    drag.dy = Math.min(0, e.clientY - drag.y);
    introInner.style.transform = "translateY(" + (drag.dy * .4) + "px)";
  });
  intro.addEventListener("pointerup", function () {
    if (!drag) return;
    var dy = drag.dy; drag = null;
    introInner.style.transform = "";
    if (briefing) { if (dy < -50) finishBrief(); return; }
    if (dy < -50 || Math.abs(dy) < 8) enter();
  });
  intro.addEventListener("wheel", function (e) { if (Math.abs(e.deltaY) > 12 && !entered) enter(); }, { passive: true });
  document.addEventListener("keydown", function (e) {
    if (!entered && ["Enter", " ", "ArrowUp", "ArrowDown", "PageDown"].indexOf(e.key) !== -1) { e.preventDefault(); enter(); }
    else if (briefing && ["Enter", "Escape", " "].indexOf(e.key) !== -1) { e.preventDefault(); finishBrief(); }
  });

  function startSite() {
    fit();
    drawIn();
    if (!walker) return;
    walker.started = true;
    var s1 = plat("s1");
    /* she leaps in from the left edge onto Stage 1, then strolls in */
    walker.x = -60; walker.y = s1.y + 110; walker.pid = "s1";
    walker.mode = "trot";
    walker.onArrive = function () { walker.say(pick(G.landing)); };
    if (reduceMotion.matches) { walker.x = s1.x1 + 50; walker.y = s1.y; walker.place(); return; }
    walker.plan = [
      { type: "jump", e: { from: "s1", to: "s1", tx: -60, lx: s1.x1 + 20, y0: s1.y + 110, y1: s1.y } },
      { type: "walk", x: s1.x1 + 62 }
    ];
  }

  fit();
  window.addEventListener("resize", fit);
  walker = new Walker();
  walker.place();
  fit();
  applyGuide();
  if (/[?&]enter\b/.test(location.search)) { intro.hidden = true; document.body.classList.remove("intro-on"); entered = true; startSite(); }

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
