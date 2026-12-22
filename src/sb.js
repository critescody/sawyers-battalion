// Global namespace for the game. Every file adds to SB.
window.SB = {
  VERSION: '0.2.0',
  FONT: 'Impact, "Arial Black", sans-serif',
  DEPTH: { floor: 0, decor: 2, down: 5, unit: 10, prop: 12, bullet: 15, fx: 20, hud: 1000 },
  rand: (min, max) => min + Math.random() * (max - min)
};
