// Toy troopers, drawn in code: the player's SWAT trooper and the tan enemies. Each figure is a
// little 3D rig of rounded plastic parts (balls and capsules) seen from the front-top at a tilt,
// so the face, vest and weapon show. One rig gives every facing and pose; each look (colour,
// weapon, head, rank) is painted once into a canvas sheet: 8 rows (facing east, then clockwise in
// 45 degree steps) x 8 columns (0 standing, 1-6 walk cycle, 7 recoil). Frame names are 'row_col'.
// Local rig axes: u forward, s to the figure's right, z up; feet at the origin; units = game pixels.
SB.TROOPER = {
  cellW: 100, cellH: 128, footX: 50, footY: 100,
  pitch: 0.5,                   // camera tilt from level (radians)
  dirs: 8, walk: 6, cols: 8,
  cycle: 100,                   // ground covered by one full walk cycle (two steps), px
  maxCadence: 1.4,              // at most this many walk cycles a second, however fast he goes
  // Weapon tip in rig units (u, s, z), per weapon.
  muzzle: { rifle: [43, 5, 60], bazooka: [28, 10, 72], flamer: [37, 5, 58], none: [20, 0, 62] }
};

SB.Trooper = {
  // look: { colour, weapon, head: 'swat' | 'pot' | 'bare', rank: 0-3, R: texture pixels per game pixel,
  //   rows: only these facings, still: standing only (a small, quick sheet for a menu preview) }
  key(o) { return ['trooper', o.colour, o.weapon, o.head, o.rank || 0, o.R].join('_') + (o.rows ? '_r' + o.rows.join('') : '') + (o.still ? '_still' : ''); },

  // Paints the sheet for this look the first time it's needed.
  ensure(scene, o) {
    const key = this.key(o);
    if (!scene.textures.exists(key)) this.build(scene, key, o);
    return key;
  },

  palette(colour) {
    const c = SB.COLORS[colour] || SB.COLORS.green;
    const mix = (a, b, t) => {
      const A = SB.Paint.rgb(a), B = SB.Paint.rgb(b);
      return (Math.round(A[0] + (B[0] - A[0]) * t) << 16) | (Math.round(A[1] + (B[1] - A[1]) * t) << 8) | Math.round(A[2] + (B[2] - A[2]) * t);
    };
    const black = colour === 'black', tan = colour === 'tan';
    return {
      uni: black ? 0x3c3c46 : c.main,                                      // helmet, sleeves, trousers
      gear: black ? 0x1a1a1f : tan ? 0x7a6038 : mix(c.dark, 0x16161a, 0.6), // vest, belt, boots, pack
      gear2: black ? 0x2c2c34 : tan ? 0x9a7c4a : mix(c.dark, 0x16161a, 0.35),
      glove: tan ? 0x5a4428 : 0x1b1b1f, gun: tan ? 0x4a3e2c : 0x2a2a31,
      skin: 0xf0c49a, hair: 0x4a2e18, gold: 0xf2c230, flame: 0xff8a1a, out: 0x07070a
    };
  },

  // The parts for one pose. walk: 0..1 through the walk cycle, or null standing; recoil: bool.
  pose(walk, recoil, o) {
    const parts = [];
    const cap = (a, b, r, col, bias) => parts.push({ k: 'cap', a, b, r, col, bias: bias || 0 });
    const ball = (p, r, col, bias) => parts.push({ k: 'ball', p, r, col, bias: bias || 0 });
    const W = walk !== null, p = W ? walk : 0, TAU = Math.PI * 2;
    const stride = 13;                                   // half a step, forward and back of the hips

    // Hips dip as each foot lands and rise over the planted leg; the body leans into the walk
    // and shifts a little over the planted foot.
    const hipZ = W ? 40.2 + 0.9 * Math.cos(TAU * 2 * (p - 0.3)) : 42;
    const sway = W ? 0.9 * Math.sin(TAU * p) : 0;
    const lean = W ? 3 : 0;
    const up = (u, s, z) => { const zz = z + hipZ - 42; return [u + lean * Math.max(0, zz - 40) / 40, s + sway, zz]; };

    // Legs: two-bone legs reaching for the foot. A foot is planted and slides back under the body
    // for 60% of the cycle, then lifts and swings forward. Knees always bend forward.
    const foot = {};
    for (const side of [1, -1]) {
      const q = (p + (side > 0 ? 0 : 0.5)) % 1;
      let fu = 0, fz = 0, toe = 0;
      if (W && q < 0.6) { fu = stride * (1 - (2 * q) / 0.6); toe = q > 0.45 ? (q - 0.45) * 12 : 0; }
      else if (W) {
        const t = (q - 0.6) / 0.4, e = 0.5 - 0.5 * Math.cos(Math.PI * t);
        fu = -stride + 2 * stride * e; fz = 5.5 * Math.sin(Math.PI * t); toe = -1.5 * Math.sin(Math.PI * t);
      }
      foot[side] = fu;
      const hip = [0, side * 6.5 + sway * 0.6, hipZ], ankle = [fu, side * 6.5, fz + 4];
      const L = 19, du = ankle[0] - hip[0], dz = ankle[2] - hip[2];
      const d = Math.min(Math.hypot(du, dz), 2 * L - 0.01), ang = Math.atan2(dz, du), bend = Math.acos(d / (2 * L));
      const k1 = [hip[0] + L * Math.cos(ang + bend), hip[2] + L * Math.sin(ang + bend)];
      const k2 = [hip[0] + L * Math.cos(ang - bend), hip[2] + L * Math.sin(ang - bend)];
      const kk = k1[0] > k2[0] ? k1 : k2, knee = [kk[0], side * 6.5, kk[1]];
      cap(hip, knee, 7, 'uni');
      cap(knee, ankle, 6.3, 'uni');
      if (o.head !== 'bare') cap([knee[0] + 5, side * 6.5, knee[2] + 2.5], [knee[0] + 5, side * 6.5, knee[2] - 2.5], 3.8, 'gear2', 1);
      cap([ankle[0] - 3, side * 6.5, ankle[2] - 1.5 - toe * 0.3], [ankle[0] + 8, side * 6.5, ankle[2] - 2 + toe], 6.5, 'gear');
    }
    // Hips and belt; holster on the right hip.
    cap(up(0, -8.5, 44), up(0, 8.5, 44), 8.5, 'uni');
    cap(up(0, -10, 48.5), up(0, 10, 48.5), 8, 'gear');
    for (const s of [-8, 8]) ball(up(8, s, 48.5), 3.4, 'gear2', 1);
    if (o.head === 'swat') { cap(up(1, 13, 48), up(2, 14.5, 37), 4.6, 'gear', 1); ball(up(2, 14.5, 46), 2.6, 'gun', 2); }
    // Pack (fuel tanks for the flamer), vest with pouches, shoulders.
    const pack = o.weapon === 'flamer' ? 'flame' : 'gear';
    cap(up(-12, -4.5, 52), up(-12, -4.5, 67), o.weapon === 'flamer' ? 7 : 6.5, pack);
    cap(up(-12, 4.5, 52), up(-12, 4.5, 67), o.weapon === 'flamer' ? 7 : 6.5, pack);
    const vest = o.head === 'bare' ? 'uni' : 'gear';
    cap(up(0, -5, 53), up(0, -5, 66), 11.5, vest);
    cap(up(0, 5, 53), up(0, 5, 66), 11.5, vest);
    if (o.head !== 'bare') { for (const s of [-7, 0, 7]) cap(up(10.5, s, 54), up(10.5, s, 59), 3.8, 'gear2', 1); ball(up(9.5, -6, 65), 3, 'gear2', 1); }
    ball(up(0, -14, 68), 6.5, 'uni');
    ball(up(0, 14, 68), 6.5, 'uni');
    this.head(parts, cap, ball, up, o);

    // Weapon and the arms holding it.
    const k = recoil ? -4 : 0;
    const g = (u, s, z) => up(u + k, s, z + (recoil ? 1 : 0));
    const arm = (side, elbow, hand) => {
      const sh = up(0, side * 14, 68);
      cap(sh, elbow, 5.2, 'uni'); cap(elbow, hand, 4.8, 'uni'); ball(hand, 4.8, 'glove', 4);
    };
    if (o.weapon === 'bazooka') {
      cap(g(-16, 10, 73), g(24, 10, 73), 6.2, 'gun');                       // tube on the right shoulder
      ball(g(25, 10, 73), 7, 'gun', 1);                                      // mouth
      cap(g(-17, 10, 73), g(-20, 10, 73), 7.5, 'gun');                       // back flare
      cap(g(6, 10, 66), g(6, 10, 60), 3, 'gun');                             // grip
      arm(1, up(2, 17, 60), g(6, 10, 62));
      arm(-1, up(9, -10, 60), g(14, 7, 68));
    } else if (o.weapon === 'none') {
      // Empty hands: arms swing opposite the legs, elbows bent like a runner.
      for (const side of [1, -1]) {
        const sw = W ? (-foot[side] / stride) * 0.75 : 0.15;
        const sh = up(0, side * 14, 68);
        const elbow = [sh[0] + Math.sin(sw) * 12, sh[1] + side * 2, sh[2] - Math.cos(sw) * 12];
        const hand = [elbow[0] + Math.cos(sw) * 10, elbow[1] - side * 1, elbow[2] + Math.sin(sw) * 10 + 2];
        cap(sh, elbow, 5.2, 'uni'); cap(elbow, hand, 4.8, 'uni'); ball(hand, 4.8, 'glove', 2);
      }
    } else if (o.weapon === 'flamer') {
      cap(g(4, 5, 58), g(30, 5, 58), 2.8, 'gun');                            // wand
      cap(g(30, 5, 58), g(36, 5, 58), 4.2, 'gun');                           // nozzle
      ball(g(37, 5, 58), 2.4, 'flame', 2);                                   // pilot light
      cap(g(-10, 5, 56), g(4, 5, 58), 1.8, 'gear');                          // hose
      arm(1, up(1, 16, 57), g(8, 7, 56));
      arm(-1, up(10, -12, 59), g(24, 4, 58));
    } else {
      cap(g(-6, 6, 61), g(5, 6, 60), 5, 'gun');                              // stock
      cap(g(4, 5, 60), g(21, 5, 60), 5.8, 'gun');                            // receiver
      cap(g(8, 5, 56), g(7, 5, 50), 3.2, 'gun');                             // grip
      cap(g(15, 5, 56), g(16, 5, 49), 4, 'gun');                             // curved magazine
      cap(g(16, 5, 49), g(20, 5, 43), 4, 'gun');
      cap(g(21, 5, 59), g(33, 5, 59), 4.8, 'gun');                           // handguard
      cap(g(33, 5, 60), g(43, 5, 60), 2.4, 'gun');                           // barrel
      ball(g(26, 5, 65), 2.2, 'gun');                                        // sight
      arm(1, up(1 + k / 2, 16, 58), g(8, 7, 54));
      arm(-1, up(10 + k / 2, -12, 60), g(27, 3, 56));
    }
    return parts;
  },

  // Heads. swat: rounded ballistic helmet down over the ears, rim over the eyes, face guard, and
  // rank stripes or a star. pot: the enemy's old-style helmet with a wide brim. bare: hair, no helmet.
  head(parts, cap, ball, up, o) {
    const face = (z) => { ball(up(6.5, 0, z), 9.5, 'skin', 1); parts.push({ k: 'face', c: up(6.5, 0, z), r: 9.5 }); };
    if (o.head === 'swat') {
      cap(up(-6, -9, 80), up(-6, 9, 80), 6.5, 'uni');
      ball(up(0, -10, 82), 6.5, 'uni');
      ball(up(0, 10, 82), 6.5, 'uni');
      ball(up(0, 0, 87), 13, 'uni');
      if (o.rank) parts.push({ k: 'rank', c: up(0, 0, 87), r: 13, rank: o.rank, bias: 0.2 });
      face(77);
      cap(up(9.5, -5, 71.5), up(9.5, 5, 71.5), 4.6, 'gear', 2);
      cap(up(9, -8, 84), up(9, 8, 84), 3, 'uni', 6);
    } else if (o.head === 'pot') {
      face(77);
      ball(up(-1, 0, 89), 12.5, 'uni');
      parts.push({ k: 'brim', c: up(0, 0, 85), r: 16, bias: 6 });
      cap(up(7, -6, 72), up(8, 0, 70.5), 1.2, 'gear', 3);                   // chin strap
      cap(up(8, 0, 70.5), up(7, 6, 72), 1.2, 'gear', 3);
    } else {
      ball(up(1, 0, 82), 11.5, 'skin');
      ball(up(-2, 0, 86), 11, 'hair');
      parts.push({ k: 'face', c: up(1, 0, 82), r: 11.5 });
    }
  },
  // Draws one figure facing screen angle `a` into ctx, feet at (footX, footY) * R.
  // Pass 1 draws every part's outline (a clean silhouette), pass 2 the shaded plastic, back to front.
  draw(ctx, a, parts, pal, R) {
    const T = SB.TROOPER, sp = Math.sin(T.pitch), cp = Math.cos(T.pitch);
    const fx = Math.cos(a), fy = Math.sin(a), rx = -fy, ry = fx;
    const toG = ([u, s, z]) => [u * fx + s * rx, u * fy + s * ry, z];
    const proj = ([gx, gy, z]) => ({ x: (T.footX + gx) * R, y: (T.footY + gy * sp - z * cp) * R, d: gy * cp + z * sp });
    const P = (p) => proj(toG(p));
    const css = (hex, k) => {
      const c = SB.Paint.rgb(hex), t = k > 0 ? 255 : 0, m = Math.abs(k || 0);
      return `rgb(${c.map((v) => Math.round(v + (t - v) * m))})`;
    };

    const items = parts.map((p) => {
      if (p.k === 'cap') { const A = P(p.a), B = P(p.b); return { p, A, B, d: (A.d + B.d) / 2 + p.bias }; }
      if (p.k === 'ball') { const C = P(p.p); return { p, C, d: C.d + p.bias }; }
      if (p.k === 'brim' || p.k === 'rank') { const C = P(p.c); return { p, C, d: C.d + p.bias }; }
      const C = P(p.c); return { p, C, d: C.d + 7 };        // eyes and brows: over the rim and guard
    }).sort((x, y) => x.d - y.d);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const seg = (A, B, width, style, dx, dy, trim) => {
      const tx = (B.x - A.x) * (trim || 0), ty = (B.y - A.y) * (trim || 0);
      ctx.strokeStyle = style; ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(A.x + (dx || 0) + tx, A.y + (dy || 0) + ty); ctx.lineTo(B.x + (dx || 0) - tx, B.y + (dy || 0) - ty); ctx.stroke();
    };
    const brimArc = (C, r, width, style) => {
      ctx.strokeStyle = style; ctx.lineWidth = width;
      ctx.beginPath(); ctx.ellipse(C.x, C.y, r * R, r * sp * R, 0, 0.15, Math.PI - 0.15); ctx.stroke();
    };
    const OUT = css(pal.out), ow = 2 * R;
    for (const it of items) {                                        // pass 1: silhouette outline
      const p = it.p;
      if (p.k === 'cap') seg(it.A, it.B, p.r * 2 * R + ow, OUT);
      else if (p.k === 'ball') { ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(it.C.x, it.C.y, p.r * R + ow / 2, 0, Math.PI * 2); ctx.fill(); }
    }
    for (const it of items) {                                        // pass 2: plastic
      const p = it.p;
      if (p.k === 'cap') {
        const col = pal[p.col], w = p.r * 2 * R;
        seg(it.A, it.B, w + 1.2 * R, 'rgba(0,0,0,0.55)');                                    // thin inner edge
        seg(it.A, it.B, w, css(col, -0.32));                                                 // shaded side
        seg(it.A, it.B, w * 0.7, css(col), -0.2 * p.r * R, -0.28 * p.r * R);                 // body colour
        seg(it.A, it.B, Math.max(1.2 * R, p.r * 0.3 * R), 'rgba(255,255,255,0.45)', -0.32 * p.r * R, -0.5 * p.r * R, 0.15);   // gloss
      } else if (p.k === 'ball') {
        const col = pal[p.col], C = it.C, r = p.r * R;
        ctx.fillStyle = 'rgba(0,0,0,0.55)';
        ctx.beginPath(); ctx.arc(C.x, C.y, r + 0.6 * R, 0, Math.PI * 2); ctx.fill();
        const gr = ctx.createRadialGradient(C.x - r * 0.35, C.y - r * 0.4, r * 0.05, C.x, C.y, r);
        gr.addColorStop(0, css(col, 0.38)); gr.addColorStop(0.5, css(col)); gr.addColorStop(1, css(col, -0.38));
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(C.x, C.y, r, 0, Math.PI * 2); ctx.fill();
        if (p.col !== 'skin') {
          ctx.fillStyle = 'rgba(255,255,255,0.55)';
          ctx.beginPath(); ctx.ellipse(C.x - r * 0.38, C.y - r * 0.45, r * 0.3, r * 0.17, -0.6, 0, Math.PI * 2); ctx.fill();
        }
      } else if (p.k === 'brim') {
        brimArc(it.C, p.r, 5.2 * R + ow, OUT);
        brimArc(it.C, p.r, 5.2 * R, css(pal.uni, -0.15));
        brimArc({ x: it.C.x, y: it.C.y - 1.2 * R }, p.r, 1.4 * R, 'rgba(255,255,255,0.4)');
      } else if (p.k === 'rank') {
        this.rankMarks(ctx, toG(p.c), p.r, p.rank, fx, fy, rx, ry, proj, pal, R, css);
      } else {
        this.face(ctx, toG(p.c), p.r, fx, fy, rx, ry, proj, pal, R);
      }
    }
  },

  // Determined eyes and angry eyebrows on the face ball (only the side facing the camera).
  face(ctx, c, r, fx, fy, rx, ry, proj, pal, R) {
    const T = SB.TROOPER, sp = Math.sin(T.pitch), cp = Math.cos(T.pitch);
    const at = (t, el) => {
      const k = Math.cos(el), n = [k * (Math.cos(t) * fx + Math.sin(t) * rx), k * (Math.cos(t) * fy + Math.sin(t) * ry), Math.sin(el)];
      const q = proj([c[0] + n[0] * r, c[1] + n[1] * r, c[2] + n[2] * r]);
      q.vis = n[1] * cp + n[2] * sp;
      return q;
    };
    for (const side of [-1, 1]) {
      const e = at(side * 0.36, 0.24);
      if (e.vis > 0.1) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(e.x, e.y, 2.8 * R, 2.4 * R, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1a1208';
        ctx.beginPath(); ctx.arc(e.x + fx * 0.6 * R, e.y + fy * 0.4 * R, 1.6 * R, 0, Math.PI * 2); ctx.fill();
      }
      const b0 = at(side * 0.1, 0.44), b1 = at(side * 0.6, 0.56);    // inner end low: angry
      if (b0.vis > 0.1 && b1.vis > 0.1) {
        ctx.strokeStyle = '#2a1a0c'; ctx.lineWidth = 1.8 * R;
        ctx.beginPath(); ctx.moveTo(b0.x, b0.y); ctx.lineTo(b1.x, b1.y); ctx.stroke();
      }
    }
  },

  // Rank on the helmet: sergeant one gold stripe round it, captain two, general a gold star on top.
  rankMarks(ctx, c, r, rank, fx, fy, rx, ry, proj, pal, R, css) {
    const T = SB.TROOPER, sp = Math.sin(T.pitch), cp = Math.cos(T.pitch);
    const at = (t, el) => {
      const k = Math.cos(el), n = [k * (Math.cos(t) * fx + Math.sin(t) * rx), k * (Math.cos(t) * fy + Math.sin(t) * ry), Math.sin(el)];
      const q = proj([c[0] + n[0] * r, c[1] + n[1] * r, c[2] + n[2] * r]);
      q.vis = n[1] * cp + n[2] * sp;
      return q;
    };
    const stripe = (el) => {
      for (const [w, style] of [[3.4 * R, css(pal.out)], [2.2 * R, css(pal.gold)]]) {
        ctx.strokeStyle = style; ctx.lineWidth = w;
        let open = false;
        ctx.beginPath();
        for (let t = -Math.PI; t <= Math.PI + 1e-6; t += 0.12) {
          const q = at(t, el);
          if (q.vis > 0.05) { if (open) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); open = true; } else open = false;
        }
        ctx.stroke();
      }
    };
    if (rank === 1) stripe(0.42);
    if (rank === 2) { stripe(0.3); stripe(0.56); }
    if (rank >= 3) {
      const q = at(0, 1.0), pts = [];
      for (let i = 0; i < 10; i++) {
        const rr = (i % 2 ? 2.4 : 5.6) * R, a = -Math.PI / 2 + (i * Math.PI) / 5;
        pts.push([q.x + Math.cos(a) * rr, q.y + Math.sin(a) * rr * 0.8]);
      }
      ctx.fillStyle = css(pal.out); ctx.strokeStyle = css(pal.out); ctx.lineWidth = 1.6 * R;
      ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke();
      ctx.fillStyle = css(pal.gold); ctx.fill();
    }
  },

  build(scene, key, o) {
    const T = SB.TROOPER, R = o.R, W = T.cellW * R, H = T.cellH * R;
    const pal = this.palette(o.colour);
    const poses = [this.pose(null, false, o)];
    if (!o.still) {
      for (let i = 0; i < T.walk; i++) poses.push(this.pose(i / T.walk, false, o));
      poses.push(this.pose(null, true, o));
    }
    const rows = o.rows || [...Array(T.dirs).keys()];
    const tex = scene.textures.createCanvas(key, poses.length * W, rows.length * H);
    const ctx = tex.getContext();
    rows.forEach((d, slot) => {
      const a = (d * Math.PI * 2) / T.dirs;
      poses.forEach((parts, col) => {
        ctx.save();
        ctx.translate(col * W, slot * H);
        this.draw(ctx, a, parts, pal, R);
        ctx.restore();
        tex.add(d + '_' + col, 0, col * W, slot * H, W, H);
      });
    });
    tex.refresh();
  }
};
