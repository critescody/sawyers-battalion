// The player's soldier (in his chosen colour). Shoots the way he faces, with slight aim assist.
// `sprite` is an invisible physics body at his feet; `view` is what you see.
SB.Player = class {
  constructor(scene, x, y, weaponId, rank) {
    const d = SB.PLAYER;
    this.scene = scene;
    this.weapon = SB.WEAPONS[weaponId];
    this.facing = 0;
    this.lastShot = -99999;
    this.maxHp = rank.hp;
    this.hp = rank.hp;
    this.invulnUntil = 0;
    this.dead = false;

    this.sprite = scene.physics.add.image(x, y, 'base_green').setVisible(false);
    const r = d.bodyRadius;
    this.sprite.body.setCircle(r, this.sprite.width / 2 - r, this.sprite.height / 2 - r);
    this.sprite.setCollideWorldBounds(true);
    this.view = SB.playerView(scene, x, y, SB.myColour(), { weapon: weaponId, hat: rank.hat });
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
  sync(dt) {
    if (!this.dead) this.view.sync(this.sprite.x, this.sprite.y, dt);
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
    const pool = this.scene.playerBullets;
    SB.Sound.play(w.kind === 'flame' ? 'flame' : w.kind === 'rocket' ? 'rocket' : 'shot');
    if (w.kind === 'flame') {
      for (let i = 0; i < w.perShot; i++) {
        const a = ang + SB.rand(-w.spread, w.spread);
        pool.fire(m.gx, m.gy, a, w.bulletSpeed * SB.rand(0.8, 1.1), w.range, w.damage, Phaser.Utils.Array.GetRandom(w.tints));
      }
    } else {
      pool.fire(m.gx, m.gy, ang, w.bulletSpeed, w.range, w.damage);
      this.scene.fx.muzzleFlash(m.x, m.y, ang);
      if (this.view.recoil) this.view.recoil();
      if (w.kind === 'rocket') this.scene.fx.shake(80, 0.004);
    }
    this.lastShot = time;
  }

  // Returns true if the hit landed.
  hurt(fromAngle) {
    const time = this.scene.time.now;
    if (this.dead || time < this.invulnUntil) return false;
    const v = this.view;
    this.hp = Math.max(0, this.hp - 1);
    this.invulnUntil = time + SB.PLAYER.invulnMs;
    SB.Sound.play('hurt');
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
    this.view.clearTint();
    const fx = this.scene.fx;
    this.view.knockDown(fromAngle, { push: SB.freeSlide(this.scene, this.sprite.x, this.sprite.y, fromAngle, 40), onLand: (x, y) => { fx.burst(x, y - 10, 8); fx.shake(120, 0.006); SB.Sound.play('clack'); } });
    SB.Sound.play('lose');
  }
};
