// Level select: a floor plan of the house (rooms side by side) above the garden outside,
// one node per level with stars or a lock.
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

    // House rooms side by side, the garden in a strip below.
    const top = 130, bottom = h - 24, stripGap = 14;
    const houseH = Math.round((bottom - top - stripGap) / 2), gardenTop = top + houseH + stripGap, gardenH = bottom - gardenTop;
    const inside = SB.ROOMS.filter((r) => !r.outside);
    const gap = 18, roomW = (w - 60 - gap * (inside.length - 1)) / inside.length;
    const g = this.add.graphics();
    g.fillStyle(0x3b2817, 1).fillRoundedRect(14, top - 14, w - 28, houseH + 28, 20);   // walls
    const box = {};
    SB.ROOMS.forEach((room, i) => {
      const b = room.outside
        ? { x: 30, y: gardenTop, w: w - 60, h: gardenH }
        : { x: 30 + inside.indexOf(room) * (roomW + gap), y: top, w: roomW, h: houseH };
      box[i] = b;
      g.fillStyle(room.floor, 1).fillRoundedRect(b.x, b.y, b.w, b.h, 12);
      g.fillStyle(room.tile, 1);
      if (room.outside) {                                                // mown stripes
        for (let tx = 0; tx < b.w; tx += 120) g.fillRect(b.x + tx, b.y + 6, Math.min(60, b.w - tx), b.h - 12);
      } else {
        for (let tx = 0; tx < b.w; tx += 60) {
          for (let ty = 0; ty < b.h; ty += 60) if (((tx + ty) / 60) % 2 === 0) g.fillRect(b.x + tx, b.y + ty, Math.min(60, b.w - tx), Math.min(60, b.h - ty));
        }
      }
      if (room.outside) SB.UI.text(this, b.x + 20, b.y + 30, room.name, 34).setOrigin(0, 0.5);
      else SB.UI.text(this, b.x + b.w / 2, b.y + 30, room.name, 34);
    });

    // Level nodes, spread across their room (the garden runs right to left), and the dotted path.
    const count = {}, slot = {};
    SB.MAP.forEach((m) => { count[m.room] = (count[m.room] || 0) + 1; });
    const nodes = SB.MAP.map((m) => {
      const b = box[m.room], k = slot[m.room] = (slot[m.room] || 0) + 1, c = count[m.room];
      const f = (k - 0.5) / c, across = SB.ROOMS[m.room].outside ? 1 - f : f;
      return { m, x: b.x + b.w * (0.12 + 0.76 * across), y: b.y + b.h * 0.52 };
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
      const size = Math.min(120, houseH * 0.44);
      const btn = new SB.Button(this, node.x, node.y, {
        icon: open ? null : 'icon_lock', size,
        color: open ? (node.m.special ? 0xffb300 : 0x4caf50) : 0x777777,
        onTap: () => {
          if (open) SB.UI.fadeTo(this, 'Play', { level: id });
          else this.tweens.add({ targets: btn.parts, x: '+=10', duration: 50, yoyo: true, repeat: 3 });
        }
      });
      node.btn = btn;
      if (open && node.m.icon) btn.parts.push(this.add.image(node.x, node.y, SB.colourKey(node.m.icon, save.colour)).setScale(0.95 * size / 130));
      else if (open) btn.parts.push(SB.UI.text(this, node.x, node.y - 2, String(i + 1), Math.round(size * 0.5)));
      if (node.m.special) {
        this.add.image(node.x + size * 0.37, node.y - size * 0.37, 'star').setScale(0.7).setTint(0xffffff);
      }
      for (let s = 0; s < 3; s++) {
        this.add.image(node.x + (s - 1) * 36, node.y + size * 0.5 + 20, 'star').setScale(0.6)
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
      icon: SB.colourKey(rank.hat, save.colour), iconScale: 1.6, size: 100, color: 0x8d6e63,
      onTap: () => SB.UI.fadeTo(this, 'Barracks')
    });
  }
};
