// Standing plastic army man, seen at a slight angle, facing right.
// Per colour: base (oval stand), fig (body without arms, with/without helmet), gun_<weapon> (arms + weapon).
// Plus rank hats for the player.
// SB.SoldierView puts them together; these numbers must match it.
SB.SOLDIER = {
  figW: 52, figH: 80,        // body texture; feet at bottom centre
  gunW: 68, gunH: 22,
  gunPivotX: 8,              // shoulder point inside the gun texture
  shoulderX: 2, shoulderY: -42, // shoulder relative to the feet
  muzzle: 58,                // shoulder to rifle tip
  baseW: 56, baseH: 26, baseCY: 12,
  hatW: 44, hatH: 30, hatHeadX: 20, hatHeadY: 22, // head centre inside the hat texture
  headX: 2, headY: -54        // head centre relative to the feet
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

  for (const name of [...SB.COLOUR_ORDER, 'tan']) {
    const c = SB.COLORS[name];

    // Base: oval plastic stand. (Its shadow is a separate texture so the soldier can hop off the ground.)
    g.fillStyle(c.dark, 1).fillEllipse(28, S.baseCY, 48, 18);
    g.fillStyle(c.main, 1).fillEllipse(28, S.baseCY - 1, 44, 14);
    g.fillStyle(c.light, 0.5).fillEllipse(22, S.baseCY - 4, 18, 4);
    g.generateTexture('base_' + name, S.baseW, S.baseH);
    g.clear();

    // Body: legs in a stride, boots, torso, backpack, head; with or without the helmet.
    // The bare one is for the player, who wears a rank hat (drawn separately below).
    for (const helmet of [true, false]) {
      const shapes = [
        quad([{ x: 20, y: 50 }, { x: 29, y: 50 }, { x: 22, y: 73 }, { x: 13, y: 73 }], c.main),   // back leg
        quad([{ x: 24, y: 50 }, { x: 33, y: 50 }, { x: 38, y: 73 }, { x: 29, y: 73 }], c.main),   // front leg
        rr(8, 71, 15, 7, 3, c.main),     // back boot
        rr(28, 71, 17, 7, 3, c.main),    // front boot
        rr(10, 30, 10, 18, 4, c.main),   // backpack
        rr(17, 28, 18, 25, 6, c.main),   // torso
        circ(28, 22, 7, c.main)          // head
      ];
      if (helmet) shapes.push(ell(27, 16, 22, 14, c.main), rr(15, 17, 25, 4, 2, c.main));
      draw(shapes, c);
      g.fillStyle(c.dark, 1).fillRect(17, 47, 18, 3);                 // belt
      g.fillStyle(c.dark, 1).fillCircle(32, 22, 1.6);                 // eye
      g.fillStyle(c.light, 0.55).fillRoundedRect(19, 30, 4, 17, 2);   // plastic shine
      g.fillStyle(c.light, 0.45).fillRect(21, 52, 3, 18);
      if (helmet) g.fillStyle(0xffffff, 0.5).fillEllipse(23, 12, 9, 4);
      g.generateTexture('fig_' + name + (helmet ? '' : '_bare'), S.figW, S.figH);
      g.clear();
    }

    // Arms + weapon, pivoting at the shoulder (gunPivotX, middle row).
    const guns = {
      rifle: [
        rr(20, 7, 14, 9, 3, c.dark),     // stock
        rr(30, 8, 26, 6, 2, c.dark),     // rifle body
        rr(54, 9, 13, 3, 1, c.dark),     // barrel
        rr(2, 6, 30, 10, 5, c.main),     // arm
        circ(30, 12, 4.5, c.main),       // back hand
        circ(45, 13, 4, c.main)          // front hand
      ],
      bazooka: [
        rr(8, 4, 56, 13, 5, c.dark),     // tube on the shoulder
        rr(60, 2, 7, 17, 2, c.dark),     // mouth
        rr(34, 0, 7, 5, 1, c.dark),      // sight
        rr(2, 8, 24, 10, 5, c.main),     // arm
        circ(25, 16, 4.5, c.main),
        circ(42, 17, 4, c.main)
      ],
      flamer: [
        rr(16, 8, 38, 6, 2, c.dark),     // wand
        rr(51, 5, 14, 12, 3, c.dark),    // nozzle
        rr(2, 6, 28, 10, 5, c.main),     // arm
        circ(28, 12, 4.5, c.main),
        circ(44, 12, 4, c.main)
      ],
      none: [                            // empty-handed runner: arm reaching forward
        rr(2, 6, 26, 10, 5, c.main),
        circ(28, 11, 5.5, c.main)
      ]
    };
    for (const w in guns) {
      draw(guns[w], c);
      g.fillStyle(c.light, 0.5).fillRoundedRect(4, 7, 20, 3, 1.5);
      if (w === 'flamer') g.fillStyle(0xff9a1f, 1).fillCircle(66, 11, 3);   // pilot light
      g.generateTexture('gun_' + name + '_' + w, S.gunW, S.gunH);
      g.clear();
    }
  }

  // Ground shadow under every soldier.
  g.fillStyle(0x000000, 0.28).fillEllipse(26, 9, 52, 16);
  g.generateTexture('shadow_soldier', 52, 18);
  g.clear();

  // Rank hats (player only), one set per player colour: 'hat_beret_blue' etc. Texture 44x30;
  // the head centre sits at (20, 22).
  for (const name of SB.COLOUR_ORDER) {
  const c = SB.COLORS[name];
  const gold = 0xe0b040, goldDark = 0x9a7420;
  const hats = {
    hat_helmet: () => {
      draw([ell(19, 16, 22, 14, c.main), rr(7, 17, 25, 4, 2, c.main)], c);
      g.fillStyle(0xffffff, 0.5).fillEllipse(15, 12, 9, 4);
    },
    hat_beret: () => {
      draw([ell(18, 15, 27, 11, c.main), ell(12, 12, 15, 10, c.main), rr(7, 17, 24, 4, 2, c.main)], c);
      g.fillStyle(goldDark, 1).fillCircle(25, 15, 4);
      g.fillStyle(gold, 1).fillCircle(25, 15, 3);
      g.fillStyle(0xffffff, 0.4).fillEllipse(12, 10, 8, 3);
    },
    hat_cap: () => {
      draw([rr(9, 6, 23, 12, 4, c.main), ell(31, 19, 17, 6, c.dark)], c);
      g.fillStyle(goldDark, 1).fillRect(9, 13, 23, 5);
      g.fillStyle(gold, 1).fillRect(9, 14, 23, 3);
      g.fillStyle(gold, 1).fillCircle(19, 9, 2.5);
      g.fillStyle(0xffffff, 0.4).fillRoundedRect(11, 7, 10, 3, 1.5);
    },
    hat_general: () => {
      draw([rr(6, 2, 28, 15, 5, c.main), ell(33, 19, 19, 7, c.dark)], c);
      g.fillStyle(goldDark, 1).fillRect(6, 12, 28, 6);
      g.fillStyle(gold, 1).fillRect(6, 13, 28, 4);
      g.fillStyle(gold, 1).fillRect(26, 18, 14, 2);              // visor braid
      const star = [];
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 2.6 : 6, a = -Math.PI / 2 + (i * Math.PI) / 5;
        star.push({ x: 20 + Math.cos(a) * r, y: 7 + Math.sin(a) * r });
      }
      g.fillStyle(goldDark, 1).fillPoints(star.map((p) => ({ x: p.x + 0.8, y: p.y + 0.8 })), true);
      g.fillStyle(gold, 1).fillPoints(star, true);
    }
  };
  for (const key in hats) {
    hats[key]();
    g.generateTexture(key + '_' + name, S.hatW, S.hatH);
    g.clear();
  }
  }
  g.destroy();
};