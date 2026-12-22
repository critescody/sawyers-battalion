// Big FIRE button. Any touch on the right half of the screen counts.
// Tap = one shot; hold = repeat. A tap shorter than one frame still fires.
SB.FireButton = class {
  constructor(scene) {
    this.ids = new Set();
    this.pressed = false;
    this.btn = scene.add.image(0, 0, 'fire_btn').setScrollFactor(0).setDepth(SB.DEPTH.hud);
    this.label = scene.add.text(0, 0, 'FIRE', {
      fontFamily: SB.FONT, fontSize: '44px', color: '#ffffff', stroke: '#7a140e', strokeThickness: 8
    }).setOrigin(0.5).setScrollFactor(0).setDepth(SB.DEPTH.hud + 1);
  }

  layout(w, h) {
    this.btn.setPosition(w - 170, h - 170);
    this.label.setPosition(w - 170, h - 170 + 62);
  }

  get isDown() {
    return this.ids.size > 0;
  }

  down(p) {
    this.ids.add(p.id);
    this.pressed = true;
    this.btn.setScale(0.9);
    this.label.setScale(0.9);
  }

  up(p) {
    if (!this.ids.delete(p.id)) return;
    if (this.ids.size === 0) this.release();
  }

  release() {
    this.ids.clear();
    this.btn.setScale(1);
    this.label.setScale(1);
  }

  consumePress() {
    const v = this.pressed;
    this.pressed = false;
    return v;
  }
};
