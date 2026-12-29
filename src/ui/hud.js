// In-play HUD: hearts, bonus-target counter, wave counter, flag arrow, pause button, version.
SB.Hud = class {
  constructor(scene, maxHp, targetCount, onPause) {
    this.scene = scene;
    const fixed = (o) => o.setScrollFactor(0).setDepth(SB.DEPTH.hud);
    const small = { fontFamily: SB.FONT, fontSize: '22px', color: '#ffffff', stroke: '#000000', strokeThickness: 5 };

    this.hearts = [];
    for (let i = 0; i < maxHp; i++) this.hearts.push(fixed(scene.add.image(40 + i * 50, 42, 'heart')));

    const castles = scene.level && scene.level.targetKind === 'castle';
    this.iconScale = castles ? 0.34 : 0.75;
    this.targetIcon = fixed(scene.add.image(0, 44, castles ? 'castle' : 'target_icon').setScale(this.iconScale));
    this.targetText = fixed(scene.add.text(0, 44, '', {
      fontFamily: SB.FONT, fontSize: '48px', color: '#ffffff', stroke: '#000000', strokeThickness: 8
    }).setOrigin(0, 0.5));
    this.targetCount = targetCount;
    this.setTargets(0);

    this.waveText = fixed(scene.add.text(0, 52, '', {
      fontFamily: SB.FONT, fontSize: '44px', color: '#ffffff', stroke: '#000000', strokeThickness: 8
    }).setOrigin(1, 0.5));

    this.pauseBtn = new SB.Button(scene, 0, 0, { icon: 'icon_pause', size: 84, color: 0x5d6d7e, onTap: onPause })
      .setScrollFactor(0).setDepth(SB.DEPTH.hud + 2);
    this.ver = fixed(scene.add.text(0, 0, 'v' + SB.VERSION, small).setOrigin(1, 1).setAlpha(0.6));

    this.arrow = fixed(scene.add.image(0, 0, 'arrow').setVisible(false));
    scene.tweens.add({ targets: this.arrow, scale: 1.25, duration: 350, yoyo: true, repeat: -1 });
    this.enemyArrow = fixed(scene.add.image(0, 0, 'arrow').setVisible(false).setTint(0xff6a5a).setScale(0.8));

    this.onResize = (size) => this.layout(size.width, size.height);
    scene.scale.on('resize', this.onResize);
    scene.events.once('shutdown', () => scene.scale.off('resize', this.onResize));
    this.layout(scene.scale.width, scene.scale.height);
  }

  layout(w, h) {
    const tx = 40 + this.hearts.length * 50 + 30;
    this.targetIcon.setX(tx);
    this.targetText.setX(tx + 34);
    this.pauseBtn.setPosition(w - 56, 52);
    this.waveText.setX(w - 120);
    this.ver.setPosition(w - 20, h - 8);
  }

  setHp(hp) {
    this.hearts.forEach((img, i) => {
      const full = i < hp;
      if (full !== (img.texture.key === 'heart')) {
        img.setTexture(full ? 'heart' : 'heart_empty');
        this.scene.tweens.add({ targets: img, scale: { from: 1.6, to: 1 }, duration: 250 });
      }
    });
  }

  // "WAVE 2/5"; after the last wave it turns green.
  setWave(n, total, cleared) {
    this.waveText.setText('WAVE ' + n + '/' + total).setColor(cleared ? '#7cff6b' : '#ffffff');
    this.scene.tweens.add({ targets: this.waveText, scale: { from: 1.5, to: 1 }, duration: 300, ease: 'Back.easeOut' });
  }

  setTargets(n) {
    this.targetText.setText(n + '/' + this.targetCount);
    if (n > 0) {
      this.scene.tweens.add({ targets: this.targetText, scale: { from: 1.5, to: 1 }, duration: 250 });
      this.scene.tweens.add({ targets: this.targetIcon, scale: { from: this.iconScale * 1.45, to: this.iconScale }, duration: 250 });
    }
  }

  // Boss health bar across the top: frac 0..1, or null to take it away.
  setBoss(frac) {
    const scene = this.scene, w = scene.scale.width;
    if (frac === null) { if (this.boss) { this.boss.destroy(); this.boss = null; } return; }
    if (!this.boss) {
      const bw = Math.min(520, w * 0.42);
      const back = scene.add.rectangle(0, 0, bw + 10, 34, 0x000000, 0.75).setStrokeStyle(4, 0xffffff);
      this.bossFill = scene.add.rectangle(-bw / 2, 0, bw, 24, 0xff4030).setOrigin(0, 0.5);
      const label = scene.add.text(0, 0, 'BOSS', { fontFamily: SB.FONT, fontSize: '24px', color: '#ffffff', stroke: '#000000', strokeThickness: 5 }).setOrigin(0.5);
      this.boss = scene.add.container(w / 2, 110, [back, this.bossFill, label]).setScrollFactor(0).setDepth(SB.DEPTH.hud);
      this.bossW = bw;
    }
    this.bossFill.width = this.bossW * frac;
  }

  // A smaller red arrow at the screen edge toward the nearest enemy plane (null hides it).
  pointEnemy(x, y) {
    this.edgeArrow(this.enemyArrow, x, y);
  }

  // Points an arrow at the edge of the screen toward an off-screen world point.
  pointAt(x, y) {
    this.edgeArrow(this.arrow, x, y);
  }

  edgeArrow(arrow, x, y) {
    const cam = this.scene.cameras.main;
    const view = cam.worldView;
    if (x === null || view.contains(x, y)) {
      arrow.setVisible(false);
      return;
    }
    const w = this.scene.scale.width, h = this.scene.scale.height;
    const cx = w / 2, cy = h / 2;
    const ang = Math.atan2(y - (view.y + view.height / 2), x - (view.x + view.width / 2));
    const m = 60;
    const dx = Math.cos(ang), dy = Math.sin(ang);
    const t = Math.min(Math.abs((cx - m) / (dx || 1e-6)), Math.abs((cy - m) / (dy || 1e-6)));
    arrow.setVisible(true).setPosition(cx + dx * t, cy + dy * t).setRotation(ang);
  }
};
