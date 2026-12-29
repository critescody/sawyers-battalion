// A tan enemy aircraft in a plane level, driven by its SB.ENEMIES entry (behaviour + air picture).
// Same interface as SB.Enemy for PlayScene: sprite, alive, update, sync, hit; air: true.
// Its physics body is the ground point under it (where its shadow is), like the player's plane,
// so shots meet at the same height.
// dogfight: circles the player -> aim ("!", turns its nose on you) -> short burst -> breaks away.
// jet:      rest (away) -> warn (red arrow at the screen edge where it will come in) -> pass
//           (streaks across through your spot, one burst) -> rest ...
// bomber:   lumbers round you; gunners fire after a "!" (the boss: fans of shots and rings).
SB.EnemyPlane = class {
  // from (optional): { x, y, heading } to take off from a carrier's deck instead of flying in.
  constructor(scene, type, hard, from) {
    const d = SB.Enemy.toughen(SB.ENEMIES[type], hard || 0);
    const A = SB.AIRCRAFT[d.air];
    this.scene = scene;
    this.def = d;
    this.A = A;
    this.hp = this.maxHp = d.hp;
    this.alive = true;
    this.air = true;
    this.hidden = false;
    // Over the bath, where the player is on the water, planes fly lower so shots line up better.
    this.height = SB.PlayScene.airHeight(scene) + (d.boss ? 30 : 0);

    const [x, y] = from ? [from.x, from.y] : this.spawnPoint();
    const s = scene.physics.add.image(x, y, 'base_tan').setVisible(false);
    scene.airGroup.add(s);
    const r = d.bodyRadius;
    s.body.setCircle(r, s.width / 2 - r, s.height / 2 - r);
    s.ctrl = this;
    this.sprite = s;
    const p = scene.player.sprite;
    this.heading = from ? from.heading : Math.atan2(p.y - y, p.x - x);
    this.bank = 0;

    this.shadow = scene.add.image(0, 0, 'air_' + d.air + '_sh').setAlpha(0.28);
    this.body = scene.add.image(0, -this.height, 'air_' + d.air);
    const parts = [this.shadow, this.body];
    if (A.prop) { this.prop = scene.add.image(0, 0, 'propeller'); parts.push(this.prop); }
    this.c = scene.add.container(x, y, parts).setDepth(SB.DEPTH.fx - 1.5);
    this.alert = scene.add.image(x, y, 'alert').setDepth(SB.DEPTH.fx).setVisible(false);

    const now = scene.time.now;
    this.state = 'fly';
    this.nextAim = now + (d.firstShotDelay || 0) + SB.rand(0, 900);
    this.orbitA = Math.atan2(y - p.y, x - p.x);
    this.orbitDir = Math.random() < 0.5 ? -1 : 1;
    this.orbitR = (d.orbit || 0) * SB.rand(0.75, 1.3);   // each circles at its own distance, so they spread out
    this.volleys = 0;
    if (d.behaviour === 'jet') {
      this.warn = scene.add.image(0, 0, 'arrow').setScrollFactor(0).setDepth(SB.DEPTH.hud - 1).setTint(0xff3b30).setVisible(false);
      this.rest(now, SB.rand(200, 1400));
    }
    if (d.boss) scene.hud.setBoss(1);
    if (from) {
      // Climbs off the deck.
      const top = this.height;
      this.height = 4;
      scene.tweens.add({ targets: this, height: top, duration: 900, ease: 'Quad.easeOut' });
    }
    this.sync(0);
  }

  // Just off screen on a side with room, inside the floor.
  spawnPoint() {
    const scene = this.scene, view = scene.cameras.main.worldView, b = scene.physics.world.bounds;
    const R = Math.hypot(view.width, view.height) / 2 + 120;
    let best = null;
    for (let i = 0; i < 10 && !best; i++) {
      const a = Math.random() * Math.PI * 2;
      const x = view.centerX + Math.cos(a) * R, y = view.centerY + Math.sin(a) * R;
      if (x > 100 && x < b.width - 100 && y > 100 + this.height && y < b.height - 100) best = [x, y];
    }
    return best || [Phaser.Math.Clamp(view.centerX + R, 100, b.width - 100), Phaser.Math.Clamp(view.centerY, 200, b.height - 100)];
  }

  // Turn toward a point at `rate` rad/s; near an edge of the floor, turn back toward the middle.
  steerTo(tx, ty, rate, dt) {
    const s = this.sprite, b = this.scene.physics.world.bounds, m = 140;
    let want = Math.atan2(ty - s.y, tx - s.x);
    if (s.x < m || s.x > b.width - m || s.y < m + this.height || s.y > b.height - m) want = Math.atan2(b.centerY - s.y, b.centerX - s.x);
    const before = this.heading;
    this.heading = Phaser.Math.Angle.RotateTo(this.heading, want, rate * dt);
    const turning = Phaser.Math.Angle.Wrap(this.heading - before) / (rate * dt || 1);
    this.bank += (turning - this.bank) * 0.12;
  }

  update(time, player) {
    if (!this.alive) return;
    const d = this.def, s = this.sprite, p = player.sprite;
    const dt = Math.min(0.05, this.scene.game.loop.delta / 1000);
    const dist = Phaser.Math.Distance.Between(s.x, s.y, p.x, p.y);
    if (d.behaviour === 'jet') return this.updateJet(time, player, dist, dt);

    // Circle the player; hurry back if left far behind.
    this.orbitA += this.orbitDir * dt * (d.speed / this.orbitR) * 0.55;
    const ox = p.x + Math.cos(this.orbitA) * this.orbitR, oy = p.y + Math.sin(this.orbitA) * this.orbitR;
    let speed = dist > 950 ? d.speed * 1.8 : d.speed;
    if (this.state === 'fly') {
      this.steerTo(ox, oy, d.turnRate, dt);
      if (time >= this.nextAim && dist < d.range && !player.dead && !this.scene.over) {
        this.state = 'aim';
        this.stateEnd = time + d.aimTime;
        this.showAlert();
      }
    } else if (this.state === 'aim') {
      if (d.behaviour === 'dogfight') { this.steerTo(p.x, p.y, d.turnRate * 1.4, dt); speed *= 0.8; }
      else this.steerTo(ox, oy, d.turnRate, dt);
      if (time >= this.stateEnd) this.fire(time, player);
    } else if (this.state === 'break') {
      this.steerTo(s.x + Math.cos(this.breakA) * 400, s.y + Math.sin(this.breakA) * 400, d.turnRate, dt);
      if (time >= this.stateEnd) this.state = 'fly';
    }
    this.scene.physics.velocityFromRotation(this.heading, speed, s.body.velocity);
  }

  updateJet(time, player, dist, dt) {
    const d = this.def, s = this.sprite, p = player.sprite;
    if (this.state === 'rest') {
      s.body.setVelocity(0, 0);
      if (time >= this.stateEnd && !player.dead && !this.scene.over) {
        // Line up a run through the player's spot from off screen, and warn about it.
        const view = this.scene.cameras.main.worldView;
        const R = Math.hypot(view.width, view.height) / 2 + 200;
        const a = Math.random() * Math.PI * 2;
        this.heading = a;
        s.body.reset(p.x - Math.cos(a) * R, p.y - Math.sin(a) * R);
        this.runFrom = [s.x, s.y];
        this.runLen = 2 * R + 150;
        this.fired = false;
        this.state = 'warn';
        this.stateEnd = time + d.warnTime;
        this.warn.setVisible(true).setScale(1);
        this.scene.tweens.add({ targets: this.warn, scale: 1.35, duration: 220, yoyo: true, repeat: -1 });
        SB.Sound.play('alert');
      }
    } else if (this.state === 'warn') {
      s.body.setVelocity(0, 0);
      if (time >= this.stateEnd) {
        this.scene.tweens.killTweensOf(this.warn);
        this.warn.setVisible(false);
        this.state = 'pass';
        this.hidden = false;
        this.c.setVisible(true);
        s.body.enable = true;
      }
    } else if (this.state === 'pass') {
      this.scene.physics.velocityFromRotation(this.heading, d.speed, s.body.velocity);
      const toP = Math.atan2(p.y - s.y, p.x - s.x);
      if (!this.fired && dist < 560 && Math.abs(Phaser.Math.Angle.Wrap(toP - this.heading)) < 0.5) {
        this.fired = true;
        this.burst(player, d.burst, d.burstGap, 0.12);
      }
      if (Phaser.Math.Distance.Between(s.x, s.y, this.runFrom[0], this.runFrom[1]) > this.runLen) this.rest(time, SB.rand(d.restMin, d.restMax));
    }
  }

  // Jet out of sight, waiting for its next run.
  rest(time, wait) {
    this.state = 'rest';
    this.stateEnd = time + wait;
    this.hidden = true;
    this.c.setVisible(false);
    this.sprite.body.setVelocity(0, 0);
    this.sprite.body.enable = false;
  }

  fire(time, player) {
    const d = this.def;
    this.hideAlert();
    if (d.behaviour === 'bomber') this.volley(player);
    else this.burst(player, d.burst, d.burstGap, 0.3);
    this.state = d.behaviour === 'dogfight' ? 'break' : 'fly';
    this.breakA = this.heading + this.orbitDir * 1.7;
    this.stateEnd = time + 1300;
    this.nextAim = time + SB.rand(d.cooldownMin, d.cooldownMax);
  }

  // Shots from the nose guns, bent toward the player by at most `bend`.
  burst(player, n, gap, bend) {
    for (let i = 0; i < n; i++) {
      this.scene.time.delayedCall(i * gap, () => {
        if (!this.alive || this.scene.over) return;
        const s = this.sprite, p = player.sprite;
        const toP = Math.atan2(p.y - s.y, p.x - s.x);
        const ang = this.heading + Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(toP - this.heading), -bend, bend);
        const nose = this.A.nose * this.def.scale;
        this.shot(s.x + Math.cos(this.heading) * nose, s.y + Math.sin(this.heading) * nose, ang);
      });
    }
  }

  // Bomber gunners: each fires at the player (a fan for the boss); every third boss volley is a ring.
  volley(player) {
    const d = this.def, s = this.sprite, p = player.sprite, h = this.heading;
    this.volleys++;
    if (d.ring && this.volleys % 3 === 0) {
      const off = Math.random() * Math.PI;
      for (let i = 0; i < d.ring; i++) this.shot(s.x, s.y, off + (i * Math.PI * 2) / d.ring, true);
      SB.Sound.play('erocket');
      return;
    }
    for (const [u, side] of this.A.guns) {
      const gx = s.x + Math.cos(h) * u - Math.sin(h) * side, gy = s.y + Math.sin(h) * u + Math.cos(h) * side;
      const base = Math.atan2(p.y - gy, p.x - gx);
      for (let k = 0; k < d.spread; k++) this.shot(gx, gy, base + (k - (d.spread - 1) / 2) * 0.22, k > 0);
    }
  }

  shot(gx, gy, ang, quiet) {
    const d = this.def;
    this.scene.enemyAirBullets.fire(gx, gy, ang, d.bulletSpeed, d.range, 1);
    this.scene.fx.muzzleFlash(gx, gy - this.height, ang);
    if (!quiet) SB.Sound.play('eshot');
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
    const s = this.sprite, h = this.heading, k = this.def.scale;
    this.c.setPosition(s.x, s.y);
    this.body.y = -this.height;
    const sq = 1 - Math.min(0.35, Math.abs(this.bank) * 0.35);   // roll into turns
    this.body.setRotation(h).setScale(k, k * sq);
    this.shadow.setRotation(h).setScale(k, k * sq);
    if (this.prop) {
      const nose = this.A.nose * k;
      this.prop.setPosition(Math.cos(h) * nose, -this.height + Math.sin(h) * nose).setRotation(h);
      this.prop.setScale(1, (0.4 + 0.6 * Math.abs(Math.sin(this.scene.time.now / 18))) * this.A.prop * k);
    }
    this.alert.setPosition(s.x, s.y - this.height - 80 * k);
    if (this.warn && this.state === 'warn') this.placeWarning();
  }

  // The red arrow sits on the screen edge where the jet will come in, pointing the way it will fly.
  placeWarning() {
    const scene = this.scene, view = scene.cameras.main.worldView, s = this.sprite;
    const w = scene.scale.width, h = scene.scale.height, m = 70;
    const ang = Math.atan2(s.y - view.centerY, s.x - view.centerX);
    const dx = Math.cos(ang), dy = Math.sin(ang);
    const t = Math.min(Math.abs((w / 2 - m) / (dx || 1e-6)), Math.abs((h / 2 - m) / (dy || 1e-6)));
    this.warn.setPosition(w / 2 + dx * t, h / 2 + dy * t).setRotation(this.heading);
  }

  hit(damage) {
    if (!this.alive) return;
    this.hp -= damage;
    this.body.setTintFill(0xffffff);
    this.scene.time.delayedCall(50, () => { if (this.alive) this.body.clearTint(); });
    if (this.def.boss) this.scene.hud.setBoss(Math.max(0, this.hp / this.maxHp));
    if (this.hp <= 0) this.shootDown();
  }

  // Pilots bail out; the plane spirals down onto its shadow and bursts.
  shootDown() {
    this.alive = false;
    const scene = this.scene, fx = scene.fx, s = this.sprite, d = this.def;
    this.hideAlert();
    this.alert.destroy();
    if (this.warn) { scene.tweens.killTweensOf(this.warn); this.warn.destroy(); }
    if (d.boss) scene.hud.setBoss(null);
    SB.Sound.play('hit');
    const n = d.boss ? 3 : d.air === 'bomber' ? 2 : 1;
    for (let i = 0; i < n; i++) SB.EnemyPlane.parachute(scene, s.x + (i - (n - 1) / 2) * 60, s.y + SB.rand(-20, 20), this.height);
    const x = s.x, y = s.y, h = this.heading;
    s.body.setVelocity(0, 0);
    s.disableBody(false, false);
    this.body.clearTint().setTint(0x8a8a8a);
    if (this.prop) this.prop.setVisible(false);
    fx.burst(x, y - this.height, 24);
    const fall = d.boss ? 1600 : 1000;
    scene.tweens.add({ targets: this.body, y: 0, angle: '+=420', scale: d.scale * 0.55, duration: fall, ease: 'Quad.easeIn' });
    scene.tweens.add({ targets: this.shadow, scale: d.scale * 0.55, duration: fall });
    scene.tweens.add({ targets: this.c, x: x + Math.cos(h) * 140, y: y + Math.sin(h) * 140, duration: fall });
    scene.time.delayedCall(fall, () => {
      fx.explosion(this.c.x, this.c.y, d.boss ? 240 : d.air === 'bomber' ? 150 : 100);
      this.c.destroy();
      s.destroy();
    });
    scene.onEnemyDown(this);
  }

  // A tan pilot floats down under a striped parachute, lands, and fades away.
  static parachute(scene, x, y, h) {
    const T = SB.TROOPER, R = 1.15;
    const key = SB.Trooper.ensure(scene, { colour: 'tan', weapon: 'none', head: 'pot', rank: 0, R, rows: [2], still: true });
    const man = scene.add.sprite(0, 0, key, '2_0').setOrigin(T.footX / T.cellW, T.footY / T.cellH).setScale(0.75 / R);
    const chute = scene.add.image(0, -50, 'parachute').setOrigin(0.5, 1);
    const drop = scene.add.container(0, -h - 30, [chute, man]).setScale(0.4);
    const shadow = scene.add.image(0, 0, 'shadow_soldier').setAlpha(0.35).setScale(0.5);
    const c = scene.add.container(x, y, [shadow, drop]).setDepth(SB.DEPTH.fx - 2);
    const fall = 2800;
    scene.tweens.add({ targets: drop, scale: 1, duration: 350, ease: 'Back.easeOut' });   // canopy pops open
    scene.tweens.add({ targets: drop, y: 0, delay: 250, duration: fall, ease: 'Sine.easeIn' });
    scene.tweens.add({ targets: drop, angle: { from: -9, to: 9 }, duration: 750, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    scene.tweens.add({ targets: c, x: x + SB.rand(-70, 70), delay: 250, duration: fall });
    scene.tweens.add({ targets: shadow, scale: 1, alpha: 0.55, delay: 250, duration: fall });
    scene.time.delayedCall(fall + 260, () => {
      if (!c.active) return;
      scene.tweens.killTweensOf(drop);
      drop.setAngle(0);
      c.setDepth(SB.DEPTH.unit + c.y / 1000);
      scene.tweens.add({ targets: chute, scaleY: 0.25, x: 46, y: 6, duration: 450, ease: 'Quad.easeOut' });   // canopy flops down
      scene.tweens.add({ targets: c, alpha: 0, delay: 1300, duration: 500, onComplete: () => c.destroy() });
    });
  }
};
