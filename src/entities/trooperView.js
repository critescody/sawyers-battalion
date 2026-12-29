// The SWAT trooper on screen (art in src/art/trooper.js). Same interface as SB.SoldierView:
//   c (container at the feet) > shadow + body (container) > sprite
// Shows the nearest of 8 facings, walks with the step timed to the ground covered (so feet don't
// slide), kicks back on recoil() and tips over stiffly like a toy (knockDown is shared with SoldierView).
// opts: { weapon, head: 'swat' | 'pot' | 'bare', rank: 0-3, R: sheet resolution }
SB.TrooperView = class {
  constructor(scene, x, y, colour, opts) {
    const T = SB.TROOPER;
    opts = opts || {};
    this.R = opts.R || 1.6;
    this.weapon = opts.weapon || 'rifle';
    this.rows = opts.rows || null;
    this.still = !!opts.still;
    this.scene = scene;
    this.aim = 0;
    this.dir = 0;
    this.down = false;
    this.phase = 0;
    this.moving = false;
    this.recoilUntil = 0;
    this.lastX = x;
    this.lastY = y;
    this.key = SB.Trooper.ensure(scene, { colour, weapon: this.weapon, head: opts.head || 'swat', rank: opts.rank || 0, R: this.R, rows: this.rows || undefined, still: this.still });

    this.shadow = scene.add.image(2, 2, 'shadow_soldier').setScale(1.1, 1.2);
    this.sprite = scene.add.sprite(0, 0, this.key, '0_0').setOrigin(T.footX / T.cellW, T.footY / T.cellH).setScale(1 / this.R);
    this.parts = [this.sprite];
    this.body = scene.add.container(0, 0, [this.sprite]);
    this.c = scene.add.container(x, y, [this.shadow, this.body]);
    this.sync(x, y);
  }

  sync(x, y, dt) {
    if (this.down) return;
    this.c.setPosition(x, y);
    this.c.setDepth(SB.DEPTH.unit + y / 1000);
    if (dt) {
      const speed = (Phaser.Math.Distance.Between(x, y, this.lastX, this.lastY) / dt) * 1000;
      this.step(dt, speed);
    }
    this.lastX = x;
    this.lastY = y;
  }

  // Walking: the cycle advances with the distance covered (the bob is drawn into the frames).
  step(dt, speed) {
    this.moving = speed > 25;
    if (this.moving) this.phase = (this.phase + (dt / 1000) * Math.min(speed / SB.TROOPER.cycle, SB.TROOPER.maxCadence)) % 1;
    this.frame();
  }

  setAim(a) {
    this.aim = a;
    const n = SB.TROOPER.dirs;
    this.dir = ((Math.round(a / ((Math.PI * 2) / n)) % n) + n) % n;
    // A sheet with only some facings: use the closest one it has.
    if (this.rows && !this.rows.includes(this.dir)) {
      const gap = (r) => Math.min((r - this.dir + n) % n, (this.dir - r + n) % n);
      this.dir = this.rows.reduce((b, r) => (gap(r) < gap(b) ? r : b));
    }
    this.frame();
  }

  frame() {
    const T = SB.TROOPER;
    const col = this.still ? 0 : this.scene.time.now < this.recoilUntil ? T.cols - 1
      : this.moving ? 1 + (Math.floor(this.phase * T.walk) % T.walk) : 0;
    const name = this.dir + '_' + col;
    if (this.sprite.frame.name !== name) this.sprite.setFrame(name);
  }

  // Rifle kick: recoil frame plus a little shove backwards.
  recoil() {
    this.recoilUntil = this.scene.time.now + 90;
    this.frame();
    this.scene.time.delayedCall(95, () => { if (!this.down && this.sprite.active) this.frame(); });
    this.scene.tweens.killTweensOf(this.sprite);
    this.sprite.setPosition(0, 0);
    this.scene.tweens.add({ targets: this.sprite, x: -Math.cos(this.aim) * 3, y: -Math.sin(this.aim) * 2, duration: 45, yoyo: true });
  }

  // Rifle tip: `x,y` where it is drawn, `gx,gy` the matching point on the ground.
  muzzle() {
    const T = SB.TROOPER, [u, s, z] = T.muzzle[this.weapon] || T.muzzle.rifle;
    const a = this.aim, gx = u * Math.cos(a) - s * Math.sin(a), gy = u * Math.sin(a) + s * Math.cos(a);
    return { x: this.c.x + gx, y: this.c.y + gy * Math.sin(T.pitch) - z * Math.cos(T.pitch), gx: this.c.x + gx, gy: this.c.y + gy };
  }
};
for (const m of ['knockDown', 'setTint', 'clearTint', 'destroy']) SB.TrooperView.prototype[m] = SB.SoldierView.prototype[m];

// The player's trooper, with his rank on the helmet.
SB.playerView = function (scene, x, y, colour, opts) {
  opts = opts || {};
  const rank = Math.max(0, SB.RANKS.findIndex((r) => r.hat === opts.hat));
  return new SB.TrooperView(scene, x, y, colour, { weapon: opts.weapon, head: 'swat', rank, R: opts.R || 1.6, rows: opts.rows, still: opts.still });
};
// Tan enemies: old-style pot helmet, or bare-headed for the runner. Smaller sheets: only seen in play.
SB.enemyView = function (scene, x, y, def) {
  return new SB.TrooperView(scene, x, y, def.colour, { weapon: def.weapon || 'rifle', head: def.bare ? 'bare' : 'pot', R: 1.15 });
};
