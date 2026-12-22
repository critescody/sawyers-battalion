// Standing plastic army man, seen at a slight angle, facing right.
// Three textures per colour: base (oval stand), fig (body without arms), gun (arms + rifle).
// SB.SoldierView puts them together; these numbers must match it.
SB.SOLDIER = {
  figW: 52, figH: 80,        // body texture; feet at bottom centre
  gunW: 68, gunH: 22,
  gunPivotX: 8,              // shoulder point inside the gun texture
  shoulderX: 2, shoulderY: -42, // shoulder relative to the feet
  muzzle: 58,                // shoulder to rifle tip
  baseW: 56, baseH: 26, baseCY: 12
};

SB.makeSoldierTextures = function (scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  const S = SB.SOLDIER;

  // Draw each shape twice: grown in dark (outline), then in its own colour.
  const draw = (shapes, c) => {
    for (const s of shapes) s(c.dark, 2);
    for (const s of shapes) s(null, 0);
  };
  const rr = (x, y, w, h, r, col) => (dark, k) =>
    g.fillStyle(dark || col, 1).fillRoundedRect(x - k, y - k, w + 2 * k, h + 2 * k, Math.min(r + k, (h + 2 * k) / 2));
  const circ = (x, y, r, col) => (dark, k) => g.fillStyle(dark || col, 1).fillCircle(x, y, r + k);
  const ell = (x, y, w, h, col) => (dark, k) => g.fillStyle(dark || col, 1).fillEllipse(x, y, w + 2 * k, h + 2 * k);
  const quad = (pts, col) => (dark, k) => {
    const cx = pts.reduce((a, p) => a + p.x, 0) / pts.length;
    const cy = pts.reduce((a, p) => a + p.y, 0) / pts.length;
    const grown = pts.map((p) => {
      const dx = p.x - cx, dy = p.y - cy, len = Math.hypot(dx, dy) || 1;
      return { x: p.x + (dx / len) * k, y: p.y + (dy / len) * k };
    });
    g.fillStyle(dark || col, 1).fillPoints(grown, true);
  };

  for (const name of ['green', 'tan']) {
    const c = SB.COLORS[name];

    // Base: oval plastic stand.
    g.fillStyle(0x000000, 0.25).fillEllipse(30, 16, 50, 16);
    g.fillStyle(c.dark, 1).fillEllipse(28, S.baseCY, 48, 18);
    g.fillStyle(c.main, 1).fillEllipse(28, S.baseCY - 1, 44, 14);
    g.fillStyle(c.light, 0.5).fillEllipse(22, S.baseCY - 4, 18, 4);
    g.generateTexture('base_' + name, S.baseW, S.baseH);
    g.clear();

    // Body: legs in a stride, boots, torso, backpack, head, helmet.
    draw([
      quad([{ x: 20, y: 50 }, { x: 29, y: 50 }, { x: 22, y: 73 }, { x: 13, y: 73 }], c.main),   // back leg
      quad([{ x: 24, y: 50 }, { x: 33, y: 50 }, { x: 38, y: 73 }, { x: 29, y: 73 }], c.main),   // front leg
      rr(8, 71, 15, 7, 3, c.main),     // back boot
      rr(28, 71, 17, 7, 3, c.main),    // front boot
      rr(10, 30, 10, 18, 4, c.main),   // backpack
      rr(17, 28, 18, 25, 6, c.main),   // torso
      circ(28, 22, 7, c.main),         // head
      ell(27, 16, 22, 14, c.main),     // helmet dome
      rr(15, 17, 25, 4, 2, c.main)     // helmet brim
    ], c);
    g.fillStyle(c.dark, 1).fillRect(17, 47, 18, 3);                 // belt
    g.fillStyle(c.dark, 1).fillCircle(32, 22, 1.6);                 // eye
    g.fillStyle(c.light, 0.55).fillRoundedRect(19, 30, 4, 17, 2);   // plastic shine
    g.fillStyle(c.light, 0.45).fillRect(21, 52, 3, 18);
    g.fillStyle(0xffffff, 0.5).fillEllipse(23, 12, 9, 4);
    g.generateTexture('fig_' + name, S.figW, S.figH);
    g.clear();

    // Arms + rifle, pivoting at the shoulder (gunPivotX, middle row).
    draw([
      rr(20, 7, 14, 9, 3, c.dark),     // stock
      rr(30, 8, 26, 6, 2, c.dark),     // rifle body
      rr(54, 9, 13, 3, 1, c.dark),     // barrel
      rr(2, 6, 30, 10, 5, c.main),     // arm
      circ(30, 12, 4.5, c.main),       // back hand
      circ(45, 13, 4, c.main)          // front hand
    ], c);
    g.fillStyle(c.light, 0.5).fillRoundedRect(4, 7, 22, 3, 1.5);
    g.generateTexture('gun_' + name, S.gunW, S.gunH);
    g.clear();
  }
  g.destroy();
};
