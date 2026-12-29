// Tan enemy aircraft for the plane levels, top-down and pointing right like the player's plane:
// 'air_<kind>' (the plane) and 'air_<kind>_sh' (a black silhouette, shown faded as its shadow).
// Plus 'parachute' for pilots who bail out.
// nose: distance from the middle to the nose (guns, propeller); prop: propeller size, or 0 for none;
// guns: the gunners' spots on a bomber [forward, right], from its middle.
SB.AIRCRAFT = {
  biplane: { w: 130, h: 150, nose: 58, prop: 0.75 },
  fighter: { w: 140, h: 150, nose: 66, prop: 0.65 },
  jet: { w: 170, h: 124, nose: 80, prop: 0 },
  bomber: { w: 200, h: 270, nose: 92, prop: 0, guns: [[-8, 0], [-58, 0]] },
  boss: { w: 270, h: 380, nose: 124, prop: 0, guns: [[44, 0], [-98, 0]] }
};

SB.makeAircraftTextures = function (scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  const tan = SB.COLORS.tan;
  const PAL = {
    main: tan.main, dark: tan.dark, light: tan.light, glass: 0x8fd0ff, metal: 0x5a5148,
    mark: 0xd8312b, white: 0xfff6e0, glow: 0xff9a1f, out: 0x3a2a14
  };

  // Each plane is a list of simple shapes; detail shapes are left out of the shadow.
  const poly = (pts, col, detail) => ({ t: 'poly', pts, col, detail });
  const mirror = (pts, h) => pts.map(([x, y]) => [x, h - y]).reverse();
  const ell = (x, y, w, h, col, detail) => ({ t: 'ell', x, y, w, h, col, detail });
  const rr = (x, y, w, h, r, col, detail) => ({ t: 'rr', x, y, w, h, r, col, detail });
  const circ = (x, y, r, col, detail) => ({ t: 'circ', x, y, r, col, detail });

  const shapes = {
    biplane() {
      const { w: W, h: H } = SB.AIRCRAFT.biplane, cx = W / 2, cy = H / 2;
      return [
        rr(cx - 24, 10, 34, H - 20, 12, 'dark'),                          // lower wing
        rr(8, cy - 28, 22, 56, 8, 'main'),                                // tail plane
        ell(cx, cy, W - 22, 30, 'main'),                                  // body
        rr(cx - 8, 4, 36, H - 8, 13, 'main'),                             // upper wing
        rr(cx - 4, 10, 8, H - 20, 4, 'light', true),                      // wing shine
        circ(cx + 18, 16, 4, 'out', true), circ(cx + 18, H - 16, 4, 'out', true),   // strut tops
        circ(cx + 10, 30, 9, 'white', true), circ(cx + 10, 30, 5, 'mark', true),     // roundels
        circ(cx + 10, H - 30, 9, 'white', true), circ(cx + 10, H - 30, 5, 'mark', true),
        circ(cx - 18, cy, 10, 'out', true), circ(cx - 18, cy, 7, 'dark', true),     // open cockpit
        circ(cx - 17, cy, 5, 'metal', true),                                         // pilot's helmet
        circ(W - 14, cy, 13, 'metal'), circ(W - 14, cy, 7, 'dark', true)             // round engine
      ];
    },
    fighter() {
      const { w: W, h: H } = SB.AIRCRAFT.fighter, cx = W / 2, cy = H / 2;
      const wing = [[cx - 26, cy], [cx + 18, cy], [cx + 4, 6], [cx - 14, 6]];
      const tail = [[10, cy], [34, cy], [26, cy - 28], [14, cy - 28]];
      return [
        poly(wing, 'main'), poly(mirror(wing, H), 'main'),
        poly(tail, 'main'), poly(mirror(tail, H), 'main'),
        ell(cx + 4, cy, W - 14, 28, 'main'),
        rr(cx - 6, 14, 6, 44, 3, 'light', true), rr(cx - 6, H - 58, 6, 44, 3, 'light', true),
        circ(cx - 4, 26, 8, 'white', true), circ(cx - 4, 26, 4.5, 'mark', true),
        circ(cx - 4, H - 26, 8, 'white', true), circ(cx - 4, H - 26, 4.5, 'mark', true),
        ell(cx + 8, cy, 32, 15, 'glass', true), ell(cx + 12, cy - 3, 12, 5, 'white', true),
        rr(cx + 30, cy - 4, 26, 8, 3, 'mark', true),                     // nose stripe
        circ(W - 8, cy, 7, 'dark')                                        // spinner
      ];
    },
    jet() {
      const { w: W, h: H } = SB.AIRCRAFT.jet, cx = W / 2, cy = H / 2;
      const delta = [[cx + 30, cy - 8], [cx - 34, 6], [cx - 50, 8], [cx - 42, cy - 8]];
      const fin = [[34, cy - 8], [16, cy - 34], [6, cy - 34], [14, cy - 8]];
      const body = [[W - 2, cy], [W - 44, cy - 12], [16, cy - 13], [8, cy - 9], [8, cy + 9], [16, cy + 13], [W - 44, cy + 12]];
      return [
        poly(delta, 'main'), poly(mirror(delta, H), 'main'),
        poly(fin, 'dark'), poly(mirror(fin, H), 'dark'),
        poly(body, 'main'),
        rr(cx - 30, cy - 4, 70, 8, 4, 'light', true),
        circ(cx - 26, 24, 7, 'white', true), circ(cx - 26, 24, 4, 'mark', true),
        circ(cx - 26, H - 24, 7, 'white', true), circ(cx - 26, H - 24, 4, 'mark', true),
        ell(W - 54, cy, 34, 13, 'glass', true), ell(W - 50, cy - 3, 12, 4, 'white', true),
        circ(8, cy, 8, 'glow', true), circ(7, cy, 4, 'white', true)       // engine glow
      ];
    },
    bomber() { return shapes.big('bomber', 2, false); },
    boss() { return shapes.big('boss', 4, true); },
    big(kind, engines, boss) {
      const { w: W, h: H } = SB.AIRCRAFT[kind], cx = W / 2, cy = H / 2, k = W / 200;
      const out = [
        rr(cx - 32 * k, 6, 50 * k, H - 12, 18 * k, 'main'),               // long straight wing
        rr(6, cy - 52 * k, 32 * k, 104 * k, 10 * k, 'main'),              // tail plane
        ell(cx, cy, W - 14, 46 * k, 'main')                               // body
      ];
      const ys = engines === 2 ? [cy - 62 * k, cy + 62 * k] : [cy - 52 * k, cy - 120 * k, cy + 52 * k, cy + 120 * k];
      for (const y of ys) {
        out.push(ell(cx + 10 * k, y, 50 * k, 22 * k, 'dark'));            // engine
        out.push(ell(cx + 38 * k, y, 9 * k, 50 * k, 'metal', true));      // spinning propeller
        out.push(circ(cx + 36 * k, y, 5 * k, 'out', true));
      }
      out.push(rr(cx - 26 * k, 14, 8 * k, H - 28, 4, 'light', true));
      if (boss) {                                                          // red stripes and a big target badge
        for (const y of [30 * k, H - 30 * k - 14 * k]) out.push(rr(cx - 30 * k, y, 46 * k, 14 * k, 5, 'mark', true));
        out.push(circ(cx - 28 * k, cy, 22 * k, 'white', true), circ(cx - 28 * k, cy, 15 * k, 'mark', true), circ(cx - 28 * k, cy, 7 * k, 'white', true));
      } else {
        for (const y of [36 * k, H - 36 * k]) out.push(circ(cx - 8 * k, y, 10 * k, 'white', true), circ(cx - 8 * k, y, 6 * k, 'mark', true));
      }
      out.push(ell(W - 20 * k, cy, 32 * k, 28 * k, 'glass', true), ell(W - 18 * k, cy - 5 * k, 12 * k, 6 * k, 'white', true));   // glass nose
      for (const [u] of SB.AIRCRAFT[kind].guns) {                          // gunner domes
        out.push(circ(cx + u, cy, 14 * k, 'out', true), circ(cx + u, cy, 11 * k, 'glass', true), circ(cx + u - 3, cy - 4, 4 * k, 'white', true));
      }
      return out;
    }
  };

  const fill = (s, col, alpha) => {
    g.fillStyle(col, alpha === undefined ? 1 : alpha);
    if (s.t === 'poly') g.fillPoints(s.pts.map(([x, y]) => ({ x, y })), true);
    else if (s.t === 'ell') g.fillEllipse(s.x, s.y, s.w, s.h);
    else if (s.t === 'rr') g.fillRoundedRect(s.x, s.y, s.w, s.h, s.r);
    else g.fillCircle(s.x, s.y, s.r);
  };
  const stroke = (s, width, col) => {
    g.lineStyle(width, col, 1);
    if (s.t === 'poly') g.strokePoints(s.pts.map(([x, y]) => ({ x, y })), true, true);
    else if (s.t === 'ell') g.strokeEllipse(s.x, s.y, s.w, s.h);
    else if (s.t === 'rr') g.strokeRoundedRect(s.x, s.y, s.w, s.h, s.r);
    else g.strokeCircle(s.x, s.y, s.r);
  };

  for (const kind of Object.keys(SB.AIRCRAFT)) {
    const A = SB.AIRCRAFT[kind], list = shapes[kind]();
    // Outline first, then the colours on top.
    for (const s of list) if (!s.detail) stroke(s, 7, PAL.out);
    for (const s of list) {
      fill(s, PAL[s.col], s.col === 'metal' && s.t === 'ell' ? 0.55 : 1);
      if (s.detail && s.col !== 'light' && s.col !== 'metal') stroke(s, 1.5, PAL.out);
    }
    g.generateTexture('air_' + kind, A.w, A.h);
    g.clear();
    for (const s of list) if (!s.detail) { stroke(s, 7, 0x000000); fill(s, 0x000000); }
    g.generateTexture('air_' + kind + '_sh', A.w, A.h);
    g.clear();
  }

  // Parachute: striped canopy seen from the side and above, cords down to the pilot's shoulders
  // at the bottom middle of the picture.
  const PW = 110, PH = 96, cx = PW / 2, top = 6, r = 50, base = 46;
  g.lineStyle(2, 0x3a3a3a, 0.9);
  for (const x of [cx - r + 6, cx - r / 2, cx + r / 2, cx + r - 6]) g.lineBetween(x, base, cx, PH - 2);
  const gores = 6;
  for (let i = 0; i < gores; i++) {
    const a0 = Math.PI + (i * Math.PI) / gores, a1 = Math.PI + ((i + 1) * Math.PI) / gores;
    const pts = [{ x: cx, y: base + 8 }];
    for (let t = 0; t <= 8; t++) {
      const a = a0 + ((a1 - a0) * t) / 8;
      pts.push({ x: cx + Math.cos(a) * r, y: base + Math.sin(a) * (base - top) });
    }
    g.fillStyle(i % 2 ? 0xd8312b : 0xfff6e0, 1).fillPoints(pts, true);
  }
  for (let i = 0; i < gores; i++) {                                         // scalloped rim
    const x = cx - r + ((i + 0.5) * 2 * r) / gores;
    g.fillStyle(i % 2 ? 0xd8312b : 0xfff6e0, 1).fillEllipse(x, base, (2 * r) / gores + 1, 12);
  }
  const rim = [];
  for (let t = 0; t <= 24; t++) { const a = Math.PI + (t * Math.PI) / 24; rim.push({ x: cx + Math.cos(a) * r, y: base + Math.sin(a) * (base - top) }); }
  g.lineStyle(3, 0x3a2a14, 1).strokePoints(rim, false, false);
  g.fillStyle(0xffffff, 0.35).fillEllipse(cx - 16, top + 14, 30, 10);
  g.generateTexture('parachute', PW, PH);
  g.destroy();
};
