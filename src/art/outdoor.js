// Outdoor art for the garden levels: floors, cover and ground pictures, painted on canvases with
// noise, gradients and lots of small strokes so they look like real ground at toy-soldier size.
// Cover kinds and sizes are in data/props.js; the ground themes are added to SB.GROUND below.

// ---------------------------------------------------------------- cover (solid props)
SB.PROP_CANVAS = {
  // ----- garden jungle -----
  fern(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, r = w / 2;
    P.circle(ctx, cx + 10, cy + 12, r * 0.82, 'rgba(0,0,0,0.25)');
    const n = 11;
    for (let k = 0; k < n; k++) {
      const a0 = (k / n) * Math.PI * 2 + rnd() * 0.3, len = r * (0.78 + rnd() * 0.2), bend = (rnd() - 0.5) * 0.5;
      let px = cx, py = cy;
      for (let t = 0.08; t < 1; t += 0.07) {
        const a = a0 + bend * t;
        const x = cx + Math.cos(a) * len * t, y = cy + Math.sin(a) * len * t;
        P.line(ctx, px, py, x, y, 3 * (1 - t) + 1, '#2f5419');
        const size = (1 - t) * len * 0.3 + 6;
        const col = `rgb(${P.mix(P.rgb(0x2a4e1a), P.rgb(0x6a9e3c), t).map(Math.round)})`;
        P.leaf(ctx, x + Math.cos(a - 1.2) * size * 0.45, y + Math.sin(a - 1.2) * size * 0.45, size, size * 0.3, a - 1.0, col);
        P.leaf(ctx, x + Math.cos(a + 1.2) * size * 0.45, y + Math.sin(a + 1.2) * size * 0.45, size, size * 0.3, a + 1.0, col);
        px = x; py = y;
      }
    }
    P.circle(ctx, cx, cy, r * 0.14, '#24401a');
  },

  hosta(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, r = w / 2;
    P.circle(ctx, cx + 10, cy + 12, r * 0.88, 'rgba(0,0,0,0.25)');
    const big = (len, n, off) => {
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2 + off + rnd() * 0.25, l = len * (0.85 + rnd() * 0.2);
        const x = cx + Math.cos(a) * l * 0.5, y = cy + Math.sin(a) * l * 0.5;
        P.leaf(ctx, x, y, l, l * 0.55, a, (c, L, W) => {
          const g = c.createLinearGradient(-L / 2, 0, L / 2, 0);
          g.addColorStop(0, '#2f5a22'); g.addColorStop(1, '#6f9f45');
          return g;
        });
        ctx.save(); ctx.translate(x, y); ctx.rotate(a);
        ctx.strokeStyle = 'rgba(232,236,180,0.9)'; ctx.lineWidth = 3;     // pale variegated edge
        ctx.beginPath(); ctx.moveTo(-l / 2, 0); ctx.quadraticCurveTo(0, -l * 0.55, l / 2, 0);
        ctx.quadraticCurveTo(0, l * 0.55, -l / 2, 0); ctx.stroke();
        ctx.strokeStyle = 'rgba(30,60,20,0.45)'; ctx.lineWidth = 1.5;     // veins
        for (let v = -2; v <= 2; v++) {
          ctx.beginPath(); ctx.moveTo(-l / 2, 0); ctx.quadraticCurveTo(0, v * l * 0.09, l * 0.45, v * l * 0.03); ctx.stroke();
        }
        ctx.restore();
      }
    };
    big(r * 0.95, 8, 0);
    big(r * 0.6, 6, 0.4);
  },

  flowerpot(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, r = w / 2;
    P.circle(ctx, cx + 10, cy + 12, r, 'rgba(0,0,0,0.28)');
    P.circle(ctx, cx, cy, r, P.ball(ctx, cx, cy, r, 0xe08250, 0x8a3a1a));
    ctx.strokeStyle = 'rgba(120,45,15,0.6)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, r - 9, 0, Math.PI * 2); ctx.stroke();
    P.circle(ctx, cx, cy, r * 0.8, P.ball(ctx, cx, cy, r * 0.8, 0x4a3420, 0x22160c));
    for (let k = 0; k < 9; k++) {                                         // round geranium leaves
      const a = (k / 9) * Math.PI * 2 + rnd(), d = r * (0.25 + rnd() * 0.4);
      const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, lr = r * (0.2 + rnd() * 0.08);
      P.circle(ctx, x, y, lr, P.ball(ctx, x, y, lr, 0x6a9a3e, 0x2e5a1e));
      ctx.strokeStyle = 'rgba(40,30,10,0.35)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, lr * 0.6, 0, Math.PI * 2); ctx.stroke();
    }
    for (let c = 0; c < 4; c++) {                                         // red flower heads
      const a = (c / 4) * Math.PI * 2 + 0.4, x = cx + Math.cos(a) * r * 0.35, y = cy + Math.sin(a) * r * 0.35;
      for (let k = 0; k < 9; k++) {
        const fx = x + (rnd() - 0.5) * 20, fy = y + (rnd() - 0.5) * 20;
        P.circle(ctx, fx, fy, 5.5, '#c81e32');
        P.circle(ctx, fx - 1.5, fy - 1.5, 2.5, '#ff6a78');
      }
    }
  },

  gnome(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, r = w / 2;
    P.ellipse(ctx, cx + 10, cy + 14, r * 0.95, r * 0.85, 0, 'rgba(0,0,0,0.3)');
    P.ellipse(ctx, cx, cy + r * 0.1, r * 0.95, r * 0.72, 0, P.ball(ctx, cx, cy + r * 0.1, r * 0.95, 0x5a8ae8, 0x1a347a));   // shoulders
    P.ellipse(ctx, cx - r * 0.82, cy + r * 0.2, r * 0.2, r * 0.18, 0, '#f0c8a0');                                           // hands
    P.ellipse(ctx, cx + r * 0.82, cy + r * 0.2, r * 0.2, r * 0.18, 0, '#f0c8a0');
    P.ellipse(ctx, cx, cy + r * 0.48, r * 0.5, r * 0.4, 0, P.ball(ctx, cx, cy + r * 0.48, r * 0.5, 0xffffff, 0xb8b8b8)); // beard
    P.circle(ctx, cx, cy + r * 0.2, r * 0.13, '#f2a08a');                                                                     // nose
    const hat = ctx.createRadialGradient(cx - r * 0.08, cy - r * 0.15, 1, cx, cy - r * 0.05, r * 0.62);
    hat.addColorStop(0, '#ff9a80'); hat.addColorStop(0.15, '#ff4a3a'); hat.addColorStop(1, '#8a1410');
    P.circle(ctx, cx, cy - r * 0.05, r * 0.6, hat);
  },

  wateringcan(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, x0 = cx - w / 2, bx = cx - w * 0.16;
    P.ellipse(ctx, bx + 12, cy + 14, 82, 56, 0, 'rgba(0,0,0,0.28)');
    P.line(ctx, bx + 40, cy + 14, x0 + w - 30, cy + 14, 14, 'rgba(0,0,0,0.25)');
    P.line(ctx, bx + 40, cy, x0 + w - 30, cy - 4, 14, '#7a8288');                     // spout
    P.line(ctx, bx + 40, cy - 3, x0 + w - 30, cy - 7, 4, 'rgba(255,255,255,0.5)');
    P.circle(ctx, x0 + w - 24, cy - 4, 20, P.ball(ctx, x0 + w - 24, cy - 4, 20, 0xe8ecef, 0x6a7278));   // rose
    for (let k = 0; k < 7; k++) P.circle(ctx, x0 + w - 24 + Math.cos(k) * 9, cy - 4 + Math.sin(k) * 9, 1.6, '#3a4046');
    P.ellipse(ctx, bx, cy, 82, 56, 0, P.ball(ctx, bx, cy, 82, 0xeef2f4, 0x6a7278));   // body
    ctx.strokeStyle = 'rgba(70,80,86,0.5)'; ctx.lineWidth = 2;
    for (const s of [0.55, 0.8]) { ctx.beginPath(); ctx.ellipse(bx, cy, 82 * s, 56 * s, 0, 0, Math.PI * 2); ctx.stroke(); }
    P.ellipse(ctx, bx - 22, cy, 28, 22, 0, '#2a3036');                                // opening
    P.line(ctx, bx - 80, cy + 2, bx + 30, cy + 2, 12, '#5a6268');                     // handle over the top
    P.line(ctx, bx - 80, cy - 1, bx + 30, cy - 1, 4, 'rgba(255,255,255,0.55)');
  },

  // ----- backyard forest -----
  stump(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, r = w / 2;
    P.circle(ctx, cx + 10, cy + 12, r * 0.82, 'rgba(0,0,0,0.3)');
    for (let k = 0; k < 6; k++) {                                         // roots
      const a = (k / 6) * Math.PI * 2 + rnd() * 0.5, len = r * (0.9 + rnd() * 0.12), wd = r * 0.17;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
      const g = ctx.createLinearGradient(0, -wd, 0, wd);
      g.addColorStop(0, '#7a5634'); g.addColorStop(1, '#3a2614');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(0, -wd); ctx.quadraticCurveTo(len * 0.6, -wd * 0.5, len, 0);
      ctx.quadraticCurveTo(len * 0.6, wd * 0.5, 0, wd); ctx.fill();
      ctx.restore();
    }
    const bark = P.blobShape(r * 0.76, r * 0.74, rnd, 0.1, 16);
    P.trace(ctx, bark, cx, cy); ctx.fillStyle = '#3e2a18'; ctx.fill();
    ctx.strokeStyle = 'rgba(20,12,6,0.6)'; ctx.lineWidth = 2;
    for (let k = 0; k < 60; k++) {                                        // bark ridges
      const a = rnd() * Math.PI * 2;
      P.line(ctx, cx + Math.cos(a) * r * 0.64, cy + Math.sin(a) * r * 0.64, cx + Math.cos(a) * r * 0.75, cy + Math.sin(a) * r * 0.75, 2, 'rgba(20,12,6,0.6)');
    }
    const top = ctx.createRadialGradient(cx - 8, cy - 8, 2, cx, cy, r * 0.64);
    top.addColorStop(0, '#e6bc84'); top.addColorStop(0.8, '#c08e56'); top.addColorStop(1, '#8a5e32');
    P.trace(ctx, bark, cx, cy, 0.84); ctx.fillStyle = top; ctx.fill();
    ctx.strokeStyle = 'rgba(120,70,30,0.45)'; ctx.lineWidth = 1.6;      // growth rings
    for (let rr = 6; rr < r * 0.6; rr += 5 + rnd() * 3) {
      ctx.beginPath(); ctx.ellipse(cx + 3, cy + 2, rr, rr * 0.95, 0, 0, Math.PI * 2); ctx.stroke();
    }
    for (let k = 0; k < 3; k++) {                                         // drying cracks
      const a = rnd() * Math.PI * 2;
      P.line(ctx, cx + Math.cos(a) * r * 0.1, cy + Math.sin(a) * r * 0.1, cx + Math.cos(a) * r * 0.58, cy + Math.sin(a) * r * 0.58, 2.5, 'rgba(60,32,12,0.7)');
    }
    for (let k = 0; k < 40; k++) {                                        // moss on the bark
      const a = 2.2 + rnd() * 1.6;
      P.circle(ctx, cx + Math.cos(a) * r * (0.66 + rnd() * 0.12), cy + Math.sin(a) * r * (0.66 + rnd() * 0.12), 3 + rnd() * 4, 'rgba(90,130,40,0.85)');
    }
  },

  log(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, x0 = cx - w / 2, y0 = cy - h / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    P.rrect(ctx, x0 + 12, y0 + 18, w - 20, h - 12, 44); ctx.fill();
    const g = ctx.createLinearGradient(0, y0, 0, y0 + h);
    g.addColorStop(0, '#3a2818'); g.addColorStop(0.3, '#7a5a3a'); g.addColorStop(0.6, '#5a4028'); g.addColorStop(1, '#22160c');
    ctx.fillStyle = g;
    P.rrect(ctx, x0, y0 + 6, w - 26, h - 12, 44); ctx.fill();
    for (let k = 0; k < 70; k++) {                                        // bark grooves
      const x = x0 + 20 + rnd() * (w - 80), y = y0 + 14 + rnd() * (h - 28), l = 20 + rnd() * 40;
      P.line(ctx, x, y, x + l, y + (rnd() - 0.5) * 4, 1.5 + rnd(), rnd() < 0.5 ? 'rgba(25,15,8,0.55)' : 'rgba(150,115,80,0.35)');
    }
    const ex = x0 + w - 34;                                               // cut end with rings
    P.ellipse(ctx, ex, cy, 26, h / 2 - 6, 0, '#5a3e24');
    const end = ctx.createRadialGradient(ex - 3, cy - 6, 2, ex, cy, h / 2 - 10);
    end.addColorStop(0, '#e2b47a'); end.addColorStop(1, '#a87a46');
    P.ellipse(ctx, ex + 2, cy, 21, h / 2 - 12, 0, end);
    ctx.strokeStyle = 'rgba(120,70,30,0.5)'; ctx.lineWidth = 1.4;
    for (let s = 0.25; s < 1; s += 0.2) { ctx.beginPath(); ctx.ellipse(ex + 2, cy, 21 * s, (h / 2 - 12) * s, 0, 0, Math.PI * 2); ctx.stroke(); }
    for (let k = 0; k < 50; k++) {                                        // moss
      const x = x0 + 60 + rnd() * 140 + (k % 2) * 60, y = y0 + 12 + rnd() * 26;
      P.circle(ctx, x, y, 3 + rnd() * 5, `rgba(${80 + rnd() * 30},${125 + rnd() * 30},40,0.85)`);
    }
    for (const [mx, my] of [[x0 + 150, y0 + 14], [x0 + 172, y0 + 20]]) {   // two little mushrooms
      P.circle(ctx, mx, my, 9, P.ball(ctx, mx, my, 9, 0xf2e0c0, 0xa88a60));
    }
  },

  bush(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, r = w / 2;
    P.circle(ctx, cx + 12, cy + 14, r * 0.9, 'rgba(0,0,0,0.3)');
    const layers = [[0.95, 0x1e3a16, 0x2e5420, 40], [0.75, 0x2a4c1c, 0x45702c, 34], [0.5, 0x3a6224, 0x5e8a36, 24], [0.25, 0x4e7a2e, 0x7aa24a, 12]];
    for (const [s, dark, light, n] of layers) {
      for (let k = 0; k < n; k++) {
        const a = rnd() * Math.PI * 2, d = r * s * Math.sqrt(rnd()) * 0.8, cr = r * (0.16 + rnd() * 0.1);
        const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
        P.circle(ctx, x, y, cr, P.ball(ctx, x, y, cr, light, dark));
      }
    }
    for (let k = 0; k < 160; k++) {                                       // leaf texture
      const a = rnd() * Math.PI * 2, d = r * 0.85 * Math.sqrt(rnd());
      P.leaf(ctx, cx + Math.cos(a) * d, cy + Math.sin(a) * d, 12, 5, rnd() * 6.3, rnd() < 0.5 ? 'rgba(120,170,70,0.6)' : 'rgba(20,45,15,0.5)');
    }
  },

  mushrooms(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, r = w / 2;
    P.circle(ctx, cx + 8, cy + 10, r * 0.8, 'rgba(0,0,0,0.22)');
    const caps = [[-0.45, -0.35, 0.32], [0.4, -0.4, 0.28], [-0.3, 0.45, 0.3], [0.45, 0.35, 0.34], [0, 0, 0.46]];
    for (const [dx, dy, s] of caps) {
      const x = cx + dx * r, y = cy + dy * r, cr = r * s;
      P.circle(ctx, x + 5, y + 6, cr, 'rgba(0,0,0,0.3)');
      P.circle(ctx, x, y, cr, P.ball(ctx, x, y, cr, 0xff7a5a, 0x9a1a10));
      for (let k = 0; k < 7; k++) {
        const a = rnd() * Math.PI * 2, d = cr * 0.7 * Math.sqrt(rnd());
        P.circle(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d, cr * (0.08 + rnd() * 0.06), 'rgba(255,250,235,0.95)');
      }
    }
  },

  pinecone(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, rx = w / 2 - 8, ry = h / 2 - 6;
    P.ellipse(ctx, cx + 8, cy + 10, rx, ry, 0, 'rgba(0,0,0,0.28)');
    P.line(ctx, cx - rx - 6, cy, cx - rx + 10, cy, 8, '#4a2e14');
    P.ellipse(ctx, cx, cy, rx, ry, 0, '#3e2410');
    for (let x = cx - rx + 10; x < cx + rx - 6; x += 12) {
      const hy = ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
      const shift = (Math.round((x - cx) / 12) % 2) * 6;
      for (let y = cy - hy + 8 + shift; y < cy + hy - 6; y += 13) {
        P.ellipse(ctx, x, y, 8, 6.5, 0, '#7a4a22');
        P.ellipse(ctx, x + 3, y, 4.5, 4, 0, '#b07a44');
      }
    }
  },

  // ----- dirt patch desert -----
  _barrel(ctx, cx, cy, r, rnd) {
    const P = SB.Paint;
    P.circle(ctx, cx, cy, r, P.ball(ctx, cx, cy, r, 0x8ac070, 0x23502a));
    const ribs = 16;
    for (let k = 0; k < ribs; k++) {
      const a = (k / ribs) * Math.PI * 2;
      P.line(ctx, cx + Math.cos(a) * r * 0.15, cy + Math.sin(a) * r * 0.15, cx + Math.cos(a) * r * 0.97, cy + Math.sin(a) * r * 0.97, 2.5, 'rgba(15,45,20,0.55)');
      const a2 = a + Math.PI / ribs;
      for (let t = 0.3; t < 0.98; t += 0.17) {                          // spines along each rib
        const x = cx + Math.cos(a2) * r * t, y = cy + Math.sin(a2) * r * t;
        for (let s = 0; s < 3; s++) {
          const sa = a2 + (s - 1) * 0.9;
          P.line(ctx, x, y, x + Math.cos(sa) * 6, y + Math.sin(sa) * 6, 1.2, 'rgba(250,240,200,0.9)');
        }
      }
    }
    P.circle(ctx, cx, cy, r * 0.16, '#e8dcb0');
  },
  cactus(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, r = w / 2;
    P.circle(ctx, cx + 10, cy + 12, r * 0.95, 'rgba(0,0,0,0.3)');
    SB.PROP_CANVAS._barrel(ctx, cx, cy, r * 0.95, rnd);
    for (let k = 0; k < 5; k++) {                                         // flowers on top
      const a = (k / 5) * Math.PI * 2, x = cx + Math.cos(a) * r * 0.2, y = cy + Math.sin(a) * r * 0.2;
      for (let p = 0; p < 5; p++) P.leaf(ctx, x + Math.cos(p * 1.26) * 4, y + Math.sin(p * 1.26) * 4, 9, 4, p * 1.26, '#ff5aa0');
      P.circle(ctx, x, y, 2.5, '#ffd400');
    }
  },
  cactusBig(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, r = w / 2;
    P.circle(ctx, cx + 12, cy + 14, r * 0.6, 'rgba(0,0,0,0.3)');
    for (const a of [0.3 + rnd() * 0.4, Math.PI + 0.3 + rnd() * 0.4]) {    // arms reaching out
      const ex = cx + Math.cos(a) * r * 0.78, ey = cy + Math.sin(a) * r * 0.78, ar = r * 0.22;
      P.line(ctx, cx + 10, cy + 12, ex + 10, ey + 12, ar * 2, 'rgba(0,0,0,0.3)');
      ctx.lineCap = 'round';
      const g = ctx.createLinearGradient(cx - Math.sin(a) * ar, cy + Math.cos(a) * ar, cx + Math.sin(a) * ar, cy - Math.cos(a) * ar);
      g.addColorStop(0, '#2a5a30'); g.addColorStop(0.6, '#6aa860'); g.addColorStop(1, '#2a5a30');
      P.line(ctx, cx, cy, ex, ey, ar * 2, g);
      ctx.lineCap = 'butt';
      SB.PROP_CANVAS._barrel(ctx, ex, ey, ar, rnd);
    }
    SB.PROP_CANVAS._barrel(ctx, cx, cy, r * 0.55, rnd);
  },
  pricklypear(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint;
    const pads = [[-0.3, 0.15, -0.3], [0.25, 0.2, 0.4], [0, -0.15, 0], [-0.2, -0.25, -0.8], [0.32, -0.2, 0.9], [0.05, 0.3, 1.4]];
    for (const [dx, dy, rot] of pads) P.ellipse(ctx, cx + dx * w + 10, cy + dy * h + 12, 52, 36, rot, 'rgba(0,0,0,0.25)');
    for (const [dx, dy, rot] of pads) {
      const x = cx + dx * w, y = cy + dy * h;
      P.ellipse(ctx, x, y, 52, 36, rot, P.ball(ctx, x, y, 52, 0x9ad080, 0x3a6e40));
      ctx.strokeStyle = 'rgba(30,70,35,0.6)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(x, y, 52, 36, rot, 0, Math.PI * 2); ctx.stroke();
      for (let k = 0; k < 10; k++) {                                      // spine dots
        const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * 0.8;
        const ex = Math.cos(a) * 52 * d, ey = Math.sin(a) * 36 * d;
        P.circle(ctx, x + ex * Math.cos(rot) - ey * Math.sin(rot), y + ex * Math.sin(rot) + ey * Math.cos(rot), 2.2, '#f0e6b8');
      }
    }
    for (const [dx, dy] of [[0.12, -0.42], [-0.05, -0.45], [0.42, -0.05]]) {   // ripe fruit
      const x = cx + dx * w, y = cy + dy * h;
      P.ellipse(ctx, x, y, 11, 8, 0.3, P.ball(ctx, x, y, 11, 0xe85a8a, 0x8a1a40));
    }
  },
  redrock(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, r = w / 2;
    const s = P.blobShape(r * 0.96, r * 0.82, rnd, 0.3, 9);
    P.trace(ctx, s, cx + 14, cy + 16); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill();
    P.trace(ctx, s, cx, cy); ctx.fillStyle = P.ball(ctx, cx, cy, r, 0xf0a878, 0x8a3e1e); ctx.fill();
    ctx.save(); P.trace(ctx, s, cx, cy); ctx.clip();
    for (let k = 0; k < 9; k++) {                                         // sandstone layers
      const y = cy - r + k * (r / 4.5) + rnd() * 8;
      ctx.strokeStyle = k % 2 ? 'rgba(255,220,190,0.22)' : 'rgba(110,40,15,0.25)'; ctx.lineWidth = 4 + rnd() * 5;
      ctx.beginPath(); ctx.moveTo(cx - r, y); ctx.bezierCurveTo(cx - r * 0.3, y - 12, cx + r * 0.3, y + 12, cx + r, y); ctx.stroke();
    }
    for (let k = 0; k < 30; k++) P.circle(ctx, cx + (rnd() - 0.5) * r * 1.6, cy + (rnd() - 0.5) * r * 1.4, 1.5 + rnd() * 2.5, 'rgba(80,25,10,0.4)');
    ctx.restore();
    P.trace(ctx, s, cx, cy); ctx.strokeStyle = 'rgba(70,25,10,0.35)'; ctx.lineWidth = 3; ctx.stroke();
  },
  tumbleweed(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, r = w / 2;
    P.circle(ctx, cx + 10, cy + 12, r * 0.85, 'rgba(0,0,0,0.22)');
    const cols = ['#6e5230', '#8a6a3a', '#b08e58', '#cbb07a'];
    for (let k = 0; k < 220; k++) {
      const a = rnd() * Math.PI * 2, d = r * 0.78 * Math.sqrt(rnd()), ar = 8 + rnd() * 22;
      ctx.strokeStyle = cols[k % 4]; ctx.lineWidth = 1.4 + rnd() * 1.2;
      ctx.beginPath(); ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, ar, rnd() * 6.3, rnd() * 6.3 + 1 + rnd()); ctx.stroke();
    }
  },

  // ----- rock garden mountains -----
  _rock(ctx, cx, cy, r, rnd, snow) {
    const P = SB.Paint;
    const s = P.blobShape(r * 0.98, r * 0.9, rnd, 0.3, 9);
    P.trace(ctx, s, cx + r * 0.1 + 6, cy + r * 0.12 + 8); ctx.fillStyle = 'rgba(0,0,0,0.32)'; ctx.fill();
    P.trace(ctx, s, cx, cy); ctx.fillStyle = P.ball(ctx, cx, cy, r, 0xc4c4c8, 0x44444c); ctx.fill();
    ctx.save(); P.trace(ctx, s, cx, cy); ctx.clip();
    for (let k = 0; k < 6; k++) {                                         // flat faces catching the light
      const a = rnd() * Math.PI * 2, b = a + 0.8 + rnd();
      ctx.fillStyle = k % 2 ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.12)';
      ctx.beginPath(); ctx.moveTo(cx + (rnd() - 0.5) * r * 0.4, cy + (rnd() - 0.5) * r * 0.4);
      ctx.lineTo(cx + Math.cos(a) * r * 1.2, cy + Math.sin(a) * r * 1.2); ctx.lineTo(cx + Math.cos(b) * r * 1.2, cy + Math.sin(b) * r * 1.2); ctx.fill();
    }
    for (let k = 0; k < 3; k++) {                                         // cracks
      let x = cx + (rnd() - 0.5) * r, y = cy + (rnd() - 0.5) * r, a = rnd() * 6.3;
      ctx.strokeStyle = 'rgba(20,20,26,0.5)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let j = 0; j < 5; j++) { a += (rnd() - 0.5) * 1.2; x += Math.cos(a) * r * 0.15; y += Math.sin(a) * r * 0.15; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    for (let k = 0; k < 14; k++) {                                        // lichen
      P.circle(ctx, cx + (rnd() - 0.5) * r * 1.6, cy + (rnd() - 0.5) * r * 1.6, 2 + rnd() * 5, rnd() < 0.6 ? 'rgba(200,205,140,0.75)' : 'rgba(215,150,60,0.7)');
    }
    if (snow) {                                                           // snow on the top
      const sn = P.blobShape(r * snow, r * snow * 0.85, rnd, 0.45, 9);
      const sx = cx - r * 0.18, sy = cy - r * 0.2;
      P.trace(ctx, sn, sx + 4, sy + 5); ctx.fillStyle = 'rgba(60,80,110,0.25)'; ctx.fill();
      const g = ctx.createRadialGradient(sx - r * 0.15, sy - r * 0.15, 2, sx, sy, r * snow);
      g.addColorStop(0, '#ffffff'); g.addColorStop(0.7, '#f2f6fb'); g.addColorStop(1, '#cfdcea');
      P.trace(ctx, sn, sx, sy); ctx.fillStyle = g; ctx.fill();
      for (let k = 0; k < 20; k++) P.circle(ctx, sx + (rnd() - 0.5) * r * snow * 2.2, sy + (rnd() - 0.5) * r * snow * 2, 2 + rnd() * 4, 'rgba(255,255,255,0.85)');
    }
    ctx.restore();
    P.trace(ctx, s, cx, cy); ctx.strokeStyle = 'rgba(20,20,26,0.35)'; ctx.lineWidth = 3; ctx.stroke();
  },
  boulder(ctx, cx, cy, w, h, rnd) { SB.PROP_CANVAS._rock(ctx, cx, cy, w / 2, rnd, 0.6); },
  boulderM(ctx, cx, cy, w, h, rnd) { SB.PROP_CANVAS._rock(ctx, cx, cy, w / 2, rnd, 0.45); },
  boulderS(ctx, cx, cy, w, h, rnd) { SB.PROP_CANVAS._rock(ctx, cx, cy, w / 2, rnd, 0); },
  slab(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint;
    const layer = (x, y, lw, lh, light, dark) => {
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      P.rrect(ctx, x + 10, y + 12, lw, lh, 18); ctx.fill();
      const g = ctx.createLinearGradient(x, y, x + lw * 0.4, y + lh);
      g.addColorStop(0, P.css(light)); g.addColorStop(1, P.css(dark));
      ctx.fillStyle = g;
      P.rrect(ctx, x, y, lw, lh, 18); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x + 14, y + 3); ctx.lineTo(x + lw - 14, y + 3); ctx.stroke();
      for (let k = 0; k < 4; k++) P.line(ctx, x + 20 + rnd() * lw * 0.6, y + 10 + rnd() * (lh - 20), x + 60 + rnd() * lw * 0.4, y + 10 + rnd() * (lh - 20), 1.5, 'rgba(30,34,40,0.35)');
    };
    layer(cx - w / 2, cy - h / 2 + 10, w, h - 10, 0x7a828c, 0x4a5058);
    layer(cx - w / 2 + 30, cy - h / 2, w - 70, h - 30, 0x9aa2ac, 0x5e666e);
    const sn = P.blobShape(46, 22, rnd, 0.4, 8);
    P.trace(ctx, sn, cx - w * 0.18, cy - h * 0.16); ctx.fillStyle = 'rgba(248,251,255,0.95)'; ctx.fill();
  },
  pine(ctx, cx, cy, w, h, rnd) {
    const P = SB.Paint, r = w / 2;
    P.circle(ctx, cx + 14, cy + 16, r * 0.9, 'rgba(0,0,0,0.3)');
    const star = (rr, col, n) => {
      ctx.fillStyle = col; ctx.beginPath();
      for (let k = 0; k < n * 2; k++) {
        const a = (k / (n * 2)) * Math.PI * 2 + rr * 0.01, d = (k % 2 ? rr * 0.7 : rr) * (0.92 + rnd() * 0.12);
        if (k) ctx.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); else ctx.moveTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d);
      }
      ctx.closePath(); ctx.fill();
    };
    star(r * 0.98, '#143a20', 16);
    star(r * 0.78, '#1f5029', 14);
    star(r * 0.56, '#2c6634', 12);
    star(r * 0.32, '#3a7a40', 10);
    for (let k = 0; k < 70; k++) {                                        // snow on the branch tips
      const a = rnd() * Math.PI * 2, d = r * (0.3 + rnd() * 0.62);
      P.circle(ctx, cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2 + rnd() * 3.5, 'rgba(250,252,255,0.9)');
    }
    P.circle(ctx, cx, cy, 5, '#5a3a1e');
  }
};

