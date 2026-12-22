// Code-drawn household objects, seen from above. Keyed by the kind names in data/props.js.
// Each function draws a shape centred on (cx, cy) with size w x h. Textures get a margin for shadows.
SB.PROP_MARGIN = 24;

SB.PROP_ART = {
  salt(g, cx, cy, w) { SB.PROP_ART._shaker(g, cx, cy, w / 2, 0xe9eef2, 0xffffff); },
  pepper(g, cx, cy, w) { SB.PROP_ART._shaker(g, cx, cy, w / 2, 0x3b3b3b, 0x575757); },

  _shaker(g, cx, cy, r, glass, glassLight) {
    g.fillStyle(0x000000, 0.22).fillCircle(cx + 10, cy + 12, r);
    g.fillStyle(glass, 1).fillCircle(cx, cy, r);
    g.fillStyle(glassLight, 0.8).fillCircle(cx, cy, r - 6);
    g.fillStyle(0x9aa1ab, 1).fillCircle(cx, cy, r * 0.78);
    g.fillStyle(0xc9ced6, 1).fillCircle(cx, cy, r * 0.7);
    g.fillStyle(0x6b7280, 1).fillCircle(cx, cy, 4);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      g.fillCircle(cx + Math.cos(a) * r * 0.35, cy + Math.sin(a) * r * 0.35, 4);
    }
    g.fillStyle(0xffffff, 0.6).fillEllipse(cx - r * 0.35, cy - r * 0.4, r * 0.4, r * 0.2);
  },

  mug(g, cx, cy, w) {
    const r = w / 2;
    g.fillStyle(0x000000, 0.22).fillCircle(cx + 10, cy + 12, r);
    g.fillStyle(0x2f5fbf, 1).fillRoundedRect(cx + r - 14, cy - 15, 38, 30, 12);
    g.fillStyle(0x2f5fbf, 1).fillCircle(cx, cy, r);
    g.fillStyle(0x5a8fe8, 1).fillCircle(cx, cy, r - 4);
    g.fillStyle(0x5a3418, 1).fillCircle(cx, cy, r - 12);
    g.fillStyle(0x7a4a26, 0.7).fillCircle(cx - 6, cy - 6, r - 30);
    g.fillStyle(0xffffff, 0.45).fillEllipse(cx - r * 0.45, cy - r * 0.5, r * 0.5, r * 0.22);
  },

  fruitbowl(g, cx, cy, w) {
    const r = w / 2;
    g.fillStyle(0x000000, 0.22).fillCircle(cx + 12, cy + 14, r);
    g.fillStyle(0xd9cbb0, 1).fillCircle(cx, cy, r);
    g.fillStyle(0xf1e6d0, 1).fillCircle(cx, cy, r - 8);
    g.fillStyle(0xc8b48e, 1).fillCircle(cx, cy, r - 26);
    // banana
    g.lineStyle(30, 0xb89a1c, 1).beginPath().arc(cx - 10, cy + 20, 92, 3.4, 4.9).strokePath();
    g.lineStyle(24, 0xf5d33a, 1).beginPath().arc(cx - 10, cy + 20, 92, 3.4, 4.9).strokePath();
    const fruit = (x, y, rr, col, light) => {
      g.fillStyle(0x000000, 0.2).fillCircle(cx + x + 5, cy + y + 6, rr);
      g.fillStyle(col, 1).fillCircle(cx + x, cy + y, rr);
      g.fillStyle(light, 0.7).fillCircle(cx + x - rr * 0.3, cy + y - rr * 0.3, rr * 0.35);
    };
    fruit(55, -35, 46, 0xd7262b, 0xff8a8a);    // apple
    fruit(-30, 55, 44, 0xf28a1a, 0xffc37a);    // orange
    fruit(65, 60, 42, 0x8cc63f, 0xd9f5a8);     // green apple
    fruit(-60, -20, 40, 0xf28a1a, 0xffc37a);   // orange
    g.fillStyle(0x5b3a1a, 1).fillRect(cx + 53, cy - 42, 4, 10).fillRect(cx + 63, cy + 53, 4, 10);
  },

  cereal(g, cx, cy, w, h) {
    const x = cx - w / 2, y = cy - h / 2;
    g.fillStyle(0x000000, 0.22).fillRect(x + 12, y + 14, w, h);
    g.fillStyle(0xb72520, 1).fillRect(x, y, w, h);
    g.fillStyle(0xd8312b, 1).fillRect(x + 4, y + 4, w - 8, h - 8);
    g.fillStyle(0xffd23f, 1).fillRect(x + 4, y + 4, 70, h - 8);
    g.fillStyle(0x8c1a16, 1).fillRect(x + 4, cy - 3, w - 8, 6);   // flap seam
    g.fillStyle(0xffffff, 0.22).fillRect(x + 4, y + 6, w - 8, 12);
    const o = [[120, -30], [170, 25], [230, -20], [290, 30], [260, 0], [150, -5]];
    for (const [ox, oy] of o) {
      g.fillStyle(0xf0b050, 1).fillCircle(x + ox, cy + oy, 10);
      g.fillStyle(0xd8312b, 1).fillCircle(x + ox, cy + oy, 4);
    }
  },

  juice(g, cx, cy, w, h) {
    const x = cx - w / 2, y = cy - h / 2;
    g.fillStyle(0x000000, 0.22).fillRect(x + 12, y + 14, w, h);
    g.fillStyle(0xdedede, 1).fillRect(x, y, w, h);
    g.fillStyle(0xf8f8f8, 1).fillRect(x + 4, y + 4, w - 8, h / 2 - 8);
    g.fillStyle(0xe8e8e8, 1).fillRect(x + 4, cy + 4, w - 8, h / 2 - 8);
    g.fillStyle(0xbdbdbd, 1).fillRect(x, cy - 4, w, 8);            // gable ridge
    g.fillStyle(0xff9a1f, 1).fillRect(x, y, 14, h).fillRect(x + w - 14, y, 14, h);
    g.fillStyle(0xcc5a00, 1).fillCircle(cx + 30, cy - 34, 20);
    g.fillStyle(0xff7a00, 1).fillCircle(cx + 30, cy - 34, 16);
  },

  napkins(g, cx, cy, w, h) {
    const x = cx - w / 2, y = cy - h / 2;
    g.fillStyle(0x000000, 0.22).fillRoundedRect(x + 12, y + 14, w, h, 10);
    g.fillStyle(0x8f979f, 1).fillRoundedRect(x, y, w, h, 10);
    g.fillStyle(0xc4cad0, 1).fillRoundedRect(x + 4, y + 4, w - 8, h - 8, 8);
    g.fillStyle(0xffffff, 1).fillRect(x + 22, y + 14, w - 44, h - 28);
    g.fillStyle(0xe2e2e2, 1);
    for (let i = 1; i < 6; i++) g.fillRect(x + 22 + i * ((w - 44) / 6), y + 14, 2, h - 28);
  },

  // ----- decor (flat, walkable) -----
  placemat(g, cx, cy, w, h) {
    const x = cx - w / 2, y = cy - h / 2;
    g.fillStyle(0x3d6bb3, 1).fillRect(x, y, w, h);
    g.fillStyle(0x6d93d1, 0.6);
    for (let i = 0; i * 40 < w; i++) {
      for (let j = 0; j * 40 < h; j++) if ((i + j) % 2 === 0) g.fillRect(x + i * 40, y + j * 40, 40, 40);
    }
    g.lineStyle(10, 0xffffff, 0.8).strokeRect(x + 18, y + 18, w - 36, h - 36);
  },

  plate(g, cx, cy, w) {
    const r = w / 2;
    g.fillStyle(0x000000, 0.15).fillCircle(cx + 6, cy + 8, r);
    g.fillStyle(0xe6e6e6, 1).fillCircle(cx, cy, r);
    g.fillStyle(0xfafafa, 1).fillCircle(cx, cy, r - 10);
    g.fillStyle(0xededed, 1).fillCircle(cx, cy, r * 0.68);
    g.fillStyle(0xc9a26b, 1);
    [[-30, 20], [40, -10], [10, 50], [-50, -40], [60, 40]].forEach(([dx, dy]) => g.fillCircle(cx + dx, cy + dy, 5));
  },

  spoon(g, cx, cy, w, h) {
    const x = cx - w / 2;
    g.fillStyle(0x000000, 0.15).fillRoundedRect(x + 6, cy - 6, 210, 22, 10).fillEllipse(cx + 96, cy + 8, 110, h);
    g.fillStyle(0xaab1b8, 1).fillRoundedRect(x, cy - 11, 210, 22, 10);
    g.fillStyle(0xc9cfd5, 1).fillEllipse(cx + 90, cy, 110, h);
    g.fillStyle(0xe8ecef, 1).fillEllipse(cx + 84, cy - 6, 60, h * 0.4);
  }
};

SB.makePropTextures = function (scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  const m = SB.PROP_MARGIN;
  const make = (key, art, w, h) => {
    art(g, m + w / 2, m + h / 2, w, h);
    g.generateTexture(key, w + 2 * m, h + 2 * m);
    g.clear();
  };
  for (const kind in SB.PROPS) {
    const p = SB.PROPS[kind];
    const w = p.shape === 'circle' ? p.r * 2 : p.w;
    const h = p.shape === 'circle' ? p.r * 2 : p.h;
    make('prop_' + kind, SB.PROP_ART[kind], w, h);
  }
  for (const kind in SB.DECOR) {
    const d = SB.DECOR[kind];
    make('decor_' + kind, SB.PROP_ART[kind], d.w, d.h);
  }
  g.destroy();
};
