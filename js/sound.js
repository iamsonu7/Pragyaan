/* Pragyan 2026 · Sponsorship Board · sounds.
   Everything is made live with Web Audio, so there are no sound files and it
   works offline and from disk. Rumi's lines are spoken with the browser's
   speech engine. UI sounds are kept quiet: a faint "shh" tick for buttons,
   a soft swoosh when views open. */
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

  /* Rumi's voice: her lines read aloud by the browser's own speech engine
     (works offline on most devices). We pick the most natural, light
     English voice the device has and lift the pitch a little for a cute,
     young sound. Lines are pre-written; nothing is generated. */
  var synth = window.speechSynthesis || null, voice = null;
  var VOICE_PREFS = [
    /(Aria|Jenny|Ana|Michelle|Emma|Ava|Sonia|Libby|Neerja).*(Online|Natural)/i, /* Edge natural voices */
    /Google UK English Female/i, /Google US English/i,
    /^(Samantha|Karen|Moira|Tessa|Serena|Veena|Fiona)\b/i,                 /* Apple */
    /Zira|Heera|Hazel|Susan/i,                                              /* Windows */
    /female/i
  ];
  function pickVoice() {
    if (!synth) return;
    var vs = synth.getVoices().filter(function (v) { return /^en/i.test(v.lang); });
    if (!vs.length) return;
    for (var i = 0; i < VOICE_PREFS.length; i++) {
      var m = vs.filter(function (v) { return VOICE_PREFS[i].test(v.name); })[0];
      if (m) { voice = m; return; }
    }
    voice = vs[0];
  }
  if (synth) {
    pickVoice();
    if (synth.addEventListener) synth.addEventListener("voiceschanged", pickVoice);
    else synth.onvoiceschanged = pickVoice;
  }
  function natural() { return voice && /Online|Natural/i.test(voice.name); }
  function speakable(text) {
    return String(text)
      .replace(/\*\*|`|\[VERIFY\]|TO-DO/g, "")
      .replace(/\.\.\./g, ",")
      .replace(/(^|\s)pdf\b/gi, "$1P D F")
      .replace(/\bi'm\b/gi, "I'm").replace(/\bi\b/g, "I")
      .trim();
  }
  var speakTimer = null;
  function speak(text, onTalk) {
    if (!on || !synth || !text) return 0;
    var t = speakable(text);
    if (!t) return 0;
    synth.cancel();
    clearInterval(speakTimer);
    var u = new SpeechSynthesisUtterance(t);
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = "en-IN";
    /* natural voices crackle if pushed too far, so lift them less */
    u.pitch = natural() ? 1.25 : 1.55;
    u.rate = natural() ? 1.06 : 1.1;
    u.volume = .9;
    if (onTalk) {
      u.onstart = function () { onTalk(); speakTimer = setInterval(onTalk, 250); };
      u.onend = u.onerror = function () { clearInterval(speakTimer); };
    }
    synth.speak(u);
    return t.length;
  }
  function hush() { if (synth) synth.cancel(); clearInterval(speakTimer); }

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
    speak: speak, hush: hush, tick: tick, swoosh: swoosh, pop: pop, pat: pat,
    get on() { return on; },
    set: function (v) {
      on = !!v;
      try { localStorage.setItem("pragyan.sound", on ? "1" : "0"); } catch (e) {}
      if (on) { unlock(); setTimeout(function () { speak("yay, sound!"); }, 60); } else hush();
    }
  };
})();