// ---------------------------------------------------------------- floors and ground pictures
// Painting all of this takes a moment, so only the textures named in `keys` are made (and only
// once); SB.prepareLevelArt asks for the ones a level needs when it starts.
SB.makeOutdoorTextures = function (scene, keys) {
  const P = SB.Paint, S = 512, m = SB.PROP_MARGIN;
  const TAU = Math.PI * 2;
  const jobs = {};
  const def = (key, w, h, draw) => { jobs[key] = () => P.canvas(scene, key, w, h, draw); };

  // Cover.
  let n = 0;
  for (const kind in SB.PROP_CANVAS) {
    const p = SB.PROPS[kind];
    if (!p) continue;
    const w = p.shape === 'circle' ? p.r * 2 : p.w, h = p.shape === 'circle' ? p.r * 2 : p.h;
    const rnd = P.rng(101 + 37 * n++);
    def('prop_' + kind, w + 2 * m, h + 2 * m, (ctx) => SB.PROP_CANVAS[kind](ctx, m + w / 2, m + h / 2, w, h, rnd));
  }

  const grain = (c, k) => [c[0] + k, c[1] + k, c[2] + k];
  const pebble = (ctx, x, y, r, rot, col, rnd) => {
    P.ellipse(ctx, x + r * 0.3, y + r * 0.35, r, r * 0.75, rot, 'rgba(0,0,0,0.35)');
    P.ellipse(ctx, x, y, r, r * 0.75, rot, P.css(col));
    P.ellipse(ctx, x - r * 0.3, y - r * 0.25, r * 0.4, r * 0.25, rot, 'rgba(255,255,255,0.3)');
  };

  // ----- floors (512 x 512, tileable) -----
  // Garden jungle: dark wet soil, moss patches, leaf litter and seedlings.
  def('jungle', S, S, (ctx) => {
    const rnd = P.rng(21);
    const nz = P.noise(S, S, 128, 5, rnd), moss = P.noise(S, S, 256, 4, rnd);
    P.pixels(ctx, S, S, (x, y, i) => {
      let c = P.ramp([[0, 0x1e150c], [0.5, 0x362516], [1, 0x4c351e]], nz[i]);
      const k = P.clamp01((moss[i] - 0.55) / 0.15);
      if (k > 0) c = P.mix(c, P.ramp([[0, 0x2e4618], [1, 0x4e6e28]], nz[i]), k * 0.9);
      return grain(c, (rnd() - 0.5) * 18);
    });
    const litter = ['rgba(90,58,30,0.85)', 'rgba(110,74,36,0.85)', 'rgba(58,74,28,0.85)', 'rgba(74,94,34,0.8)', 'rgba(122,90,42,0.8)'];
    for (let k = 0; k < 800; k++) {
      const len = 10 + rnd() * 14, ang = rnd() * TAU, col = litter[k % litter.length];
      P.wrap(S, S, rnd() * S, rnd() * S, 20, (x, y) => P.leaf(ctx, x, y, len, len * 0.32, ang, col, 'rgba(0,0,0,0.25)'));
    }
    for (let k = 0; k < 140; k++) {
      const ang = rnd() * TAU;
      P.wrap(S, S, rnd() * S, rnd() * S, 12, (x, y) => {
        P.leaf(ctx, x - 3, y, 8, 3, ang - 0.6, '#5a8a2c');
        P.leaf(ctx, x + 3, y, 8, 3, ang + 0.6, '#6e9e36');
      });
    }
  });

  // Backyard forest: pine needles, fallen leaves and thin grass over brown earth.
  def('forest', S, S, (ctx) => {
    const rnd = P.rng(33);
    const nz = P.noise(S, S, 128, 5, rnd), grass = P.noise(S, S, 256, 4, rnd);
    P.pixels(ctx, S, S, (x, y, i) => {
      let c = P.ramp([[0, 0x4a3420], [0.5, 0x684a2e], [1, 0x846440]], nz[i]);
      const k = P.clamp01((grass[i] - 0.6) / 0.15);
      if (k > 0) c = P.mix(c, P.ramp([[0, 0x4a5e26], [1, 0x627a36]], nz[i]), k * 0.8);
      return grain(c, (rnd() - 0.5) * 16);
    });
    const needles = ['rgba(160,112,60,0.75)', 'rgba(122,82,48,0.75)', 'rgba(192,138,80,0.7)', 'rgba(94,64,38,0.75)'];
    for (let k = 0; k < 2600; k++) {
      const a = rnd() * TAU, l = 7 + rnd() * 9, col = needles[k % 4];
      P.wrap(S, S, rnd() * S, rnd() * S, 18, (x, y) => P.line(ctx, x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, 1.3, col));
    }
    const leaves = ['rgba(200,100,30,0.9)', 'rgba(168,64,26,0.9)', 'rgba(216,154,42,0.9)', 'rgba(138,90,36,0.9)'];
    for (let k = 0; k < 280; k++) {
      const len = 10 + rnd() * 9, ang = rnd() * TAU, col = leaves[k % 4];
      P.wrap(S, S, rnd() * S, rnd() * S, 20, (x, y) => P.leaf(ctx, x, y, len, len * 0.45, ang, col, 'rgba(60,30,10,0.4)'));
    }
    for (let k = 0; k < 24; k++) {
      const a = rnd() * TAU, l = 18 + rnd() * 26;
      P.wrap(S, S, rnd() * S, rnd() * S, 50, (x, y) => P.line(ctx, x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, 2.2, 'rgba(60,40,22,0.85)'));
    }
  });

  // Dirt patch desert: red-orange dust, cracks and small stones.
  def('desert', S, S, (ctx) => {
    const rnd = P.rng(45);
    const nz = P.noise(S, S, 256, 6, rnd);
    P.pixels(ctx, S, S, (x, y, i) => {
      const ripple = Math.sin(((y + 14 * Math.sin((x / S) * TAU * 2)) / S) * TAU * 18) * 4;
      return grain(P.ramp([[0, 0x9a4e26], [0.4, 0xb4623a], [0.75, 0xc87848], [1, 0xd8905e]], nz[i]), (rnd() - 0.5) * 20 + ripple);
    });
    for (let k = 0; k < 34; k++) {
      const steps = [];
      let a = rnd() * TAU;
      for (let j = 0; j < 7 + rnd() * 6; j++) { a += (rnd() - 0.5) * 1.4; steps.push([Math.cos(a) * (10 + rnd() * 16), Math.sin(a) * (10 + rnd() * 16)]); }
      P.wrap(S, S, rnd() * S, rnd() * S, 200, (x, y) => {
        ctx.strokeStyle = 'rgba(100,40,16,0.45)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x, y);
        for (const [dx, dy] of steps) { x += dx; y += dy; ctx.lineTo(x, y); }
        ctx.stroke();
      });
    }
    const stones = [0xe0a070, 0x7a3a1e, 0xc08050, 0xf0c090, 0x9a5a34];
    for (let k = 0; k < 420; k++) {
      const r = 1.5 + rnd() * 3, rot = rnd() * 3, col = stones[k % 5];
      P.wrap(S, S, rnd() * S, rnd() * S, 8, (x, y) => pebble(ctx, x, y, r, rot, col, rnd));
    }
  });

  // Rock garden: grey pea gravel.
  def('gravel', S, S, (ctx) => {
    const rnd = P.rng(57);
    const nz = P.noise(S, S, 128, 5, rnd);
    P.pixels(ctx, S, S, (x, y, i) => grain(P.ramp([[0, 0x4e4e52], [0.5, 0x66666a], [1, 0x7e7c78]], nz[i]), (rnd() - 0.5) * 22));
    const cols = [0xb4aea2, 0x8e8a84, 0x6c6862, 0xcac4b8, 0x9a948a, 0x8a7e70, 0xa8a49c];
    for (let k = 0; k < 3600; k++) {
      const r = 2.2 + rnd() * 4.5, rot = rnd() * 3, col = cols[k % cols.length];
      P.wrap(S, S, rnd() * S, rnd() * S, 8, (x, y) => pebble(ctx, x, y, r, rot, col, rnd));
    }
  });

  // ----- routes: tiles repeat along x, the route runs through the middle -----
  // A soft-edged band filled from a noise ramp, then details on top.
  const band = (key, h, seed, stops, opt, extra) => def(key, 256, h, (ctx) => {
    const rnd = P.rng(seed);
    const nz = P.noise(256, h, 64, 4, rnd), top = P.noise(256, 1, 64, 3, rnd), bot = P.noise(256, 1, 64, 3, rnd);
    P.pixels(ctx, 256, h, (x, y, i) => {
      const up = y < h / 2, dist = up ? y : h - 1 - y;
      const a = P.clamp01((dist - (up ? top[x] : bot[x]) * opt.wobble) / opt.soft) * (opt.alpha || 1);
      if (a <= 0) return null;
      const c = grain(P.ramp(stops, nz[i]), (rnd() - 0.5) * (opt.grain || 14));
      return [c[0], c[1], c[2], a * 255];
    });
    if (extra) extra(ctx, rnd, h);
  });
  const patch = (key, w, h, seed, stops, opt, extra) => def(key, w, h, (ctx) => {
    const rnd = P.rng(seed);
    P.patch(ctx, w, h, rnd, stops, opt);
    if (extra) extra(ctx, rnd, w, h);
  });
  const flatStone = (ctx, x, y, rx, ry, rnd, light = 0xb0aca2, dark = 0x6e6a64) => {
    const s = P.blobShape(rx, ry, rnd, 0.22, 9);
    P.trace(ctx, s, x + 4, y + 5); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    P.trace(ctx, s, x, y); ctx.fillStyle = P.ball(ctx, x, y, Math.max(rx, ry), light, dark); ctx.fill();
    for (let k = 0; k < 12; k++) P.circle(ctx, x + (rnd() - 0.5) * rx * 1.3, y + (rnd() - 0.5) * ry * 1.3, 1 + rnd() * 1.6, 'rgba(40,40,40,0.3)');
  };

  // Jungle: a trampled mud trail with puddles.
  const puddle = (ctx, x, y, rx, ry) => {
    P.ellipse(ctx, x, y, rx + 5, ry + 4, 0, 'rgba(40,26,14,0.7)');
    const g = ctx.createLinearGradient(x - rx, y - ry, x + rx, y + ry);
    g.addColorStop(0, '#9ab0b4'); g.addColorStop(0.5, '#4a5c5e'); g.addColorStop(1, '#2e3a3a');
    P.ellipse(ctx, x, y, rx, ry, 0, g);
    P.ellipse(ctx, x - rx * 0.35, y - ry * 0.3, rx * 0.35, ry * 0.15, 0, 'rgba(255,255,255,0.45)');
  };
  band('path_mud', 170, 61, [[0, 0x3a2614], [0.5, 0x553a22], [1, 0x6c4c2e]], { soft: 26, wobble: 26 }, (ctx, rnd) => {
    for (let k = 0; k < 40; k++) P.ellipse(ctx, 10 + rnd() * 236, 40 + rnd() * 90, 4, 2.5, rnd() * 3, 'rgba(30,18,8,0.4)');
  });
  patch('bend_mud', 220, 220, 62, [[0, 0x3a2614], [0.5, 0x553a22], [1, 0x6c4c2e]], { soft: 26 }, (ctx) => puddle(ctx, 110, 110, 48, 30));

  // Forest: stepping stones on a packed dirt path.
  band('path_stones', 170, 63, [[0, 0x6a4c2e], [0.5, 0x86643e], [1, 0x9a7a50]], { soft: 30, wobble: 24, alpha: 0.9 }, (ctx, rnd) => {
    flatStone(ctx, 64, 85 + (rnd() - 0.5) * 16, 46, 38, rnd);
    flatStone(ctx, 192, 85 + (rnd() - 0.5) * 16, 50, 40, rnd);
  });
  patch('bend_stone', 230, 230, 64, [[0, 0x6a4c2e], [0.5, 0x86643e], [1, 0x9a7a50]], { soft: 30, alpha: 0.9 }, (ctx, rnd) => {
    flatStone(ctx, 115, 115, 74, 64, rnd);
    for (let k = 0; k < 30; k++) P.circle(ctx, 70 + rnd() * 40, 150 + rnd() * 20, 3 + rnd() * 4, 'rgba(90,130,40,0.85)');
  });

  // Desert: tyre tracks pressed into the dust.
  const tread = (ctx, x, y, ang) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.fillStyle = 'rgba(90,36,14,0.28)'; ctx.fillRect(-8, -14, 16, 28);
    ctx.strokeStyle = 'rgba(70,26,8,0.5)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-4, -12); ctx.lineTo(4, 0); ctx.lineTo(-4, 12); ctx.stroke();
    ctx.restore();
  };
  band('path_tracks', 170, 65, [[0, 0xc47e4c], [0.5, 0xd08c58], [1, 0xdc9c68]], { soft: 30, wobble: 20, alpha: 0.75 }, (ctx) => {
    for (let x = 8; x < 256; x += 16) { tread(ctx, x, 52, 0); tread(ctx, x, 118, 0); }
  });
  patch('bend_tracks', 240, 240, 66, [[0, 0xc47e4c], [0.5, 0xd08c58], [1, 0xdc9c68]], { soft: 30, alpha: 0.75 }, (ctx) => {
    for (let a = 0; a < TAU; a += 0.17) { tread(ctx, 120 + Math.cos(a) * 33, 120 + Math.sin(a) * 33, a + Math.PI / 2); tread(ctx, 120 + Math.cos(a) * 85, 120 + Math.sin(a) * 85, a + Math.PI / 2); }
  });

  // Mountains: a pale dusty trail with flat stones.
  band('path_rock', 170, 67, [[0, 0xaca696], [0.5, 0xc0baa8], [1, 0xd2ccbc]], { soft: 28, wobble: 22, alpha: 0.92 }, (ctx, rnd) => {
    for (let k = 0; k < 5; k++) flatStone(ctx, 26 + k * 50, 50 + rnd() * 70, 12 + rnd() * 10, 9 + rnd() * 7, rnd, 0xd8d4ca, 0x8a867e);
    for (let k = 0; k < 120; k++) P.circle(ctx, rnd() * 256, 30 + rnd() * 110, 1 + rnd() * 2, 'rgba(90,86,78,0.45)');
  });
  patch('bend_slab', 230, 230, 68, [[0, 0xaca696], [0.5, 0xc0baa8], [1, 0xd2ccbc]], { soft: 28, alpha: 0.92 }, (ctx, rnd) => {
    flatStone(ctx, 115, 115, 80, 66, rnd, 0xc8ccd2, 0x6a7078);
  });

  // An arrow laid out in white pebbles on swept ground (outdoor levels), pointing right.
  def('g_arrow_stones', 112, 106, (ctx) => {
    const rnd = P.rng(71);
    const poly = [[0, 16], [34, 16], [34, 0], [64, 30], [34, 60], [34, 44], [0, 44]].map(([x, y]) => [8 + x * 1.5, 8 + y * 1.5]);
    ctx.fillStyle = 'rgba(255,248,230,0.3)';
    ctx.beginPath(); poly.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill();
    for (let i = 0; i < poly.length; i++) {
      const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length];
      const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 9));
      for (let k = 0; k < n; k++) {
        const t = k / n;
        pebble(ctx, x1 + (x2 - x1) * t + (rnd() - 0.5) * 2, y1 + (y2 - y1) * t + (rnd() - 0.5) * 2, 4.6 + rnd() * 1.2, rnd() * 3,
          [0xf4f1e8, 0xe6e1d4, 0xfaf8f2][Math.floor(rnd() * 3)], rnd);
      }
    }
  });
  // ----- small bits -----
  const small = (key, w, h, draw) => def(key, w, h, (ctx) => draw(ctx, P.rng(key.length * 97 + w)));
  small('g_leaf_g', 38, 22, (ctx) => P.leaf(ctx, 19, 11, 32, 9, 0, '#3e6a24', 'rgba(20,40,10,0.6)'));
  small('g_leaf_b', 38, 22, (ctx) => P.leaf(ctx, 19, 11, 32, 9, 0, '#6e4a22', 'rgba(40,20,5,0.6)'));
  small('g_sprout', 30, 24, (ctx) => { P.leaf(ctx, 9, 12, 16, 6, -0.5, '#5a8a2c'); P.leaf(ctx, 21, 12, 16, 6, 0.5, '#76a83a'); });
  small('g_leaf_o', 42, 28, (ctx) => P.leaf(ctx, 21, 14, 36, 13, 0, '#d0701e', 'rgba(90,40,10,0.6)'));
  small('g_leaf_r', 42, 28, (ctx) => P.leaf(ctx, 21, 14, 36, 13, 0, '#a8361a', 'rgba(70,20,5,0.6)'));
  small('g_acorn', 30, 22, (ctx) => {
    P.ellipse(ctx, 17, 13, 11, 8, 0, 'rgba(0,0,0,0.3)');
    P.ellipse(ctx, 18, 11, 10, 7, 0, P.ball(ctx, 18, 11, 10, 0xc89a5a, 0x7a5228));
    P.ellipse(ctx, 9, 11, 6, 8, 0, '#5a3e22'); P.line(ctx, 3, 11, 0, 11, 2, '#4a3018');
  });
  small('g_twig', 64, 20, (ctx) => { P.line(ctx, 4, 12, 60, 8, 3, '#4a3018'); P.line(ctx, 30, 10, 42, 2, 2, '#4a3018'); });
  small('g_redpebble', 22, 18, (ctx, rnd) => pebble(ctx, 10, 8, 6, 0.3, 0x9a4a28, rnd));
  small('g_birdprints', 80, 46, (ctx) => {
    for (let k = 0; k < 3; k++) {
      for (const [x, y] of [[10 + k * 26, 14], [22 + k * 26, 32]]) {
        for (const a of [-0.5, 0, 0.5]) P.line(ctx, x, y, x + Math.cos(a) * 10, y + Math.sin(a) * 10, 2.2, 'rgba(90,36,14,0.5)');
        P.line(ctx, x, y, x - 6, y, 2.2, 'rgba(90,36,14,0.5)');
      }
    }
  });
  small('g_greypebble', 24, 20, (ctx, rnd) => pebble(ctx, 11, 9, 7, 0.4, 0xb8b4aa, rnd));
  small('g_lichen', 34, 34, (ctx, rnd) => {
    for (let k = 0; k < 14; k++) P.circle(ctx, 17 + (rnd() - 0.5) * 18, 17 + (rnd() - 0.5) * 18, 2 + rnd() * 4, 'rgba(200,206,140,0.8)');
  });

  // ----- landmarks -----
  // A big fallen leaf with slits (monstera).
  def('g_monstera', 240, 200, (ctx) => {
    const rnd = P.rng(81);
    ctx.save(); ctx.translate(120, 100);
    const shape = () => {
      ctx.beginPath(); ctx.moveTo(-100, 0);
      ctx.bezierCurveTo(-90, -95, 70, -100, 105, 0); ctx.bezierCurveTo(70, 100, -90, 95, -100, 0); ctx.closePath();
    };
    ctx.translate(5, 7); shape(); ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fill(); ctx.translate(-5, -7);
    const g = ctx.createLinearGradient(-100, -80, 100, 80);
    g.addColorStop(0, '#3e7a32'); g.addColorStop(1, '#1e4a1e');
    shape(); ctx.fillStyle = g; ctx.fill();
    ctx.globalCompositeOperation = 'destination-out';                     // slits and holes
    for (const side of [-1, 1]) {
      for (let k = 0; k < 4; k++) {
        const x = -55 + k * 38;
        ctx.lineWidth = 9; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x + 14, side * 92); ctx.lineTo(x, side * 40); ctx.stroke();
        P.circle(ctx, x - 4, side * 24, 6, '#000');
      }
    }
    ctx.globalCompositeOperation = 'source-over'; ctx.lineCap = 'butt';
    P.line(ctx, -100, 0, 95, 0, 4, 'rgba(140,190,100,0.8)');
    ctx.restore();
  });
  patch('g_mudpuddle', 250, 160, 82, [[0, 0x3a2614], [1, 0x5a3e24]], { soft: 22 }, (ctx) => puddle(ctx, 125, 80, 85, 46));
  def('g_flowers', 180, 160, (ctx) => {
    const rnd = P.rng(83);
    for (let k = 0; k < 40; k++) P.leaf(ctx, 20 + rnd() * 140, 20 + rnd() * 120, 18, 6, rnd() * TAU, '#3e6a24');
    const cols = ['#ffffff', '#c86ad8', '#ffd23a', '#ff6a8a'];
    for (let k = 0; k < 26; k++) {
      const x = 22 + rnd() * 136, y = 22 + rnd() * 116, col = cols[k % 4];
      for (let p = 0; p < 5; p++) P.leaf(ctx, x + Math.cos(p * 1.26) * 5, y + Math.sin(p * 1.26) * 5, 10, 4.5, p * 1.26, col);
      P.circle(ctx, x, y, 2.6, '#e8a020');
    }
  });
  // Dappled shadow from leaves overhead.
  def('g_shade', 340, 300, (ctx) => {
    const rnd = P.rng(84);
    const nz = P.noise(340, 300, 40, 3, rnd), e = P.noise(340, 300, 80, 2, rnd);
    P.pixels(ctx, 340, 300, (x, y, i) => {
      const d = Math.hypot((x - 170) / 170, (y - 150) / 150);
      const a = P.clamp01((1 - d) * 4 + (e[i] - 0.5)) * P.clamp01((nz[i] - 0.38) * 5) * 0.3;
      return a > 0 ? [10, 20, 8, a * 255] : null;
    });
  });
  def('g_leafpile', 230, 190, (ctx) => {
    const rnd = P.rng(85);
    P.ellipse(ctx, 120, 100, 100, 78, 0, 'rgba(0,0,0,0.18)');
    const cols = ['#c8641e', '#a8401a', '#d89a2a', '#8a5a24', '#e0b040'];
    for (let k = 0; k < 220; k++) {
      const a = rnd() * TAU, d = Math.sqrt(rnd());
      P.leaf(ctx, 115 + Math.cos(a) * d * 95, 95 + Math.sin(a) * d * 75, 16 + rnd() * 10, 7, rnd() * TAU, cols[k % 5], 'rgba(60,30,10,0.4)');
    }
  });
  patch('g_fairyring', 240, 240, 86, [[0, 0x4a5e26], [1, 0x667e36]], { soft: 40, alpha: 0.7 }, (ctx, rnd) => {
    for (let k = 0; k < 15; k++) {
      const a = (k / 15) * TAU + rnd() * 0.2, x = 120 + Math.cos(a) * 88, y = 120 + Math.sin(a) * 88, r = 7 + rnd() * 5;
      P.circle(ctx, x + 2, y + 3, r, 'rgba(0,0,0,0.3)');
      P.circle(ctx, x, y, r, P.ball(ctx, x, y, r, 0xf4e6c8, 0xa8885a));
    }
  });
  patch('g_moss', 240, 180, 87, [[0, 0x34501c], [0.5, 0x4e6e28], [1, 0x6a8a34]], { soft: 30, grain: 24 }, (ctx, rnd) => {
    for (let k = 0; k < 60; k++) P.circle(ctx, 40 + rnd() * 160, 30 + rnd() * 120, 1.6, 'rgba(200,180,90,0.8)');
  });
  // Dried, cracked mud plates (desert).
  def('g_cracked', 270, 220, (ctx) => {
    const rnd = P.rng(88);
    const seeds = Array.from({ length: 16 }, () => [rnd() * 270, rnd() * 220]);
    const e = P.noise(270, 220, 64, 3, rnd);
    P.pixels(ctx, 270, 220, (x, y, i) => {
      const edge = (1 - Math.hypot((x - 135) / 135, (y - 110) / 110)) * 110 + (e[i] - 0.5) * 40;
      const a = P.clamp01(edge / 20);
      if (a <= 0) return null;
      let d1 = Infinity, d2 = Infinity;
      for (const [sx, sy] of seeds) {
        const d = Math.hypot(x - sx, y - sy);
        if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
      }
      const c = d2 - d1 < 3 ? P.rgb(0x6a2e14) : P.mix(P.rgb(0xe2aa78), P.rgb(0xc8845a), P.clamp01(d1 / 60));
      return [c[0], c[1], c[2], a * 230];
    });
  });
  // Wind-rippled dune patch.
  patch('g_dune', 290, 190, 89, [[0, 0xd08850], [1, 0xe4a870]], {
    soft: 40, alpha: 0.85,
    color: (x, y, i, v) => grain(P.mix(P.rgb(0xcc8248), P.rgb(0xeab27a), v), Math.sin((y + 10 * Math.sin(x / 30)) / 5) * 14)
  });
  small('g_drygrass', 130, 100, (ctx, rnd) => {
    const cols = ['#c8a858', '#a88a40', '#e0c878', '#8a6e34'];
    for (let k = 0; k < 60; k++) {
      const bx = 45 + rnd() * 40, by = 52 + rnd() * 16, a = rnd() * TAU, l = 22 + rnd() * 26;
      P.line(ctx, bx, by, bx + Math.cos(a) * l, by + Math.sin(a) * l * 0.8, 2, cols[k % 4]);
    }
  });
  // Snow patch (mountains).
  patch('g_snow', 300, 210, 90, [[0, 0xdfe8f2], [0.5, 0xf2f6fb], [1, 0xffffff]], { soft: 20, wobble: 50, grain: 6 }, (ctx, rnd) => {
    for (let k = 0; k < 30; k++) P.circle(ctx, 60 + rnd() * 180, 50 + rnd() * 110, 1.5, 'rgba(255,255,255,1)');
  });
  patch('g_scree', 240, 180, 91, [[0, 0x8a8680], [1, 0xa8a49c]], { soft: 30, alpha: 0.6 }, (ctx, rnd) => {
    for (let k = 0; k < 80; k++) {
      const a = rnd() * TAU, d = Math.sqrt(rnd()), x = 120 + Math.cos(a) * d * 95, y = 90 + Math.sin(a) * d * 68;
      const r = 4 + rnd() * 8;
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath();
      for (let j = 0; j < 5; j++) { const b = (j / 5) * TAU + rnd() * 0.5; ctx.lineTo(x + 2 + Math.cos(b) * r, y + 3 + Math.sin(b) * r); }
      ctx.fill();
      ctx.fillStyle = P.css([0xb4b0a8, 0x8e8a84, 0xcac6bc, 0x76726c][k % 4]);
      ctx.beginPath();
      for (let j = 0; j < 5; j++) { const b = (j / 5) * TAU + rnd() * 0.5; ctx.lineTo(x + Math.cos(b) * r, y + Math.sin(b) * r); }
      ctx.fill();
    }
  });

  for (const k of keys) if (jobs[k] && !scene.textures.exists(k)) jobs[k]();
};

