// Tan soldier driven by its data entry in SB.ENEMIES.
// States: enter (run from cover to post) -> hold (sidestep near post, or advance if the
// player is far) -> aim (clear pause with "!") -> fire -> hold ...
SB.Enemy = class {
  constructor(scene, type, from, to) {
    const d = SB.ENEMIES[type];
    this.scene = scene;
    this.def = d;
    this.hp = d.hp;
    this.alive = true;
    this.side = Math.random() < 0.5 ? -1 : 1;
    this.postX = to[0];
    this.postY = to[1];

    const s = scene.physics.add.image(from[0], from[1], d.texture).setDepth(SB.DEPTH.unit);
    scene.enemyGroup.add(s);
    s.body.setCircle(d.bodyRadius, s.width / 2 - d.bodyRadius, s.height / 2 - d.bodyRadius);
    s.setCollideWorldBounds(true);
    s.rotation = Math.PI;
    s.ctrl = this;
    this.sprite = s;

    this.alert = scene.add.image(s.x, s.y, 'alert').setDepth(SB.DEPTH.fx).setVisible(false);

    const now = scene.time.now;
    this.state = 'enter';
    this.stateEnd = now + 2500;
    this.nextAim = Infinity;
    s.setScale(0);
    scene.tweens.add({ targets: s, scale: 1, duration: 300, ease: 'Back.easeOut' });
  }

  moveTo(x, y, speed) {
    const s = this.sprite;
    const dist = Phaser.Math.Distance.Between(s.x, s.y, x, y);
    if (dist < 6) {
      s.body.setVelocity(0, 0);
      return true;
    }
    this.scene.physics.velocityFromRotation(Math.atan2(y - s.y, x - s.x), speed, s.body.velocity);
    return false;
  }

  update(time, player) {
    if (!this.alive) return;
    const d = this.def;
    const s = this.sprite;
    const p = player.sprite;
    const dist = Phaser.Math.Distance.Between(s.x, s.y, p.x, p.y);
    const toPlayer = Math.atan2(p.y - s.y, p.x - s.x);

    if (this.state === 'enter') {
      const there = this.moveTo(this.postX, this.postY, d.speed * 2);
      s.rotation = Phaser.Math.Angle.RotateTo(s.rotation, toPlayer, 0.1);
      if (there || time >= this.stateEnd) {
        this.state = 'hold';
        this.nextAim = time + d.firstShotDelay + SB.rand(0, 800);
      }
    } else if (this.state === 'hold') {
      if (dist > d.range + 100) {
        // Player is far away: walk toward them and make this the new post.
        this.scene.physics.velocityFromRotation(toPlayer, d.speed, s.body.velocity);
        this.postX = s.x;
        this.postY = s.y;
      } else {
        const perp = toPlayer + Math.PI / 2;
        this.moveTo(this.postX + Math.cos(perp) * d.strafe * this.side,
          this.postY + Math.sin(perp) * d.strafe * this.side, d.speed);
      }
      s.rotation = Phaser.Math.Angle.RotateTo(s.rotation, toPlayer, 0.08);
      if (time >= this.nextAim && dist < d.range && !player.dead) {
        this.state = 'aim';
        this.stateEnd = time + d.aimTime;
        s.body.setVelocity(0, 0);
        this.alert.setVisible(true).setScale(0.6);
        this.scene.tweens.add({ targets: this.alert, scale: 1.1, duration: 220, yoyo: true, repeat: -1 });
      }
    } else if (this.state === 'aim') {
      s.body.setVelocity(0, 0);
      s.rotation = Phaser.Math.Angle.RotateTo(s.rotation, toPlayer, 0.12);
      if (time >= this.stateEnd) this.fire(time);
    }

    this.alert.setPosition(s.x, s.y - 48);
  }

  fire(time) {
    const d = this.def;
    const s = this.sprite;
    const ang = s.rotation;
    const cos = Math.cos(ang), sin = Math.sin(ang);
    const mx = s.x + cos * 30 - sin * 7;
    const my = s.y + sin * 30 + cos * 7;
    this.scene.enemyBullets.fire(mx, my, ang, d.bulletSpeed, d.range + 200, 1);
    this.scene.fx.muzzleFlash(mx, my, ang);
    this.hideAlert();
    this.state = 'hold';
    this.side = -this.side;
    this.nextAim = time + SB.rand(d.cooldownMin, d.cooldownMax);
  }

  hideAlert() {
    this.scene.tweens.killTweensOf(this.alert);
    this.alert.setVisible(false);
  }

  hit(damage, fromAngle) {
    if (!this.alive) return;
    this.hp -= damage;
    if (this.hp <= 0) this.knockDown(fromAngle);
  }

  knockDown(fromAngle) {
    this.alive = false;
    this.hideAlert();
    this.alert.destroy();
    this.scene.tweens.killTweensOf(this.sprite);
    this.sprite.setScale(1);
    this.sprite.disableBody(false, false);
    this.scene.fx.tipOver(this.sprite, fromAngle);
    this.scene.onEnemyDown(this);
  }
};
