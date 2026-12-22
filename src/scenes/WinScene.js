// Celebration overlay: stars pop in one by one, then one tap goes to the next level.
SB.WinScene = class extends Phaser.Scene {
  constructor() {
    super('Win');
  }

  init(data) {
    this.data_ = data;
  }

  create() {
    const { level, got } = this.data_;
    const w = this.scale.width, h = this.scale.height;
    this.ready = false;

    this.add.rectangle(0, 0, w * 2, h * 2, 0x000000, 0.55).setOrigin(0);
    const title = this.add.text(w / 2, h * 0.17, 'VICTORY!', {
      fontFamily: SB.FONT, fontSize: '100px', color: '#ffd400', stroke: '#000000', strokeThickness: 14
    }).setOrigin(0.5).setScale(0);
    this.tweens.add({ targets: title, scale: 1, duration: 400, ease: 'Back.easeOut' });

    this.confetti = this.add.particles(0, 0, 'confetti', {
      emitting: false, lifespan: { min: 900, max: 1500 }, speed: { min: 200, max: 600 },
      angle: { min: 200, max: 340 }, gravityY: 700, rotate: { start: 0, end: 720 },
      scale: { start: 1.6, end: 1 }, alpha: { start: 1, end: 0.2 },
      tint: [0xff4d4d, 0xffd400, 0x4dd2ff, 0x7cff6b, 0xff8cf0, 0xffffff], maxParticles: 300
    });

    // Three stars, each with a small icon below showing what earns it.
    const icons = ['flag', 'heart', 'target_icon'];
    const iconScale = [0.45, 0.9, 0.7];
    const gap = 210;
    this.add.graphics().fillStyle(0x10200d, 0.85).fillRoundedRect(w / 2 - 340, h * 0.45 - 120, 680, 300, 40)
      .lineStyle(6, 0xffd400, 0.8).strokeRoundedRect(w / 2 - 340, h * 0.45 - 120, 680, 300, 40);
    got.forEach((earned, i) => {
      const x = w / 2 + (i - 1) * gap;
      const y = h * 0.45;
      this.add.image(x, y, 'star').setScale(3.2).setTint(0x333333).setAlpha(0.7);
      this.add.image(x, y + 120, icons[i]).setScale(iconScale[i]).setAlpha(earned ? 1 : 0.4);
      if (!earned) return;
      const star = this.add.image(x, y, 'star').setScale(0);
      this.time.delayedCall(500 + i * 450, () => {
        this.tweens.add({ targets: star, scale: 3.2, angle: 360, duration: 450, ease: 'Back.easeOut' });
        this.confetti.explode(50, x, y);
      });
    });

    const idx = SB.LEVEL_ORDER.indexOf(level);
    this.next = SB.LEVEL_ORDER[(idx + 1) % SB.LEVEL_ORDER.length];

    const btn = this.add.image(w / 2, h * 0.84, 'btn_next').setScale(0);
    this.time.delayedCall(500 + got.length * 450, () => {
      this.ready = true;
      this.tweens.add({ targets: btn, scale: 0.8, duration: 350, ease: 'Back.easeOut' });
      this.tweens.add({ targets: btn, scale: 0.9, duration: 500, yoyo: true, repeat: -1, delay: 350 });
    });

    // One tap anywhere continues.
    this.input.on('pointerdown', () => this.go());
    if (this.input.keyboard) {
      this.input.keyboard.on('keydown-SPACE', () => this.go());
      this.input.keyboard.on('keydown-ENTER', () => this.go());
    }
  }

  go() {
    if (!this.ready) return;
    this.ready = false;
    this.scene.stop('Play');
    this.scene.start('Play', { level: this.next });
  }
};
