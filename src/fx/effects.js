// Juicy feedback. Flashes and stars come from small fixed pools; confetti is capped.
SB.Effects = class {
  constructor(scene) {
    this.scene = scene;
    this.flashes = this.pool('flash', 6, Phaser.BlendModes.ADD);
    this.stars = this.pool('star', 8);
    this.flashI = 0;
    this.starI = 0;

    this.confetti = scene.add.particles(0, 0, 'confetti', {
      emitting: false,
      lifespan: { min: 500, max: 900 },
      speed: { min: 120, max: 380 },
      angle: { min: 0, max: 360 },
      rotate: { start: 0, end: 540 },
      scale: { start: 1.2, end: 0.6 },
      alpha: { start: 1, end: 0 },
      tint: [0xff4d4d, 0xffd400, 0x4dd2ff, 0x7cff6b, 0xff8cf0, 0xffffff],
      maxParticles: 160
    }).setDepth(SB.DEPTH.fx);
  }

  pool(key, n, blend) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const img = this.scene.add.image(0, 0, key).setVisible(false).setDepth(SB.DEPTH.fx);
      if (blend !== undefined) img.setBlendMode(blend);
      out.push(img);
    }
    return out;
  }

  muzzleFlash(x, y, angle) {
    const img = this.flashes[this.flashI++ % this.flashes.length];
    this.scene.tweens.killTweensOf(img);
    img.setPosition(x, y).setRotation(angle).setScale(SB.rand(0.7, 1.1)).setAlpha(1).setVisible(true);
    this.scene.tweens.add({ targets: img, alpha: 0, duration: 80, onComplete: () => img.setVisible(false) });
  }

  popStar(x, y) {
    const img = this.stars[this.starI++ % this.stars.length];
    this.scene.tweens.killTweensOf(img);
    img.setPosition(x, y).setScale(0.4).setAlpha(1).setAngle(0).setVisible(true);
    this.scene.tweens.add({ targets: img, y: y - 80, scale: 1.3, angle: 360, duration: 600, ease: 'Back.easeOut' });
    this.scene.tweens.add({
      targets: img, alpha: 0, delay: 450, duration: 300,
      onComplete: () => img.setVisible(false)
    });
  }

  burst(x, y, n) {
    this.confetti.explode(n, x, y);
  }

  // Big centred word that pops in and fades ("GO!", "WAVE CLEAR!").
  banner(text, color) {
    const scene = this.scene;
    const t = scene.add.text(scene.scale.width / 2, scene.scale.height * 0.36, text, {
      fontFamily: SB.FONT, fontSize: '110px', color: color || '#ffd400',
      stroke: '#000000', strokeThickness: 14
    }).setOrigin(0.5).setScrollFactor(0).setDepth(SB.DEPTH.hud + 5).setScale(0.2);
    scene.tweens.add({ targets: t, scale: 1, duration: 350, ease: 'Back.easeOut' });
    scene.tweens.add({
      targets: t, alpha: 0, y: t.y - 40, delay: 1000, duration: 400,
      onComplete: () => t.destroy()
    });
  }

  shake(duration, intensity) {
    this.scene.cameras.main.shake(duration, intensity);
  }

  // Plastic soldier tips over away from the hit, clatters, then fades out.
  tipOver(sprite, dir, onDone) {
    const scene = this.scene;
    const side = Math.random() < 0.5 ? -1 : 1;
    const target = sprite.rotation + Phaser.Math.Angle.Wrap(dir - sprite.rotation) + side * 0.35;
    sprite.setDepth(SB.DEPTH.down).setTint(0xdddddd);
    scene.tweens.add({
      targets: sprite,
      rotation: target,
      x: sprite.x + Math.cos(dir) * 18,
      y: sprite.y + Math.sin(dir) * 18,
      scaleX: 1.3,
      scaleY: 0.85,
      duration: 380,
      ease: 'Bounce.easeOut'
    });
    scene.tweens.add({
      targets: sprite, alpha: 0, delay: 900, duration: 500,
      onComplete: () => { sprite.destroy(); if (onDone) onDone(); }
    });
  }
};