// Ground themes for the outdoor floors (see src/world/ground.js). No tint: the pebble arrow keeps its colours.
Object.assign(SB.GROUND, {
  jungle: { path: 'path_mud', bend: 'bend_mud', arrowKey: 'g_arrow_stones',
            small: ['g_leaf_g', 'g_leaf_b', 'g_sprout', 'g_leaf_g'], big: ['g_monstera', 'g_mudpuddle', 'g_flowers', 'g_shade'] },
  forest: { path: 'path_stones', bend: 'bend_stone', arrowKey: 'g_arrow_stones',
            small: ['g_leaf_o', 'g_leaf_r', 'g_acorn', 'g_twig'], big: ['g_leafpile', 'g_fairyring', 'g_shade', 'g_moss'] },
  desert: { path: 'path_tracks', bend: 'bend_tracks', arrowKey: 'g_arrow_stones',
            small: ['g_redpebble', 'g_redpebble', 'g_twig', 'g_birdprints'], big: ['g_cracked', 'g_dune', 'g_drygrass', 'g_dune'] },
  gravel: { path: 'path_rock', bend: 'bend_slab', arrowKey: 'g_arrow_stones',
            small: ['g_greypebble', 'g_lichen'], big: ['g_snow', 'g_moss', 'g_scree', 'g_snow'] }
});

// Makes the outdoor textures a level uses (floor, route, landmarks, cover). Indoor levels need none.
SB.prepareLevelArt = function (scene, L) {
  const th = SB.GROUND[L.floor] || {};
  const keys = [L.floor, th.path, th.bend, th.arrowKey, ...(th.small || []), ...(th.big || []),
    ...(L.props || []).map((p) => 'prop_' + p.kind)];
  SB.makeOutdoorTextures(scene, keys.filter(Boolean));
};