/* SteadySkies — Web Audio noise engine.
   Synthesises white / pink / brown noise and a "cabin" preset locally,
   so it keeps working offline with zero audio downloads. */
(function () {
  "use strict";
  var SS = (window.SS = window.SS || {});

  var ctx = null;
  var channels = {}; // name -> { source, gain, filter? }
  var turb = { timer: null, gain: null, level: 0 };

  function ensureCtx() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  /* Build a looping noise buffer (10 s, mono). */
  function noiseBuffer(type) {
    var len = ctx.sampleRate * 10;
    var buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    var i, white;

    if (type === "white") {
      for (i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    } else if (type === "pink") {
      // Paul Kellet's economy pink-noise filter
      var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (i = 0; i < len; i++) {
        white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.969 * b2 + white * 0.153852;
        b3 = 0.8665 * b3 + white * 0.3104856;
        b4 = 0.55 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.016898;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      }
    } else {
      // brown: integrated white noise
      var last = 0;
      for (i = 0; i < len; i++) {
        white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.5;
      }
    }
    return buffer;
  }

  /* Start (or retune) a named channel. type: white|pink|brown|cabin */
  function startChannel(name, type, volume) {
    if (!ensureCtx()) return false;
    stopChannel(name);

    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer(type === "cabin" ? "brown" : type);
    src.loop = true;

    var gain = ctx.createGain();
    gain.gain.value = 0;

    var node = src;
    if (type === "cabin") {
      // Cabin rumble ≈ brown noise through a gentle low-pass
      var lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 420;
      lp.Q.value = 0.6;
      node.connect(lp);
      node = lp;
    }
    node.connect(gain);
    gain.connect(ctx.destination);
    src.start();

    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.4);
    channels[name] = { source: src, gain: gain };
    return true;
  }

  function setVolume(name, volume) {
    var ch = channels[name];
    if (ch && ctx) ch.gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.15);
  }

  function stopChannel(name) {
    var ch = channels[name];
    if (!ch) return;
    try {
      ch.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
      var src = ch.source;
      setTimeout(function () { try { src.stop(); } catch (e) {} }, 400);
    } catch (e) {}
    delete channels[name];
  }

  function stopAll() {
    Object.keys(channels).forEach(stopChannel);
    setTurbulence(0);
  }

  /* Random gain wobble layered on the cabin channel — simulated chop
     for exposure training. level: 0 (off) – 3 (moderate). */
  function setTurbulence(level) {
    turb.level = level;
    if (turb.timer) { clearInterval(turb.timer); turb.timer = null; }
    if (!level || !channels.cabin || !ctx) return;
    turb.timer = setInterval(function () {
      var ch = channels.cabin;
      if (!ch) return;
      var base = ch.gain.gain.value || 0.3;
      var bump = (Math.random() - 0.35) * 0.12 * turb.level;
      var target = Math.min(1, Math.max(0.05, base + bump));
      ch.gain.gain.linearRampToValueAtTime(target, ctx.currentTime + 0.18);
    }, 350);
  }

  SS.audio = {
    available: function () { return !!(window.AudioContext || window.webkitAudioContext); },
    start: startChannel,
    stop: stopChannel,
    stopAll: stopAll,
    setVolume: setVolume,
    setTurbulence: setTurbulence,
    playing: function (name) { return !!channels[name]; }
  };

  window.addEventListener("pagehide", stopAll);
})();
