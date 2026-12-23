// The visible soldier: base + body (+ hat) + swinging arms/weapon in one container whose origin is the feet.
// The physics body lives on a separate invisible sprite; call sync() after physics each frame.
// opts: { weapon: 'rifle' | 'bazooka' | 'flamer', hat: texture key or undefined (built-in helmet) }
SB.SoldierView = class {
  constructor(scene, x, y, colour, opts) {
    const S = SB.SOLDIER;
    opts = opts || {};
    this.scene = scene;
    this.left = false;
    this.gunBehind = false;
    this.aim = 0;
    this.muzzleLen = SB.WEAPONS[opts.weapon || 'rifle'].muzzle;
    this.base = scene.add.image(0, 0, 'base_' + colour).setOrigin(0.5, S.baseCY / S.baseH);
    this.figure = scene.add.image(0, 4, 'fig_' + colour + (opts.hat ? '_bare' : '')).setOrigin(0.5, 1);
    this.gun = scene.add.image(S.shoulderX, S.shoulderY, 'gun_' + colour + '_' + (opts.weapon || 'rifle'))
      .setOrigin(S.gunPivotX / S.gunW, 0.5);
    this.parts = [this.base, this.figure];
    if (opts.hat) {
      this.hat = scene.add.image(S.headX, S.headY, opts.hat).setOrigin(S.hatHeadX / S.hatW, S.hatHeadY / S.hatH);
      this.parts.push(this.hat);
    }
    this.parts.push(this.gun);
    this.c = scene.add.container(x, y, this.parts);
    this.sync(x, y);
  }

  sync(x, y) {
    this.c.setPosition(x, y);
    this.c.setDepth(SB.DEPTH.unit + y / 1000);   // lower on screen draws in front
  }

  setAim(a) {
    const S = SB.SOLDIER;
    this.aim = a;
    const cos = Math.cos(a);
    if (Math.abs(cos) > 0.15) this.left = cos < 0;
    this.figure.setFlipX(this.left);
    if (this.hat) this.hat.setFlipX(this.left).setX(this.left ? -S.headX : S.headX)
      .setOrigin((this.left ? S.hatW - S.hatHeadX : S.hatHeadX) / S.hatW, S.hatHeadY / S.hatH);
    this.gun.setFlipY(this.left);
    this.gun.x = this.left ? -S.shoulderX : S.shoulderX;
    this.gun.rotation = a;
    // Aiming away from the camera puts the weapon behind the body.
    const behind = Math.sin(a) < -0.5;
    if (behind !== this.gunBehind) {
      this.gunBehind = behind;
      if (behind) this.c.moveBelow(this.gun, this.figure);
      else this.c.bringToTop(this.gun);
    }
  }

  // Weapon tip: `x,y` where it is drawn, `gx,gy` the matching point on the ground.
  muzzle() {
    const S = SB.SOLDIER;
    const dx = this.gun.x + Math.cos(this.aim) * this.muzzleLen;
    const dy = Math.sin(this.aim) * this.muzzleLen;
    return { x: this.c.x + dx, y: this.c.y + S.shoulderY + dy, gx: this.c.x + dx, gy: this.c.y + dy };
  }

  setTint(col) {
    for (const p of this.parts) p.setTint(col);
  }

  clearTint() {
    for (const p of this.parts) p.clearTint();
  }

  destroy() {
    this.c.destroy();
  }
};

// Height above the ground that bullets fly at (shoulder height).
SB.GUN_HEIGHT = -SB.SOLDIER.shoulderY;
