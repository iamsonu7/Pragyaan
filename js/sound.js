/* Pragyan 2026 · Sponsorship Board · sounds.
   Everything is made live with Web Audio, so there are no sound files and it
   works offline and from disk. Kept quiet on purpose: a faint "shh" tick for
   buttons, swooshes for views, chimes for tasks, little jump and landing
   sounds for Rumi, and a few one-offs (PDF paper, the intro shades drop).
   Rumi has no voice: her lines are text only. One supplied file lives in
   sounds/: car.mp3 plays when she gets angry, happy.mp3 in her happy mode. */
(function () {
  "use strict";
  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, master = null, noiseBuf = null;
  var on = true;
  try { on = localStorage.getItem("pragyan.sound") !== "0"; } catch (e) {}
  var lastTick = -10;

  function init() {
    if (ctx || !AC) return ctx;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = .5;
    master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }
  /* Browsers only allow sound after the first tap or key press */
  function unlock() {
    init();
    if (ctx && ctx.state === "suspended") ctx.resume();
  }
  ["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
    window.addEventListener(ev, unlock, { capture: true, passive: true });
  });
  function ready() { return on && ctx && ctx.state === "running"; }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  function noise(t, dur) {
    var s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    s.start(t, rnd(0, .5), dur + .05);
    return s;
  }

  /* A faint "shh" tick for buttons */
  function tick() {
    if (!ready()) return;
    var t = ctx.currentTime;
    if (t - lastTick < .05) return;
    lastTick = t;
    var s = noise(t, .06);
    var hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 3800;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(.07, t + .004);
    g.gain.exponentialRampToValueAtTime(.0005, t + .055);
    s.connect(hp); hp.connect(g); g.connect(master);
  }

  /* A soft swoosh: air sweeping up (opening) or down (closing) */
  function swoosh(dir) {
    if (!ready()) return;
    var t = ctx.currentTime, d = .32;
    var s = noise(t, d);
    var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 1.4;
    var a = dir < 0 ? 2400 : 500, b = dir < 0 ? 500 : 2400;
    bp.frequency.setValueAtTime(a, t);
    bp.frequency.exponentialRampToValueAtTime(b, t + d);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(.16, t + d * .45);
    g.gain.exponentialRampToValueAtTime(.0005, t + d);
    s.connect(bp); bp.connect(g); g.connect(master);
  }

  /* A tiny soft pop for ticking a task */
  function pop(up) {
    if (!ready()) return;
    var t = ctx.currentTime;
    var o = ctx.createOscillator(); o.type = "sine";
    o.frequency.setValueAtTime(up === false ? 760 : 520, t);
    o.frequency.exponentialRampToValueAtTime(up === false ? 420 : 980, t + .09);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(.12, t + .008);
    g.gain.exponentialRampToValueAtTime(.0005, t + .12);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + .14);
  }

  /* Paw landing: a very soft low thud */
  function pat(vol) {
    if (!ready()) return;
    var t = ctx.currentTime;
    var s = noise(t, .07);
    var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 520;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol || .16, t + .006);
    g.gain.exponentialRampToValueAtTime(.0005, t + .07);
    s.connect(lp); lp.connect(g); g.connect(master);
  }


  /* --- more small effects --- */
  function tone(t, f0, f1, d, v, type) {
    var o = ctx.createOscillator(); o.type = type || "sine";
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + d);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + .006);
    g.gain.exponentialRampToValueAtTime(.0005, t + d);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + d + .02);
  }
  function air(t, d, a, b, v, q) {
    var s = noise(t, d);
    var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = q || 1.2;
    bp.frequency.setValueAtTime(a, t);
    bp.frequency.exponentialRampToValueAtTime(b, t + d);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + d * .3);
    g.gain.exponentialRampToValueAtTime(.0005, t + d);
    s.connect(bp); bp.connect(g); g.connect(master);
  }
  var lastHover = -10, lastBlip = -10;
  /* speech bubble pops up */
  function blip() {
    if (!ready()) return; var t = ctx.currentTime;
    if (t - lastBlip < .25) return; lastBlip = t;
    tone(t, 880, 1320, .07, .05);
  }
  /* a jump: a quick rising whoosh */
  function hop() { if (!ready()) return; air(ctx.currentTime, .18, 700, 2600, .22, 2); }
  /* landing: soft pat, a bit fuller after a big drop */
  function land(big) {
    if (!ready()) return; var t = ctx.currentTime;
    pat(big ? .2 : .12);
    if (big) tone(t, 140, 70, .09, .08);
  }
  /* hovering a stage box: barely-there tick */
  function hover() {
    if (!ready()) return; var t = ctx.currentTime;
    if (t - lastHover < .12) return; lastHover = t;
    tone(t, 2400, 2000, .03, .018);
  }
  /* task done: two-note chime */
  function chime() {
    if (!ready()) return; var t = ctx.currentTime;
    tone(t, 1046, 1046, .22, .06); tone(t + .09, 1568, 1568, .32, .055);
  }
  /* everything done: tiny fanfare */
  function fanfare() {
    if (!ready()) return; var t = ctx.currentTime;
    [523, 659, 784, 1046].forEach(function (f0, i) { tone(t + i * .09, f0, f0, .3, .06, "triangle"); });
  }
  /* PDF: a page sliding out */
  function paper() { if (!ready()) return; var t = ctx.currentTime; air(t, .22, 3000, 1400, .06, .8); air(t + .12, .18, 2600, 1200, .05, .8); }
  /* she gets excited: little sparkle */
  function sparkle() {
    if (!ready()) return; var t = ctx.currentTime;
    [1760, 2349, 2637].forEach(function (f0, i) { tone(t + i * .06, f0, f0 * 1.02, .14, .045); });
  }
  /* the shades drop: deep "deal with it" thump with a riser before it */
  function drop() {
    if (!ready()) return; var t = ctx.currentTime;
    air(t, .35, 400, 3200, .06, 1.5);
    tone(t + .36, 110, 46, .45, .22);
    tone(t + .36, 220, 90, .2, .06, "triangle");
  }
  /* blocks pop up for the stunt */
  function thunk() { if (!ready()) return; var t = ctx.currentTime; tone(t, 300, 160, .1, .07); pat(.1); }


  /* Sounds the owner supplied, played as plain audio files (works from disk).
     angry: Rumi loses her temper. happy: Rumi's happy mode. */
  var FILES = { angry: { src: "sounds/car.mp3", vol: .55 }, happy: { src: "sounds/happy.mp3", vol: .5 } };
  var lastClip = {};
  var clips = {};
  function clip(name) {
    var c = FILES[name];
    if (!c) return null;
    if (!clips[name]) { clips[name] = new Audio(c.src); clips[name].preload = "auto"; clips[name].volume = c.vol; }
    return clips[name];
  }
  function play(name, gap) {
    if (!on) return false;
    var now = Date.now();
    if (gap && lastClip[name] && now - lastClip[name] < gap) return false;
    lastClip[name] = now;
    for (var k in clips) if (k !== name) stopClip(k); /* one mood at a time */
    var a = clip(name);
    if (!a) return false;
    try { a.currentTime = 0; var pr = a.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) { return false; }
    return true;
  }
  function stopClip(name) { var a = clips[name]; if (a) { a.pause(); a.currentTime = 0; } }
  /* warm the file up after the first tap so it plays instantly later */
  window.addEventListener("pointerdown", function warm() { window.removeEventListener("pointerdown", warm, true); clip("angry"); clip("happy"); }, true);

  window.Sfx = {
    tick: tick, swoosh: swoosh, pop: pop, pat: pat, blip: blip, hop: hop, land: land, hover: hover,
    chime: chime, fanfare: fanfare, angry: function () { play("angry"); }, happy: function () { return play("happy", 9000); }, stopClip: stopClip, paper: paper, sparkle: sparkle, drop: drop, thunk: thunk,
    get on() { return on; },
    set: function (v) {
      on = !!v;
      try { localStorage.setItem("pragyan.sound", on ? "1" : "0"); } catch (e) {}
      if (on) { unlock(); setTimeout(function () { pop(true); }, 60); } else { stopClip("angry"); stopClip("happy"); }
    }
  };
})();
