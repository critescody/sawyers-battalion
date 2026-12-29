// All art is drawn here in code. Textures face right (angle 0 = east).
// Soldiers are in art/soldier.js, household objects in art/props.js.
SB.COLORS = {
  green: { main: 0x3f8f3a, dark: 0x2a6326, light: 0x8fe07f },
  tan:   { main: 0xc9a66b, dark: 0x9a7a45, light: 0xf5e0b0 }
};
Object.assign(SB.COLORS, SB.PLAYER_COLOURS);

SB.makeTextures = function (scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  const done = (key, w, h) => { g.generateTexture(key, w, h); g.clear(); };

  function starPoints(cx, cy, points, outer, inner) {
    const pts = [];
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = -Math.PI / 2 + (i * Math.PI) / points;
      pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
    }
    return pts;
  }

  // Player bullet: bright yellow streak.
  g.fillStyle(0xffe066, 1).fillRoundedRect(0, 1, 20, 6, 3);
  g.fillStyle(0xffffff, 1).fillRoundedRect(8, 2, 11, 4, 2);
  done('bullet', 20, 8);

  // Enemy bullet: big, slow, easy-to-see orange ball.
  g.fillStyle(0xb8360f, 1).fillCircle(10, 10, 10);
  g.fillStyle(0xff6a2a, 1).fillCircle(10, 10, 8);
  g.fillStyle(0xffe0a0, 1).fillCircle(7, 7, 3.5);
  done('ebullet', 20, 20);

  // Muzzle flash.
  g.fillStyle(0xffc21a, 1).fillPoints(starPoints(24, 24, 8, 24, 9), true);
  g.fillStyle(0xffffff, 1).fillCircle(24, 24, 7);
  done('flash', 48, 48);

  // Reward star.
  g.fillStyle(0xb07800, 1).fillPoints(starPoints(28, 28, 5, 27, 12), true);
  g.fillStyle(0xffd400, 1).fillPoints(starPoints(28, 28, 5, 22, 10), true);
  g.fillStyle(0xffffff, 0.6).fillCircle(23, 22, 4);
  done('star', 56, 56);

  // Confetti piece (tinted per particle).
  g.fillStyle(0xffffff, 1).fillRect(0, 0, 12, 7);
  done('confetti', 12, 7);

  // Enemy "!" warning bubble.
  g.fillStyle(0x000000, 1).fillCircle(20, 20, 20);
  g.fillStyle(0xffd400, 1).fillCircle(20, 20, 17);
  g.fillStyle(0x000000, 1).fillRoundedRect(17, 7, 6, 17, 3).fillCircle(20, 30, 3.5);
  done('alert', 40, 40);

  // Wooden tabletop, tileable.
  g.fillStyle(0xc8904f, 1).fillRect(0, 0, 256, 256);
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let y = 0; y < 256; y += 6 + Math.floor(rnd() * 10)) {
    g.fillStyle(rnd() < 0.5 ? 0xa8733a : 0xd9a466, 0.35 + rnd() * 0.3);
    g.fillRect(0, y, 256, 1 + Math.floor(rnd() * 3));
  }
  done('wood', 256, 256);

  // Joystick.
  g.fillStyle(0x000000, 0.25).fillCircle(100, 100, 98);
  g.lineStyle(6, 0xffffff, 0.6).strokeCircle(100, 100, 94);
  done('joy_base', 200, 200);
  g.fillStyle(0xffffff, 0.9).fillCircle(50, 50, 48);
  g.fillStyle(SB.COLORS.green.main, 1).fillCircle(50, 50, 36);
  g.fillStyle(0xffffff, 0.4).fillCircle(40, 40, 12);
  done('joy_knob', 100, 100);

  // FIRE button with crosshair.
  g.fillStyle(0x000000, 0.3).fillCircle(112, 116, 104);
  g.fillStyle(0x9e1f17, 1).fillCircle(110, 110, 104);
  g.fillStyle(0xe63b2e, 1).fillCircle(110, 110, 92);
  g.fillStyle(0xffffff, 0.25).fillEllipse(85, 70, 90, 50);
  g.lineStyle(8, 0xffffff, 1).strokeCircle(110, 92, 30);
  g.fillStyle(0xffffff, 1)
    .fillRect(106, 48, 8, 24).fillRect(106, 112, 8, 24)
    .fillRect(66, 88, 24, 8).fillRect(130, 88, 24, 8);
  done('fire_btn', 224, 224);

  // Bonus target: flat bullseye icon (HUD, win screen)...
  const bullseye = (cx, cy) => {
    g.fillStyle(0x4a4a4a, 1).fillCircle(cx, cy, 30);
    [[26, 0xffffff], [21, 0xe53935], [15, 0xffffff], [9, 0xe53935], [4, 0xffffff]].forEach(([r, c]) => {
      g.fillStyle(c, 1).fillCircle(cx, cy, r);
    });
  };
  bullseye(32, 32);
  done('target_icon', 64, 64);
  // ...and the standing one in the level. Ground point is (32, 84).
  g.fillStyle(0x000000, 0.25).fillEllipse(36, 86, 48, 14);
  g.fillStyle(0x3a3a3a, 1).fillEllipse(32, 84, 44, 14);
  g.fillStyle(0x5a5a5a, 1).fillEllipse(32, 83, 38, 10);
  g.fillStyle(0x6b4a2a, 1).fillRect(28, 50, 8, 34);
  g.fillStyle(0x8a6a44, 1).fillRect(29, 50, 3, 34);
  bullseye(32, 32);
  g.fillStyle(0xffffff, 0.35).fillEllipse(22, 18, 14, 6);
  done('target', 64, 92);
  SB.TARGET_GROUND_Y = 84 / 92;
  // Hearts (health and pickups).
  const heart = (col, alpha) => {
    g.fillStyle(col, alpha).fillCircle(12, 13, 11).fillCircle(32, 13, 11).fillTriangle(1.5, 17, 42.5, 17, 22, 38);
  };
  heart(0x7a0f1d, 1);
  g.fillStyle(0xff3b4f, 1).fillCircle(12, 13, 9).fillCircle(32, 13, 9).fillTriangle(4, 17, 40, 17, 22, 35);
  g.fillStyle(0xffffff, 0.6).fillCircle(11, 10, 3.5);
  done('heart', 44, 40);
  heart(0x000000, 0.45);
  done('heart_empty', 44, 40);

  // Victory flag on a pole with a plastic base. Ground point is (24, 158).
  g.fillStyle(0x000000, 0.25).fillEllipse(30, 162, 52, 14);
  g.fillStyle(SB.COLORS.green.dark, 1).fillEllipse(24, 158, 48, 18);
  g.fillStyle(SB.COLORS.green.main, 1).fillEllipse(24, 157, 44, 14);
  g.fillStyle(0xb08020, 1).fillRect(21, 14, 6, 144);
  g.fillStyle(0xffe08a, 1).fillRect(22, 14, 2, 144);
  g.fillStyle(0xe0b040, 1).fillCircle(24, 12, 6);
  g.fillStyle(0x2a6326, 1).fillPoints([{ x: 27, y: 18 }, { x: 112, y: 26 }, { x: 99, y: 51 }, { x: 114, y: 80 }, { x: 27, y: 76 }], true);
  g.fillStyle(0x5fbf4a, 1).fillPoints([{ x: 27, y: 22 }, { x: 106, y: 29 }, { x: 94, y: 51 }, { x: 107, y: 76 }, { x: 27, y: 72 }], true);
  g.fillStyle(0xffffff, 1).fillPoints(starPoints(62, 49, 5, 15, 6.5), true);
  done('flag', 120, 170);
  SB.FLAG_GROUND = [24 / 120, 158 / 170];

  // Pulsing ring (flag marker) and edge arrow.
  g.lineStyle(10, 0xffffff, 1).strokeCircle(80, 80, 72);
  done('ring', 160, 160);
  g.fillStyle(0x000000, 1).fillTriangle(64, 32, 6, 2, 6, 62);
  g.fillStyle(0xffd400, 1).fillTriangle(56, 32, 12, 10, 12, 54);
  done('arrow', 66, 64);

  // Big "next" play button.
  g.fillStyle(0x000000, 0.3).fillCircle(104, 108, 96);
  g.fillStyle(0x2a6326, 1).fillCircle(100, 100, 96);
  g.fillStyle(0x4caf50, 1).fillCircle(100, 100, 84);
  g.fillStyle(0xffffff, 0.25).fillEllipse(78, 64, 80, 40);
  g.fillStyle(0xffffff, 1).fillTriangle(78, 52, 78, 148, 150, 100);
  done('btn_next', 208, 208);

  g.destroy();
  SB.makeSoldierTextures(scene);
  SB.makeUiTextures(scene);
  SB.makePropTextures(scene); SB.makeVehicleTextures(scene); SB.makeAircraftTextures(scene); SB.makeNavalTextures(scene); SB.makeGroundTextures(scene);
};
