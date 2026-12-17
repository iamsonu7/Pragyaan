/* Pragyan 2026 · Sponsorship Board · layout and behaviour.
   Content lives in js/content.js. */
(function () {
  "use strict";

  var C = window.CONTENT;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------------------------------------------------------
     MAP LAYOUT (logical units; the whole map is scaled to fit)
     --------------------------------------------------------------- */
  var W = 1576, H = 910;
  var BW = 168, BH = 124;
  var ROW = { A: 200, B: 440, C: 680 };
  var X = { s1: 32, s2: 244, pro: 492, out: 704, s5: 952, s6: 1164, s7: 1376 };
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
    { id: "warm", x: X.pro, y: 790, w: X.out + BW - X.pro, h: 96, minor: true, order: 9 }
  ];

  function roadPaths() {
    var r = X.s2 + BW, l = X.pro, mid = (r + l) / 2;
    var r2 = X.out + BW, l2 = X.s5, mid2 = (r2 + l2) / 2;
    var cx1 = X.s1 + BW / 2, cx7 = X.s7 + BW / 2, topY = ROW.B - BH / 2;
    var top = 48, rad = 20;
    var p = [
      { d: "M" + (X.s1 + BW) + " " + ROW.B + " H" + X.s2, cls: "shared", order: 1 },
      { d: "M" + (X.s5 + BW) + " " + ROW.B + " H" + X.s6, cls: "shared", order: 9 },
      { d: "M" + (X.s6 + BW) + " " + ROW.B + " H" + X.s7, cls: "shared", order: 11 },
      { d: "M" + cx7 + " " + topY + " V" + (top + rad) + " Q" + cx7 + " " + top + " " + (cx7 - rad) + " " + top +
           " H" + (cx1 + rad) + " Q" + cx1 + " " + top + " " + cx1 + " " + (top + rad) + " V" + topY,
        cls: "return", order: 13 },
      { d: "M" + (X.s2 + BW / 2) + " " + (ROW.B + BH / 2) + " V" + (ROW.C - BH / 2), cls: "link", order: 9 },
      { d: "M" + (X.pro + BW / 2) + " " + (ROW.C + BH / 2) + " V790", cls: "link", order: 9 }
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
          '<span class="chev" aria-hidden="true"></span><span class="sec-name">' + fmt(s.title) + "</span>" +
          (s.todo ? '<span class="tag todo">To-do</span>' : "") +
        "</button>" +
        '<div class="sec-body" id="' + id + '"><div><div class="sec-content">' +
          (s.note ? '<p class="note">' + fmt(s.note) + "</p>" : "") +
          (s.table ? tableHTML(s.table) : "") +
          listHTML(s.items) +
        "</div></div></div></div>";
    }).join("");
  }
  function countTodo(node) {
    var n = 0;
    (node.sections || []).forEach(function (s) { if (s.todo) n++; });
    if (node.includeOutreachCommon) C.outreachCommon.sections.forEach(function (s) { if (s.todo) n++; });
    return n;
  }
  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0; }
    return (h >>> 0).toString(36);
  }
  function dur(ms) { return reduceMotion.matches ? 1 : ms; }
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------------------------------------------------------------
     SHELL
     --------------------------------------------------------------- */
  var main = $("main"), mapScroll = $("mapScroll"), viewport = $("mapViewport"), map = $("map");
  var detail = $("detail"), detailInner = $("detailInner");
  var panel = $("panel"), panelInner = $("panelInner");

  $("brandTitle").textContent = C.meta.title;
  $("brandSub").textContent = C.meta.board;
  $("brandVer").textContent = C.meta.version;
  $("goal").textContent = C.meta.goal;
  $("ownerMark").textContent = C.meta.owner.label;
  $("ownerMark").href = C.meta.owner.href;

  $("legend").innerHTML = ["A", "B", "C"].map(function (k) {
    return '<span style="--c:' + ROAD_VAR[k] + '"><i></i>' + esc(C.roads[k].name) + "</span>";
  }).join("") + '<span style="--c:var(--neutral)"><i style="opacity:.45"></i>Shared</span>';

  /* Sidebar */
  var tools = $("tools");
  tools.innerHTML = C.panels.map(function (p) {
    return '<button class="tool" data-panel="' + p.id + '" aria-pressed="false"><span>' + esc(p.label) + "</span>" +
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
    return '<path class="road ' + (p.cls || "") + '" d="' + p.d + '" style="--c:' + c + '" data-order="' + p.order + '"/>';
  }).join("");
  ["A", "B", "C"].forEach(function (k) {
    svgHTML += '<text class="road-name" x="' + X.pro + '" y="' + (ROW[k] - BH / 2 - 14) + '" style="fill:rgba(' + ROAD_VAR[k] + ',.85)">' +
      k + " · " + esc(C.roads[k].name) + "</text>";
  });
  svgHTML += '<text class="road-label" x="' + (W / 2) + '" y="38" text-anchor="middle">return road · this year\u2019s data feeds next year\u2019s Stage 1</text>';
  svg.innerHTML = svgHTML;

  var nodesEl = $("nodes");
  nodesEl.innerHTML = LAYOUT.map(function (L) {
    var n = C.nodes[L.id];
    if (!n) return "";
    var c = L.road ? ROAD_VAR[L.road] : ROAD_VAR.N;
    var todo = countTodo(n);
    return '<button class="node' + (L.minor ? " minor" : "") + '" data-id="' + L.id + '" data-order="' + L.order + '"' +
      (L.road ? "" : " data-shared") +
      ' style="--c:' + c + ";left:" + L.x + "px;top:" + L.y + "px;width:" + (L.w || BW) + "px;height:" + (L.h || BH) + 'px"' +
      ' aria-label="' + esc(n.kicker + ": " + n.title + ". " + (n.tagline || "")) + '">' +
      '<span class="node-top"><span class="node-kicker">' + esc(n.kicker.replace(/^Road [A-Z] · /, "")) + "</span>" +
      (todo ? '<span class="tag todo">' + todo + " to-do</span>" : "") + "</span>" +
      '<span class="node-title">' + esc(n.title) + "</span>" +
      '<span class="node-tag">' + esc(n.tagline || "") + "</span>" +
      "</button>";
  }).join("");

  /* Fit the map to the available space */
  function fit() {
    var aw = mapScroll.clientWidth - 40, ah = mapScroll.clientHeight - 24;
    var min = window.innerWidth < 760 ? 0.7 : 0.55;
    var s = Math.max(min, Math.min(1.2, Math.min(aw / W, ah / H)));
    map.style.transform = "scale(" + s + ")";
    viewport.style.width = Math.round(W * s) + "px";
    viewport.style.height = Math.round(H * s) + "px";
  }
  fit();
  window.addEventListener("resize", fit);

  /* Road draw-in on first load */
  (function drawIn() {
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
        setTimeout(function () { map.classList.remove("is-loading"); }, 14 * step + 800);
        setTimeout(function () {
          paths.forEach(function (p) { p.style.strokeDasharray = ""; p.style.strokeDashoffset = ""; p.style.transition = ""; });
          nodes.forEach(function (n) { n.classList.remove("is-shown"); });
        }, 14 * step + 900);
      });
    });
  })();

  /* ---------------------------------------------------------------
     DETAIL: zoom a stage to fill the screen
     --------------------------------------------------------------- */
  var current = null, busy = false;

  function renderDetail(id) {
    var n = C.nodes[id];
    var road = (LAYOUT.filter(function (l) { return l.id === id; })[0] || {}).road;
    var accent = road ? ROAD_VAR[road] : ROAD_VAR.N;
    detail.style.setProperty("--accent", accent);
    var html = '<div class="d-head"><div class="d-head-text">' +
      '<div class="d-kicker">' + esc(n.kicker) + (road ? " · " + esc(C.roads[road].name) : "") + "</div>" +
      '<h1 class="d-title" id="detailTitle">' + esc(n.title) + "</h1>" +
      '<div class="d-tag">' + esc(n.tagline || "") + "</div></div>" +
      '<div class="d-actions"><button class="btn" data-expand>Expand all</button>' +
      '<button class="btn" data-close>\u2190 Map<kbd>Esc</kbd></button></div></div>' +
      sectionsHTML(n.sections, true);
    if (n.includeOutreachCommon) {
      html += '<div class="group-title">' + esc(C.outreachCommon.title) + "</div>" + sectionsHTML(C.outreachCommon.sections, false);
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
    var L = LAYOUT.filter(function (l) { return l.id === id; })[0];
    var accent = L.road ? ROAD_VAR[L.road] : ROAD_VAR.N;
    var from = relRect(btn);
    var full = { left: 0, top: 0, width: main.clientWidth, height: main.clientHeight };

    // Push the map gently toward the box while it fades.
    var sr = mapScroll.getBoundingClientRect(), br = btn.getBoundingClientRect();
    mapScroll.style.transformOrigin = (br.left - sr.left + br.width / 2) + "px " + (br.top - sr.top + br.height / 2) + "px";
    mapScroll.style.transitionDuration = dur(520) + "ms";
    mapScroll.style.transform = "scale(1.08)";
    mapScroll.style.opacity = "0";

    renderDetail(id);
    var frame = makeFrame(accent);
    var anim = frame.animate([
      { left: from.left + "px", top: from.top + "px", width: from.width + "px", height: from.height + "px", borderRadius: "14px", opacity: 1 },
      { left: full.left + "px", top: full.top + "px", width: full.width + "px", height: full.height + "px", borderRadius: "0px", opacity: 1 }
    ], { duration: dur(520), easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" });

    anim.onfinish = function () {
      detail.hidden = false;
      mapScroll.setAttribute("aria-hidden", "true");
      requestAnimationFrame(function () {
        detail.classList.add("is-in");
        frame.remove();
        var c = detail.querySelector("[data-close]");
        if (c) c.focus({ preventScroll: true });
        busy = false;
      });
    };
  }

  function closeNode() {
    if (busy || !current) return;
    busy = true;
    var id = current;
    var btn = nodesEl.querySelector('[data-id="' + id + '"]');
    var L = LAYOUT.filter(function (l) { return l.id === id; })[0];
    var accent = L.road ? ROAD_VAR[L.road] : ROAD_VAR.N;
    detail.classList.remove("is-in");

    setTimeout(function () {
      detail.hidden = true;
      mapScroll.removeAttribute("aria-hidden");
      mapScroll.style.transform = "";
      mapScroll.style.opacity = "";
      var frame = makeFrame(accent);
      // Measure the box where it will land (map transform is being reset).
      var prev = mapScroll.style.transition;
      mapScroll.style.transition = "none";
      var to = relRect(btn);
      mapScroll.style.transform = "scale(1.08)";
      mapScroll.style.opacity = "0";
      void mapScroll.offsetWidth;
      mapScroll.style.transition = prev;
      mapScroll.style.transitionDuration = dur(480) + "ms";
      mapScroll.style.transform = "";
      mapScroll.style.opacity = "";

      var anim = frame.animate([
        { left: "0px", top: "0px", width: main.clientWidth + "px", height: main.clientHeight + "px", borderRadius: "0px", opacity: 1 },
        { left: to.left + "px", top: to.top + "px", width: to.width + "px", height: to.height + "px", borderRadius: "14px", opacity: 1, offset: 0.92 },
        { left: to.left + "px", top: to.top + "px", width: to.width + "px", height: to.height + "px", borderRadius: "14px", opacity: 0 }
      ], { duration: dur(500), easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" });
      anim.onfinish = function () {
        frame.remove();
        current = null;
        busy = false;
        btn.focus({ preventScroll: true });
      };
    }, dur(160));
  }

  nodesEl.addEventListener("click", function (e) {
    var b = e.target.closest(".node");
    if (b) openNode(b.dataset.id);
  });

  /* ---------------------------------------------------------------
     PANELS (sidebar)
     --------------------------------------------------------------- */
  var currentPanel = null;

  function renderPanel(p) {
    var html = '<div class="d-head"><div class="d-head-text">' +
      '<div class="d-kicker">Tools</div>' +
      '<h1 class="d-title" id="panelTitle">' + esc(p.title) + "</h1>" +
      (p.intro && p.type !== "prompts" ? '<div class="d-tag">' + fmt(p.intro) + "</div>" : "") +
      '</div><div class="d-actions">' +
      (p.sections && p.sections.length > 1 ? '<button class="btn" data-expand>Expand all</button>' : "") +
      '<button class="btn" data-close>Close<kbd>Esc</kbd></button></div></div>';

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
      html += p.groups.map(function (g) {
        if (g.parked) {
          return '<div class="todo-group parked"><div class="group-title">' + fmt(g.title) + "</div>" + listHTML(g.items) + "</div>";
        }
        return '<div class="todo-group' + (g.highlight ? " hl" : "") + '"><div class="group-title">' + fmt(g.title) + "</div>" +
          g.items.map(function (it) {
            var key = "pragyan.todo." + hashStr(itemText(it));
            var checked = store.get(key) === "1";
            return '<label class="check"><input type="checkbox" data-key="' + key + '"' + (checked ? " checked" : "") + ">" +
              '<span class="check-text">' + fmt(itemText(it)) + (it.sub ? listHTML(it.sub) : "") + "</span></label>";
          }).join("") + "</div>";
      }).join("");
    } else {
      html += sectionsHTML(p.sections, true);
    }
    panelInner.innerHTML = html;
    panel.scrollTop = 0;
  }

  function openPanel(id) {
    var p = C.panels.filter(function (x) { return x.id === id; })[0];
    if (!p || busy) return;
    if (current) { instantCloseNode(); }
    if (currentPanel === id) { closePanel(); return; }
    currentPanel = id;
    renderPanel(p);
    tools.querySelectorAll(".tool").forEach(function (t) { t.setAttribute("aria-pressed", t.dataset.panel === id ? "true" : "false"); });
    var wasOpen = !panel.hidden;
    panel.hidden = false;
    mapScroll.setAttribute("aria-hidden", "true");
    if (wasOpen) {
      panel.classList.remove("is-in");
      void panel.offsetWidth;
    }
    requestAnimationFrame(function () { panel.classList.add("is-in"); });
  }

  function closePanel(instant) {
    if (panel.hidden) return;
    var id = currentPanel;
    currentPanel = null;
    tools.querySelectorAll(".tool").forEach(function (t) { t.setAttribute("aria-pressed", "false"); });
    panel.classList.remove("is-in");
    mapScroll.removeAttribute("aria-hidden");
    var done = function () { if (!currentPanel) panel.hidden = true; };
    if (instant) done(); else setTimeout(done, dur(200));
    if (!instant) {
      var t = tools.querySelector('[data-panel="' + id + '"]');
      if (t) t.focus({ preventScroll: true });
    }
  }

  function instantCloseNode() {
    detail.classList.remove("is-in");
    detail.hidden = true;
    mapScroll.style.transitionDuration = "0ms";
    mapScroll.style.transform = "";
    mapScroll.style.opacity = "";
    mapScroll.removeAttribute("aria-hidden");
    current = null;
  }

  tools.addEventListener("click", function (e) {
    var b = e.target.closest(".tool");
    if (b) openPanel(b.dataset.panel);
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
      ex.textContent = allOpen ? "Expand all" : "Collapse all";
      return;
    }
    var cp = e.target.closest("[data-copy]");
    if (cp) {
      var p = C.panels.filter(function (x) { return x.type === "prompts"; })[0];
      copyText(p.prompts[+cp.dataset.copy].text, cp);
      return;
    }
    var ph = e.target.closest("a[data-ph]");
    if (ph) { e.preventDefault(); }
  }
  detail.addEventListener("click", onContentClick);
  panel.addEventListener("click", onContentClick);

  panel.addEventListener("change", function (e) {
    var cb = e.target;
    if (cb.matches('input[type="checkbox"][data-key]')) {
      store.set(cb.dataset.key, cb.checked ? "1" : null);
      updateTodoCount();
    }
  });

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
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok, fallback);
    } else {
      fallback();
    }
  }

  function updateTodoCount() {
    var p = C.panels.filter(function (x) { return x.type === "todo"; })[0];
    if (!p) return;
    var left = 0;
    p.groups.forEach(function (g) {
      if (g.parked) return;
      g.items.forEach(function (it) { if (store.get("pragyan.todo." + hashStr(itemText(it))) !== "1") left++; });
    });
    var el = tools.querySelector("[data-todo-count]");
    if (el) el.textContent = left ? String(left) : "";
  }
  updateTodoCount();

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (current) closeNode();
    else if (currentPanel) closePanel();
  });

  /* Offline: cache the board when served over http(s). Opening the file locally works without it. */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
