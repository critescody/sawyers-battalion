// Pooled projectiles. When the pool is full, extra shots are skipped rather than allocated.
// A projectile's physics body travels along the ground; its picture is drawn SB.GUN_HEIGHT higher,
// at weapon height. fire() takes the ground point.
// opts: { flame: true } spins and grows pieces; onExpire(b) runs when one reaches the end of its range;
// height: how high the picture flies (default SB.GUN_HEIGHT).
SB.BulletPool = class {
  constructor(scene, key, max, opts) {
    this.scene = scene;
    this.opts = opts || {};
    this.h = this.opts.height !== undefined ? this.opts.height : SB.GUN_HEIGHT;
    this.group = scene.physics.add.group({
      classType: Phaser.Physics.Arcade.Image,
      defaultKey: key,
      maxSize: max
    });
  }

  fire(gx, gy, angle, speed, range, damage, tint) {
    const h = this.h;
    const b = this.group.get(gx, gy - h);
    if (!b) return null;
    if (!b.isBullet) {
      b.isBullet = true;
      b.setDepth(SB.DEPTH.bullet);
      const r = Math.min(b.width, b.height) / 2;
      b.body.setCircle(r, b.width / 2 - r, b.height / 2 - r + h);
    }
    b.enableBody(true, gx, gy - h, true, true);
    b.setRotation(angle).setScale(1).setAlpha(1);
    if (tint !== undefined) b.setTint(tint);
    this.scene.physics.velocityFromRotation(angle, speed, b.body.velocity);
    b.damage = damage;
    b.born = this.scene.time.now;
    b.life = (range / speed) * 1000;
    return b;
  }

  kill(b) {
    b.disableBody(true, true);
  }

  update(time) {
    const bounds = this.scene.physics.world.bounds;
    const list = this.group.getChildren();
    const flame = this.opts.flame;
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (!b.active) continue;
      const age = time - b.born;
      if (flame) {
        const k = age / b.life;
        b.setScale(1 + k * 1.6).setAlpha(1 - k * 0.6);
        b.rotation += 0.35;
      }
      if (age > b.life) {
        if (this.opts.onExpire) this.opts.onExpire(b);
        this.kill(b);
      } else if (!bounds.contains(b.body.center.x, b.body.center.y)) {
        this.kill(b);
      }
    }
  }
};
