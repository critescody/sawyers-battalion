// Barracks: see your soldier, rank and hat; pick a weapon; paint button opens the colour picker.
SB.BarracksScene = class extends Phaser.Scene {
  constructor() {
    super('Barracks');
  }

  create() {
    const w = this.scale.width, h = this.scale.height;
    SB.UI.fadeIn(this);
    SB.UI.restartOnResize(this);
    this.save = SB.Save.load();
    const save = this.save;
    const rankI = SB.Progress.rankIndex(save);
    const rank = SB.RANKS[rankI];

    // Canvas tent background.
    this.cameras.main.setBackgroundColor('#4f6636');
    const g = this.add.graphics();
    for (let x = 0; x < w; x += 80) g.fillStyle(0x465c30, 1).fillRect(x, 0, 40, h);
    g.fillStyle(0x000000, 0.25).fillRect(0, h * 0.8, w, h * 0.2);

    // Left: the soldier, rank name, hearts, rank ladder.
    const lx = w * 0.27;
    SB.UI.text(this, lx, 70, rank.name, 64, '#ffd400');
    this.soldierAt = [lx, h * 0.62];
    this.makeSoldier();
    const hpY = h * 0.68;
    for (let i = 0; i < rank.hp; i++) {
      this.add.image(lx - ((rank.hp - 1) * 44) / 2 + i * 44, hpY + 20, 'heart').setScale(0.9).setDepth(30);
    }
    SB.RANKS.forEach((r, i) => {
      const x = lx + (i - 1.5) * 90, y = h * 0.88;
      this.add.image(x, y, SB.colourKey(r.hat, save.colour)).setScale(2.2).setTint(i <= rankI ? 0xffffff : 0x222222).setAlpha(i <= rankI ? 1 : 0.5);
      if (i === rankI) this.add.graphics().lineStyle(5, 0xffd400, 1).strokeRoundedRect(x - 42, y - 36, 84, 72, 14);
      if (i > rankI) {
        // Stars needed for this rank, over its dark hat.
        this.add.image(x - 16, y + 4, 'star').setScale(0.42);
        SB.UI.text(this, x + 16, y + 4, String(r.stars), 34);
      }
    });

    // Right: weapon cards.
    const total = SB.Progress.totalStars(save);
    const rx = w * 0.7, cardW = Math.min(w * 0.46, 520), cardH = Math.min((h - 160) / 3 - 16, 150);
    this.cards = SB.WEAPON_ORDER.map((id, i) => {
      const wpn = SB.WEAPONS[id];
      const y = 130 + cardH / 2 + i * (cardH + 16);
      const open = total >= wpn.unlockStars;
      const card = this.add.graphics();
      const icon = this.add.image(rx - cardW * 0.18, y, 'icon_' + id).setScale(Math.min(1.3, cardH / 80));
      const name = SB.UI.text(this, rx + cardW * 0.26, y, wpn.name, 44);
      if (!open) {
        icon.setTint(0x222222).setAlpha(0.6);
        name.setAlpha(0.4);
        this.add.image(rx + cardW * 0.18, y, 'icon_lock').setScale(0.6);
        this.add.image(rx + cardW * 0.32, y, 'star').setScale(0.8);
        SB.UI.text(this, rx + cardW * 0.42, y, String(wpn.unlockStars), 44).setOrigin(0, 0.5);
        name.setVisible(false);
      }
      const hit = this.add.zone(rx, y, cardW, cardH).setInteractive({ useHandCursor: true });
      hit.on('pointerdown', () => {
        if (!open) {
          this.tweens.add({ targets: [icon], x: '+=8', duration: 50, yoyo: true, repeat: 3 });
          return;
        }
        save.weapon = id;
        SB.Save.write(save);
        this.drawCards();
        this.makeSoldier();
      });
      return { id, card, x: rx, y, open };
    });
    this.cardW = cardW;
    this.cardH = cardH;
    this.drawCards();

    new SB.Button(this, 66, 62, { icon: 'icon_back', size: 100, color: 0x2e7dd7, onTap: () => SB.UI.fadeTo(this, 'Map') });
    new SB.Button(this, lx + 210, 70, { icon: 'icon_paint', size: 96, color: 0x8d6e63, onTap: () => SB.UI.fadeTo(this, 'Colour', { from: 'Barracks' }) });
    if (this.input.keyboard) this.input.keyboard.once('keydown-ESC', () => SB.UI.fadeTo(this, 'Map'));
  }

  drawCards() {
    for (const c of this.cards) {
      const sel = c.id === this.save.weapon;
      c.card.clear()
        .fillStyle(0x000000, 0.3).fillRoundedRect(c.x - this.cardW / 2 + 6, c.y - this.cardH / 2 + 8, this.cardW, this.cardH, 18)
        .fillStyle(c.open ? 0x6d5a3a : 0x3a3a3a, 1).fillRoundedRect(c.x - this.cardW / 2, c.y - this.cardH / 2, this.cardW, this.cardH, 18)
        .lineStyle(sel ? 8 : 3, sel ? 0xffd400 : 0x2a2a2a, 1)
        .strokeRoundedRect(c.x - this.cardW / 2, c.y - this.cardH / 2, this.cardW, this.cardH, 18);
    }
  }

  makeSoldier() {
    if (this.soldier) this.soldier.destroy();
    const rank = SB.Progress.rank(this.save);
    this.soldier = new SB.SoldierView(this, this.soldierAt[0], this.soldierAt[1], this.save.colour, { weapon: this.save.weapon, hat: rank.hat });
    this.soldier.c.setScale(3.6).setDepth(20);
    this.soldier.setAim(-0.1);
  }
};
