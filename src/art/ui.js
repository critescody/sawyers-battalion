// Code-drawn projectiles, blast, buttons and icons.
SB.makeUiTextures = function (scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  const done = (key, w, h) => { g.generateTexture(key, w, h); g.clear(); };
  const W = 0xffffff, INK = 0x1d2a17;

  // Rocket (bazooka), pointing right.
  g.fillStyle(0x3b4a2a, 1).fillTriangle(0, 1, 10, 7, 0, 13).fillRoundedRect(4, 3, 26, 8, 3);
  g.fillStyle(0x6b7f4a, 1).fillRoundedRect(6, 4, 22, 4, 2);
  g.fillStyle(0xe63b2e, 1).fillTriangle(28, 2, 38, 7, 28, 12);
  g.fillStyle(0xffd400, 1).fillCircle(2, 7, 3);
  done('rocket', 38, 14);

  // Enemy rocket: tan, a bit bigger, with a bright flame tail so it's easy to see coming.
  g.fillStyle(0xff9a1f, 1).fillTriangle(0, 3, 12, 9, 0, 15);
  g.fillStyle(0xffd400, 1).fillCircle(5, 9, 4);
  g.fillStyle(0x8a6a3a, 1).fillTriangle(8, 2, 18, 9, 8, 16).fillRoundedRect(12, 4, 28, 10, 4);
  g.fillStyle(0xd9b77a, 1).fillRoundedRect(14, 5, 24, 5, 2);
  g.fillStyle(0xe63b2e, 1).fillTriangle(38, 3, 50, 9, 38, 15);
  done('rocket_tan', 50, 18);

  // Flame confetti piece (tinted orange per piece).
  g.fillStyle(W, 1).fillRoundedRect(0, 0, 14, 9, 2);
  done('flame', 14, 9);

  // Blast ring.
  [[64, 0xff5a1f, 0.85], [52, 0xff9a1f, 0.9], [38, 0xffd400, 0.95], [20, W, 1]].forEach(([r, c, a]) => {
    g.fillStyle(c, a).fillCircle(64, 64, r);
  });
  done('blast', 128, 128);

  // Round button (tinted per use) with a plastic shine.
  g.fillStyle(0x000000, 0.3).fillCircle(104, 108, 96);
  g.fillStyle(0x9a9a9a, 1).fillCircle(100, 100, 96);
  g.fillStyle(W, 1).fillCircle(100, 100, 86);
  g.fillStyle(W, 0.5).fillEllipse(78, 62, 84, 38);
  done('btn_round', 208, 208);

  // Icons, white on transparent, 100x100.
  g.fillStyle(W, 1).fillRoundedRect(26, 20, 18, 60, 5).fillRoundedRect(56, 20, 18, 60, 5);
  done('icon_pause', 100, 100);

  g.fillStyle(W, 1).fillTriangle(32, 18, 32, 82, 84, 50);
  done('icon_play', 100, 100);

  g.lineStyle(13, W, 1).beginPath().arc(50, 52, 28, Phaser.Math.DegToRad(-60), Phaser.Math.DegToRad(220)).strokePath();
  g.fillStyle(W, 1).fillTriangle(56, 8, 82, 30, 52, 40);
  done('icon_restart', 100, 100);

  g.fillStyle(W, 1).fillTriangle(10, 50, 50, 14, 90, 50).fillRect(22, 46, 56, 40);
  g.fillStyle(INK, 1).fillRoundedRect(42, 60, 16, 26, 3);
  done('icon_home', 100, 100);

  const speaker = () => g.fillStyle(W, 1).fillRect(14, 38, 18, 24).fillTriangle(28, 38, 52, 16, 52, 84).fillRect(28, 38, 24, 24);
  speaker();
  g.lineStyle(8, W, 1).beginPath().arc(56, 50, 16, -0.9, 0.9).strokePath().beginPath().arc(56, 50, 30, -0.9, 0.9).strokePath();
  done('icon_sound_on', 100, 100);
  speaker();
  g.lineStyle(10, 0xff5a5a, 1).lineBetween(62, 34, 90, 66).lineBetween(90, 34, 62, 66);
  done('icon_sound_off', 100, 100);

  g.fillStyle(W, 1).fillRoundedRect(20, 20, 60, 10, 3).fillRect(42, 12, 16, 10).fillRoundedRect(26, 34, 48, 54, 6);
  g.fillStyle(INK, 1).fillRect(36, 42, 6, 38).fillRect(58, 42, 6, 38);
  done('icon_trash', 100, 100);

  g.lineStyle(12, W, 1).beginPath().arc(50, 40, 18, Math.PI, 0).strokePath();
  g.lineBetween(32, 40, 32, 50).lineBetween(68, 40, 68, 50);
  g.fillStyle(W, 1).fillRoundedRect(20, 46, 60, 44, 8);
  g.fillStyle(INK, 1).fillCircle(50, 62, 7).fillRect(46, 62, 8, 16);
  done('icon_lock', 100, 100);

  g.fillStyle(W, 1).fillTriangle(12, 50, 50, 14, 50, 86).fillRect(46, 38, 42, 24);
  done('icon_back', 100, 100);

  // Paint palette (colour picker).
  g.fillStyle(W, 1).fillEllipse(50, 52, 84, 70);
  g.fillStyle(INK, 1).fillCircle(66, 70, 9);                                  // thumb hole
  [[30, 40, 0xe63b2e], [48, 30, 0xffd400], [68, 36, 0x2f6fd0], [30, 62, 0x3f8f3a]].forEach(([x, y, col]) => g.fillStyle(col, 1).fillCircle(x, y, 9));
  done('icon_paint', 100, 100);

  // Weapon pictures for the barracks and unlock screen (side view, 160x70).
  const drawWeapon = (key, fn) => { fn(); done(key, 160, 70); };
  const OL = 0x2a3a20, BODY = 0x4f6b38, LIGHT = 0x8fb06a;
  drawWeapon('icon_rifle', () => {
    g.fillStyle(OL, 1).fillRoundedRect(6, 28, 42, 22, 6).fillRoundedRect(40, 26, 80, 14, 4).fillRect(118, 30, 38, 6).fillRect(70, 38, 10, 20);
    g.fillStyle(BODY, 1).fillRoundedRect(9, 31, 37, 16, 5).fillRoundedRect(43, 29, 74, 8, 3);
    g.fillStyle(LIGHT, 1).fillRect(46, 30, 60, 2);
  });
  drawWeapon('icon_bazooka', () => {
    g.fillStyle(OL, 1).fillRoundedRect(4, 18, 148, 30, 10).fillRect(60, 44, 12, 18).fillRect(90, 10, 12, 10);
    g.fillStyle(BODY, 1).fillRoundedRect(8, 22, 140, 22, 8);
    g.fillStyle(LIGHT, 1).fillRect(14, 25, 120, 4);
    g.fillStyle(0xe63b2e, 1).fillTriangle(148, 22, 158, 33, 148, 44);
  });
  drawWeapon('icon_flamer', () => {
    g.fillStyle(OL, 1).fillRoundedRect(6, 12, 40, 50, 12).fillRoundedRect(40, 30, 80, 12, 4).fillRoundedRect(112, 24, 26, 24, 6);
    g.fillStyle(BODY, 1).fillRoundedRect(10, 16, 32, 42, 10).fillRoundedRect(43, 33, 74, 6, 3);
    g.fillStyle(LIGHT, 1).fillRect(14, 20, 6, 30);
    [[146, 36, 9, 0xff7a00], [154, 28, 6, 0xffb84d], [154, 44, 6, 0xffd400]].forEach(([x, y, r, c]) => g.fillStyle(c, 1).fillCircle(x, y, r));
  });

  g.destroy();
};
