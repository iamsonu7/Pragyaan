/* Pragyan 2026 · Sponsorship Board · sounds.
   Everything is made live with Web Audio, so there are no sound files and it
   works offline and from disk. Kept quiet on purpose: soft kitten mews for
   Rumi, a faint "shh" tick for buttons, a soft swoosh when views open. */
(function () {
  "use strict";
  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, master = null, noiseBuf = null;
  var on = true;
  try { on = localStorage.getItem("pragyan.sound") !== "0"; } catch (e) {}
  var lastMeow = -10, lastTick = -10;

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

  /* A kitten "mew": a bright buzzy tone shaped by two vowel filters that slide
     from "ee" to "ah" to "ow", with a little vibrato. */
  function mew(t, o) {
    var d = o.d, f0 = o.f;
    var osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(f0 * .82, t);
    osc.frequency.linearRampToValueAtTime(f0 * o.peak, t + d * .32);
    osc.frequency.exponentialRampToValueAtTime(f0 * o.end, t + d);
    var lfo = ctx.createOscillator(), lg = ctx.createGain();
    lfo.frequency.value = rnd(6, 8);
    lg.gain.value = f0 * .018;
    lfo.connect(lg); lg.connect(osc.frequency);

    var f1 = ctx.createBiquadFilter();
    f1.type = "bandpass"; f1.Q.value = 5;
    f1.frequency.setValueAtTime(2300, t);
    f1.frequency.linearRampToValueAtTime(1500, t + d * .45);
    f1.frequency.linearRampToValueAtTime(o.close || 850, t + d);
    var f2 = ctx.createBiquadFilter();
    f2.type = "bandpass"; f2.Q.value = 9; f2.frequency.value = 3300;
    var g2 = ctx.createGain(); g2.gain.value = .35;

    var env = ctx.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(o.v, t + .035);
    env.gain.setValueAtTime(o.v, t + d * .55);
    env.gain.exponentialRampToValueAtTime(.0005, t + d);

    /* the trilled "mrrp" chirp */
    var out = env;
    if (o.trill) {
      var am = ctx.createGain(), tl = ctx.createOscillator(), tg = ctx.createGain();
      am.gain.value = .6; tl.frequency.value = 28; tg.gain.value = .4;
      tl.connect(tg); tg.connect(am.gain);
      env.connect(am); out = am;
      tl.start(t); tl.stop(t + d + .05);
    }
    osc.connect(f1); osc.connect(f2); f2.connect(g2);
    f1.connect(env); g2.connect(env);
    out.connect(master);
    osc.start(t); lfo.start(t);
    osc.stop(t + d + .05); lfo.stop(t + d + .05);
  }

  var KINDS = {
    meow: function (t) { mew(t, { d: rnd(.38, .5), f: rnd(720, 860), peak: 1.32, end: .72, v: 0.51 }); },
    mew: function (t) { mew(t, { d: rnd(.16, .22), f: rnd(950, 1100), peak: 1.18, end: .9, v: 0.42, close: 1300 }); },
    chirp: function (t) { mew(t, { d: .24, f: rnd(560, 640), peak: 1.6, end: 1.45, v: 0.45, trill: true, close: 1700 }); },
    happy: function (t) {
      mew(t, { d: .17, f: 1000, peak: 1.25, end: 1.05, v: 0.38, close: 1400 });
      mew(t + .2, { d: .26, f: 1080, peak: 1.3, end: .85, v: 0.42 });
    },
    sleepy: function (t) { mew(t, { d: .55, f: 560, peak: 1.12, end: .7, v: 0.29, close: 700 }); }
  };

  function meow(kind) {
    if (!ready()) return;
    var now = ctx.currentTime;
    if (now - lastMeow < .9) return;
    if (!kind && Math.random() < .3) return; /* she doesn't meow at every line */
    lastMeow = now;
    if (!kind) kind = Math.random() < .55 ? "mew" : "meow";
    (KINDS[kind] || KINDS.mew)(now + .01);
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
  function pat() {
    if (!ready()) return;
    var t = ctx.currentTime;
    var s = noise(t, .07);
    var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 520;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(.16, t + .006);
    g.gain.exponentialRampToValueAtTime(.0005, t + .07);
    s.connect(lp); lp.connect(g); g.connect(master);
  }

  window.Sfx = {
    meow: meow, tick: tick, swoosh: swoosh, pop: pop, pat: pat,
    get on() { return on; },
    set: function (v) {
      on = !!v;
      try { localStorage.setItem("pragyan.sound", on ? "1" : "0"); } catch (e) {}
      if (on) { unlock(); setTimeout(function () { meow("chirp"); }, 60); }
    }
  };
})();
