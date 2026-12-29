// The player's vehicle in a special level: same interface as SB.Player
// (sprite, hp, maxHp, dead, facing, update, sync, hurt, heal), driven by SB.VEHICLES data.
// Tank: drives where the stick points, turret turns to fire, crushes soldiers and sandcastles.
// Plane: always flying forward, steers toward the stick, passes over everything, twin guns.
// Boat: glides where the stick points (speeds up and slows down gently), deck gun turns to fire.
SB.Vehicle = class {
  constructor(scene, x, y, id, rank) {
    const d = SB.VEHICLES[id];
    this.scene = scene;
    this.id = id;
    this.def = d;
    this.weapon = d.gun;
    this.flying = !!d.flying;
    this.crush = !!d.crush;
    this.boat = !!d.boat;
    this.facing = 0;
    this.heading = 0;
    this.lastShot = -99999;
    this.maxHp = rank.hp + d.hpBonus;
    this.hp = this.maxHp;
    this.invulnUntil = 0;
    this.dead = false;

    this.sprite = scene.physics.add.image(x, y, 'base_green').setVisible(false);
    const r = d.bodyRadius;
    this.sprite.body.setCircle(r, this.sprite.width / 2 - r, this.sprite.height / 2 - r);
    this.sprite.setCollideWorldBounds(true);

    if (id === 'tank') {
      const T = SB.TANK;
      this.shadow = scene.add.image(6, 8, 'tank_shadow');
      const col = SB.myColour();
      this.hull = scene.add.image(0, 0, SB.colourKey('tank_hull', col));
      this.turret = scene.add.image(0, 0, SB.colourKey('tank_turret', col)).setOrigin(T.turretPivotX / T.turretW, 0.5);
      this.parts = [this.hull, this.turret];
      this.c = scene.add.container(x, y, [this.shadow, this.hull, this.turret]);
    } else if (this.boat) {
      const col = SB.myColour(), T = SB.TURRETS.s;
      this.shadow = scene.add.image(6, 9, 'boat_sh').setAlpha(0.2);
      this.hull = scene.add.image(0, 0, 'boat_' + col);
      this.turret = scene.add.image(0, 0, 'turret_s_' + col).setOrigin(T.px / T.w, 0.5).setScale(1.15);
      this.parts = [this.hull, this.turret];
      this.c = scene.add.container(x, y, [this.shadow, this.hull, this.turret]);
      this.vx = 0; this.vy = 0;
      this.nextWake = 0;
    } else {
      this.shadow = scene.add.image(0, 0, 'plane_shadow');
      this.body = scene.add.image(0, -d.height, SB.colourKey('plane'));
      this.prop = scene.add.image(0, 0, 'propeller');
      this.parts = [this.body, this.prop];
      this.c = scene.add.container(x, y, [this.shadow, this.body, this.prop]);
      this.c.setDepth(SB.DEPTH.fx - 1);   // above everything on the floor, shadow included
      this.speedNow = d.minSpeed;
      this.bank = 0;
    }
    this.sync(0);
  }

  update(time, c, targets) {
    if (this.dead) return;
    const d = this.def;
    const s = this.sprite;
    const dt = this.scene.game.loop.delta / 1000;
    const mag = Math.min(1, Math.hypot(c.x, c.y));

    if (this.flying) {
      // Always steer toward the stick. Near an edge of the floor only the part pointing off
      // the edge is dropped, so the plane turns to fly along the edge the way the stick leans.
      const want = this.steer(mag > 0.2 ? Math.atan2(c.y, c.x) : this.heading);
      const before = this.heading;
      this.heading = Phaser.Math.Angle.RotateTo(this.heading, want, d.turnRate * dt);
      const turning = Phaser.Math.Angle.Wrap(this.heading - before) / (d.turnRate * dt || 1);
      this.bank += (turning - this.bank) * 0.15;
      const target = d.minSpeed + (d.speed - d.minSpeed) * mag;
      this.speedNow += (target - this.speedNow) * 0.05;
      this.scene.physics.velocityFromRotation(this.heading, this.speedNow, s.body.velocity);
      this.facing = this.heading;
    } else if (this.boat) {
      // Glide: the boat's speed eases toward where the stick points; the bow follows the way it moves.
      const k = 1 - Math.pow(1 - d.accel, dt * 60);
      const tx = mag > 0.1 ? c.x / Math.max(mag, 1) * d.speed : 0, ty = mag > 0.1 ? c.y / Math.max(mag, 1) * d.speed : 0;
      this.vx += (tx - this.vx) * k;
      this.vy += (ty - this.vy) * k;
      s.body.setVelocity(this.vx, this.vy);
      if (Math.hypot(this.vx, this.vy) > 30) this.heading = Phaser.Math.Angle.RotateTo(this.heading, Math.atan2(this.vy, this.vx), d.turnRate * dt);
      if (mag > 0.1) this.facing = Math.atan2(c.y, c.x);
      this.turret.rotation = Phaser.Math.Angle.RotateTo(this.turret.rotation, this.facing, 0.2);
    } else {
      if (mag > 0.1) {
        const want = Math.atan2(c.y, c.x);
        this.facing = want;
        this.heading = Phaser.Math.Angle.RotateTo(this.heading, want, d.turnRate * dt);
        s.body.setVelocity(c.x / Math.max(mag, 1) * d.speed, c.y / Math.max(mag, 1) * d.speed);
      } else {
        s.body.setVelocity(0, 0);
      }
      this.turret.rotation = Phaser.Math.Angle.RotateTo(this.turret.rotation, this.facing, 0.2);
    }

    const w = this.weapon;
    const wait = c.pressed ? w.tapRate : w.fireRate;
    if ((c.pressed || c.firing) && time - this.lastShot >= wait) this.shoot(time, targets);
  }

  // A direction like `a`, but never off a nearby edge of the floor.
  steer(a) {
    const s = this.sprite, b = this.scene.physics.world.bounds;
    const m = 150, top = m + this.def.height;   // the plane is drawn above its shadow, so more room at the top
    const clip = (x, y) => {
      if ((s.x < m && x < 0) || (s.x > b.width - m && x > 0)) x = 0;
      if ((s.y < top && y < 0) || (s.y > b.height - m && y > 0)) y = 0;
      return [x, y];
    };
    let [x, y] = clip(Math.cos(a), Math.sin(a));
    // Pushing straight at the edge: keep turning the way it's already going along it.
    if (Math.hypot(x, y) < 0.25) [x, y] = clip(Math.cos(this.heading), Math.sin(this.heading));
    // Still nothing (in a corner): head for the middle.
    if (Math.hypot(x, y) < 0.25) { x = b.centerX - s.x; y = b.centerY - s.y; }
    return Math.atan2(y, x);
  }

  sync(dt) {
    if (this.dead) return;
    const s = this.sprite;
    this.c.setPosition(s.x, s.y);
    if (this.flying) {
      const d = this.def;
      const h = this.heading;
      this.body.rotation = h;
      this.body.setScale(1, 1 - Math.min(0.35, Math.abs(this.bank) * 0.35));   // roll into turns
      this.shadow.rotation = h;
      this.shadow.setScale(1, this.body.scaleY);
      const nose = SB.PLANE.w / 2 - 2;
      this.prop.setPosition(Math.cos(h) * nose, -d.height + Math.sin(h) * nose).setRotation(h);
      this.prop.scaleY = 0.4 + 0.6 * Math.abs(Math.sin(this.scene.time.now / 18));   // spinning blur
    } else if (this.boat) {
      const h = this.heading, now = this.scene.time.now, u = SB.SHIPS.gunboat.guns[0][0];
      this.c.setDepth(SB.DEPTH.unit + s.y / 1000);
      this.hull.rotation = this.shadow.rotation = h;
      this.hull.y = Math.sin(now / 280) * 1.5;                                   // bobbing on the water
      this.turret.setPosition(Math.cos(h) * u, this.hull.y + Math.sin(h) * u);
      // Foam behind the stern while moving.
      const sp = Math.hypot(this.vx, this.vy);
      if (sp > 60 && now >= this.nextWake && this.scene.wake) {
        this.nextWake = now + 70;
        const back = SB.SHIPS.gunboat.w / 2 - 6;
        this.scene.wake.puff(s.x - Math.cos(h) * back, s.y - Math.sin(h) * back, 0.9);
      }
    } else {
      this.c.setDepth(SB.DEPTH.unit + s.y / 1000);
      this.hull.rotation = this.heading;
      this.shadow.rotation = this.heading;
      // Engine rumble while driving.
      const moving = s.body.speed > 20;
      this.hull.y = this.turret.y = moving ? Math.sin(this.scene.time.now / 25) * 0.8 : 0;
    }
  }

  aimAngle(targets) {
    const w = this.weapon;
    const s = this.sprite;
    let best = this.facing, bestDist = w.assistRange;
    for (const t of targets) {
      const dist = Phaser.Math.Distance.Between(s.x, s.y, t.x, t.y);
      if (dist >= bestDist) continue;
      const a = Math.atan2(t.y - s.y, t.x - s.x);
      if (Math.abs(Phaser.Math.Angle.Wrap(a - this.facing)) < w.assistAngle) { best = a; bestDist = dist; }
    }
    return best;
  }

  shoot(time, targets) {
    const w = this.weapon;
    const s = this.sprite;
    const pool = this.scene.playerBullets;
    const fx = this.scene.fx;
    SB.Sound.play(this.flying || this.boat ? 'shot' : 'cannon');
    if (this.flying) {
      // Guns point where the plane flies; assist only bends the bullets a little.
      const ang = this.heading + Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(this.aimAngle(targets) - this.heading), -0.15, 0.15);
      const h = this.def.height;
      for (const side of [-1, 1]) {
        const ox = Math.cos(ang + Math.PI / 2) * w.twin * side, oy = Math.sin(ang + Math.PI / 2) * w.twin * side;
        const gx = s.x + Math.cos(ang) * w.muzzle + ox, gy = s.y + Math.sin(ang) * w.muzzle + oy;
        pool.fire(gx, gy, ang, w.bulletSpeed, w.range, w.damage);
        fx.muzzleFlash(gx, gy - h, ang);
      }
    } else if (this.boat) {
      const ang = this.aimAngle(targets);
      this.turret.rotation = ang;
      const tx = s.x + this.turret.x, ty = s.y + this.turret.y;
      const gx = tx + Math.cos(ang) * w.muzzle, gy = ty + Math.sin(ang) * w.muzzle;
      pool.fire(gx, gy, ang, w.bulletSpeed, w.range, w.damage);
      fx.muzzleFlash(gx, gy, ang);
      this.scene.tweens.add({ targets: this.turret, scale: { from: 1.0, to: 1.15 }, duration: 120, ease: 'Quad.easeOut' });
    } else {
      const ang = this.aimAngle(targets);
      this.turret.rotation = ang;
      const gx = s.x + Math.cos(ang) * w.muzzle, gy = s.y + Math.sin(ang) * w.muzzle;
      pool.fire(gx, gy, ang, w.bulletSpeed, w.range, w.damage);
      fx.muzzleFlash(gx, gy, ang);
      fx.shake(90, 0.005);
      // Recoil: turret kicks back.
      this.scene.tweens.add({ targets: this.turret, x: { from: -Math.cos(ang) * 8, to: 0 }, duration: 160, ease: 'Quad.easeOut' });
    }
    this.lastShot = time;
  }

  hurt(fromAngle) {
    const time = this.scene.time.now;
    if (this.dead || time < this.invulnUntil) return false;
    this.hp = Math.max(0, this.hp - 1);
    this.invulnUntil = time + this.def.invulnMs;
    SB.Sound.play('hurt');
    for (const p of this.parts) p.setTint(0xff7070);
    this.scene.tweens.add({
      targets: this.parts, alpha: 0.4, duration: 90, yoyo: true, repeat: 3,
      onComplete: () => { for (const p of this.parts) p.setAlpha(1).clearTint(); }
    });
    this.scene.fx.shake(140, 0.008);
    if (this.hp === 0) this.die(fromAngle);
    return true;
  }

  heal(n) {
    this.hp = Math.min(this.maxHp, this.hp + n);
  }

  die() {
    this.dead = true;
    const scene = this.scene, fx = scene.fx, s = this.sprite;
    s.body.setVelocity(0, 0);
    s.disableBody(false, false);
    scene.tweens.killTweensOf(this.parts);
    for (const p of this.parts) p.setAlpha(1).setTint(0x777777);
    SB.Sound.play('lose');
    if (this.boat) {
      // Bursts, then sinks out of sight.
      fx.explosion(s.x, s.y, 100);
      scene.tweens.add({ targets: this.c, scale: 0.75, alpha: 0, angle: 25, delay: 300, duration: 900, ease: 'Quad.easeIn' });
    } else if (this.flying) {
      // Spirals down onto its shadow, then bursts into confetti.
      scene.tweens.add({ targets: this.body, y: 0, angle: '+=540', scale: 0.6, duration: 900, ease: 'Quad.easeIn' });
      this.prop.setVisible(false);
      scene.time.delayedCall(900, () => { fx.explosion(s.x, s.y, 110); this.c.setVisible(false); });
    } else {
      // The turret pops off and tumbles; the hull goes dark.
      fx.explosion(s.x, s.y, 100);
      scene.tweens.add({ targets: this.turret, y: -90, angle: 200, duration: 380, ease: 'Quad.easeOut', yoyo: true });
      scene.tweens.add({ targets: this.c, alpha: 0.5, delay: 800, duration: 400 });
    }
  }
};
