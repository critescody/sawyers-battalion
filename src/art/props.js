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

  toaster(g, cx, cy, w, h) {
    const x = cx - w / 2, y = cy - h / 2;
    g.fillStyle(0x000000, 0.22).fillRoundedRect(x + 12, y + 14, w, h, 24);
    g.fillStyle(0x8f979f, 1).fillRoundedRect(x, y, w, h, 24);
    g.fillStyle(0xd5dadf, 1).fillRoundedRect(x + 5, y + 5, w - 10, h - 10, 20);
    g.fillStyle(0xffffff, 0.6).fillRoundedRect(x + 14, y + 10, w - 28, 12, 6);
    for (const sy of [-26, 26]) {                                // two slots with toast poking up
      g.fillStyle(0x2b2b2b, 1).fillRoundedRect(cx - w * 0.36, cy + sy - 14, w * 0.72, 28, 10);
      g.fillStyle(0xb8742e, 1).fillRoundedRect(cx - w * 0.33, cy + sy - 9, w * 0.66, 18, 8);
      g.fillStyle(0xe0a85c, 1).fillRoundedRect(cx - w * 0.31, cy + sy - 6, w * 0.62, 10, 5);
    }
    g.fillStyle(0x222222, 1).fillRoundedRect(x + w - 26, cy - 16, 18, 32, 6);   // lever
  },

  bread(g, cx, cy, w, h) {
    const x = cx - w / 2, y = cy - h / 2;
    g.fillStyle(0x000000, 0.22).fillRoundedRect(x + 12, y + 14, w, h, h / 2);
    g.fillStyle(0x8a4f1d, 1).fillRoundedRect(x, y, w, h, h / 2);
    g.fillStyle(0xc07a35, 1).fillRoundedRect(x + 6, y + 6, w - 12, h - 12, h / 2 - 6);
    g.fillStyle(0xe0a85c, 0.8).fillRoundedRect(x + 20, y + 14, w - 40, 22, 11);
    g.lineStyle(6, 0x8a4f1d, 1);
    for (let i = 1; i < 5; i++) g.lineBetween(x + (w * i) / 5 - 14, cy + 30, x + (w * i) / 5 + 14, cy - 30);   // scores
  },

  teapot(g, cx, cy, w) {
    const r = w / 2;
    g.fillStyle(0x000000, 0.22).fillCircle(cx + 10, cy + 12, r);
    g.fillStyle(0x2d6cb5, 1).fillRoundedRect(cx + r - 10, cy - 10, 34, 20, 8);       // spout
    g.fillStyle(0x2d6cb5, 1).fillRoundedRect(cx - r - 22, cy - 16, 30, 32, 12);      // handle
    g.fillStyle(0x1f4f88, 1).fillCircle(cx, cy, r);
    g.fillStyle(0x3d82d0, 1).fillCircle(cx, cy, r - 6);
    g.fillStyle(0xffffff, 0.9);
    for (let i = 0; i < 8; i++) {                                // polka dots
      const a = (i * Math.PI) / 4;
      g.fillCircle(cx + Math.cos(a) * r * 0.7, cy + Math.sin(a) * r * 0.7, 7);
    }
    g.fillStyle(0x1f4f88, 1).fillCircle(cx, cy, r * 0.42);
    g.fillStyle(0x5a9ae0, 1).fillCircle(cx, cy, r * 0.36);
    g.fillStyle(0xffffff, 1).fillCircle(cx, cy, 9);                                   // lid knob
    g.fillStyle(0xffffff, 0.45).fillEllipse(cx - r * 0.4, cy - r * 0.45, r * 0.5, r * 0.22);
  },

  sandhill(g, cx, cy, w) {
    const r = w / 2;
    g.fillStyle(0x000000, 0.12).fillCircle(cx + 12, cy + 14, r);
    [[1, 0xc9a25e], [0.86, 0xd8b673], [0.68, 0xe4c78a], [0.48, 0xeed6a0], [0.26, 0xf6e4bb]].forEach(([k, c]) => {
      g.fillStyle(c, 1).fillCircle(cx - (1 - k) * r * 0.25, cy - (1 - k) * r * 0.3, r * k);
    });
    let s = Math.round(r);
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    g.fillStyle(0x9c7a3e, 0.5);
    for (let i = 0; i < r / 2; i++) {                            // grains
      const a = rnd() * Math.PI * 2, d = rnd() * r * 0.95;
      g.fillCircle(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1.5);
    }
  },
  sandhillS(...a) { SB.PROP_ART.sandhill(...a); },
  sandhillL(...a) { SB.PROP_ART.sandhill(...a); },

  bucket(g, cx, cy, w) { SB.PROP_ART._pail(g, cx, cy, w / 2, 0xd8312b, 0xff6a5a); },
  bucketBlue(g, cx, cy, w) { SB.PROP_ART._pail(g, cx, cy, w / 2, 0x2d6cb5, 0x6aa8ff); },
  _pail(g, cx, cy, r, col, light) {
    g.fillStyle(0x000000, 0.22).fillCircle(cx + 10, cy + 12, r);
    g.fillStyle(col, 1).fillCircle(cx, cy, r);
    g.fillStyle(light, 1).fillCircle(cx, cy, r - 6);
    g.fillStyle(col, 1).fillCircle(cx, cy, r - 14);
    g.fillStyle(0xe4c78a, 1).fillCircle(cx + 3, cy + 4, r - 20);                    // sand inside
    g.fillStyle(0xf6e4bb, 1).fillCircle(cx - 4, cy - 3, r - 34);
    g.lineStyle(5, 0x333333, 1).beginPath().arc(cx, cy, r + 3, 0.3, Math.PI - 0.3).strokePath();   // handle
    g.fillStyle(0xffffff, 0.5).fillEllipse(cx - r * 0.45, cy - r * 0.55, r * 0.5, r * 0.18);
  },

  ball(g, cx, cy, w) {
    const r = w / 2;
    g.fillStyle(0x000000, 0.2).fillCircle(cx + 10, cy + 12, r);
    const cols = [0xff4d4d, 0xffffff, 0x2d6cb5, 0xffffff, 0xffd400, 0xffffff];
    cols.forEach((c, i) => {
      g.fillStyle(c, 1).slice(cx, cy, r, (i * Math.PI) / 3, ((i + 1) * Math.PI) / 3, false).fillPath();
    });
    g.fillStyle(0xffffff, 1).fillCircle(cx, cy, r * 0.18);
    g.fillStyle(0xffffff, 0.5).fillEllipse(cx - r * 0.4, cy - r * 0.45, r * 0.55, r * 0.25);
  },

  shovel(g, cx, cy, w, h) {
    const x = cx - w / 2;
    g.fillStyle(0x000000, 0.2).fillRoundedRect(x + 10, cy - 8, w * 0.62, 26, 12).fillRoundedRect(x + w * 0.58 + 10, cy - h / 2 + 12, w * 0.42, h, 20);
    g.fillStyle(0xffc21a, 1).fillRoundedRect(x, cy - 13, w * 0.64, 26, 12);          // handle
    g.fillStyle(0xffe08a, 1).fillRoundedRect(x + 6, cy - 9, w * 0.58, 8, 4);
    g.fillStyle(0x1f4f88, 1).fillRoundedRect(x + w * 0.58, cy - h / 2, w * 0.42, h, 22);   // blade
    g.fillStyle(0x3d82d0, 1).fillRoundedRect(x + w * 0.6, cy - h / 2 + 6, w * 0.38, h - 12, 18);
  },

  rake(g, cx, cy, w, h) {
    const x = cx - w / 2;
    g.fillStyle(0x000000, 0.2).fillRoundedRect(x + 10, cy - 6, w * 0.7, 22, 10).fillRect(x + w * 0.7 + 10, cy - h / 2 + 12, 26, h);
    g.fillStyle(0x3fa34d, 1).fillRoundedRect(x, cy - 11, w * 0.72, 22, 10);          // handle
    g.fillStyle(0x8fe07f, 1).fillRoundedRect(x + 6, cy - 7, w * 0.64, 6, 3);
    g.fillStyle(0xd8312b, 1).fillRoundedRect(x + w * 0.7, cy - h / 2, 26, h, 8);      // head
    g.fillStyle(0xd8312b, 1);
    for (let i = 0; i < 6; i++) g.fillRoundedRect(x + w * 0.7 + 22, cy - h / 2 + 4 + i * ((h - 8) / 6), w * 0.26, 8, 4);   // tines
  },

  shoe(g, cx, cy, w, h) {
    const x = cx - w / 2, y = cy - h / 2;
    g.fillStyle(0x000000, 0.25).fillRoundedRect(x + 12, y + 14, w, h, h / 2);
    g.fillStyle(0xf2f2f2, 1).fillRoundedRect(x, y, w, h, h / 2);                    // sole
    g.fillStyle(0x2d6cb5, 1).fillRoundedRect(x + 8, y + 8, w - 16, h - 16, h / 2 - 8);   // upper
    g.fillStyle(0x1b1b1b, 1).fillRoundedRect(x + 22, y + 24, w * 0.32, h - 48, 20);    // opening
    g.lineStyle(5, 0xffffff, 1);
    for (let i = 0; i < 4; i++) g.lineBetween(x + w * 0.45 + i * 22, y + 26, x + w * 0.45 + i * 22 + 10, y + h - 26);   // laces
    g.fillStyle(0xffffff, 0.35).fillRoundedRect(x + w * 0.7, y + 16, w * 0.22, 14, 7);
  },

  slipper(g, cx, cy, w, h) {
    const x = cx - w / 2, y = cy - h / 2;
    g.fillStyle(0x000000, 0.25).fillRoundedRect(x + 12, y + 14, w, h, h / 2);
    g.fillStyle(0xd96aa7, 1).fillRoundedRect(x, y, w, h, h / 2);
    g.fillStyle(0xf29ac8, 1).fillRoundedRect(x + 8, y + 8, w - 16, h - 16, h / 2 - 8);
    g.fillStyle(0x8a3a68, 1).fillRoundedRect(x + 18, y + 20, w * 0.45, h - 40, 26);   // opening
    g.fillStyle(0xffffff, 0.8).fillCircle(x + w * 0.78, cy, 16);                        // pom-pom
  },

  toycar(g, cx, cy, w, h) {
    const x = cx - w / 2, y = cy - h / 2;
    g.fillStyle(0x000000, 0.25).fillRoundedRect(x + 12, y + 14, w, h, 26);
    g.fillStyle(0x111111, 1);
    [[0.18, 0], [0.82, 0], [0.18, 1], [0.82, 1]].forEach(([fx, fy]) => g.fillRoundedRect(x + w * fx - 22, y + fy * h - 12, 44, 24, 8));   // wheels
    g.fillStyle(0xa61b1b, 1).fillRoundedRect(x, y + 8, w, h - 16, 26);
    g.fillStyle(0xe63b2e, 1).fillRoundedRect(x + 6, y + 14, w - 12, h - 28, 22);
    g.fillStyle(0x9fd8ff, 1).fillRoundedRect(x + w * 0.55, y + 22, w * 0.18, h - 44, 8);   // windscreen
    g.fillStyle(0x7ab8e0, 1).fillRoundedRect(x + w * 0.22, y + 24, w * 0.12, h - 48, 6);   // rear window
    g.fillStyle(0xffffff, 0.35).fillRoundedRect(x + 16, y + 18, w - 40, 10, 5);
  },

  block(g, cx, cy, w) {
    const x = cx - w / 2, y = cy - w / 2;
    g.fillStyle(0x000000, 0.25).fillRect(x + 12, y + 14, w, w);
    g.fillStyle(0xc89a5a, 1).fillRect(x, y, w, w);
    g.fillStyle(0x2d9c4a, 1).fillRect(x + 12, y + 12, w - 24, w - 24);
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? w * 0.13 : w * 0.3, a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
    }
    g.fillStyle(0xffd400, 1).fillPoints(pts, true);
  },

  dustbunny(g, cx, cy, w) {
    const r = w / 2;
    let s = Math.round(r * 7);
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    g.fillStyle(0x000000, 0.2).fillCircle(cx + 8, cy + 10, r * 0.9);
    for (let i = 0; i < 70; i++) {                               // fluff
      const a = rnd() * Math.PI * 2, d = rnd() * r * 0.8;
      g.fillStyle([0x8d8a96, 0xa7a4b0, 0x6f6c78][i % 3], 0.85).fillCircle(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * (0.15 + rnd() * 0.2));
    }
    g.lineStyle(2, 0xc9c6d2, 0.7);
    for (let i = 0; i < 18; i++) {                               // stray hairs
      const a = rnd() * Math.PI * 2;
      g.lineBetween(cx + Math.cos(a) * r * 0.6, cy + Math.sin(a) * r * 0.6, cx + Math.cos(a + 0.3) * r, cy + Math.sin(a + 0.3) * r);
    }
  },
  dustbunnyL(...a) { SB.PROP_ART.dustbunny(...a); },

  // ----- decor (flat, walkable) -----
  sock(g, cx, cy, w, h) {
    const x = cx - w / 2;
    g.fillStyle(0x000000, 0.15).fillRoundedRect(x + 6, cy - h * 0.28 + 6, w * 0.75, h * 0.56, 20).fillCircle(x + w * 0.78 + 6, cy + 6, h * 0.42);
    const stripe = (c) => g.fillStyle(c, 1);
    stripe(0xffffff).fillRoundedRect(x, cy - h * 0.28, w * 0.75, h * 0.56, 20).fillCircle(x + w * 0.78, cy, h * 0.42);
    stripe(0xff6a5a);
    for (let i = 0; i < 4; i++) g.fillRect(x + 14 + i * 34, cy - h * 0.28, 14, h * 0.56);
  },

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
    if (SB.PROP_CANVAS && SB.PROP_CANVAS[kind]) continue;   // painted in art/outdoor.js
    const p = SB.PROPS[kind];
    const w = p.shape === 'circle' ? p.r * 2 : p.w;
    const h = p.shape === 'circle' ? p.r * 2 : p.h;
    make('prop_' + kind, SB.PROP_ART[kind], w, h);
  }
  for (const kind in SB.DECOR) {
    const d = SB.DECOR[kind];
    make('decor_' + kind, SB.PROP_ART[kind], d.w, d.h);
  }

  // Floors (256x256, tileable). 'wood' is drawn in art/textures.js.
  let seed = 11;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  g.fillStyle(0xe8cf9a, 1).fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    g.fillStyle([0xd4b57a, 0xf3dfb2, 0xc9a25e][i % 3], 0.7).fillCircle(rnd() * 256, rnd() * 256, 1 + rnd() * 1.6);
  }
  g.lineStyle(3, 0xd4b57a, 0.5);
  for (let y = 20; y < 256; y += 64) g.beginPath().arc(128, y - 300, 330, 1.25, 1.89).strokePath();   // ripples
  g.generateTexture('sand', 256, 256);
  g.clear();
  g.fillStyle(0x4a4560, 1).fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) {
    g.fillStyle([0x3d3850, 0x58536e, 0x433e58][i % 3], 1).fillRect(rnd() * 256, rnd() * 256, 2, 2);
  }
  g.generateTexture('carpet', 256, 256);
  g.clear();

  g.destroy();
};
