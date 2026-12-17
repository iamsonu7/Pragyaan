/* Rumi · a small blue kitten, drawn and animated procedurally.
   Every part is computed each frame: the spine bends, legs are solved with
   two-bone IK, paws follow a real walk/run gait, the tail is a lagging chain.
   Poses blend into each other, so nothing snaps. */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var K = 0.74; // screen px per cat unit (the cat is ~50px long)
  var COL = {
    body: "#7eb1ff", body2: "#6aa1fb", dark: "#4f82e6", far: "#6194ee",
    light: "#eef5ff", pink: "#ffb1cb", nose: "#ff86ad", eye: "#13204a", line: "#3d63b8"
  };

  function mk(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function damp(rate, dt) { return 1 - Math.exp(-rate * dt); }
  function f(n) { return Math.round(n * 100) / 100; }
  var D2R = Math.PI / 180;

  /* Poses (cat units, y down, ground at y = 0, facing right).
     hx,hy hip · sx,sy shoulder · arch spine · rh,rs radii · hdx,hdy head offset from shoulder
     hr head tilt · tb tail base angle · tc tail curl per segment · ts tail sway · ear ear angle */
  var STAND = { hx: -11, hy: -17, sx: 11, sy: -16.6, arch: 1.2, rh: 6, rs: 6.3, hdx: 7, hdy: -7.2, hr: 0, tb: -118, tc: 9, ts: 5, ear: 0 };
  function pose(over) { var p = {}; for (var k in STAND) p[k] = STAND[k]; for (k in over) p[k] = over[k]; return p; }
  var POSES = {
    stand: STAND,
    walk: STAND,
    run: pose({ hx: -12, hy: -16, sx: 12.5, sy: -15.6, arch: .4, hdx: 8, hdy: -6, hr: 5, tb: -162, tc: 4, ts: 4, ear: -7 }),
    sit: pose({ hx: -7.5, hy: -7.4, sx: 5, sy: -19.6, arch: -.4, rh: 7, rs: 5.8, hdx: 4, hdy: -9.4, tb: -215, tc: -30, ts: 3 }),
    groom: pose({ hx: -7.5, hy: -7.4, sx: 5, sy: -19.2, arch: -.2, rh: 7, rs: 5.8, hdx: 4.6, hdy: -8.4, hr: 20, tb: -215, tc: -30, ts: 2 }),
    crouch: pose({ hx: -11, hy: -11.6, sx: 11, sy: -9.6, arch: 2.6, rh: 6.2, rs: 6.2, hdx: 9, hdy: -3.6, hr: 6, tb: -186, tc: -2, ts: 7, ear: -10 }),
    pounce: pose({ hx: -11, hy: -15.2, sx: 11.5, sy: -9, arch: -1.8, rs: 6.2, hdx: 9.5, hdy: -3.2, hr: 4, tb: -150, tc: -6, ts: 15, ear: -12 }),
    tap: pose({ hx: -10, hy: -14, sx: 13.5, sy: -11, arch: -1, hdx: 9, hdy: -4, hr: 8, tb: -140, tc: 3, ts: 8, ear: 4 }),
    air: pose({ hx: -13.5, hy: -16, sx: 13.5, sy: -16, arch: -1.6, rh: 5.8, rs: 6, hdx: 8.5, hdy: -6, tb: -178, tc: 1, ts: 2, ear: -8 }),
    loaf: pose({ hx: -9, hy: -6.6, sx: 8, sy: -7, arch: 1.6, rh: 6.6, rs: 6.4, hdx: 7, hdy: -3.8, hr: 9, tb: -215, tc: -30, ts: 1, ear: -4 }),
    excited: pose({ hdy: -8, hr: -6, tb: -98, tc: 6, ts: 11, ear: 8 }),
    /* angry: arched back, head low, ears flat, tail straight up */
    angry: pose({ hx: -10.5, hy: -18.2, sx: 10, sy: -16.4, arch: 5.6, rh: 6.2, rs: 6.2, hdx: 7.6, hdy: -4.6, hr: 10, tb: -84, tc: 3, ts: 4, ear: -30 }),
    /* the stunt: a full split across a gap, front paws on one box, hind paws on the other */
    split: pose({ hx: -14.5, hy: -13.4, sx: 14.5, sy: -14.2, arch: .2, rh: 5.8, rs: 6, hdx: 4.5, hdy: -8.6, hr: -5, tb: -96, tc: 12, ts: 9, ear: 6 }),
    /* the lock screen: standing, leaning forward a little, kicking the box with a hind paw */
    kick: pose({ hx: -11, hy: -16.2, sx: 11.4, sy: -15.2, arch: .6, hdx: 7.6, hdy: -6.6, hr: 4, tb: -128, tc: 7, ts: 10, ear: 3 })
  };
  var KICK_T = .56; /* seconds per kick */

  var TAIL_N = 7, TAIL_SEG = 3.35;
  var uid = 0;

  function Cat(opts) {
    opts = opts || {};
    var s = this;
    s.id = "rumi" + (++uid);
    s.state = opts.state || "sit";
    s.cur = {}; var P = POSES[s.state];
    for (var k in P) s.cur[k] = P[k];
    s.t = Math.random() * 10;
    s.speed = 0; s.gs = 0; s.phase = 0; s.gaitAmt = 0;
    s.facing = opts.facing || 1; s.fc = s.facing;
    s.tilt = 0; s.tiltT = 0; s.airVy = 0;
    s.sq = 0; s.sqV = 0;
    s.hop = 0; s.exAmt = 0;
    s.look = { x: 0, y: 0 }; s.lookS = { x: 0, y: 0 };
    s.hrx = 0;
    s.blinkT = 2 + Math.random() * 3; s.blink = 0;
    s.earT = 3 + Math.random() * 4; s.earTw = 0;
    s.talk = 0;
    s.sleep = 0;
    s.tapPhase = 0;
    s.expr = null;
    s.shades = false; s.shadesY = -16;
    s.angAmt = 0;
    s.happyT = 0; s.blushAmt = 0;
    s.tail = []; for (var i = 0; i < TAIL_N; i++) s.tail.push(s.cur.tb + s.cur.tc * i);
    s.paws = null;
    s.shadow = 1;
    s.build();
  }

  Cat.prototype.build = function () {
    var s = this, id = s.id;
    var wrap = document.createElement("div");
    wrap.className = "rumi";
    var svg = mk("svg", { viewBox: "-34 -46 68 54", width: f(68 * K), height: f(54 * K), "aria-hidden": "true", class: "rumi-svg" });
    var defs = mk("defs", {}, svg);
    var g1 = mk("linearGradient", { id: id + "b", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    mk("stop", { offset: 0, "stop-color": "#93c0ff" }, g1); mk("stop", { offset: 1, "stop-color": COL.body2 }, g1);
    var g2 = mk("radialGradient", { id: id + "h", cx: .42, cy: .35, r: .75 }, defs);
    mk("stop", { offset: 0, "stop-color": "#9cc6ff" }, g2); mk("stop", { offset: 1, "stop-color": COL.body2 }, g2);

    s.sh = mk("ellipse", { cx: 0, cy: .8, rx: 12, ry: 1.9, fill: "rgba(40,70,140,.22)" }, svg);
    s.root = mk("g", {}, svg);
    s.inner = mk("g", {}, s.root);
    var I = s.inner;
    var leg = function (c, w) { return mk("path", { fill: "none", stroke: c, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, I); };
    var paw = function (c) { return mk("ellipse", { rx: 2.5, ry: 1.65, fill: c }, I); };

    s.tailP = mk("path", { fill: "none", stroke: "url(#" + id + "b)", "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, I);
    s.tailTip = mk("path", { fill: "none", stroke: COL.dark, "stroke-width": 3.3, "stroke-linecap": "round", "stroke-linejoin": "round" }, I);
    s.lHF = leg(COL.far, 4.4); s.pHF = paw("#d3e4ff");
    s.lFF = leg(COL.far, 4); s.pFF = paw("#d3e4ff");
    s.body = mk("path", { fill: "url(#" + id + "b)" }, I);
    s.stripe = mk("path", { fill: "none", stroke: COL.dark, "stroke-width": 1.3, "stroke-linecap": "round", opacity: .55 }, I);
    s.chest = mk("ellipse", { rx: 3.1, ry: 3.7, fill: COL.light, opacity: .95 }, I);
    s.haunch = mk("ellipse", { fill: COL.body2 }, I);
    s.lHN = leg(COL.body, 4.6); s.pHN = paw(COL.light);
    s.lFN = leg(COL.body, 4.2); s.pFN = paw(COL.light);

    var H = s.head = mk("g", {}, I);
    s.earL = mk("g", {}, H);
    mk("path", { d: "M -8.8 -2.8 Q -10 -11.6 -8.6 -13.4 Q -4.6 -10.8 -2.4 -7.4 Z", fill: COL.body, stroke: COL.body, "stroke-width": 1.4, "stroke-linejoin": "round" }, s.earL);
    mk("path", { d: "M -7.6 -4.6 Q -8.3 -10 -7.6 -11.2 Q -5.2 -9.6 -4 -7.4 Z", fill: COL.pink }, s.earL);
    s.earR = mk("g", {}, H);
    mk("path", { d: "M 3.6 -7.6 Q 7.2 -11.6 10.4 -12.8 Q 11.2 -8.6 10.4 -3.2 Z", fill: COL.body, stroke: COL.body, "stroke-width": 1.4, "stroke-linejoin": "round" }, s.earR);
    mk("path", { d: "M 5.4 -7.4 Q 7.6 -10 9.4 -10.8 Q 9.9 -8.2 9.4 -5.4 Z", fill: COL.pink }, s.earR);
    mk("path", { d: "M -9.6 1 C -9.6 -6.2 -5 -8.4 .6 -8.4 C 6.2 -8.4 10.8 -6.2 10.8 1 C 10.8 6.4 6.4 8.6 .6 8.6 C -5.2 8.6 -9.6 6.4 -9.6 1 Z", fill: "url(#" + id + "h)" }, H);
    mk("path", { d: "M -.4 -8 L .2 -5.2 M 2.2 -8.2 L 2.2 -5.4 M 4.6 -7.9 L 4.1 -5.2", stroke: COL.dark, "stroke-width": .9, "stroke-linecap": "round", opacity: .5 }, H);
    mk("ellipse", { cx: 1.6, cy: 3.9, rx: 3.9, ry: 2.6, fill: COL.light }, H);
    s.blushL = mk("ellipse", { cx: -5.6, cy: 3.4, rx: 1.8, ry: 1.1, fill: COL.pink, opacity: .75 }, H);
    s.blushR = mk("ellipse", { cx: 8.7, cy: 3.4, rx: 1.6, ry: 1.05, fill: COL.pink, opacity: .75 }, H);
    s.eyes = mk("g", {}, H);
    s.eyeL = mk("ellipse", { cx: -2.4, cy: .1, rx: 2.15, ry: 2.75, fill: COL.eye }, s.eyes);
    s.eyeR = mk("ellipse", { cx: 5.4, cy: .1, rx: 2.0, ry: 2.65, fill: COL.eye }, s.eyes);
    s.hiL = mk("circle", { cx: -1.6, cy: -.9, r: .85, fill: "#fff" }, s.eyes);
    s.hiR = mk("circle", { cx: 6.1, cy: -.9, r: .8, fill: "#fff" }, s.eyes);
    s.hiL2 = mk("circle", { cx: -3, cy: 1.1, r: .38, fill: "#fff", opacity: .8 }, s.eyes);
    s.hiR2 = mk("circle", { cx: 4.8, cy: 1.1, r: .36, fill: "#fff", opacity: .8 }, s.eyes);
    s.brows = mk("path", { d: "M -5 -3.4 L -.6 -1.9 M 7.8 -3.4 L 3.6 -1.9", fill: "none", stroke: COL.eye, "stroke-width": 1.2, "stroke-linecap": "round", opacity: 0 }, H);
    s.happy = mk("path", { d: "M -4.4 .9 Q -2.4 -1.9 -.4 .9 M 3.5 .9 Q 5.4 -1.9 7.3 .9", fill: "none", stroke: COL.eye, "stroke-width": 1.25, "stroke-linecap": "round" }, H);
    s.closed = mk("path", { d: "M -4.4 .6 Q -2.4 1.9 -.4 .6 M 3.5 .6 Q 5.4 1.9 7.3 .6", fill: "none", stroke: COL.eye, "stroke-width": 1.1, "stroke-linecap": "round" }, H);
    mk("path", { d: "M .7 2.5 Q 1.6 1.9 2.5 2.5 Q 1.6 3.6 .7 2.5 Z", fill: COL.nose }, H);
    /* "deal with it" shades, only worn for the intro stunt */
    s.shadesG = mk("g", { opacity: 0 }, H);
    mk("path", { d: "M -5.9 -1.9 H .9 V .4 Q .9 2.9 -2.5 2.9 Q -5.9 2.9 -5.9 .4 Z M 2.1 -1.9 H 8.9 V .4 Q 8.9 2.9 5.5 2.9 Q 2.1 2.9 2.1 .4 Z M .9 -1.4 H 2.1 M -5.9 -1.6 L -9.2 -2.6 M 8.9 -1.6 L 10.6 -2.4", fill: "#101a38", stroke: "#101a38", "stroke-width": .7, "stroke-linejoin": "round" }, s.shadesG);
    mk("path", { d: "M -4.6 -1 L -3.2 -1 L -4.4 .6 Z M 3.4 -1 L 4.8 -1 L 3.6 .6 Z", fill: "#ffffff", opacity: .7 }, s.shadesG);
    s.mouthW = mk("path", { d: "M .1 4.2 Q .85 5 1.6 4.2 Q 2.35 5 3.1 4.2", fill: "none", stroke: COL.line, "stroke-width": .75, "stroke-linecap": "round" }, H);
    s.mouthO = mk("ellipse", { cx: 1.6, cy: 4.7, rx: 1.15, ry: 1.2, fill: "#d0567f" }, H);
    mk("path", { d: "M -3.4 3.6 L -8.6 2.8 M -3.4 4.6 L -8.4 5.2 M 6.6 3.6 L 11.8 2.8 M 6.6 4.6 L 11.6 5.2", stroke: "#ffffff", "stroke-width": .45, "stroke-linecap": "round", opacity: .9 }, H);

    /* her bow tie, always on */
    s.tie = mk("g", {}, I);
    mk("path", { d: "M 0 0 L -4.2 -2.6 Q -5 0 -4.2 2.6 Z M 0 0 L 4.2 -2.6 Q 5 0 4.2 2.6 Z", fill: "#ff5c93", stroke: "#e23f78", "stroke-width": .5, "stroke-linejoin": "round" }, s.tie);
    mk("path", { d: "M -3.4 -1.2 L -1.6 -.5 M 3.4 -1.2 L 1.6 -.5", stroke: "#ffd0e0", "stroke-width": .55, "stroke-linecap": "round" }, s.tie);
    mk("ellipse", { cx: 0, cy: 0, rx: 1.25, ry: 1.45, fill: "#e23f78" }, s.tie);
    mk("ellipse", { cx: -.35, cy: -.45, rx: .4, ry: .35, fill: "#ffd0e0", opacity: .8 }, s.tie);

    s.zz = [];
    for (var i = 0; i < 3; i++) s.zz.push(mk("text", { "font-size": 5 + i, "font-weight": 800, fill: "#5f8ee8", "font-family": "system-ui, sans-serif", opacity: 0 }, svg));
    s.zz.forEach(function (z) { z.textContent = "z"; });
    s.vein = mk("path", { d: "M -3 -1 Q -1 -1 -1 -3 M 1 -3 Q 1 -1 3 -1 M 3 1 Q 1 1 1 3 M -1 3 Q -1 1 -3 1", fill: "none", stroke: "#ff4d6d", "stroke-width": 1.2, "stroke-linecap": "round", opacity: 0 }, svg);
    s.hearts = [];
    for (i = 0; i < 3; i++) s.hearts.push(mk("path", { d: "M0 1.4 C-2.6 -.6 -1.6 -3 0 -1.6 C1.6 -3 2.6 -.6 0 1.4 Z", fill: "#ff7aa6", opacity: 0 }, svg));

    wrap.appendChild(svg);
    s.el = wrap;
    s.svg = svg;
  };

  Cat.prototype.set = function (state) {
    if (this.state === state) return;
    if (state === "loaf") this.sleep = 0;
    this.state = state;
    this.stateT = 0;
    this._kickN = -1;
  };
  Cat.prototype.squash = function (v) { this.sqV += v; };
  Cat.prototype.say = function () { this.talk = 1.1; };
  /* happy mode: blushing, hearts, happy eyes for a few seconds */
  Cat.prototype.beHappy = function (sec) { this.happyT = sec || 4.4; this.expr = "happy"; var c = this; clearTimeout(c._hx); c._hx = setTimeout(function () { if (c.expr === "happy") c.expr = null; }, (sec || 4.4) * 1000); };

  function ik(jx, jy, tx, ty, a, b, sign) {
    var dx = tx - jx, dy = ty - jy, d = Math.hypot(dx, dy) || .001;
    d = clamp(d, Math.abs(a - b) + .2, a + b - .05);
    var th = Math.atan2(dy, dx);
    var al = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)) * (sign || 1);
    return { kx: jx + a * Math.cos(th + al), ky: jy + a * Math.sin(th + al), px: jx + d * Math.cos(th), py: jy + d * Math.sin(th) };
  }

  Cat.prototype.update = function (dt) {
    var s = this, c = s.cur, P = POSES[s.state] || STAND;
    s.t += dt; s.stateT = (s.stateT || 0) + dt;
    var a = damp(s.state === "air" ? 15 : s.state === "tap" ? 18 : 9, dt);
    var kickC = s.stateT / KICK_T, kickP = kickC - Math.floor(kickC);
    for (var k in P) c[k] += (P[k] - c[k]) * a;

    /* gait */
    var moving = s.state === "walk" || s.state === "run";
    s.gs += ((moving ? s.speed : 0) - s.gs) * damp(10, dt);
    var runAmt = clamp((s.gs - 85) / 70, 0, 1);
    var Ls = lerp(13, 21, runAmt), duty = lerp(.62, .4, runAmt);
    if (s.gs > .5) s.phase = (s.phase + dt * duty * s.gs / Ls) % 1;
    s.gaitAmt += ((moving ? 1 : 0) - s.gaitAmt) * damp(9, dt);
    var g = s.gaitAmt, ph = s.phase * Math.PI * 2;
    var bob = Math.sin(ph * 2) * lerp(.45, 1.1, runAmt) * g;
    var hx = c.hx, hy = c.hy + bob, sx = c.sx, sy = c.sy + bob * .8, arch = c.arch;
    if (runAmt > 0) {
      var fl = Math.sin(ph) * runAmt * g;
      hx -= fl * 1.7; sx += fl * 1.7;
      arch += Math.cos(ph) * 1.9 * runAmt * g;
      hy -= Math.cos(ph) * .9 * runAmt * g; sy += Math.cos(ph) * .9 * runAmt * g;
    }
    var breath = Math.sin(s.t * 2.3) * .28 * (1 - g);
    sy += breath; hy += breath * .4;
    if (s.state === "pounce") hx += Math.sin(s.t * 24) * .95;
    if (s.state === "angry" && s.stateT < .5) { var sh = Math.sin(s.t * 46) * .7 * (1 - s.stateT * 2); hx += sh; sx += sh; }
    var sitLike = s.state === "sit" || s.state === "groom" || s.state === "excited";

    /* body */
    var dx = sx - hx, dy = sy - hy, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = uy, ny = -ux;
    var rh = c.rh, rs = c.rs, mx = (hx + sx) / 2, my = (hy + sy) / 2, rm = (rh + rs) / 2;
    var Ht = [hx + nx * rh, hy + ny * rh], St = [sx + nx * rs, sy + ny * rs];
    var Sb = [sx - nx * rs, sy - ny * rs], Hb = [hx - nx * rh, hy - ny * rh];
    var Ct = [mx + nx * (rm + arch), my + ny * (rm + arch)], Cb = [mx - nx * (rm * .66 - arch * .3), my - ny * (rm * .66 - arch * .3)];
    s.body.setAttribute("d", "M" + f(Ht[0]) + " " + f(Ht[1]) + " Q" + f(Ct[0]) + " " + f(Ct[1]) + " " + f(St[0]) + " " + f(St[1]) +
      " A" + f(rs) + " " + f(rs) + " 0 0 1 " + f(Sb[0]) + " " + f(Sb[1]) +
      " Q" + f(Cb[0]) + " " + f(Cb[1]) + " " + f(Hb[0]) + " " + f(Hb[1]) +
      " A" + f(rh) + " " + f(rh) + " 0 0 1 " + f(Ht[0]) + " " + f(Ht[1]) + "Z");
    var sA = [lerp(hx, sx, .25) + nx * (rm + arch * .7), lerp(hy, sy, .25) + ny * (rm + arch * .7)];
    var sB = [lerp(hx, sx, .62) + nx * (rm + arch * .8), lerp(hy, sy, .62) + ny * (rm + arch * .8)];
    s.stripe.setAttribute("d", "M" + f(sA[0]) + " " + f(sA[1]) + " l" + f(-nx * 2.6 + ux * .6) + " " + f(-ny * 2.6 + uy * .6) +
      " M" + f(sB[0]) + " " + f(sB[1]) + " l" + f(-nx * 2.4 + ux * .6) + " " + f(-ny * 2.4 + uy * .6));
    var bodyAng = Math.atan2(uy, ux) / D2R;
    s.chest.setAttribute("transform", "translate(" + f(sx + 2.2 - nx * 1.6) + " " + f(sy + 2 - ny * 1.6) + ") rotate(" + f(bodyAng) + ")");
    s.haunch.setAttribute("cx", f(hx + .4)); s.haunch.setAttribute("cy", f(hy + 1.2));
    s.haunch.setAttribute("rx", f(rh * (sitLike ? 1.02 : .9))); s.haunch.setAttribute("ry", f(rh * (sitLike ? 1.1 : .98)));

    /* legs */
    var F = { x: sx - .4, y: sy + 3.7 }, B = { x: hx + 1.6, y: hy + 3.2 };
    var run2 = runAmt > .5;
    function gaitFoot(off, nxp) {
      var p = (s.phase + off) % 1, fx, fy;
      if (p < duty) { fx = Ls * (.5 - p / duty); fy = 0; }
      else { var u = (p - duty) / (1 - duty), e = u * u * (3 - 2 * u); fx = Ls * (-.5 + e); fy = -lerp(3.6, 6.2, runAmt) * Math.sin(Math.PI * u); }
      return { x: nxp + fx * g, y: fy * g };
    }
    var T;
    if (s.state === "air") {
      var rise = s.airVy < 0;
      T = rise ? { fn: { x: F.x + 9, y: F.y + 5 }, ff: { x: F.x + 8, y: F.y + 6.5 }, hn: { x: B.x - 9, y: B.y + 6 }, hf: { x: B.x - 8, y: B.y + 7 } }
        : { fn: { x: F.x + 4.2, y: F.y + 13.6 }, ff: { x: F.x + 5.6, y: F.y + 13 }, hn: { x: B.x + 2.6, y: B.y + 11.6 }, hf: { x: B.x + 3.6, y: B.y + 11 } };
    } else if (s.state === "sit" || s.state === "groom") {
      T = { fn: { x: sx + 1.4, y: 0 }, ff: { x: sx + 3, y: 0 }, hn: { x: hx + 8.4, y: 0 }, hf: { x: hx + 9.6, y: 0 } };
    } else if (s.state === "crouch") {
      T = { fn: { x: F.x + 2.2, y: 0 }, ff: { x: F.x + 3.4, y: 0 }, hn: { x: B.x - 1, y: 0 }, hf: { x: B.x, y: 0 } };
    } else if (s.state === "pounce") {
      T = { fn: { x: F.x + 3, y: 0 }, ff: { x: F.x + 4.2, y: 0 }, hn: { x: B.x - .5, y: 0 }, hf: { x: B.x + .6, y: 0 } };
    } else if (s.state === "split") {
      T = { fn: { x: F.x + 8.6, y: 0 }, ff: { x: F.x + 10.4, y: 0 }, hn: { x: B.x - 8.8, y: 0 }, hf: { x: B.x - 7, y: 0 } };
    } else if (s.state === "loaf") {
      T = { fn: { x: F.x + 4.2, y: -.7 }, ff: { x: F.x + 5.2, y: -.7 }, hn: { x: B.x + 5.2, y: -.6 }, hf: { x: B.x + 6.2, y: -.6 } };
    } else {
      var off = run2 ? { hn: 0, hf: .1, fn: .52, ff: .62 } : { hn: 0, fn: .25, hf: .5, ff: .75 };
      T = { fn: gaitFoot(off.fn, F.x + .8), ff: gaitFoot(off.ff, F.x + 1.4), hn: gaitFoot(off.hn, B.x - .8), hf: gaitFoot(off.hf, B.x - .2) };
    }
    var hcx = sx + c.hdx, hcy = sy + c.hdy + bob * .5;
    if (s.state === "groom") T.fn = { x: hcx - .5 + Math.sin(s.t * 3) * .6, y: hcy + 5.4 + Math.sin(s.t * 10) * 1.1 };
    if (s.state === "tap") {
      var up = s.stateT < .14;
      T.fn = up ? { x: F.x + 7, y: F.y + 2.5 } : { x: F.x + 9.5, y: 0 };
    }
    if (s.state === "kick") {
      /* hind paw draws back and up, then stamps down; onKick fires on each stamp */
      T.hn = kickP < .55 ? { x: B.x - 10, y: -8.5 } : { x: B.x - 1.6, y: 0 };
      if (kickP >= .55 && s._kickN !== Math.floor(kickC)) { s._kickN = Math.floor(kickC); if (s.onKick) s.onKick(); }
    }
    if (s.state === "excited") {
      T = { fn: { x: F.x + 1.5, y: -s.hop * .25 }, ff: { x: F.x + 2.6, y: -s.hop * .2 }, hn: { x: B.x - .5, y: -s.hop * .2 }, hf: { x: B.x + .5, y: 0 } };
    }
    if (!s.paws) s.paws = { fn: T.fn, ff: T.ff, hn: T.hn, hf: T.hf };
    var pr = damp(g > .5 ? 60 : s.state === "air" ? 16 : s.state === "tap" || s.state === "kick" ? 30 : 12, dt);
    ["fn", "ff", "hn", "hf"].forEach(function (k) {
      var p = s.paws[k];
      s.paws[k] = { x: p.x + (T[k].x - p.x) * pr, y: p.y + (T[k].y - p.y) * pr };
    });
    var folded = sitLike || s.state === "loaf";
    function drawLeg(path, pawEl, J, p, a1, b1, sign) {
      var r = ik(J.x, J.y, p.x, p.y, a1, b1, sign);
      path.setAttribute("d", "M" + f(J.x) + " " + f(J.y) + " L" + f(r.kx) + " " + f(r.ky) + " L" + f(r.px) + " " + f(r.py));
      pawEl.setAttribute("cx", f(r.px + .9)); pawEl.setAttribute("cy", f(r.py - .2));
    }
    var hs = folded ? -1 : 1, hl = folded ? .78 : 1, fl = s.state === "loaf" ? .55 : 1;
    drawLeg(s.lFF, s.pFF, { x: F.x + 1, y: F.y - .4 }, s.paws.ff, 7.2 * fl, 7.6 * fl, 1);
    drawLeg(s.lHF, s.pHF, { x: B.x + .8, y: B.y - .4 }, s.paws.hf, 7.6 * hl, 8.2 * hl, hs);
    drawLeg(s.lFN, s.pFN, F, s.paws.fn, 7.2 * fl, 7.6 * fl, 1);
    drawLeg(s.lHN, s.pHN, B, s.paws.hn, 7.6 * hl, 8.2 * hl, hs);

    /* tail: each segment chases its target with more lag toward the tip */
    var sway = c.ts * (s.state === "angry" ? 2.2 : 1), swf = s.state === "excited" ? 9 : s.state === "pounce" ? 12 : s.state === "angry" ? 7 : moving ? 5 : 1.6;
    var px = hx - rh * .86 + ux * -.5, py = hy - rh * .3;
    if (sitLike || s.state === "loaf") { px = hx - rh * .7; py = hy + rh * .55; }
    var pts = [[px, py]];
    for (var i = 0; i < TAIL_N; i++) {
      var tgt = c.tb + c.tc * i + sway * Math.sin(s.t * swf - i * .7) * (.4 + i / TAIL_N);
      s.tail[i] += (tgt - s.tail[i]) * damp(17 - i * 1.7, dt);
      var ang = s.tail[i] * D2R;
      px += TAIL_SEG * Math.cos(ang); py += TAIL_SEG * Math.sin(ang);
      if (py > -1) py = -1;
      pts.push([px, py]);
    }
    function smooth(pp, from) {
      var d = "M" + f(pp[from][0]) + " " + f(pp[from][1]);
      for (var j = from + 1; j < pp.length - 1; j++) {
        var mx2 = (pp[j][0] + pp[j + 1][0]) / 2, my2 = (pp[j][1] + pp[j + 1][1]) / 2;
        d += " Q" + f(pp[j][0]) + " " + f(pp[j][1]) + " " + f(mx2) + " " + f(my2);
      }
      var l = pp[pp.length - 1];
      return d + " L" + f(l[0]) + " " + f(l[1]);
    }
    s.tailP.setAttribute("d", smooth(pts, 0));
    s.tailP.setAttribute("stroke-width", f(3.5 + 2.2 * s.angAmt));
    s.tailTip.setAttribute("stroke-width", f(3.3 + 2.2 * s.angAmt));
    s.tailTip.setAttribute("d", smooth(pts, TAIL_N - 2));

    /* head, eyes, ears */
    s.lookS.x += (s.look.x - s.lookS.x) * damp(6, dt);
    s.lookS.y += (s.look.y - s.lookS.y) * damp(6, dt);
    var awake = s.state !== "loaf";
    var hrT = c.hr + (awake && s.state !== "groom" ? s.lookS.y * 9 : 0) + (s.state === "groom" ? Math.sin(s.t * 3) * 4 : 0);
    s.hrx += (hrT - s.hrx) * damp(8, dt);
    s.head.setAttribute("transform", "translate(" + f(hcx) + " " + f(hcy) + ") rotate(" + f(s.hrx) + ")");
    var tr = s.hrx * D2R, tlx = -1.2, tly = 8.1;
    s.tie.setAttribute("transform", "translate(" + f(hcx + tlx * Math.cos(tr) - tly * Math.sin(tr)) + " " + f(hcy + tlx * Math.sin(tr) + tly * Math.cos(tr)) + ") rotate(" + f(s.hrx * .6 + Math.sin(s.t * 2.3) * 2) + ") scale(.92)");
    s.eyes.setAttribute("transform", "translate(" + f(s.lookS.x * .9) + " " + f(s.lookS.y * .6) + ")");

    s.blinkT -= dt;
    if (s.blinkT < 0) { s.blink = .13; s.blinkT = 2.2 + Math.random() * 3.6; if (Math.random() < .25) s.blinkT = .25; }
    s.blink = Math.max(0, s.blink - dt);
    var bl = s.blink > 0 ? Math.max(.08, Math.abs(s.blink - .065) / .065) : 1;
    var expr = s.expr || (s.state === "loaf" ? "closed" : s.state === "excited" ? "happy" : s.state === "groom" ? "closed" : "open");
    s.angAmt += ((s.state === "angry" ? 1 : 0) - s.angAmt) * damp(8, dt);
    var squint = 1 - .5 * s.angAmt;
    s.eyeL.setAttribute("ry", f(2.75 * bl * squint)); s.eyeR.setAttribute("ry", f(2.65 * bl * squint));
    s.brows.setAttribute("opacity", f(s.angAmt));
    s.happyT = Math.max(0, s.happyT - dt);
    var wantBlush = Math.max(s.exAmt, s.happyT > 0 ? 1 : 0, s.expr === "happy" ? .6 : 0);
    s.blushAmt += (wantBlush - s.blushAmt) * damp(5, dt);
    var bA = s.blushAmt, bP = .6 + .1 * Math.sin(s.t * 5) * bA;
    s.blushL.setAttribute("rx", f(1.8 * (1 + .55 * bA))); s.blushL.setAttribute("ry", f(1.1 * (1 + .45 * bA)));
    s.blushR.setAttribute("rx", f(1.6 * (1 + .55 * bA))); s.blushR.setAttribute("ry", f(1.05 * (1 + .45 * bA)));
    s.blushL.setAttribute("opacity", f(bP + .4 * bA)); s.blushR.setAttribute("opacity", f(bP + .4 * bA));
    s.blushL.setAttribute("fill", bA > .3 ? "#ff7aa6" : COL.pink); s.blushR.setAttribute("fill", bA > .3 ? "#ff7aa6" : COL.pink);
    s.vein.setAttribute("opacity", f(s.angAmt * (.75 + .25 * Math.sin(s.t * 14))));
    s.vein.setAttribute("transform", "translate(" + f(s.fc * 10) + " -30) scale(" + f(1 + .12 * Math.sin(s.t * 14)) + ")");
    s.eyes.setAttribute("opacity", expr === "open" ? 1 : 0);
    s.happy.setAttribute("opacity", expr === "happy" ? 1 : 0);
    s.closed.setAttribute("opacity", expr === "closed" ? 1 : 0);

    s.earT -= dt;
    if (s.earT < 0) { s.earTw = .22; s.earT = 3 + Math.random() * 5; }
    s.earTw = Math.max(0, s.earTw - dt);
    var tw = s.earTw > 0 ? Math.sin((s.earTw / .22) * Math.PI) * -18 : 0;
    s.earL.setAttribute("transform", "rotate(" + f(-c.ear * .8) + " -6 -5)");
    s.earR.setAttribute("transform", "rotate(" + f(c.ear + tw) + " 7 -6)");

    s.shadesY += ((s.shades ? 0 : -16) - s.shadesY) * damp(s.shades ? 7 : 12, dt);
    s.shadesG.setAttribute("transform", "translate(0 " + f(s.shadesY) + ")");
    s.shadesG.setAttribute("opacity", f(clamp(1 + s.shadesY / 10, 0, 1)));

    s.talk = Math.max(0, s.talk - dt);
    var open = s.talk > 0 && Math.sin(s.t * 30) > 0;
    s.mouthO.setAttribute("opacity", open ? 1 : 0);
    s.mouthW.setAttribute("opacity", open ? 0 : 1);

    /* whole-body: facing, tilt in the air, squash and stretch, hops */
    s.fc += (s.facing - s.fc) * damp(10, dt);
    var fx = Math.abs(s.fc) < .14 ? (s.fc < 0 ? -.14 : .14) : s.fc;
    s.tilt += ((s.state === "air" ? s.tiltT : 0) - s.tilt) * damp(10, dt);
    s.sqV += (-260 * s.sq - 16 * s.sqV) * dt;
    s.sq += s.sqV * dt;
    var sq = clamp(s.sq, -.25, .3);
    s.exAmt += ((s.state === "excited" ? 1 : 0) - s.exAmt) * damp(8, dt);
    s.hop = Math.abs(Math.sin(s.t * 8.6)) * 7 * s.exAmt;
    s.root.setAttribute("transform", "translate(0 " + f(-s.hop) + ") scale(" + f(fx * (1 + sq)) + " " + f(1 - sq) + ")");
    s.inner.setAttribute("transform", "rotate(" + f(s.tilt) + " 0 -12)");
    s.sh.setAttribute("opacity", f(clamp(s.shadow, 0, 1) * (1 - s.hop / 14)));
    s.sh.setAttribute("rx", f(12 * (1 - s.hop / 20)));

    /* sleep z's and excited hearts */
    s.sleep = s.state === "loaf" ? s.sleep + dt : 0;
    s.zz.forEach(function (z, i) {
      var tt = (s.sleep * .5 + i / 3) % 1;
      var on = s.state === "loaf" && s.sleep > 1.2;
      z.setAttribute("x", f(fx * (10 + tt * 9 + i)));
      z.setAttribute("y", f(-16 - tt * 18));
      z.setAttribute("opacity", on ? f(Math.sin(tt * Math.PI) * .9) : 0);
    });
    s.hearts.forEach(function (h, i) {
      var tt = (s.t * .9 + i / 3) % 1;
      var on = s.exAmt > .3 || s.happyT > 0;
      h.setAttribute("transform", "translate(" + f(fx * (8 + i * 5) + Math.sin(tt * 6 + i) * 2) + " " + f(-26 - tt * 18) + ") scale(" + f(.8 + tt * .4) + ")");
      h.setAttribute("opacity", on ? f(Math.sin(tt * Math.PI) * Math.max(s.exAmt, s.happyT > 0 ? .8 : 0)) : 0);
    });
  };

  /* One loop for every cat on the page */
  var cats = [];
  var last = 0;
  function loop(now) {
    var dt = last ? Math.min(.05, (now - last) / 1000) : .016;
    last = now;
    for (var i = 0; i < cats.length; i++) {
      var c = cats[i];
      if (c.beforeUpdate) c.beforeUpdate(dt);
      if (c.active !== false) c.update(dt);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  window.Rumi = {
    K: K,
    create: function (opts) { var c = new Cat(opts); cats.push(c); return c; },
    poses: POSES
  };
})();
