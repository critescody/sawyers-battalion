// Canvas painting helpers for the more lifelike outdoor art (src/art/outdoor.js):
// tileable noise, colour ramps, per-pixel fills, wobbly blobs, leaves and shaded balls.
SB.Paint = {
  rng(seed) {
    let s = seed;
    return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  },
  rgb(c) { return [(c >> 16) & 255, (c >> 8) & 255, c & 255]; },
  css(c, a = 1) { const [r, g, b] = SB.Paint.rgb(c); return `rgba(${r},${g},${b},${a})`; },
  mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; },
  clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; },

  // Colour at t (0..1) along a ramp of [t, 0xrrggbb] stops.
  ramp(stops, t) {
    if (t <= stops[0][0]) return SB.Paint.rgb(stops[0][1]);
    for (let i = 1; i < stops.length; i++) {
      if (t <= stops[i][0]) {
        const [t0, c0] = stops[i - 1], [t1, c1] = stops[i];
        return SB.Paint.mix(SB.Paint.rgb(c0), SB.Paint.rgb(c1), (t - t0) / (t1 - t0));
      }
    }
    return SB.Paint.rgb(stops[stops.length - 1][1]);
  },

  // Fractal value noise that wraps at the edges (so tiles repeat seamlessly), stretched to 0..1.
  noise(w, h, cell, octaves, rnd) {
    const out = new Float32Array(w * h);
    let amp = 1;
    for (let o = 0; o < octaves; o++, amp *= 0.5, cell /= 2) {
      const gx = Math.max(1, Math.round(w / cell)), gy = Math.max(1, Math.round(h / cell));
      const lat = new Float32Array(gx * gy);
      for (let i = 0; i < lat.length; i++) lat[i] = rnd();
      for (let y = 0; y < h; y++) {
        const fy = (y / h) * gy, iy = Math.floor(fy), ty = fy - iy, sy = ty * ty * (3 - 2 * ty);
        const r0 = (iy % gy) * gx, r1 = ((iy + 1) % gy) * gx;
        for (let x = 0; x < w; x++) {
          const fx = (x / w) * gx, ix = Math.floor(fx), tx = fx - ix, sx = tx * tx * (3 - 2 * tx);
          const c0 = ix % gx, c1 = (ix + 1) % gx;
          const top = lat[r0 + c0] + (lat[r0 + c1] - lat[r0 + c0]) * sx;
          const bot = lat[r1 + c0] + (lat[r1 + c1] - lat[r1 + c0]) * sx;
          out[y * w + x] += (top + (bot - top) * sy) * amp;
        }
      }
    }
    let lo = Infinity, hi = -Infinity;
    for (const v of out) { if (v < lo) lo = v; if (v > hi) hi = v; }
    for (let i = 0; i < out.length; i++) out[i] = (out[i] - lo) / (hi - lo || 1);
    return out;
  },

  // A canvas texture drawn by draw(ctx, w, h).
  canvas(scene, key, w, h, draw) {
    if (scene.textures.exists(key)) scene.textures.remove(key);
    const t = scene.textures.createCanvas(key, w, h);
    draw(t.getContext(), w, h);
    t.refresh();
  },

  // Sets every pixel from fn(x, y, i) -> [r, g, b, a?] (or null to leave it clear). Call first.
  pixels(ctx, w, h, fn) {
    const img = ctx.createImageData(w, h), d = img.data;
    for (let y = 0, i = 0; y < h; y++) {
      for (let x = 0; x < w; x++, i++) {
        const c = fn(x, y, i);
        if (!c) continue;
        d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2];
        d[i * 4 + 3] = c.length > 3 ? c[3] : 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  },

  // Calls fn at (x, y) and at the wrapped copies that show inside a w x h tile (h = 0: wrap x only).
  wrap(w, h, x, y, r, fn) {
    for (const dx of [-w, 0, w]) {
      for (const dy of h ? [-h, 0, h] : [0]) {
        const px = x + dx, py = y + dy;
        if (px > -r && px < w + r && (!h || (py > -r && py < h + r))) fn(px, py);
      }
    }
  },

  // A wobbly round outline (points relative to its centre), and tracing it as a path.
  blobShape(rx, ry, rnd, rough = 0.25, n = 10) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, k = 1 - rough / 2 + rnd() * rough;
      pts.push([Math.cos(a) * rx * k, Math.sin(a) * ry * k]);
    }
    return pts;
  },
  trace(ctx, pts, cx, cy, s = 1) {
    const n = pts.length;
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const p = pts[i % n], q = pts[(i + 1) % n];
      const mx = cx + ((p[0] + q[0]) / 2) * s, my = cy + ((p[1] + q[1]) / 2) * s;
      if (i === 0) ctx.moveTo(mx, my);
      else ctx.quadraticCurveTo(cx + p[0] * s, cy + p[1] * s, mx, my);
    }
    ctx.closePath();
  },

  // Radial gradient lit from the top left: looks like a rounded lump.
  ball(ctx, cx, cy, r, light, dark) {
    const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.05, cx, cy, r * 1.05);
    g.addColorStop(0, SB.Paint.css(light));
    g.addColorStop(1, SB.Paint.css(dark));
    return g;
  },

  // Rounded-rectangle path (ctx.roundRect is missing on older tablet browsers).
  rrect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  },

  circle(ctx, x, y, r, style) {
    ctx.fillStyle = style;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  },
  ellipse(ctx, x, y, rx, ry, rot, style) {
    ctx.fillStyle = style;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill();
  },
  line(ctx, x1, y1, x2, y2, width, style) {
    ctx.strokeStyle = style; ctx.lineWidth = width;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  },

  // A pointed leaf centred on (x, y), pointing along ang. fill may be a style or fn(ctx, len, wid).
  leaf(ctx, x, y, len, wid, ang, fill, rib) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(ang);
    ctx.fillStyle = typeof fill === 'function' ? fill(ctx, len, wid) : fill;
    ctx.beginPath();
    ctx.moveTo(-len / 2, 0);
    ctx.quadraticCurveTo(0, -wid, len / 2, 0);
    ctx.quadraticCurveTo(0, wid, -len / 2, 0);
    ctx.fill();
    if (rib) {
      ctx.strokeStyle = rib; ctx.lineWidth = Math.max(1, wid * 0.12);
      ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.lineTo(len * 0.4, 0); ctx.stroke();
    }
    ctx.restore();
  },

  // A soft-edged patch: colour from a noise ramp, fading out toward a wobbly oval edge.
  patch(ctx, w, h, rnd, stops, opt = {}) {
    const P = SB.Paint;
    const n = P.noise(w, h, opt.cell || 48, 4, rnd), e = P.noise(w, h, 64, 3, rnd);
    const soft = opt.soft || 24, wob = opt.wobble || 30, maxA = opt.alpha || 1, grain = opt.grain || 10;
    const half = Math.min(w, h) / 2;
    P.pixels(ctx, w, h, (x, y, i) => {
      const nx = (x - w / 2) / (w / 2), ny = (y - h / 2) / (h / 2);
      const edge = (1 - Math.hypot(nx, ny)) * half + (e[i] - 1) * wob;   // wobble only inward, never past the edge
      const a = P.clamp01(edge / soft) * maxA;
      if (a <= 0) return null;
      const c = opt.color ? opt.color(x, y, i, n[i]) : P.ramp(stops, n[i]);
      const k = (rnd() - 0.5) * grain;
      return [c[0] + k, c[1] + k, c[2] + k, a * 255];
    });
  }
};
