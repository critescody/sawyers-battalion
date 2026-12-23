// Pause overlay on top of a paused Play scene: resume, restart, quit, sound, hold-to-reset.
SB.PauseScene = class extends Phaser.Scene {
  constructor() {
    super('Pause');
  }

  init(data) {
    this.level = data.level;
  }

  create() {
    const w = this.scale.width, h = this.scale.height;
    const save = SB.Save.load();
    this.add.rectangle(0, 0, w, h, 0x000000, 0.6).setOrigin(0).setInteractive();   // swallow taps behind
    SB.UI.text(this, w / 2, h * 0.16, 'PAUSED', 90, '#ffd400');

    const play = this.scene.get('Play');
    const y = h * 0.45, gap = Math.min(220, w / 5);
    new SB.Button(this, w / 2 - gap * 1.5, y, { icon: 'icon_play', size: 170, color: 0x4caf50, onTap: () => this.resume() });
    new SB.Button(this, w / 2 - gap * 0.5, y, {
      icon: 'icon_restart', size: 150, color: 0xff9800,
      onTap: () => { this.scene.stop(); play.scene.restart({ level: this.level }); }
    });
    new SB.Button(this, w / 2 + gap * 0.5, y, {
      icon: 'icon_home', size: 150, color: 0x2e7dd7,
      onTap: () => { this.scene.stop('Play'); this.scene.start('Map'); }
    });
    const sound = new SB.Button(this, w / 2 + gap * 1.5, y, {
      icon: save.sound ? 'icon_sound_on' : 'icon_sound_off', size: 150, color: 0x8d8d8d,
      onTap: () => {
        const s = SB.Save.load();
        s.sound = !s.sound;
        SB.Save.write(s);
        SB.soundOn = s.sound;
        sound.setIcon(s.sound ? 'icon_sound_on' : 'icon_sound_off');
      }
    });

    // Reset progress: small, low, and needs a 2-second hold.
    new SB.HoldButton(this, w / 2, h * 0.8, {
      icon: 'icon_trash', size: 100, color: 0xc62828, ms: 2000,
      onConfirm: () => {
        SB.Save.reset();
        this.scene.stop('Play');
        this.scene.start('Title');
      }
    });

    if (this.input.keyboard) {
      this.input.keyboard.once('keydown-ESC', () => this.resume());
      this.input.keyboard.once('keydown-P', () => this.resume());
    }
  }

  resume() {
    this.scene.stop();
    this.scene.resume('Play');
  }
};
