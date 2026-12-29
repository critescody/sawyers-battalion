// Bathtub Battle art: bath water, floating cover (rubber duck, soap, sponge, foam), the lane ropes
// and life rings that mark the way, the player's gunboat in every colour, and the tan fleet
// (patrol boat, destroyer, submarine, aircraft carrier, battleship). Ships point right.
// guns: [forward, side] turret spots in ship pixels from the middle; turret: which turret picture.
SB.SHIPS = {
  gunboat:    { w: 150, h: 66,  turret: 's', guns: [[30, 0]] },
  patrol:     { w: 130, h: 56,  turret: 's', guns: [[26, 0]] },
  destroyer:  { w: 250, h: 78,  turret: 'm', guns: [[78, 0], [-76, 0]] },
  sub:        { w: 230, h: 56,  guns: [[110, 0]] },
  carrier:    { w: 440, h: 160, turret: 's', guns: [[150, -60], [-140, -60]] },
  battleship: { w: 470, h: 140, turret: 'l', guns: [[150, 0], [74, 0], [-150, 0]] }
};
SB.TURRETS = { s: { w: 62, h: 30, px: 17 }, m: { w: 84, h: 40, px: 24 }, l: { w: 120, h: 56, px: 34 } };

// Floating cover, drawn like the other props (centred on cx, cy, size w x h).
Object.assign(SB.PROP_ART, {
  duck(g, cx, cy, w) {
    const r = w / 2;
    g.fillStyle(0x000000, 0.18).fillEllipse(cx + 8, cy + 10, w, w * 0.82);
    g.fillStyle(0xe0a800, 1).fillEllipse(cx - r * 0.12, cy, w * 0.92, w * 0.78);      // body
    g.fillStyle(0xffd21f, 1).fillEllipse(cx - r * 0.14, cy - 3, w * 0.86, w * 0.7);
    g.fillStyle(0xffe680, 0.8).fillEllipse(cx - r * 0.5, cy - r * 0.05, r * 0.7, r * 0.42);   // wing
    g.fillStyle(0xe0a800, 1).fillCircle(cx + r * 0.42, cy, r * 0.46);                  // head
    g.fillStyle(0xffd21f, 1).fillCircle(cx + r * 0.42, cy - 2, r * 0.42);
    g.fillStyle(0xff7a1a, 1).fillEllipse(cx + r * 0.86, cy, r * 0.36, r * 0.3);        // beak
    g.fillStyle(0x222222, 1).fillCircle(cx + r * 0.52, cy - r * 0.2, 6).fillCircle(cx + r * 0.52, cy + r * 0.2, 6);
    g.fillStyle(0xffffff, 1).fillCircle(cx + r * 0.54, cy - r * 0.22, 2).fillCircle(cx + r * 0.54, cy + r * 0.18, 2);
    g.fillStyle(0xffffff, 0.55).fillEllipse(cx - r * 0.3, cy - r * 0.42, r * 0.6, r * 0.16);
  },
  soap(g, cx, cy, w, h) {
    g.fillStyle(0x000000, 0.18).fillRoundedRect(cx - w / 2 + 8, cy - h / 2 + 10, w, h, 40);
    g.fillStyle(0xd68fc4, 1).fillRoundedRect(cx - w / 2, cy - h / 2, w, h, 40);
    g.fillStyle(0xf5b8e4, 1).fillRoundedRect(cx - w / 2 + 10, cy - h / 2 + 10, w - 20, h - 20, 32);
    g.fillStyle(0xe7a2d6, 1).fillRoundedRect(cx - w / 2 + 40, cy - 16, w - 80, 32, 14);   // stamped middle
    g.fillStyle(0xffffff, 0.6).fillEllipse(cx - w * 0.22, cy - h * 0.28, w * 0.3, 10);
    g.fillStyle(0xffffff, 0.9);
    for (const [x, y, r] of [[-0.42, 0.4, 9], [-0.34, 0.5, 6], [0.4, -0.45, 8], [0.47, -0.35, 5]]) g.fillCircle(cx + x * w, cy + y * h, r);   // bubbles
  },
  sponge(g, cx, cy, w, h) {
    g.fillStyle(0x000000, 0.18).fillRoundedRect(cx - w / 2 + 8, cy - h / 2 + 10, w, h, 18);
    g.fillStyle(0x3fa34d, 1).fillRoundedRect(cx - w / 2, cy - h / 2, w, h, 18);         // scrubby side
    g.fillStyle(0xffc93c, 1).fillRoundedRect(cx - w / 2 + 6, cy - h / 2 + 6, w - 12, h - 34, 14);
    g.fillStyle(0xe0a020, 1);
    let s = 3;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < 46; i++) g.fillCircle(cx - w / 2 + 18 + rnd() * (w - 36), cy - h / 2 + 16 + rnd() * (h - 60), 3 + rnd() * 5);   // holes
  },
  foam(g, cx, cy, w, h) {
    let s = 9;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < 26; i++) {
      const a = rnd() * Math.PI * 2, k = Math.sqrt(rnd());
      const x = cx + Math.cos(a) * k * w * 0.38, y = cy + Math.sin(a) * k * h * 0.36, r = 16 + rnd() * 26;
      g.fillStyle(0xdff4fb, 0.9).fillCircle(x, y, r);
      g.fillStyle(0xffffff, 1).fillCircle(x - r * 0.2, y - r * 0.2, r * 0.72);
    }
  }
});

