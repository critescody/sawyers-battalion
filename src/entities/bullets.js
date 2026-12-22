// Pooled bullets. When the pool is full, extra shots are skipped rather than allocated.
// A bullet's physics body travels along the ground; its picture is drawn SB.GUN_HEIGHT higher,
// at rifle height. fire() takes the ground point.
SB.BulletPool = class {
  constructor(scene, key, max) {
    this.scene = scene;
    this.group = scene.physics.add.group({
      classType: Phaser.Physics.Arcade.Image,
      defaultKey: key,
      maxSize: max
    });
  }

  fire(gx, gy, angle, speed, range, damage) {
    const h = SB.GUN_HEIGHT;
    const b = this.group.get(gx, gy - h);
    if (!b) return null;
    if (!b.isBullet) {
      b.isBullet = true;
      b.setDepth(SB.DEPTH.bullet);
      const r = Math.min(b.width, b.height) / 2;
      b.body.setCircle(r, b.width / 2 - r, b.height / 2 - r + h);
    }
    b.enableBody(true, gx, gy - h, true, true);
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
      if (b.active && (time > b.dieAt || !bounds.contains(b.body.center.x, b.body.center.y))) this.kill(b);
    }
  }
};
