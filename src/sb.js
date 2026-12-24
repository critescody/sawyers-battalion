// Global namespace for the game. Every file adds to SB.
window.SB = {
  VERSION: '1.1.0',
  FONT: 'Impact, "Arial Black", sans-serif',
  // Soldiers stand, so they draw above the flat household objects; units sort by y (10..11.2).
  DEPTH: { floor: 0, decor: 2, prop: 4, down: 5, unit: 10, bullet: 15, fx: 20, hud: 1000 },
  rand: (min, max) => min + Math.random() * (max - min)
};
