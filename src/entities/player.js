// The green soldier. Shoots the way he faces, with slight aim assist.
SB.Player = class {
  constructor(scene, x, y, weapon) {
    const d = SB.PLAYER;
    this.scene = scene;
    this.weapon = weapon;
    this.facing = 0;
    this.lastShot = -99999;
    this.maxHp = d.maxHp;
    this.hp = d.maxHp;
    this.invulnUntil = 0;
    this.dead = false;
    this.sprite = scene.physics.add.image(x, y, d.texture).setDepth(SB.DEPTH.unit);
    const r = d.bodyRadius;
    this.sprite.body.setCircle(r, this.sprite.width / 2 - r, this.sprite.height / 2 - r);
    this.sprite.setCollideWorldBounds(true);
  }

  update(time, c, targets) {
    const d = SB.PLAYER;
    const s = this.sprite;
    if (this.dead) return;
    if (c.x || c.y) {
      s.body.setVelocity(c.x * d.speed, c.y * d.speed);
      this.facing = Math.atan2(c.y, c.x);
    } else {
      s.body.setVelocity(0, 0);
    }
    s.rotation = Phaser.Math.Angle.RotateTo(s.rotation, this.facing, d.turnRate);

    const w = this.weapon;
    const wait = c.pressed ? w.tapRate : w.fireRate;
    if ((c.pressed || c.firing) && time - this.lastShot >= wait) this.shoot(time, targets);
  }

  aimAngle(targets) {
    const w = this.weapon;
    const s = this.sprite;
    let best = this.facing;
    let bestDist = w.assistRange;
    for (const t of targets) {
      const dist = Phaser.Math.Distance.Between(s.x, s.y, t.x, t.y);
      if (dist >= bestDist) continue;
      const a = Math.atan2(t.y - s.y, t.x - s.x);
      if (Math.abs(Phaser.Math.Angle.Wrap(a - this.facing)) < w.assistAngle) {
        best = a;
        bestDist = dist;
      }
    }
    return best;
  }

  shoot(time, targets) {
    const w = this.weapon;
    const s = this.sprite;
    const ang = this.aimAngle(targets);
    s.rotation = ang;
    // Rifle tip sits 30px forward and 7px to the right of centre.
    const cos = Math.cos(ang), sin = Math.sin(ang);
    const mx = s.x + cos * 30 - sin * 7;
    const my = s.y + sin * 30 + cos * 7;
    this.scene.playerBullets.fire(mx, my, ang, w.bulletSpeed, w.range, w.damage);
    this.scene.fx.muzzleFlash(mx, my, ang);
    this.lastShot = time;
  }

  // Returns true if the hit landed.
  hurt(fromAngle) {
    const time = this.scene.time.now;
    if (this.dead || time < this.invulnUntil) return false;
    const s = this.sprite;
    this.hp = Math.max(0, this.hp - 1);
    this.invulnUntil = time + SB.PLAYER.invulnMs;
    s.setTint(0xff7070);
    this.scene.tweens.add({
      targets: s, alpha: 0.35, duration: 90, yoyo: true, repeat: 3,
      onComplete: () => { s.setAlpha(1); s.clearTint(); }
    });
    this.scene.fx.shake(140, 0.008);
    if (this.hp === 0) this.die(fromAngle);
    return true;
  }

  heal(n) {
    this.hp = Math.min(this.maxHp, this.hp + n);
  }

  die(fromAngle) {
    this.dead = true;
    this.sprite.body.setVelocity(0, 0);
    this.sprite.disableBody(false, false);
    this.scene.tweens.killTweensOf(this.sprite);
    this.sprite.setAlpha(1);
    this.scene.fx.tipOver(this.sprite, fromAngle);
  }
};
