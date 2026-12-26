// Lays the floor pictures for a level (see src/art/ground.js): a winding route from the start
// to the flag with arrows along it, small bits scattered everywhere, and bigger landmarks
// (kept off the route and out from under cover) so each part of the map looks different.
// Everything is deterministic per level, so a map looks the same every time.
SB.drawGround = function (scene, L) {
  const theme = SB.GROUND[L.floor];
  if (!theme) return;
  const W = L.width, H = L.height;
  const D = SB.DEPTH.floor;

  let seed = 7;
  for (const ch of L.name) seed = (seed * 31 + ch.charCodeAt(0)) % 2147483647;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  // Route: start -> bends alternating high and low -> flag.
  const pts = [L.start];
  const n = Math.max(1, Math.round((L.flag[0] - L.start[0]) / 1100));
  for (let k = 1; k < n; k++) {
    const x = L.start[0] + ((L.flag[0] - L.start[0]) * k) / n + (rnd() - 0.5) * 200;
    const y = H * (k % 2 ? 0.27 : 0.73) + (rnd() - 0.5) * H * 0.1;
    pts.push([Math.round(x), Math.round(y)]);
  }
  pts.push(L.flag);

  const tex = scene.textures.get(theme.path).getSourceImage();
  const half = tex.height / 2;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
    const len = Math.hypot(bx - ax, by - ay), ang = Math.atan2(by - ay, bx - ax);
    scene.add.tileSprite(ax, ay, len, tex.height, theme.path).setOrigin(0, 0.5).setRotation(ang).setDepth(D + 0.1);
    // Arrows along the way, pointing toward the flag.
    for (let d = 260; d < len - 200; d += 520) {
      const arrow = scene.add.image(ax + Math.cos(ang) * d, ay + Math.sin(ang) * d, theme.arrowKey || 'g_arrow')
        .setRotation(ang).setDepth(D + 0.3);
      if (theme.arrow !== undefined) arrow.setTint(theme.arrow).setAlpha(0.8);
    }
  }
  for (const [x, y] of pts.slice(1, -1)) scene.add.image(x, y, theme.bend).setDepth(D + 0.2);

  // Distance from a point to the route.
  const toRoute = (x, y) => {
    let best = Infinity;
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay;
      const t = Phaser.Math.Clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0, 1);
      best = Math.min(best, Math.hypot(x - ax - dx * t, y - ay - dy * t));
    }
    return best;
  };
  const underProp = (x, y, r) => (L.props || []).some((p) => {
    const d = SB.PROPS[p.kind];
    if (d.shape === 'circle') return Math.hypot(x - p.x, y - p.y) < d.r + r;
    return Math.abs(x - p.x) < d.w / 2 + r && Math.abs(y - p.y) < d.h / 2 + r;
  });

  // Landmarks: about one per 600x600 of floor, spaced apart.
  const placed = [];
  const nBig = Math.round((W * H) / 360000);
  for (let i = 0, tries = 0; i < nBig && tries < nBig * 40; tries++) {
    const key = theme.big[i % theme.big.length];
    const img = scene.textures.get(key).getSourceImage();
    const r = Math.max(img.width, img.height) / 2;
    const x = 120 + rnd() * (W - 240), y = 120 + rnd() * (H - 240);
    if (toRoute(x, y) < half + r + 20 || underProp(x, y, r * 0.6)) continue;
    if (placed.some(([px, py, pr]) => Math.hypot(x - px, y - py) < r + pr + 120)) continue;
    placed.push([x, y, r]);
    scene.add.image(x, y, key).setRotation((rnd() - 0.5) * 0.5).setDepth(D + 0.05);
    i++;
  }
  // Small bits everywhere off the route.
  const nSmall = Math.round((W * H) / 60000);
  for (let i = 0; i < nSmall; i++) {
    const x = 40 + rnd() * (W - 80), y = 40 + rnd() * (H - 80);
    if (toRoute(x, y) < half + 10) continue;
    scene.add.image(x, y, theme.small[i % theme.small.length]).setRotation(rnd() * Math.PI * 2)
      .setScale(0.8 + rnd() * 0.5).setDepth(D + 0.04);
  }
};
