// Code-generated sound effects (Web Audio; no sound files). Toy-like and short.
// SB.Sound.play('name', arg). Silent until the first touch or key (browsers require it),
// when sound is off (SB.soundOn), or if Web Audio is missing. Never throws.
SB.soundOn = SB.Save.load().sound;

SB.Sound = (() => {
  let ctx = null, out = null, noiseBuf = null;
  const lastAt = {};
  const gap = { flame: 90, shot: 45, eshot: 45, clack: 40, star: 0 };

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();   // keeps many sounds at once from clipping
      out = ctx.createGain();
      out.gain.value = 0.55;
      out.connect(comp);
      comp.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) {
      ctx = null;
    }
    return ctx;
  }

  function unlock() {
    const c = ensure();
    if (c && c.state === 'suspended') c.resume();
  }
  ['pointerdown', 'touchstart', 'keydown'].forEach((ev) => document.addEventListener(ev, unlock, { passive: true }));
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else ctx.resume();
  });

  function env(vol, t0, dur) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    g.connect(out);
    return g;
  }

  // An oscillator gliding f0 -> f1.
  function tone(type, f0, f1, dur, vol, delay) {
    const t0 = ctx.currentTime + (delay || 0);
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t0);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    o.connect(env(vol, t0, dur));
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  // Filtered noise with the filter sweeping f0 -> f1.
  function hiss(dur, vol, filter, f0, f1, delay, q) {
    const t0 = ctx.currentTime + (delay || 0);
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = filter;
    f.Q.value = q || 1;
    f.frequency.setValueAtTime(f0, t0);
    f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    s.connect(f);
    f.connect(env(vol, t0, dur));
    s.start(t0, Math.random() * 0.5);
    s.stop(t0 + dur + 0.02);
  }

  const notes = (list, type, len, vol, step) =>
    list.forEach((f, i) => tone(type, f, f, len, vol, i * step));

  const r = (a, b) => a + Math.random() * (b - a);

  const SOUNDS = {
    shot:    () => { hiss(0.07, 0.35, 'bandpass', 2600, 900, 0, 1.2); tone('square', r(650, 750), 180, 0.06, 0.1); },
    eshot:   () => { tone('square', 480, 220, 0.09, 0.07); hiss(0.05, 0.12, 'bandpass', 1600, 800); },
    flame:   () => hiss(0.14, 0.12, 'highpass', 2500, 1200),
    rocket:  () => { hiss(0.35, 0.3, 'bandpass', 350, 2400, 0, 2); tone('sawtooth', 110, 55, 0.15, 0.08); },
    erocket: () => { hiss(0.4, 0.2, 'bandpass', 300, 1500, 0, 2); },
    cannon:  () => { hiss(0.3, 0.5, 'lowpass', 2000, 200); tone('sine', 160, 50, 0.25, 0.45); },
    boom:    () => { hiss(0.6, 0.7, 'lowpass', 1400, 70); tone('sine', 120, 32, 0.5, 0.55); },
    alert:   () => { tone('square', 880, 880, 0.06, 0.08); tone('square', 1320, 1320, 0.08, 0.08, 0.07); },
    hit:     () => tone('triangle', 900, 300, 0.08, 0.25),
    // Plastic toy clattering on a table: a few quick clicks.
    clack:   () => {
      for (let i = 0; i < 3; i++) tone('triangle', r(1700, 2600), r(800, 1200), 0.035, 0.22 - i * 0.05, i * r(0.05, 0.09));
      hiss(0.03, 0.15, 'highpass', 4000, 4000);
    },
    hurt:    () => { tone('square', 420, 130, 0.25, 0.16); hiss(0.1, 0.15, 'lowpass', 1200, 300); },
    boing:   () => tone('sine', 220, 660, 0.22, 0.3),
    pickup:  () => notes([523, 659, 784, 1047], 'sine', 0.12, 0.25, 0.06),
    target:  () => { tone('sine', 1320, 1320, 0.3, 0.25); tone('sine', 1760, 1760, 0.35, 0.18, 0.06); },
    crumble: () => { hiss(0.7, 0.45, 'lowpass', 900, 120); hiss(0.3, 0.15, 'bandpass', 3000, 1000, 0.05); },
    tap:     () => tone('sine', 600, 900, 0.05, 0.15),
    wave:    () => notes([392, 523, 659], 'triangle', 0.16, 0.22, 0.09),
    flag:    () => notes([523, 659, 784, 659, 784, 1047], 'triangle', 0.14, 0.2, 0.08),
    win:     () => notes([523, 659, 784, 1047, 784, 1047], 'triangle', 0.2, 0.22, 0.11),
    star:    (i) => { const f = [880, 1109, 1319][i || 0]; tone('sine', f, f, 0.3, 0.25); tone('triangle', f * 2, f * 2, 0.15, 0.08); },
    unlock:  () => notes([523, 659, 784, 1047, 1319], 'square', 0.12, 0.09, 0.07),
    promo:   () => { notes([392, 392, 392, 523], 'square', 0.18, 0.1, 0.13); tone('triangle', 659, 659, 0.6, 0.2, 0.55); tone('triangle', 784, 784, 0.6, 0.15, 0.55); },
    lose:    () => notes([392, 330, 262], 'triangle', 0.22, 0.18, 0.15)
  };

  return {
    play(name, arg) {
      if (!SB.soundOn || !ctx || ctx.state !== 'running' || !SOUNDS[name]) return;
      const now = performance.now();
      if (now - (lastAt[name] || 0) < (gap[name] !== undefined ? gap[name] : 30)) return;
      lastAt[name] = now;
      try { SOUNDS[name](arg); } catch (e) { /* sound is optional */ }
    },
    // For tests: true once the browser has allowed audio.
    get running() { return !!ctx && ctx.state === 'running'; },
    unlock
  };
})();