SB.makeNavalTextures = function (scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  const done = (key, w, h) => { g.generateTexture(key, w, h); g.clear(); };
  let seed = 21;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  // ----- bath water (256 x 256, tileable) -----
  g.fillStyle(0x7fd3ec, 1).fillRect(0, 0, 256, 256);
  for (let i = 0; i < 26; i++) {                                     // soft ripples, wrapped at the edges
    const x = rnd() * 256, y = rnd() * 256, w = 40 + rnd() * 60;
    for (const [ox, oy] of [[0, 0], [-256, 0], [0, -256], [-256, -256]]) {
      g.lineStyle(3, 0xa9e6f6, 0.7).beginPath().arc(x + ox, y + oy, w / 2, 1.1, 2.0).strokePath();
    }
  }
  for (let i = 0; i < 40; i++) g.fillStyle(0xffffff, 0.35).fillCircle(rnd() * 256, rnd() * 256, 1.5 + rnd() * 2.5);
  done('water', 256, 256);

  // ----- way markers: a lane between two float ropes; life rings at the bends -----
  for (const y of [9, 161]) {
    g.lineStyle(3, 0xffffff, 0.8).lineBetween(0, y, 128, y);
    for (let x = 8; x < 128; x += 16) g.fillStyle((x / 16) % 2 < 1 ? 0xe53935 : 0xffffff, 1).fillEllipse(x, y, 14, 12);
  }
  done('path_lane', 128, 170);
  g.fillStyle(0x000000, 0.15).fillCircle(96, 98, 80);
  g.fillStyle(0xffffff, 1).fillCircle(90, 90, 80);
  g.fillStyle(0xe53935, 1);
  for (let i = 0; i < 4; i++) g.slice(90, 90, 80, i * Math.PI / 2 + 0.3, i * Math.PI / 2 + 1.1).fillPath();
  g.fillStyle(0x7fd3ec, 1).fillCircle(90, 90, 46);
  g.lineStyle(3, 0x8a6a3a, 1).strokeCircle(90, 90, 86);
  done('bend_ring', 180, 180);
  g.fillStyle(0xffffff, 0.75).fillCircle(10, 10, 9);
  g.fillStyle(0xffffff, 1).fillCircle(7, 7, 3);
  done('g_bubble', 20, 20);
  // Landmarks floating in the bath: a foam island, a paper boat, the plug and chain.
  for (let i = 0; i < 22; i++) {
    const a = rnd() * Math.PI * 2, k = Math.sqrt(rnd()), x = 120 + Math.cos(a) * k * 85, y = 80 + Math.sin(a) * k * 52, r = 14 + rnd() * 20;
    g.fillStyle(0xdff4fb, 0.85).fillCircle(x, y, r);
    g.fillStyle(0xffffff, 0.95).fillCircle(x - r * 0.2, y - r * 0.2, r * 0.7);
  }
  done('g_foam', 240, 160);
  g.fillStyle(0x000000, 0.12).fillTriangle(16, 46, 150, 46, 84, 96);
  g.fillStyle(0xf2f2f2, 1).fillPoints([{ x: 6, y: 36 }, { x: 140, y: 36 }, { x: 118, y: 66 }, { x: 28, y: 66 }], true);
  g.fillStyle(0xdedede, 1).fillTriangle(40, 36, 106, 36, 73, 4);
  g.lineStyle(2, 0xb8b8b8, 1).lineBetween(73, 4, 73, 66);
  done('g_paperboat', 150, 100);
  g.fillStyle(0x000000, 0.18).fillCircle(64, 66, 40);
  g.fillStyle(0x8a8f96, 1).fillCircle(60, 60, 40);
  g.fillStyle(0xc9ced6, 1).fillCircle(60, 60, 34);
  g.fillStyle(0x6b7280, 1).fillCircle(60, 60, 8);
  for (let i = 0; i < 6; i++) g.fillStyle(0x9aa1ab, 1).fillCircle(84 + i * 12, 60 - i * 9, 5);   // chain
  done('g_plug', 160, 120);

  // ----- turrets (pointing right, pivot at px) -----
  const turret = (key, T, main, dark, light) => {
    const cy = T.h / 2, r = T.h * 0.4, barrels = key.includes('_l_') ? 3 : key.includes('_m_') ? 2 : 1;
    for (let b = 0; b < barrels; b++) {
      const y = cy + (b - (barrels - 1) / 2) * (T.h * 0.22);
      g.fillStyle(dark, 1).fillRoundedRect(T.px, y - 4, T.w - T.px - 2, 8, 3);
      g.fillStyle(main, 1).fillRoundedRect(T.px, y - 2, T.w - T.px - 6, 4, 2);
    }
    g.fillStyle(dark, 1).fillCircle(T.px, cy, r + 3);
    g.fillStyle(main, 1).fillCircle(T.px, cy, r);
    g.fillStyle(light, 0.5).fillEllipse(T.px - r * 0.25, cy - r * 0.45, r, r * 0.35);
    done(key, T.w, T.h);
  };

  // ----- ship hulls -----
  const hullPts = (W, H, i) => [[W - 2 - i, H / 2], [W * 0.76, 2 + i], [16 + i, 2 + i], [3 + i, 14], [3 + i, H - 14], [16 + i, H - 2 - i], [W * 0.76, H - 2 - i]]
    .map(([x, y]) => ({ x, y }));
  const shipBase = (S, hull, deck, out) => {
    g.lineStyle(6, out, 1).strokePoints(hullPts(S.w, S.h, 2), true, true);
    g.fillStyle(hull, 1).fillPoints(hullPts(S.w, S.h, 2), true);
    g.fillStyle(deck, 1).fillPoints(hullPts(S.w, S.h, 7), true);
  };
  const tan = SB.COLORS.tan, OUT = 0x3a2a14, METAL = 0x7a6a55;

  for (const name of SB.COLOUR_ORDER) {
    const c = SB.COLORS[name], S = SB.SHIPS.gunboat;
    shipBase(S, c.dark, c.main, 0x1e1e1e);
    g.fillStyle(c.light, 0.45).fillRoundedRect(22, 12, S.w * 0.5, 6, 3);
    g.fillStyle(c.dark, 1).fillRoundedRect(28, S.h / 2 - 16, 44, 32, 8);            // cabin
    g.fillStyle(0x9fd8ff, 1).fillRoundedRect(62, S.h / 2 - 12, 8, 24, 3);           // windscreen
    g.fillStyle(0xffffff, 0.9).fillCircle(18, 14, 5).fillCircle(18, S.h - 14, 5);   // life rings
    g.fillStyle(0xe53935, 1).fillCircle(18, 14, 3).fillCircle(18, S.h - 14, 3);
    done('boat_' + name, S.w, S.h);
    turret('turret_s_' + name, SB.TURRETS.s, c.main, c.dark, c.light);
    // map icon
    g.fillStyle(c.dark, 1).fillPoints([{ x: 4, y: 30 }, { x: 96, y: 30 }, { x: 80, y: 56 }, { x: 16, y: 56 }], true);
    g.fillStyle(c.main, 1).fillRoundedRect(30, 14, 34, 18, 5);
    g.fillStyle(0x9fd8ff, 1).fillRect(56, 18, 6, 10);
    g.fillStyle(c.main, 1).fillRoundedRect(62, 20, 30, 6, 3);
    done('icon_boat_' + name, 100, 62);
  }
  for (const k of ['s', 'm', 'l']) turret('turret_' + k + '_tan', SB.TURRETS[k], tan.main, tan.dark, tan.light);

  // Enemy fleet: the hull, plus a black copy for its shadow on the water.
  const ships = {
    patrol(S) {
      g.fillStyle(tan.dark, 1).fillRoundedRect(46, S.h / 2 - 14, 36, 28, 7);
      g.fillStyle(0x8fd0ff, 1).fillRoundedRect(76, S.h / 2 - 10, 6, 20, 2);
    },
    destroyer(S) {
      const cy = S.h / 2;
      g.fillStyle(tan.dark, 1).fillRoundedRect(96, cy - 22, 70, 44, 10);              // bridge
      g.fillStyle(0x8fd0ff, 1).fillRoundedRect(158, cy - 16, 6, 32, 2);
      g.fillStyle(METAL, 1).fillEllipse(110, cy, 26, 22);                             // funnel
      g.fillStyle(0x2b2219, 1).fillEllipse(110, cy, 16, 13);
    },
    sub(S) {
      const cy = S.h / 2;
      g.fillStyle(tan.dark, 1).fillRoundedRect(98, cy - 13, 58, 26, 12);              // conning tower
      g.fillStyle(METAL, 1).fillCircle(140, cy, 5);                                   // periscope
      g.fillStyle(0x8fd0ff, 1).fillCircle(140, cy, 2.5);
      for (const x of [40, 60, 180, 196]) g.fillStyle(tan.light, 0.6).fillCircle(x, cy, 4);   // hatches
    },
    carrier(S) {
      const cy = S.h / 2;
      g.fillStyle(METAL, 1).fillPoints(hullPts(S.w, S.h, 12), true);                 // flight deck
      g.lineStyle(4, 0xfff6e0, 0.9);
      for (let x = 40; x < S.w - 70; x += 40) g.lineBetween(x, cy + 12, x + 22, cy + 12);   // runway dashes
      g.lineStyle(3, 0xfff6e0, 0.7).lineBetween(30, cy + 36, S.w - 60, cy + 36).lineBetween(30, cy - 12, S.w - 60, cy - 12);
      g.fillStyle(tan.dark, 1).fillRoundedRect(S.w * 0.52, 10, 90, 34, 8);             // island
      g.fillStyle(0x8fd0ff, 1).fillRoundedRect(S.w * 0.52 + 80, 16, 6, 22, 2);
      g.fillStyle(0x2b2219, 1).fillEllipse(S.w * 0.52 + 30, 27, 18, 14);
      for (const x of [70, 120]) {                                                    // parked planes
        g.fillStyle(tan.main, 1).fillRoundedRect(x - 5, cy + 18, 10, 40, 4).fillEllipse(x, cy + 38, 40, 10);
      }
      g.fillStyle(0xd8312b, 1).fillCircle(S.w - 110, cy + 12, 14);                    // landing spot
      g.fillStyle(0xfff6e0, 1).fillCircle(S.w - 110, cy + 12, 8);
    },
    battleship(S) {
      const cy = S.h / 2;
      g.fillStyle(tan.dark, 1).fillRoundedRect(180, cy - 34, 130, 68, 14);            // superstructure
      g.fillStyle(tan.main, 1).fillRoundedRect(200, cy - 24, 80, 48, 10);
      g.fillStyle(0x8fd0ff, 1).fillRoundedRect(300, cy - 22, 6, 44, 2);
      g.fillStyle(METAL, 1).fillEllipse(210, cy, 34, 30).fillEllipse(250, cy, 30, 26);   // funnels
      g.fillStyle(0x2b2219, 1).fillEllipse(210, cy, 20, 17).fillEllipse(250, cy, 17, 14);
      g.fillStyle(0xd8312b, 1).fillRoundedRect(36, 14, 16, S.h - 28, 5);             // red stern band and badge
      g.fillStyle(0xfff6e0, 1).fillCircle(120, cy, 20);
      g.fillStyle(0xd8312b, 1).fillCircle(120, cy, 13);
      g.fillStyle(0xfff6e0, 1).fillCircle(120, cy, 6);
    }
  };
  for (const kind of Object.keys(ships)) {
    const S = SB.SHIPS[kind];
    if (kind === 'sub') {
      // A long rounded cigar instead of a pointed hull.
      g.fillStyle(OUT, 1).fillEllipse(S.w / 2, S.h / 2, S.w - 2, S.h - 6);
      g.fillStyle(tan.dark, 1).fillEllipse(S.w / 2, S.h / 2, S.w - 10, S.h - 14);
      g.fillStyle(tan.main, 1).fillEllipse(S.w / 2, S.h / 2 - 3, S.w - 26, S.h - 26);
    } else shipBase(S, tan.dark, tan.main, OUT);
    g.fillStyle(tan.light, 0.4).fillRoundedRect(24, 9, S.w * 0.45, 5, 2);
    ships[kind](S);
    done('ship_' + kind, S.w, S.h);
    if (kind === 'sub') g.fillStyle(0x000000, 1).fillEllipse(S.w / 2, S.h / 2, S.w - 2, S.h - 6);
    else g.fillStyle(0x000000, 1).fillPoints(hullPts(S.w, S.h, 0), true);
    done('ship_' + kind + '_sh', S.w, S.h);
  }
  // The player's boat shadow.
  g.fillStyle(0x000000, 1).fillPoints(hullPts(SB.SHIPS.gunboat.w, SB.SHIPS.gunboat.h, 0), true);
  done('boat_sh', SB.SHIPS.gunboat.w, SB.SHIPS.gunboat.h);

  // ----- torpedo (pointing right) and a big lobbed shell -----
  g.fillStyle(OUT, 1).fillRoundedRect(0, 2, 46, 14, 7);
  g.fillStyle(0x9a8f80, 1).fillRoundedRect(2, 4, 42, 10, 5);
  g.fillStyle(0xd8312b, 1).fillRoundedRect(34, 4, 10, 10, 5);
  g.fillStyle(0xffffff, 0.5).fillRect(8, 6, 22, 2);
  done('torpedo', 46, 18);
  g.fillStyle(0x2b2219, 1).fillCircle(14, 14, 13);
  g.fillStyle(0x5a5148, 1).fillCircle(14, 14, 10);
  g.fillStyle(0xffffff, 0.4).fillCircle(10, 10, 4);
  done('bigshell', 28, 28);
  // Red target circle where a battleship shell will land.
  g.lineStyle(6, 0xff3b30, 1).strokeCircle(60, 60, 54);
  g.lineStyle(4, 0xff3b30, 0.8).strokeCircle(60, 60, 30);
  g.fillStyle(0xff3b30, 0.25).fillCircle(60, 60, 54);
  g.lineStyle(4, 0xff3b30, 1).lineBetween(60, 14, 60, 106).lineBetween(14, 60, 106, 60);
  done('shell_mark', 120, 120);

  g.destroy();
};

// Bath theme for src/world/ground.js: lane ropes from start to flag, life rings at the bends.
SB.GROUND.water = { path: 'path_lane', bend: 'bend_ring', arrow: 0xffffff,
  small: ['g_bubble', 'g_bubble', 'g_bubble'], big: ['g_foam', 'g_paperboat', 'g_foam', 'g_plug'] };
SB.FLOORS.water = { edge: 0xf4f6f8 };   // the white tub all round
