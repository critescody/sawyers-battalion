// A tan enemy ship in the bathtub, driven by its SB.ENEMIES entry (behaviour + sea picture).
// Same interface as SB.Enemy for PlayScene: sprite, alive, hidden, update, sync, hit; sea: true.
// Its physics circle covers the whole hull; shots and bumps are checked against the real
// long shape with contains() (a capsule along the hull).
// circle:  sails round the player side-on -> aim ("!", turrets swing round) -> guns fire -> ...
//          the carrier also launches planes; the battleship (boss) also lobs big shells.
// sub:     under (hidden, a dark shape and bubbles) -> surfaces near you ("!") -> torpedo ->
//          stays up a while (now it can be hit) -> dives -> under ...
SB.EnemyShip = class {
  constructor(scene, type, hard) {
    const d = SB.Enemy.toughen(SB.ENEMIES[type], hard || 0);
    const S = SB.SHIPS[d.sea];
    this.scene = scene;
    this.def = d;
    this.S = S;
    this.hp = this.maxHp = d.hp;
    this.alive = true;
    this.sea = true;
    this.hidden = false;
    this.half = S.w / 2 - S.h / 2;    // capsule: a line this long each way from the middle, radius h/2

    const [x, y] = this.spawnPoint();
    const s = scene.physics.add.image(x, y, 'base_tan').setVisible(false);
    scene.shipGroup.add(s);
    const r = S.w / 2;
    s.body.setCircle(r, s.width / 2 - r, s.height / 2 - r);
    s.ctrl = this;
    this.sprite = s;
    const p = scene.player.sprite;
    this.heading = Math.atan2(p.y - y, p.x - x) + (Math.random() < 0.5 ? -1 : 1) * 1.2;

    this.shadow = scene.add.image(6, 9, 'ship_' + d.sea + '_sh').setAlpha(0.2);
    this.hull = scene.add.image(0, 0, 'ship_' + d.sea);
    this.turrets = [];
    if (S.turret) {
      const T = SB.TURRETS[S.turret];
      for (const [u, side] of S.guns) {
        const t = scene.add.image(0, 0, 'turret_' + S.turret + '_tan').setOrigin(T.px / T.w, 0.5);
        t.u = u; t.side = side;
        this.turrets.push(t);
      }
    }
    this.c = scene.add.container(x, y, [this.shadow, this.hull, ...this.turrets]);
    this.alert = scene.add.image(x, y, 'alert').setDepth(SB.DEPTH.fx).setVisible(false);

    const now = scene.time.now;
    this.state = 'sail';
    this.nextAim = now + (d.firstShotDelay || 0) + SB.rand(0, 900);
    this.orbitA = Math.atan2(y - p.y, x - p.x);
    this.orbitDir = Math.random() < 0.5 ? -1 : 1;
    this.orbitR = (d.orbit || 0) * SB.rand(0.8, 1.25);
    this.volleys = 0;
    this.nextWake = 0;
    this.planes = [];
    this.launched = 0;
    if (d.planes) this.nextLaunch = now + d.launchFirst;
    if (d.behaviour === 'sub') this.dive(now, SB.rand(600, 1600), true);
    if (d.boss) scene.hud.setBoss(1);
    this.sync(0);
  }

  // Just off screen, on open water inside the tub.
  spawnPoint() {
    const scene = this.scene, view = scene.cameras.main.worldView;
    const R = Math.hypot(view.width, view.height) / 2 + this.S.w / 2;
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * Math.PI * 2, k = i < 16 ? 1 : 0.7;
      const x = view.centerX + Math.cos(a) * R * k, y = view.centerY + Math.sin(a) * R * k;
      if (this.openAt(x, y, this.S.w / 2)) return [x, y];
    }
    const b = scene.physics.world.bounds;
    return [Phaser.Math.Clamp(view.centerX + R, 300, b.width - 300), Phaser.Math.Clamp(view.centerY, 300, b.height - 300)];
  }

  // Open water at (x, y): inside the tub with room `pad` to the edge, and clear of floating cover.
  openAt(x, y, pad) {
    const L = this.scene.level;
    if (x < pad || y < pad || x > L.width - pad || y > L.height - pad) return false;
    return SB.openSpot(this.scene, x, y, this.S.h / 2 + 10);
  }

  // Turn toward a point; look ahead along the bow and swing away from cover and the tub's edge.
  steerTo(tx, ty, rate, dt) {
    const s = this.sprite, look = this.S.w / 2 + 90;
    let want = Math.atan2(ty - s.y, tx - s.x);
    const clear = (a) => this.openAt(s.x + Math.cos(a) * look, s.y + Math.sin(a) * look, 90);
    if (!clear(this.heading)) {
      for (const off of [0.6, -0.6, 1.2, -1.2, 1.9, -1.9, Math.PI]) {
        const a = this.heading + off * this.orbitDir;
        if (clear(a)) { want = a; rate *= 2; break; }
      }
    }
    this.heading = Phaser.Math.Angle.RotateTo(this.heading, want, rate * dt);
  }

  update(time, player) {
    if (!this.alive) return;
    const d = this.def, s = this.sprite, p = player.sprite;
    const dt = Math.min(0.05, this.scene.game.loop.delta / 1000);
    const dist = Phaser.Math.Distance.Between(s.x, s.y, p.x, p.y);
    let speed = d.speed;

    if (d.behaviour === 'sub') speed = this.updateSub(time, player, dist, dt);
    else {
      // Sail round the player; hurry back if far behind.
      this.orbitA += this.orbitDir * dt * (d.speed / this.orbitR) * 0.5;
      const ox = p.x + Math.cos(this.orbitA) * this.orbitR, oy = p.y + Math.sin(this.orbitA) * this.orbitR;
      if (dist > 1000) speed *= 1.7;
      this.steerTo(ox, oy, d.turnRate, dt);
      if (this.state === 'sail') {
        if (time >= this.nextAim && dist < d.range && !player.dead && !this.scene.over) {
          this.state = 'aim';
          this.stateEnd = time + d.aimTime;
          this.showAlert();
        }
      } else if (this.state === 'aim' && time >= this.stateEnd) this.fire(time, player);
      if (d.planes) this.launchPlanes(time, player);
    }
    this.scene.physics.velocityFromRotation(this.heading, speed, s.body.velocity);
    if (!this.hidden) { this.pushAway(player); this.keepApart(); }
  }

  // Ships on the surface don't sail through each other: each moves itself out of the way,
  // the smaller one more.
  keepApart() {
    const s = this.sprite;
    for (const o of this.scene.enemies) {
      if (o === this || !o.sea || !o.alive || o.hidden) continue;
      const [ox, oy] = o.closest(s.x, s.y), [mx, my] = this.closest(ox, oy);
      const dx = mx - ox, dy = my - oy, dd = Math.hypot(dx, dy), need = (this.S.h + o.S.h) / 2 + 12;
      if (dd >= need || dd < 0.01) continue;
      const push = (need - dd) * o.S.w / (o.S.w + this.S.w);
      s.x += (dx / dd) * push;
      s.y += (dy / dd) * push;
    }
  }

  // A ship is solid: the player's boat is nudged out of the hull.
  pushAway(player) {
    if (player.dead) return;
    const p = player.sprite, rr = this.S.h / 2 + (player.def.bodyRadius || 30);
    const [cx, cy] = this.closest(p.x, p.y);
    const dx = p.x - cx, dy = p.y - cy, dd = Math.hypot(dx, dy);
    if (dd >= rr || dd < 0.01) return;
    p.x += (dx / dd) * (rr - dd);
    p.y += (dy / dd) * (rr - dd);
  }

  // Nearest point on the hull's middle line to (x, y).
  closest(x, y) {
    const s = this.sprite, ux = Math.cos(this.heading), uy = Math.sin(this.heading);
    const t = Phaser.Math.Clamp((x - s.x) * ux + (y - s.y) * uy, -this.half, this.half);
    return [s.x + ux * t, s.y + uy * t];
  }

  contains(x, y, pad) {
    const [cx, cy] = this.closest(x, y);
    return Math.hypot(x - cx, y - cy) < this.S.h / 2 + (pad || 0);
  }

  updateSub(time, player, dist, dt) {
    const d = this.def, s = this.sprite, p = player.sprite;
    if (this.state === 'under') {
      // Creep toward a spot to come up beside the player.
      const tx = p.x + Math.cos(this.ambushA) * 420, ty = p.y + Math.sin(this.ambushA) * 420;
      this.steerTo(tx, ty, d.turnRate, dt);
      if (time >= this.nextWake && this.scene.wake) {          // periscope bubbles
        this.nextWake = time + 160;
        const nose = this.S.w / 2 - 70;
        this.scene.wake.puff(s.x + Math.cos(this.heading) * nose, s.y + Math.sin(this.heading) * nose, 0.6);
      }
      if (time >= this.stateEnd && !player.dead && !this.scene.over && Phaser.Math.Distance.Between(s.x, s.y, tx, ty) < 260) this.surface(time);
      return Phaser.Math.Distance.Between(s.x, s.y, tx, ty) > 900 ? d.speed * 1.8 : d.speed;
    }
    if (this.state === 'rise') {
      this.steerTo(p.x, p.y, d.turnRate * 1.6, dt);                    // swing the bow round to aim
      if (time >= this.stateEnd) { this.torpedo(player); this.state = 'up'; this.stateEnd = time + d.upTime; }
      return 25;
    }
    if (this.state === 'up') {
      if (time >= this.stateEnd) this.dive(time, SB.rand(d.underMin, d.underMax));
      return 40;
    }
    return d.speed * 0.5;   // diving
  }

  surface(time) {
    this.state = 'rise';
    this.stateEnd = time + this.def.aimTime;
    this.hidden = false;
    this.scene.tweens.killTweensOf([this.hull, this.shadow]);
    this.scene.tweens.add({ targets: this.hull, alpha: 1, duration: 450 });
    this.scene.tweens.add({ targets: this.shadow, alpha: 0.2, duration: 450 });
    this.scene.fx.burst(this.sprite.x, this.sprite.y, 14);
    this.showAlert();
  }

  dive(time, wait, instant) {
    this.state = 'dive';
    this.hideAlert();
    const go = () => {
      if (!this.alive) return;
      this.state = 'under';
      this.stateEnd = this.scene.time.now + wait;
      this.hidden = true;     // still moves, but shots pass over it
      this.ambushA = Math.random() * Math.PI * 2;
    };
    this.scene.tweens.killTweensOf([this.hull, this.shadow]);
    if (instant) { this.hull.setAlpha(0); this.shadow.setAlpha(0.22); go(); return; }
    this.scene.tweens.add({ targets: this.hull, alpha: 0, duration: 600 });
    this.scene.tweens.add({ targets: this.shadow, alpha: 0.22, duration: 600, onComplete: go });
  }

  torpedo(player) {
    this.hideAlert();
    if (!this.alive || this.scene.over || player.dead) return;
    const s = this.sprite, p = player.sprite, h = this.heading, nose = this.S.w / 2;
    const gx = s.x + Math.cos(h) * nose, gy = s.y + Math.sin(h) * nose;
    const ang = Math.atan2(p.y - gy, p.x - gx);
    this.scene.torpedoes.fire(gx, gy, ang, this.def.torpedoSpeed, this.def.range, 1);
    SB.Sound.play('erocket');
  }

  // World spot of a gun.
  gunAt(u, side) {
    const s = this.sprite, h = this.heading;
    return [s.x + Math.cos(h) * u - Math.sin(h) * side, s.y + Math.sin(h) * u + Math.cos(h) * side];
  }

  fire(time, player) {
    const d = this.def, p = player.sprite;
    this.hideAlert();
    this.state = 'sail';
    this.nextAim = time + SB.rand(d.cooldownMin, d.cooldownMax);
    if (this.scene.over || player.dead) return;
    this.volleys++;
    if (d.lob && this.volleys % 3 === 0) { this.lob(player, d.lob); return; }
    if (d.burst) {
      // Bow gun: a short burst.
      for (let i = 0; i < d.burst; i++) {
        this.scene.time.delayedCall(i * d.burstGap, () => {
          if (!this.alive || this.scene.over) return;
          const [gx, gy] = this.gunAt(this.S.guns[0][0] + 22, 0);
          this.shot(gx, gy, Math.atan2(p.y - gy, p.x - gx) + SB.rand(-0.05, 0.05));
        });
      }
      return;
    }
    // Each turret fires (a fan for the boss).
    this.turrets.forEach((t, i) => {
      const [tx, ty] = this.gunAt(t.u, t.side);
      const base = Math.atan2(p.y - ty, p.x - tx);
      const T = SB.TURRETS[this.S.turret];
      const gx = tx + Math.cos(base) * (T.w - T.px), gy = ty + Math.sin(base) * (T.w - T.px);
      for (let k = 0; k < d.spread; k++) this.shot(gx, gy, base + (k - (d.spread - 1) / 2) * 0.22, i > 0 || k > 0);
    });
  }

  shot(gx, gy, ang, quiet) {
    const d = this.def;
    this.scene.enemyBullets.fire(gx, gy, ang, d.bulletSpeed, d.range, 1);
    this.scene.fx.muzzleFlash(gx, gy, ang);
    if (!quiet) SB.Sound.play('eshot');
  }

  // Big shells: red circles appear round the player, the shells arc over and splash down on them.
  lob(player, n) {
    const scene = this.scene, p = player.sprite, s = this.sprite;
    SB.Sound.play('alert');
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, r = i === 0 ? 0 : SB.rand(130, 260);
      const x = p.x + Math.cos(a) * r + (i === 0 ? p.body.velocity.x * 0.6 : 0);
      const y = p.y + Math.sin(a) * r + (i === 0 ? p.body.velocity.y * 0.6 : 0);
      const mark = scene.add.image(x, y, 'shell_mark').setDepth(SB.DEPTH.decor + 0.5).setScale(0.3).setAlpha(0.9);
      scene.tweens.add({ targets: mark, scale: 1, duration: 300, ease: 'Back.easeOut' });
      scene.tweens.add({ targets: mark, alpha: 0.45, duration: 200, yoyo: true, repeat: -1, delay: 300 });
      const shell = scene.add.image(s.x, s.y, 'bigshell').setDepth(SB.DEPTH.fx);
      const fly = 1500 + i * 120;
      scene.tweens.addCounter({
        from: 0, to: 1, duration: fly, delay: i * 120,
        onUpdate: (tw) => {
          const k = tw.getValue();
          shell.setPosition(s.x + (x - s.x) * k, s.y + (y - s.y) * k - Math.sin(k * Math.PI) * 260).setScale(1 + Math.sin(k * Math.PI) * 0.9);
        },
        onComplete: () => {
          shell.destroy();
          scene.tweens.killTweensOf(mark);
          mark.destroy();
          if (!scene.over) scene.enemyBlast(x, y, 70);
        }
      });
    }
  }

  // Carrier: sends planes up off its deck, a few at a time.
  launchPlanes(time, player) {
    const d = this.def;
    this.planes = this.planes.filter((pl) => pl.alive);
    if (time < this.nextLaunch || this.launched >= d.maxPlanes || this.planes.length >= d.planesAtOnce || this.scene.over || player.dead) return;
    this.nextLaunch = time + d.launchEvery;
    const h = this.heading, [x, y] = this.gunAt(this.S.w / 2 - 60, 12);
    const type = d.planes[this.launched % d.planes.length];
    const plane = new SB.EnemyPlane(this.scene, type, 0, { x, y, heading: h });
    this.launched++;
    this.planes.push(plane);
    this.scene.addEnemy(plane);
    this.scene.fx.banner('PLANE!', '#ffd400');
  }

  showAlert() {
    SB.Sound.play('alert');
    this.alert.setVisible(true).setScale(0.6);
    this.scene.tweens.add({ targets: this.alert, scale: 1.1, duration: 220, yoyo: true, repeat: -1 });
  }

  hideAlert() {
    this.scene.tweens.killTweensOf(this.alert);
    this.alert.setVisible(false);
  }

  // Called after physics each frame.
  sync() {
    if (!this.alive) return;
    const s = this.sprite, h = this.heading, now = this.scene.time.now, p = this.scene.player.sprite;
    this.c.setPosition(s.x, s.y).setDepth(SB.DEPTH.unit - 1 + s.y / 10000);
    this.hull.setRotation(h);
    this.hull.y = Math.sin(now / 420 + this.orbitR) * 1.5;
    this.shadow.setRotation(h);
    for (const t of this.turrets) {
      t.setPosition(Math.cos(h) * t.u - Math.sin(h) * t.side, this.hull.y + Math.sin(h) * t.u + Math.cos(h) * t.side);
      const want = Math.atan2(p.y - (s.y + t.y), p.x - (s.x + t.x));
      t.rotation = Phaser.Math.Angle.RotateTo(t.rotation, want, 0.05);
      t.setAlpha(this.hull.alpha);
    }
    this.alert.setPosition(s.x, s.y - this.S.h / 2 - 50);
    // Foam behind the stern.
    if (!this.hidden && now >= this.nextWake && this.scene.wake && s.body.speed > 50) {
      this.nextWake = now + (this.S.w > 300 ? 90 : 120);
      const back = this.S.w / 2 - 10;
      this.scene.wake.puff(s.x - Math.cos(h) * back, s.y - Math.sin(h) * back, this.S.h / 60);
    }
  }

  hit(damage) {
    if (!this.alive || this.hidden) return;
    this.hp -= damage;
    this.hull.setTintFill(0xffffff);
    this.scene.time.delayedCall(50, () => { if (this.alive) this.hull.clearTint(); });
    if (this.def.boss) this.scene.hud.setBoss(Math.max(0, this.hp / this.maxHp));
    if (this.hp <= 0) this.sink();
  }

  // Bursts, tips over and slides under in a ring of bubbles.
  sink() {
    this.alive = false;
    const scene = this.scene, fx = scene.fx, s = this.sprite, d = this.def;
    this.hideAlert();
    this.alert.destroy();
    if (d.boss) scene.hud.setBoss(null);
    SB.Sound.play('hit');
    s.body.setVelocity(0, 0);
    s.disableBody(false, false);
    this.hull.clearTint().setTint(0x8a8a8a);
    for (const t of this.turrets) t.setTint(0x8a8a8a);
    const big = this.S.w > 300;
    fx.explosion(s.x, s.y, big ? 200 : 110);
    if (big) scene.time.delayedCall(350, () => fx.explosion(s.x + Math.cos(this.heading) * 120, s.y + Math.sin(this.heading) * 120, 140));
    const sinkMs = big ? 1800 : 1100;
    scene.tweens.add({ targets: this.c, scaleY: 0.4, alpha: 0, angle: this.orbitDir * 12, delay: 250, duration: sinkMs, ease: 'Quad.easeIn',
      onComplete: () => { this.c.destroy(); s.destroy(); } });
    if (scene.wake) for (let i = 0; i < 8; i++) scene.wake.puff(s.x + SB.rand(-1, 1) * this.half, s.y + SB.rand(-1, 1) * this.S.h / 2, 1.4);
    scene.onEnemyDown(this);
  }
};

// Pooled foam bubbles on the water behind boats, fading out. One update for all of them.
SB.Wake = class {
  constructor(scene, n) {
    this.scene = scene;
    this.list = [];
    this.i = 0;
    for (let k = 0; k < (n || 80); k++) this.list.push(scene.add.image(0, 0, 'g_bubble').setDepth(SB.DEPTH.decor + 0.2).setVisible(false));
  }

  puff(x, y, size) {
    const b = this.list[this.i];
    this.i = (this.i + 1) % this.list.length;
    b.setPosition(x + SB.rand(-6, 6), y + SB.rand(-6, 6)).setVisible(true);
    b.born = this.scene.time.now;
    b.size = size * SB.rand(0.8, 1.3);
  }

  update(time) {
    for (const b of this.list) {
      if (!b.visible) continue;
      const k = (time - b.born) / 1100;
      if (k >= 1) { b.setVisible(false); continue; }
      b.setScale(b.size * (0.8 + k * 1.4)).setAlpha(0.85 * (1 - k));
    }
  }
};
