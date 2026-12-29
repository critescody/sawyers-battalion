// Title: stencil name on an army crate, a few soldiers, one big PLAY button.
SB.TitleScene = class extends Phaser.Scene {
  constructor() {
    super('Title');
  }

  create() {
    const w = this.scale.width, h = this.scale.height;
    SB.UI.fadeIn(this);
    SB.UI.restartOnResize(this);
    const save = SB.Save.load();
    const rank = SB.Progress.rank(save);

    this.add.tileSprite(0, 0, w, h, 'wood').setOrigin(0);

    // Army crate with the name stencilled on it.
    const cw = Math.min(w * 0.86, 1000), ch = 300, cx = w / 2, cy = h * 0.3;
    const crate = this.add.graphics();
    crate.fillStyle(0x000000, 0.3).fillRoundedRect(cx - cw / 2 + 12, cy - ch / 2 + 14, cw, ch, 18);
    crate.fillStyle(0x3d4f2a, 1).fillRoundedRect(cx - cw / 2, cy - ch / 2, cw, ch, 18);
    crate.fillStyle(0x4f6636, 1).fillRoundedRect(cx - cw / 2 + 14, cy - ch / 2 + 14, cw - 28, ch - 28, 10);
    crate.fillStyle(0x3d4f2a, 1);
    for (let i = 1; i < 3; i++) crate.fillRect(cx - cw / 2 + 14, cy - ch / 2 + (ch * i) / 3 - 3, cw - 28, 6);
    crate.fillStyle(0x2a361d, 1);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => crate.fillCircle(cx + sx * (cw / 2 - 30), cy + sy * (ch / 2 - 30), 9));
    const t1 = SB.UI.stencil(this, cx, cy - 62, "SAWYER'S", 104);
    const t2 = SB.UI.stencil(this, cx, cy + 58, 'BATTALION', 132);
    const fit = (cw - 80) / Math.max(t1.width, t2.width);
    if (fit < 1) { t1.setScale(fit); t2.setScale(fit); }

    // Soldiers standing guard.
    const guy = SB.playerView(this, w * 0.16, h * 0.86, save.colour, { weapon: save.weapon, hat: rank.hat });
    guy.c.setScale(2.6);
    guy.setAim(-0.15);
    [[0.78, 0.82, 2.0], [0.88, 0.9, 2.3], [0.7, 0.93, 2.4]].forEach(([fx, fy, s], i) => {
      const e = SB.enemyView(this, w * fx, h * fy, SB.ENEMIES.rifleman);
      e.c.setScale(s);
      e.setAim(Math.PI + 0.1 * i);
    });

    const play = new SB.Button(this, w / 2, h * 0.72, {
      icon: 'icon_play', size: 200, color: 0x4caf50,
      onTap: () => SB.UI.fadeTo(this, 'Map')
    }).setDepth(50);
    this.tweens.add({ targets: play.parts, scale: '*=1.06', duration: 600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    SB.UI.text(this, w / 2, h * 0.72 + 128, 'PLAY', 52).setDepth(50);

    // Soldier colour.
    new SB.Button(this, w / 2 - 240, h * 0.76, {
      icon: 'icon_paint', size: 120, color: 0x8d6e63,
      onTap: () => SB.UI.fadeTo(this, 'Colour', { from: 'Title' })
    }).setDepth(50);
    SB.UI.text(this, w / 2 - 240, h * 0.76 + 84, 'COLOR', 36).setDepth(50);

    // Shortcut to the boat level until the map gets there.
    if (!SB.Progress.levelUnlocked(save, 'bath_boat')) {
      new SB.Button(this, w / 2 + 240, h * 0.76, {
        icon: SB.colourKey('icon_boat', save.colour), iconScale: 1.1, size: 120, color: 0x2e7dd7,
        onTap: () => SB.UI.fadeTo(this, 'Play', { level: 'bath_boat' })
      }).setDepth(50);
      SB.UI.text(this, w / 2 + 240, h * 0.76 + 84, 'BOATS', 36).setDepth(50);
    }

    this.add.text(w - 12, h - 8, 'v' + SB.VERSION, {
      fontFamily: SB.FONT, fontSize: '20px', color: '#ffffff', stroke: '#000000', strokeThickness: 4
    }).setOrigin(1, 1).setAlpha(0.6);

    if (this.input.keyboard) this.input.keyboard.once('keydown-SPACE', () => SB.UI.fadeTo(this, 'Map'));
  }
};
