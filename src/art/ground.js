// Pictures printed or lying on the floor, to make each map easy to find your way around:
// a route from start to flag (road / table runner / raked trail), arrows along it, and
// landmarks. All flat, walked and driven over. Placed by src/world/ground.js.
SB.GROUND = {
  // Route look per floor: tile texture, its height (route width), bend texture, arrow tint, scatter.
  wood:   { path: 'path_runner', bend: 'bend_runner', arrow: 0xffd400,
            small: ['g_crumb'], big: ['g_ring', 'g_drawing', 'g_ring'] },
  sand:   { path: 'path_trail', bend: 'bend_trail', arrow: 0x9c7a3e,
            small: ['g_pebble', 'g_pebble', 'g_shell', 'g_tuft'], big: ['g_puddle', 'g_tuft_big'] },
  carpet: { path: 'path_road', bend: 'bend_road', arrow: 0xffffff,
            small: ['g_fluff'], big: ['g_house', 'g_tree', 'g_pond', 'g_house', 'g_tree', 'g_park'] }
};

SB.makeGroundTextures = function (scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  const done = (key, w, h) => { g.generateTexture(key, w, h); g.clear(); };
  let seed = 5;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  // ----- routes: tiles repeat along x; the route runs left to right through the middle -----
  // Toy play-rug road.
  g.fillStyle(0xf2f2f2, 1).fillRect(0, 0, 128, 150);
  g.fillStyle(0x3b3b46, 1).fillRect(0, 8, 128, 134);
  g.fillStyle(0x45454f, 1).fillRect(0, 14, 128, 4).fillRect(0, 132, 128, 4);
  g.fillStyle(0xffd400, 1).fillRect(8, 71, 56, 8);                      // centre dash
  done('path_road', 128, 150);
  g.fillStyle(0xf2f2f2, 1).fillCircle(90, 90, 90);                       // roundabout at bends
  g.fillStyle(0x3b3b46, 1).fillCircle(90, 90, 82);
  g.fillStyle(0x3fa34d, 1).fillCircle(90, 90, 34);
  g.fillStyle(0xf2f2f2, 1).fillCircle(90, 90, 30);
  g.fillStyle(0x3fa34d, 1).fillCircle(90, 90, 26);
  done('bend_road', 180, 180);

  // Gingham table runner with a border.
  g.fillStyle(0xffffff, 1).fillRect(0, 0, 128, 170);
  g.fillStyle(0xe8a0a0, 1);
  for (let x = 0; x < 128; x += 32) g.fillRect(x, 0, 16, 170);
  for (let y = 5; y < 170; y += 32) g.fillRect(0, y, 128, 16);
  g.fillStyle(0xd84a4a, 1);
  for (let x = 0; x < 128; x += 32) for (let y = 5; y < 170; y += 32) g.fillRect(x, y, 16, 16);
  g.fillStyle(0xb53030, 1).fillRect(0, 0, 128, 7).fillRect(0, 163, 128, 7);
  done('path_runner', 128, 170);
  g.fillStyle(0xb53030, 1).fillCircle(100, 100, 100);                     // round placemat at bends
  g.fillStyle(0xfff3d6, 1).fillCircle(100, 100, 92);
  g.lineStyle(4, 0xd84a4a, 1).strokeCircle(100, 100, 78);
  g.lineStyle(3, 0xd84a4a, 0.6).strokeCircle(100, 100, 66);
  done('bend_runner', 200, 200);

  // Smoothed sand trail, raked along its length.
  g.fillStyle(0xf6e4bb, 0.55).fillRect(0, 0, 128, 170);
  g.fillStyle(0xf8ead0, 0.7).fillRect(0, 18, 128, 134);
  g.fillStyle(0xc9a25e, 0.35);
  for (let y = 30; y < 145; y += 16) g.fillRect(0, y, 128, 3);            // rake lines
  done('path_trail', 128, 170);
  g.fillStyle(0xf6e4bb, 0.55).fillCircle(85, 85, 85);
  g.fillStyle(0xf8ead0, 0.7).fillCircle(85, 85, 67);
  g.lineStyle(3, 0xc9a25e, 0.35);
  for (let r = 18; r < 67; r += 16) g.strokeCircle(85, 85, r);            // raked in circles
  done('bend_trail', 170, 170);

  // Painted arrow (white, tinted per floor), pointing right.
  g.fillStyle(0xffffff, 1).fillPoints([{ x: 0, y: 16 }, { x: 34, y: 16 }, { x: 34, y: 0 }, { x: 64, y: 30 },
    { x: 34, y: 60 }, { x: 34, y: 44 }, { x: 0, y: 44 }], true);
  done('g_arrow', 64, 60);

  // ----- kitchen table -----
  g.fillStyle(0xd9a75a, 1).fillCircle(6, 6, 5);
  g.fillStyle(0xe8c48a, 1).fillCircle(13, 9, 3).fillCircle(4, 13, 2.5);
  done('g_crumb', 18, 18);
  g.lineStyle(10, 0x6b3f1d, 0.28).strokeCircle(70, 70, 56);               // mug ring stain
  g.lineStyle(4, 0x6b3f1d, 0.18).strokeCircle(72, 68, 48);
  done('g_ring', 140, 140);
  // A crayon drawing on paper: sun, house, grass.
  g.fillStyle(0x000000, 0.12).fillRect(8, 8, 200, 150);
  g.fillStyle(0xffffff, 1).fillRect(0, 0, 200, 150);
  g.fillStyle(0xffd400, 1).fillCircle(160, 34, 18);
  g.lineStyle(4, 0xffd400, 1);
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; g.lineBetween(160 + Math.cos(a) * 24, 34 + Math.sin(a) * 24, 160 + Math.cos(a) * 34, 34 + Math.sin(a) * 34); }
  g.fillStyle(0xd84a4a, 1).fillTriangle(40, 70, 80, 36, 120, 70);
  g.fillStyle(0x4a7bd8, 1).fillRect(50, 70, 60, 46);
  g.fillStyle(0xffd400, 1).fillRect(72, 90, 16, 26);
  g.lineStyle(6, 0x3fa34d, 1).lineBetween(6, 128, 194, 124);
  done('g_drawing', 210, 160);

  // ----- sandbox -----
  g.fillStyle(0x9a8f80, 1).fillEllipse(12, 9, 22, 15);
  g.fillStyle(0xbab0a2, 1).fillEllipse(10, 7, 14, 8);
  done('g_pebble', 24, 18);
  g.fillStyle(0xffe2d0, 1).fillTriangle(14, 30, 0, 8, 28, 8);
  g.fillStyle(0xffe2d0, 1).fillCircle(14, 10, 13);
  g.lineStyle(2, 0xd9a090, 1);
  for (let i = -2; i <= 2; i++) g.lineBetween(14, 28, 14 + i * 5, 2);
  done('g_shell', 30, 32);
  const tuft = (cx, cy, n, len) => {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.28;
      g.lineStyle(4, i % 2 ? 0x5aa83c : 0x3f8f2a, 1).lineBetween(cx, cy, cx + Math.cos(a) * len, cy + Math.sin(a) * len);
    }
  };
  tuft(20, 34, 5, 28);
  done('g_tuft', 40, 38);
  tuft(30, 60, 7, 40); tuft(70, 66, 6, 34); tuft(50, 70, 5, 50);
  done('g_tuft_big', 100, 74);
  g.fillStyle(0x6aa8d8, 0.55).fillEllipse(110, 60, 210, 110);             // puddle
  g.fillStyle(0x9fd0f0, 0.6).fillEllipse(90, 48, 120, 50);
  g.fillStyle(0xffffff, 0.5).fillEllipse(70, 40, 40, 12);
  done('g_puddle', 220, 120);

  // ----- bedroom play rug -----
  g.fillStyle(0x6f6c86, 0.6).fillCircle(8, 8, 7);
  g.fillStyle(0x8a87a0, 0.6).fillCircle(14, 12, 5);
  done('g_fluff', 22, 22);
  const house = (x, y, wall, roof) => {
    g.fillStyle(wall, 1).fillRect(x, y + 50, 100, 80);
    g.fillStyle(roof, 1).fillTriangle(x - 10, y + 54, x + 50, y, x + 110, y + 54);
    g.fillStyle(0x6b4423, 1).fillRect(x + 40, y + 90, 22, 40);
    g.fillStyle(0x9fd8ff, 1).fillRect(x + 12, y + 66, 20, 18).fillRect(x + 70, y + 66, 20, 18);
  };
  house(10, 4, 0xffd27a, 0xd84a4a);
  done('g_house', 130, 140);
  g.fillStyle(0x2d7a32, 1).fillCircle(50, 50, 48);
  g.fillStyle(0x3fa34d, 1).fillCircle(44, 44, 38);
  g.fillStyle(0x5cc46a, 1).fillCircle(36, 36, 14);
  done('g_tree', 100, 100);
  g.fillStyle(0x3d82d0, 1).fillEllipse(150, 90, 290, 170);
  g.fillStyle(0x5a9ae0, 1).fillEllipse(140, 82, 230, 120);
  g.lineStyle(4, 0xffffff, 0.6).strokeEllipse(120, 70, 60, 18).strokeEllipse(190, 110, 50, 14);
  done('g_pond', 300, 180);
  // A little park: grass square with a path and flowers.
  g.fillStyle(0x4f9a3a, 1).fillRoundedRect(0, 0, 220, 180, 24);
  g.fillStyle(0xe6d3a0, 1).fillRect(100, 0, 20, 180).fillRect(0, 80, 220, 20);
  for (let i = 0; i < 14; i++) {
    g.fillStyle([0xff6a8a, 0xffd400, 0xffffff][i % 3], 1).fillCircle(12 + rnd() * 196, 12 + rnd() * 156, 6);
  }
  done('g_park', 220, 180);

  g.destroy();
};
