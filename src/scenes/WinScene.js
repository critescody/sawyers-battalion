// Celebration overlay: stars pop in one by one, then any new weapon, then any promotion.
// Tapping early skips to the end; once the button shows, one tap goes to the next level (or the map).
SB.WinScene = class extends Phaser.Scene {
  constructor() {
    super('Win');
  }

  init(data) {
    this.info = data;
  }

  create() {
    const { level, got, newWeapons, promoted } = this.info;
    const w = this.scale.width, h = this.scale.height;
    this.ready = false;
    this.cx = w / 2;
    this.cy = h * 0.47;

    this.add.rectangle(0, 0, w * 2, h * 2, 0x000000, 0.55).setOrigin(0);
    this.title = SB.UI.text(this, w / 2, h * 0.13, 'VICTORY!', 100, '#ffd400').setScale(0);
    this.tweens.add({ targets: this.title, scale: 1, duration: 400, ease: 'Back.easeOut' });

    this.confetti = this.add.particles(0, 0, 'confetti', {
      emitting: false, lifespan: { min: 900, max: 1500 }, speed: { min: 200, max: 600 },
      angle: { min: 200, max: 340 }, gravityY: 700, rotate: { start: 0, end: 720 },
      scale: { start: 1.6, end: 1 }, alpha: { start: 1, end: 0.2 },
      tint: [0xff4d4d, 0xffd400, 0x4dd2ff, 0x7cff6b, 0xff8cf0, 0xffffff], maxParticles: 300
    }).setDepth(100);

    // Build the stages, then play them in order.
    this.stages = [this.starsStage(got)];
    for (const id of newWeapons || []) this.stages.push(this.weaponStage(id));
    if (promoted >= 0) this.stages.push(this.promoStage(promoted));
    this.stages.forEach((s) => s.panel.setVisible(false));

    let t = 0;
    this.stages.forEach((s, i) => {
      this.time.delayedCall(t, () => this.showStage(i));
      t += s.duration;
    });
    this.time.delayedCall(t, () => this.showNext());

    // Next level if it's ready, otherwise back to the map.
    const save = SB.Save.load();
    const nextId = SB.Progress.nextLevel(save, level);
    this.goTo = nextId ? ['Play', { level: nextId }] : ['Map'];

    this.nextBtn = this.add.image(w / 2, h * 0.86, 'btn_next').setScale(0).setDepth(50);

    // Progress to the next rank: its hat, then stars so far / stars needed.
    const nr = SB.Progress.nextRank(save);
    if (nr) {
      const x = Math.max(150, w * 0.16), y = h * 0.86;
      this.add.image(x - 80, y, SB.colourKey(nr.hat)).setScale(2);
      this.add.image(x, y, 'star').setScale(0.55);
      SB.UI.text(this, x + 30, y, SB.Progress.totalStars(save) + '/' + nr.stars, 44).setOrigin(0, 0.5);
    }
    this.input.on('pointerdown', () => this.tap());
    if (this.input.keyboard) {
      this.input.keyboard.on('keydown-SPACE', () => this.tap());
      this.input.keyboard.on('keydown-ENTER', () => this.tap());
    }
  }

  panelBox(c) {
    const g = this.add.graphics().fillStyle(0x10200d, 0.88).fillRoundedRect(-340, -150, 680, 300, 40)
      .lineStyle(6, 0xffd400, 0.8).strokeRoundedRect(-340, -150, 680, 300, 40);
    c.add(g);
  }

  starsStage(got) {
    const panel = this.add.container(this.cx, this.cy);
    this.panelBox(panel);
    const icons = ['flag', 'heart', 'target_icon'];
    const iconScale = [0.42, 0.9, 0.7];
    const stars = [];
    got.forEach((earned, i) => {
      const x = (i - 1) * 210;
      panel.add(this.add.image(x, -20, 'star').setScale(3.2).setTint(0x333333).setAlpha(0.7));
      panel.add(this.add.image(x, 100, icons[i]).setScale(iconScale[i]).setAlpha(earned ? 1 : 0.4));
      const star = this.add.image(x, -20, 'star').setScale(earned ? 0 : 0.001).setVisible(earned);
      panel.add(star);
      stars.push(star);
    });
    return {
      panel,
      duration: 500 + 3 * 450,
      play: () => got.forEach((earned, i) => {
        if (!earned) return;
        this.time.delayedCall(400 + i * 450, () => {
          this.tweens.add({ targets: stars[i], scale: 3.2, angle: 360, duration: 450, ease: 'Back.easeOut' });
          this.confetti.explode(50, this.cx + (i - 1) * 210, this.cy - 20);
          SB.Sound.play('star', i);
        });
      }),
      finish: () => got.forEach((earned, i) => { if (earned) stars[i].setScale(3.2).setAngle(0); })
    };
  }

  weaponStage(id) {
    const panel = this.add.container(this.cx, this.cy);
    this.panelBox(panel);
    const icon = this.add.image(0, -10, 'icon_' + id).setScale(2.4);
    const word = SB.UI.text(this, 0, -115, 'NEW!', 64, '#ffd400');
    const name = SB.UI.text(this, 0, 105, SB.WEAPONS[id].name, 54);
    panel.add([icon, word, name]);
    return {
      panel,
      duration: 2200,
      play: () => {
        icon.setScale(0);
        this.tweens.add({ targets: icon, scale: 2.4, duration: 500, ease: 'Back.easeOut' });
        this.tweens.add({ targets: word, scale: 1.2, duration: 300, yoyo: true, repeat: 2 });
        this.confetti.explode(90, this.cx, this.cy);
        SB.Sound.play('unlock');
      },
      finish: () => icon.setScale(2.4)
    };
  }

  promoStage(rankI) {
    const rank = SB.RANKS[rankI];
    const panel = this.add.container(this.cx, this.cy);
    this.panelBox(panel);
    const guy = SB.playerView(this, 0, 0, SB.myColour(), { weapon: SB.Save.load().weapon, hat: rank.hat });
    guy.setAim(-0.2);
    guy.c.setPosition(-170, 120).setScale(2.6);
    const name = SB.UI.text(this, 110, -40, rank.name + '!', 64, '#ffd400');
    const heart = this.add.image(70, 60, 'heart').setScale(1.4);
    const plus = SB.UI.text(this, 150, 60, '+1', 56);
    panel.add([guy.c, name, heart, plus]);
    return {
      panel,
      duration: 2400,
      play: () => {
        // He jumps for joy, showing his new rank on his helmet.
        guy.body.y = 0;
        this.tweens.add({ targets: guy.body, y: -40, duration: 260, yoyo: true, repeat: 1, ease: 'Quad.easeOut' });
        this.tweens.add({ targets: name, scale: { from: 0, to: 1 }, duration: 400, delay: 400, ease: 'Back.easeOut' });
        SB.Sound.play('promo');
        this.time.delayedCall(600, () => this.confetti.explode(120, this.cx, this.cy));
      },
      finish: () => {
        this.tweens.killTweensOf([guy.body, name]);
        guy.body.y = 0;
        name.setScale(1);
      }
    };
  }

  showStage(i) {
    this.stages.forEach((s, j) => s.panel.setVisible(j === i));
    this.current = i;
    this.stages[i].play();
  }

  showNext() {
    this.ready = true;
    this.tweens.add({ targets: this.nextBtn, scale: 0.8, duration: 350, ease: 'Back.easeOut' });
    this.tweens.add({ targets: this.nextBtn, scale: 0.9, duration: 500, yoyo: true, repeat: -1, delay: 350 });
  }

  tap() {
    if (!this.ready) {
      // Impatient tap: jump straight to the last celebration and the button.
      this.time.removeAllEvents();
      const last = this.stages.length - 1;
      if (this.current !== last) this.showStage(last);
      this.stages[last].finish();
      this.showNext();
      return;
    }
    this.ready = false;
    this.scene.stop('Play');
    this.scene.start(this.goTo[0], this.goTo[1]);
  }
};
