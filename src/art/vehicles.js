// Plastic tank and plane (top-down, pointing right) in every player colour ('tank_hull_blue'),
// sandcastles, and map icons ('icon_tank_blue').
SB.TANK = { hullW: 124, hullH: 96, turretW: 112, turretH: 52, turretPivotX: 36 };
SB.PLANE = { w: 140, h: 150 };
SB.CASTLE = { w: 170, h: 160, groundY: 146 };

SB.makeVehicleTextures = function (scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  const T = SB.TANK, P = SB.PLANE;
  const done = (key, w, h) => { g.generateTexture(key, w, h); g.clear(); };
  let c = SB.COLORS.green;

  // ----- tank hull -----
  const hull = (col, alpha) => {
    g.fillStyle(col || 0x2b2b2b, alpha || 1);
    g.fillRoundedRect(4, 2, T.hullW - 8, 26, 10).fillRoundedRect(4, T.hullH - 28, T.hullW - 8, 26, 10);   // tracks
    g.fillStyle(col || c.dark, alpha || 1).fillRoundedRect(12, 16, T.hullW - 22, T.hullH - 32, 14);
  };
  hull(0x000000, 0.28);
  done('tank_shadow', T.hullW, T.hullH);
  const cx = P.w / 2, cy = P.h / 2;
  const plane = (main, dark, alpha) => {
    const a = alpha || 1;
    g.fillStyle(dark, a).fillRoundedRect(cx - 18, 6, 34, P.h - 12, 16);          // wings
    g.fillStyle(dark, a).fillRoundedRect(6, cy - 34, 22, 68, 9);                 // tail plane
    g.fillStyle(dark, a).fillEllipse(cx, cy, P.w - 20, 34);                       // fuselage
    if (main === null) return;
    g.fillStyle(main, 1).fillRoundedRect(cx - 15, 9, 28, P.h - 18, 13);
    g.fillStyle(main, 1).fillRoundedRect(9, cy - 31, 16, 62, 7);
    g.fillStyle(main, 1).fillEllipse(cx, cy, P.w - 26, 28);
  };
  plane(null, 0x000000, 0.3);
  done('plane_shadow', P.w, P.h);

  for (const name of SB.COLOUR_ORDER) {
  c = SB.COLORS[name];
  hull();
  g.fillStyle(0x555555, 1);
  for (let x = 12; x < T.hullW - 10; x += 14) {            // track treads
    g.fillRect(x, 4, 6, 22).fillRect(x, T.hullH - 26, 6, 22);
  }
  g.fillStyle(c.main, 1).fillRoundedRect(15, 19, T.hullW - 28, T.hullH - 38, 12);
  g.fillStyle(c.light, 0.45).fillRoundedRect(22, 23, T.hullW - 46, 9, 4);
  g.fillStyle(c.dark, 1).fillRoundedRect(T.hullW - 26, 30, 8, T.hullH - 60, 3);   // front plate
  done('tank_hull_' + name, T.hullW, T.hullH);


  // ----- tank turret (pivot at turretPivotX, middle row) -----
  g.fillStyle(c.dark, 1).fillRoundedRect(T.turretPivotX, 19, T.turretW - T.turretPivotX - 2, 14, 5);   // barrel
  g.fillStyle(c.main, 1).fillRoundedRect(T.turretPivotX + 2, 21, T.turretW - T.turretPivotX - 6, 10, 4);
  g.fillStyle(c.dark, 1).fillRoundedRect(T.turretW - 14, 16, 14, 20, 4);                                   // muzzle
  g.fillStyle(c.dark, 1).fillCircle(T.turretPivotX, 26, 26);
  g.fillStyle(c.main, 1).fillCircle(T.turretPivotX, 26, 22);
  g.fillStyle(c.dark, 1).fillCircle(T.turretPivotX - 6, 26, 8);                                            // hatch
  g.fillStyle(c.light, 0.5).fillEllipse(T.turretPivotX - 8, 14, 22, 7);
  done('tank_turret_' + name, T.turretW, T.turretH);

  // ----- plane (pointing right) -----
  plane(c.main, c.dark);
  g.fillStyle(c.light, 0.5).fillRoundedRect(cx - 10, 14, 6, P.h - 28, 3);         // wing shine
  g.fillStyle(0x9fd8ff, 1).fillEllipse(cx + 20, cy, 30, 16);                     // cockpit
  g.fillStyle(0xffffff, 0.7).fillEllipse(cx + 24, cy - 3, 12, 5);
  for (const y of [24, P.h - 24]) {                                              // roundels
    g.fillStyle(0xffffff, 1).fillCircle(cx - 1, y, 9);
    g.fillStyle(0xffd400, 1).fillCircle(cx - 1, y, 5);
  }
  g.fillStyle(c.dark, 1).fillCircle(P.w - 10, cy, 7);                              // nose
  done('plane_' + name, P.w, P.h);

  // ----- map icons -----
  g.fillStyle(0x2b2b2b, 1).fillRoundedRect(8, 40, 84, 22, 10);
  g.fillStyle(c.main, 1).fillRoundedRect(14, 26, 72, 22, 8);
  g.fillStyle(c.main, 1).fillCircle(48, 24, 16);
  g.fillStyle(c.main, 1).fillRoundedRect(56, 18, 40, 9, 4);
  g.fillStyle(0xffffff, 0.4).fillCircle(44, 18, 5);
  done('icon_tank_' + name, 100, 66);
  g.fillStyle(c.main, 1).fillRoundedRect(44, 4, 18, 72, 8);                       // wing
  g.fillStyle(c.main, 1).fillEllipse(50, 40, 88, 20);                            // body
  g.fillStyle(c.main, 1).fillRoundedRect(8, 24, 12, 32, 5);                      // tail
  g.fillStyle(0x9fd8ff, 1).fillEllipse(64, 40, 18, 10);
  done('icon_plane_' + name, 100, 80);
  }

  // Tank shell.
  g.fillStyle(0x3b4a2a, 1).fillRoundedRect(0, 2, 18, 10, 4);
  g.fillStyle(0xffd400, 1).fillTriangle(16, 1, 26, 7, 16, 13);
  g.fillStyle(0xff9a1f, 1).fillCircle(2, 7, 3);
  done('shell', 26, 14);

  // Propeller blur (squashed on its axis to look like it's spinning).
  g.fillStyle(0x333333, 0.85).fillRoundedRect(0, 0, 8, 64, 4);
  done('propeller', 8, 64);

  // ----- sandcastle (standing, seen at an angle like the soldiers) -----
  const C = SB.CASTLE;
  const sand = 0xe0bd7a, sandDark = 0xb08a4a, sandLight = 0xf3dcab;
  const tower = (x, top, w) => {
    g.fillStyle(sandDark, 1).fillRect(x - 2, top - 2, w + 4, C.groundY - top + 2);
    g.fillStyle(sand, 1).fillRect(x, top, w, C.groundY - top - 2);
    for (let i = 0; i < 3; i++) g.fillStyle(sandDark, 1).fillRect(x + (i * w) / 3 + 2, top - 12, w / 3 - 6, 12);   // battlements
    for (let i = 0; i < 3; i++) g.fillStyle(sand, 1).fillRect(x + (i * w) / 3 + 4, top - 10, w / 3 - 10, 10);
    g.fillStyle(sandLight, 0.6).fillRect(x + 4, top + 4, 6, C.groundY - top - 14);
  };
  g.fillStyle(0x000000, 0.18).fillEllipse(C.w / 2 + 8, C.groundY, C.w - 10, 26);
  tower(30, 70, C.w - 60);                     // keep
  tower(8, 44, 40);                            // left tower
  tower(C.w - 48, 44, 40);                     // right tower
  tower(C.w / 2 - 22, 22, 44);                 // centre tower
  g.fillStyle(0x6b4423, 1).fillRoundedRect(C.w / 2 - 14, C.groundY - 38, 28, 36, { tl: 14, tr: 14, bl: 0, br: 0 });   // door
  g.fillStyle(0x6b4423, 1).fillRect(C.w / 2 - 1, 2, 3, 22);                      // flag pole
  g.fillStyle(0xd8312b, 1).fillTriangle(C.w / 2 + 2, 2, C.w / 2 + 24, 8, C.w / 2 + 2, 14);
  done('castle', C.w, C.h);

  g.destroy();
};
