// Pick your soldier's colour: big swatches, one tap chooses, a live preview shows it.
// Opened from the title screen and the barracks ({ from: 'Title' | 'Barracks' }); back returns there.
SB.ColourScene = class extends Phaser.Scene {
  constructor() {
    super('Colour');
  }

  init(data) {
    this.from = (data && data.from) || 'Title';
  }

  create() {
    const w = this.scale.width, h = this.scale.height;
    SB.UI.fadeIn(this);
    SB.UI.restartOnResize(this);
    this.save = SB.Save.load();
    this.t = 0;
    // After leaving, drop the figure pictures of colours not chosen (the page is gone by then).
    this.events.once('shutdown', () => setTimeout(() => {
      const keep = SB.Save.load().colour, tx = SB.game.textures;
      for (const k of tx.getTextureKeys()) {
        const c = k.split('_')[1];
        if (k.startsWith('trooper_') && c !== keep && c !== 'tan') tx.remove(k);
      }
    }, 0));

    // Canvas tent background, like the barracks.
    this.cameras.main.setBackgroundColor('#4f6636');
    const g = this.add.graphics();
    for (let x = 0; x < w; x += 80) g.fillStyle(0x465c30, 1).fillRect(x, 0, 40, h);
    g.fillStyle(0x000000, 0.25).fillRect(0, h * 0.8, w, h * 0.2);
    SB.UI.text(this, w / 2 + 40, 62, 'PICK YOUR COLOR', 56, '#ffd400');

    // Left: the preview, with his tank and plane.
    this.previewAt = [w * 0.22, h * 0.7];
    // Paint every colour's preview now, while the page fades in, so a tap just swaps pictures.
    for (const id of SB.COLOUR_ORDER) SB.Trooper.ensure(this, this.previewLook(id));
    this.add.image(this.previewAt[0], this.previewAt[1] + 4, 'shadow_soldier').setScale(4.2, 3.6).setAlpha(0.6);
    this.makePreview();

    // Right: one big swatch per colour, 4 on the top row and 3 below.
    const ids = SB.COLOUR_ORDER;
    const left = w * 0.42, right = w - 40, size = Math.min(140, (right - left) / 4 - 20);
    this.size = size;
    this.swatches = ids.map((id, i) => {
      const row = i < 4 ? 0 : 1, col = row ? i - 4 : i, perRow = row ? 3 : 4;
      const x = left + ((right - left) * (col + 0.5)) / perRow;
      const y = h * (row ? 0.64 : 0.36);
      const gfx = this.add.graphics();
      const hit = this.add.zone(x, y, size + 20, size + 20).setInteractive({ useHandCursor: true });
      hit.on('pointerdown', () => this.choose(id));
      return { id, x, y, gfx };
    });
    this.drawSwatches();

    new SB.Button(this, 66, 62, { icon: 'icon_back', size: 100, color: 0x2e7dd7, onTap: () => this.back() });
    if (this.input.keyboard) {
      this.input.keyboard.on('keydown-ESC', () => this.back());
      this.input.keyboard.on('keydown-ENTER', () => this.back());
      const step = (d) => {
        const i = ids.indexOf(this.save.colour);
        this.choose(ids[(i + d + ids.length) % ids.length]);
      };
      this.input.keyboard.on('keydown-LEFT', () => step(-1));
      this.input.keyboard.on('keydown-RIGHT', () => step(1));
      this.input.keyboard.on('keydown-A', () => step(-1));
      this.input.keyboard.on('keydown-D', () => step(1));
    }
  }

  back() {
    SB.UI.fadeTo(this, this.from);
  }

  choose(id) {
    if (id === this.save.colour) return;
    this.save.colour = id;
    SB.Save.write(this.save);
    SB.Sound.play('tap');
    this.drawSwatches();
    this.makePreview();
    this.preview.c.setScale(3.0);
    this.tweens.add({ targets: this.preview.c, scale: 3.8, duration: 260, ease: 'Back.easeOut' });
  }

  drawSwatches() {
    const r = this.size / 2;
    for (const s of this.swatches) {
      const c = SB.PLAYER_COLOURS[s.id], sel = s.id === this.save.colour;
      s.gfx.clear()
        .fillStyle(0x000000, 0.3).fillCircle(s.x + 6, s.y + 8, r)
        .fillStyle(sel ? 0xffd400 : 0x2a2a2a, 1).fillCircle(s.x, s.y, r + (sel ? 10 : 4))
        .fillStyle(c.dark, 1).fillCircle(s.x, s.y, r)
        .fillStyle(c.main, 1).fillCircle(s.x, s.y, r - 8)
        .fillStyle(c.light, 0.55).fillEllipse(s.x - r * 0.3, s.y - r * 0.38, r * 0.8, r * 0.36);
      if (sel) {   // check mark
        s.gfx.lineStyle(14, 0xffffff, 1).beginPath()
          .moveTo(s.x - r * 0.38, s.y + r * 0.02).lineTo(s.x - r * 0.08, s.y + r * 0.32).lineTo(s.x + r * 0.42, s.y - r * 0.3).strokePath();
      }
    }
  }

  // Must match what SB.playerView asks for in makePreview().
  previewLook(colour) {
    const rank = SB.Progress.rank(this.save);
    return { colour, weapon: this.save.weapon, head: 'swat', rank: Math.max(0, SB.RANKS.indexOf(rank)), R: 2.6, rows: [7, 0], still: true };
  }

  makePreview() {
    if (this.preview) this.preview.destroy();
    if (this.rides) this.rides.forEach((r) => r.destroy());
    const col = this.save.colour, [x, y] = this.previewAt;
    const rank = SB.Progress.rank(this.save);
    // Standing, in the two facings it turns between: small and quick to paint, sharp at this size.
    this.preview = SB.playerView(this, x, y, col, { weapon: this.save.weapon, hat: rank.hat, rows: [7, 0], still: true, R: 2.6 });
    this.preview.c.setScale(3.8).setDepth(20);
    this.preview.setAim(-0.1);
    const ry = this.scale.height * 0.9;
    this.rides = [
      this.add.image(x - 80, ry, SB.colourKey('icon_tank', col)).setScale(0.9),
      this.add.image(x + 80, ry, SB.colourKey('icon_plane', col)).setScale(0.9)
    ];
  }

  update(time, delta) {
    // Look around and bob a little, so the preview feels alive.
    this.t += delta;
    const p = this.preview;
    if (!p) return;
    p.setAim(-0.1 + Math.sin(this.t / 1100) * 0.45);
    p.body.y = -Math.abs(Math.sin(this.t / 420)) * 3;
  }
};
