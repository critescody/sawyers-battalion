// The green soldier. Shoots the way he faces, with slight aim assist.
// `sprite` is an invisible physics body at his feet; `view` is what you see.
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

    this.sprite = scene.physics.add.image(x, y, 'base_green').setVisible(false);
    const r = d.bodyRadius;
    this.sprite.body.setCircle(r, this.sprite.width / 2 - r, this.sprite.height * (SB.SOLDIER.baseCY / SB.SOLDIER.baseH) - r);
    this.sprite.setCollideWorldBounds(true);
    this.view = new SB.SoldierView(scene, x, y, 'green');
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
    this.view.setAim(Phaser.Math.Angle.RotateTo(this.view.aim, this.facing, d.turnRate));

    const w = this.weapon;
    const wait = c.pressed ? w.tapRate : w.fireRate;
    if ((c.pressed || c.firing) && time - this.lastShot >= wait) this.shoot(time, targets);
  }

  // Called after physics each frame so the picture never lags the body.
  sync() {
    if (!this.dead) this.view.sync(this.sprite.x, this.sprite.y);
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
    const ang = this.aimAngle(targets);
    this.view.sync(this.sprite.x, this.sprite.y);
    this.view.setAim(ang);
    const m = this.view.muzzle();
    this.scene.playerBullets.fire(m.gx, m.gy, ang, w.bulletSpeed, w.range, w.damage);
    this.scene.fx.muzzleFlash(m.x, m.y, ang);
    this.lastShot = time;
  }

  // Returns true if the hit landed.
  hurt(fromAngle) {
    const time = this.scene.time.now;
    if (this.dead || time < this.invulnUntil) return false;
    const v = this.view;
    this.hp = Math.max(0, this.hp - 1);
    this.invulnUntil = time + SB.PLAYER.invulnMs;
    v.setTint(0xff7070);
    this.scene.tweens.add({
      targets: v.c, alpha: 0.35, duration: 90, yoyo: true, repeat: 3,
      onComplete: () => { v.c.setAlpha(1); v.clearTint(); }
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
    this.scene.tweens.killTweensOf(this.view.c);
    this.view.c.setAlpha(1);
    this.scene.fx.tipOver(this.view.c, fromAngle);
  }
};
