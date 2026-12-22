// Tan soldier driven by its data entry in SB.ENEMIES.
// States: enter -> move -> aim (clear pause with "!") -> fire -> move ...
SB.Enemy = class {
  constructor(scene, type, x, y) {
    const d = SB.ENEMIES[type];
    this.scene = scene;
    this.def = d;
    this.hp = d.hp;
    this.alive = true;
    this.strafe = Math.random() < 0.5 ? -1 : 1;

    const s = scene.physics.add.image(x, y, d.texture).setDepth(SB.DEPTH.unit);
    scene.enemyGroup.add(s);
    s.body.setCircle(d.bodyRadius, s.width / 2 - d.bodyRadius, s.height / 2 - d.bodyRadius);
    s.setCollideWorldBounds(true);
    s.ctrl = this;
    this.sprite = s;

    this.alert = scene.add.image(x, y, 'alert').setDepth(SB.DEPTH.fx).setVisible(false);

    const now = scene.time.now;
    this.state = 'enter';
    this.stateEnd = now + 450;
    this.nextAim = now + SB.rand(d.cooldownMin, d.cooldownMax);
    s.setScale(0);
    scene.tweens.add({ targets: s, scale: 1, duration: 400, ease: 'Back.easeOut' });
  }

  update(time, player) {
    if (!this.alive) return;
    const d = this.def;
    const s = this.sprite;
    const p = player.sprite;
    const dist = Phaser.Math.Distance.Between(s.x, s.y, p.x, p.y);
    const toPlayer = Math.atan2(p.y - s.y, p.x - s.x);

    if (this.state === 'enter') {
      s.body.setVelocity(0, 0);
      if (time >= this.stateEnd) this.state = 'move';
    } else if (this.state === 'move') {
      let dir;
      if (dist > d.preferDist + 40) dir = toPlayer;
      else if (dist < d.preferDist - 60) dir = toPlayer + Math.PI;
      else dir = toPlayer + (Math.PI / 2) * this.strafe;
      this.scene.physics.velocityFromRotation(dir, d.speed, s.body.velocity);
      s.rotation = Phaser.Math.Angle.RotateTo(s.rotation, toPlayer, 0.08);
      if (time >= this.nextAim && dist < d.range) {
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
    this.state = 'move';
    this.strafe = -this.strafe;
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
    this.sprite.disableBody(false, false);
    this.scene.fx.tipOver(this.sprite, fromAngle);
    this.scene.onEnemyDown(this);
  }
};
