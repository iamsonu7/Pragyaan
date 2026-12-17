/* Pragyan 2026 · the front door.
   Start screen -> Rumi's brief (split across two boxes, shades on, captions)
   -> the password gate, where she stands on the box and keeps kicking it.

   The password is never in this file or anywhere in the site's code. The page
   sends what you type to /api/login, and the server (middleware.js) checks it
   against the SITE_PASSWORD environment variable on Vercel. Only then does it
   hand out a signed cookie, and only with that cookie does it serve the board.
   Opened from disk there is no server, so the gate just opens the board. */
(function () {
  "use strict";
  var I = window.INTRO, G = I.guide;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var Sfx = window.Sfx || { blip: function () {}, hop: function () {}, land: function () {}, swoosh: function () {}, thunk: function () {}, drop: function () {}, angry: function () {}, fanfare: function () {}, chime: function () {}, pop: function () {} };
  var LOCAL = location.protocol === "file:";
  function $(id) { return document.getElementById(id); }
  function dur(ms) { return reduceMotion.matches ? 1 : ms; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fill(str) { return String(str).replace(/\{name\}/g, I.meta.leader || "boss"); }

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
  /* look toward the cursor; turn around if it stays behind her while she sits */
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
  /* small idle life: groom, yawn, glance around */
  function idleLife(cat, dt, sitting) {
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

  /* ---------------------------------------------------------------
     START SCREEN: "Pragyan command room". Swipe up or click to enter.
     --------------------------------------------------------------- */
  var intro = $("intro"), introInner = $("introInner"), titleWrap = $("introTitleWrap");
  $("introKicker").textContent = I.meta.title + " · " + I.meta.board;
  $("introTitle").textContent = I.meta.room;
  (function loadPhoto(list) {
    if (!list.length) return;
    var img = $("introImg");
    img.onload = function () { $("introPhoto").hidden = false; };
    img.onerror = function () { loadPhoto(list.slice(1)); };
    img.src = list[0];
  })(["img/intro.jpg", "img/intro.png"]);

  var cat = window.Rumi.create({ state: "sit", facing: -1 });
  var seat = document.createElement("div");
  seat.className = "intro-seat";
  seat.appendChild(cat.el);
  $("introTitle").appendChild(seat);
  var bubble = Bubble(seat);
  var entered = false, briefing = false, gating = false, timers = [];
  cat.beforeUpdate = function (dt) {
    var r = cat.el.getBoundingClientRect();
    lookAt(cat, r.left + r.width / 2, r.top + 10, dt, !briefing && !entered);
    if (!entered) idleLife(cat, dt, cat.state === "sit" || cat.state === "groom");
  };
  function side() {
    var r = seat.getBoundingClientRect();
    bubble.el.classList.toggle("edge-r", gating || r.right + 170 > window.innerWidth);
  }
  window.addEventListener("resize", side);
  setTimeout(function () { if (!entered) { side(); cat.say(); bubble.say(G.intro, 60000); } }, dur(900));

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function enter() {
    if (entered) return;
    entered = true;
    cat._act = null; cat.expr = null;
    cat.set("excited");
    cat.say();
    bubble.say(G.introGo, 2000);
    later(function () { if (G.brief && G.brief.length) startBrief(); else showGate(); }, dur(1150));
  }

  /* the brief: a split across two boxes, shades on, rolling captions */
  var briefEl = $("introBrief"), capsEl = $("captions");
  $("briefSkip").textContent = G.briefSkip || "skip";
  function startBrief() {
    briefing = true;
    bubble.hide();
    intro.classList.add("briefing");
    Sfx.swoosh(1);
    later(function () {
      titleWrap.hidden = true;
      $("introGo").hidden = true;
      $("briefStage").appendChild(seat);
      cat.set("stand"); cat.facing = 1;
      seatAt(startX(), 0);
      briefEl.hidden = false;
      requestAnimationFrame(function () { briefEl.classList.add("in"); });
      later(function () { Sfx.thunk(); }, dur(120));
      later(function () { Sfx.thunk(); }, dur(260));
      later(stunt, dur(900));
    }, dur(430));
  }
  function startX() {
    var st = $("briefStage"), lb = st.querySelector(".bblock.l");
    return lb ? lb.offsetLeft + lb.offsetWidth * .45 - st.clientWidth / 2 : -110;
  }
  function seatAt(x, y) { seat.style.transform = "translate(" + x.toFixed(1) + "px," + (-y).toFixed(1) + "px) scale(var(--seat-s))"; }
  function stunt() {
    if (!briefing) return;
    cat.set("crouch");
    later(function () {
      if (!briefing) return;
      Sfx.hop();
      var t0 = performance.now(), T = reduceMotion.matches ? 1 : 560, x0 = startX();
      cat.set("air");
      (function fly(now) {
        if (!briefing) return;
        var u = Math.min(1, (now - t0) / T);
        var x = x0 * (1 - u), y = 74 * 4 * u * (1 - u);
        cat.airVy = u < .5 ? -1 : 1;
        cat.tiltT = u < .5 ? -14 : 10;
        seatAt(x, y);
        if (u < 1) requestAnimationFrame(fly);
        else {
          cat.set("split"); cat.squash(.24);
          Sfx.land(true);
          later(function () { cat.shades = true; Sfx.drop(); }, dur(450));
          later(function () { caption(0); }, dur(1250));
        }
      })(t0);
    }, dur(320));
  }
  function caption(i) {
    if (!briefing) return;
    var lines = G.brief;
    if (i >= lines.length) { later(showGate, dur(1500)); return; }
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
    cat.talk = Math.max(cat.talk, (words.length * step) / 1000 + .2);
    if (i === 0) cat.squash(.1);
    later(function () { caption(i + 1); }, words.length * (step || 330) + 520);
  }
  $("briefSkip").addEventListener("click", function (e) { e.stopPropagation(); showGate(); });

  /* ---------------------------------------------------------------
     THE GATE: Rumi on the password box, kicking it, over and over.
     --------------------------------------------------------------- */
  var gate = $("gate"), form = $("gateForm"), box = $("gateBox"), pass = $("gatePass"), msg = $("gateMsg"), go = $("gateGo");
  $("gateKicker").textContent = G.gateKicker;
  $("gateTitle").textContent = G.gateTitle;
  $("gateLabel").textContent = G.gateLabel;
  pass.setAttribute("aria-label", G.gateLabel);
  go.textContent = G.gateGo;
  var kicks = 0, misses = 0, busy = false, idleTimer = null;

  function showGate() {
    if (gating) return;
    gating = true; briefing = false; entered = true;
    timers.forEach(clearTimeout); timers = [];
    titleWrap.hidden = true;
    $("introGo").hidden = true;
    intro.classList.add("briefing");
    briefEl.classList.remove("in");
    Sfx.swoosh(1);
    setTimeout(function () {
      briefEl.hidden = true;
      $("gateStage").appendChild(seat);
      seat.style.transform = "";
      cat.shades = true;
      cat.facing = -1;
      cat.set("kick");
      gate.hidden = false;
      requestAnimationFrame(function () { gate.classList.add("in"); });
      side();
      setTimeout(function () { cat.say(); bubble.say(G.gate, 6000); }, dur(500));
      setTimeout(function () { try { pass.focus({ preventScroll: true }); } catch (e) { pass.focus(); } }, dur(650));
      idleTimer = setInterval(function () { if (!busy && cat.state === "kick" && bubble.el.hidden) { cat.say(); bubble.say(pick(G.gateIdle), 3400); } }, 7000);
    }, dur(420));
  }
  /* every kick thuds the box; the sound only on some, so it stays quiet */
  cat.onKick = function () {
    kicks++;
    box.classList.remove("thud"); void box.offsetWidth; box.classList.add("thud");
    if (kicks % 3 === 1) Sfx.thunk();
  };

  function say(text, ms) { cat.say(); bubble.say(text, ms); }
  function wrong() {
    misses++;
    pass.value = "";
    box.classList.remove("wrong"); void box.offsetWidth; box.classList.add("wrong");
    msg.classList.add("bad");
    if (misses % 3 === 0) {
      /* three misses: she loses it (the owner's car sound), then calms down */
      msg.textContent = "";
      cat.set("angry"); cat.squash(.16);
      Sfx.angry();
      say(pick(G.gateAngry), 3000);
      setTimeout(function () { cat.set("kick"); say(G.gateCalm, 2600); pass.focus(); }, 3400);
    } else {
      var line = pick(G.gateWrong);
      msg.textContent = line;
      say(line, 2600);
      pass.focus();
    }
  }
  function opened() {
    cat.set("excited");
    cat.shades = false;
    box.classList.add("ok");
    msg.classList.remove("bad");
    msg.textContent = "";
    say(G.gateOk, 2000);
    Sfx.fanfare();
    clearInterval(idleTimer);
    setTimeout(function () { location.replace(LOCAL ? "index.html" : "/"); }, dur(650));
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (busy) return;
    var value = pass.value;
    if (LOCAL) { say(G.gateLocal, 2000); setTimeout(opened, dur(900)); return; }
    if (!value) { pass.focus(); return; }
    busy = true; go.disabled = true;
    msg.classList.remove("bad");
    msg.textContent = G.gateBusy;
    fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ password: value })
    }).then(function (res) {
      busy = false; go.disabled = false;
      if (res.ok) opened();
      else if (res.status === 401) wrong();
      else {
        var help = res.status === 503 ? G.gateNoPass : res.status === 404 || res.status === 405 ? G.gateNoServer : G.gateFail;
        msg.classList.add("bad"); msg.textContent = help.replace("{code}", res.status);
        say(G.gateError, 2600);
      }
    }).catch(function () {
      busy = false; go.disabled = false;
      msg.classList.add("bad"); msg.textContent = G.gateError + " (no connection)";
    });
  });
  /* keep clicks and keys inside the gate from reaching the start screen */
  gate.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
  gate.addEventListener("pointerup", function (e) { e.stopPropagation(); });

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
    if (gating) return;
    if (briefing) { if (dy < -50) showGate(); return; }
    if (dy < -50 || Math.abs(dy) < 8) enter();
  });
  intro.addEventListener("wheel", function (e) { if (Math.abs(e.deltaY) > 12 && !entered) enter(); }, { passive: true });
  document.addEventListener("keydown", function (e) {
    if (gating) return;
    if (!entered && ["Enter", " ", "ArrowUp", "ArrowDown", "PageDown"].indexOf(e.key) !== -1) { e.preventDefault(); enter(); }
    else if (briefing && ["Enter", "Escape", " "].indexOf(e.key) !== -1) { e.preventDefault(); showGate(); }
  });
  /* ?gate jumps straight to the password box (handy after a logout) */
  if (/[?&]gate\b/.test(location.search)) { entered = true; showGate(); }
})();
