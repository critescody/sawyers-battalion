// Level select: a floor plan of the house, rooms side by side, one node per level with stars or a lock.
SB.MapScene = class extends Phaser.Scene {
  constructor() {
    super('Map');
  }

  create() {
    const w = this.scale.width, h = this.scale.height;
    SB.UI.fadeIn(this);
    SB.UI.restartOnResize(this);
    const save = SB.Save.load();
    this.cameras.main.setBackgroundColor('#5a3e26');

    // Rooms.
    const top = 130, bottom = h - 30, roomH = bottom - top;
    const n = SB.ROOMS.length, gap = 18, roomW = (w - 60 - gap * (n - 1)) / n;
    const roomX = (i) => 30 + i * (roomW + gap);
    const g = this.add.graphics();
    g.fillStyle(0x3b2817, 1).fillRoundedRect(14, top - 16, w - 28, roomH + 32, 20);   // walls
    SB.ROOMS.forEach((room, i) => {
      const x = roomX(i);
      g.fillStyle(room.floor, 1).fillRoundedRect(x, top, roomW, roomH, 12);
      g.fillStyle(room.tile, 1);
      for (let tx = 0; tx < roomW; tx += 60) {
        for (let ty = 0; ty < roomH; ty += 60) if (((tx + ty) / 60) % 2 === 0) g.fillRect(x + tx, top + ty, Math.min(60, roomW - tx), Math.min(60, roomH - ty));
      }
      SB.UI.text(this, x + roomW / 2, top + 38, room.name, 40);
    });

    // Level nodes and the dotted path between them.
    const perRoom = {};
    const nodes = SB.MAP.map((m) => {
      const slot = perRoom[m.room] = (perRoom[m.room] || 0) + 1;
      return { m, x: roomX(m.room) + roomW * (slot === 1 ? 0.35 : 0.65), y: top + roomH * (slot === 1 ? 0.38 : 0.74) };
    });
    const path = this.add.graphics();
    for (let i = 1; i < nodes.length; i++) {
      const a = nodes[i - 1], b = nodes[i];
      const d = Phaser.Math.Distance.Between(a.x, a.y, b.x, b.y);
      for (let s = 0; s < d; s += 26) {
        const k = s / d;
        path.fillStyle(0xffffff, 0.8).fillCircle(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, 5);
      }
    }

    let suggested = null;
    nodes.forEach((node, i) => {
      const id = node.m.id;
      const open = SB.Progress.levelUnlocked(save, id);
      const stars = (save.levels[id] && save.levels[id].stars) || 0;
      if (open && !stars && !suggested) suggested = node;
      const size = 130;
      const btn = new SB.Button(this, node.x, node.y, {
        icon: open ? null : 'icon_lock', size,
        color: open ? (node.m.special ? 0xffb300 : 0x4caf50) : 0x777777,
        onTap: () => {
          if (open) SB.UI.fadeTo(this, 'Play', { level: id });
          else this.tweens.add({ targets: btn.parts, x: '+=10', duration: 50, yoyo: true, repeat: 3 });
        }
      });
      node.btn = btn;
      if (open && node.m.icon) btn.parts.push(this.add.image(node.x, node.y, node.m.icon).setScale(0.95));
      else if (open) btn.parts.push(SB.UI.text(this, node.x, node.y - 2, String(i + 1), 66));
      if (node.m.special) {
        this.add.image(node.x + 48, node.y - 48, 'star').setScale(0.7).setTint(0xffffff);
      }
      for (let s = 0; s < 3; s++) {
        this.add.image(node.x + (s - 1) * 40, node.y + 86, 'star').setScale(0.7)
          .setTint(s < stars ? 0xffffff : 0x333333).setAlpha(s < stars ? 1 : 0.6);
      }
    });
    if (suggested) {
      this.tweens.add({ targets: suggested.btn.parts, scale: '*=1.1', duration: 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    }

    // Header: home, total stars, barracks.
    new SB.Button(this, 66, 62, { icon: 'icon_home', size: 100, color: 0x2e7dd7, onTap: () => SB.UI.fadeTo(this, 'Title') });
    this.add.image(w / 2 - 40, 62, 'star').setScale(1.2);
    SB.UI.text(this, w / 2 + 10, 62, String(SB.Progress.totalStars(save)), 64).setOrigin(0, 0.5);
    const rank = SB.Progress.rank(save);
    new SB.Button(this, w - 66, 62, {
      icon: rank.hat, iconScale: 1.6, size: 100, color: 0x8d6e63,
      onTap: () => SB.UI.fadeTo(this, 'Barracks')
    });
  }
};
