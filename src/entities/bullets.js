// Pooled bullets. When the pool is full, extra shots are skipped rather than allocated.
SB.BulletPool = class {
  constructor(scene, key, max) {
    this.scene = scene;
    this.group = scene.physics.add.group({
      classType: Phaser.Physics.Arcade.Image,
      defaultKey: key,
      maxSize: max
    });
  }

  fire(x, y, angle, speed, range, damage) {
    const b = this.group.get(x, y);
    if (!b) return null;
    if (!b.isBullet) {
      b.isBullet = true;
      b.setDepth(SB.DEPTH.bullet);
      const r = Math.min(b.width, b.height) / 2;
      b.body.setCircle(r, b.width / 2 - r, b.height / 2 - r);
    }
    b.enableBody(true, x, y, true, true);
    b.setRotation(angle);
    this.scene.physics.velocityFromRotation(angle, speed, b.body.velocity);
    b.damage = damage;
    b.dieAt = this.scene.time.now + (range / speed) * 1000;
    return b;
  }

  kill(b) {
    b.disableBody(true, true);
  }

  update(time) {
    const bounds = this.scene.physics.world.bounds;
    const list = this.group.getChildren();
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (b.active && (time > b.dieAt || !bounds.contains(b.x, b.y))) this.kill(b);
    }
  }
};
