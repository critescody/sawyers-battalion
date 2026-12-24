// Big FIRE button. Any touch on the right half of the screen counts.
// Tap = one shot; hold = repeat. A tap shorter than one frame still fires.
SB.FireButton = class {
  constructor(scene) {
    this.ids = new Set();
    this.pressed = false;
    // See-through, so enemies and targets behind it stay visible.
    this.btn = scene.add.image(0, 0, 'fire_btn').setScrollFactor(0).setDepth(SB.DEPTH.hud).setAlpha(SB.FireButton.IDLE);
    this.label = scene.add.text(0, 0, 'FIRE', {
      fontFamily: SB.FONT, fontSize: '44px', color: '#ffffff', stroke: '#7a140e', strokeThickness: 8
    }).setOrigin(0.5).setScrollFactor(0).setDepth(SB.DEPTH.hud + 1).setAlpha(SB.FireButton.IDLE);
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
    this.btn.setScale(0.9).setAlpha(SB.FireButton.DOWN);
    this.label.setScale(0.9).setAlpha(SB.FireButton.DOWN);
  }

  up(p) {
    if (!this.ids.delete(p.id)) return;
    if (this.ids.size === 0) this.release();
  }

  release() {
    this.ids.clear();
    this.btn.setScale(1).setAlpha(SB.FireButton.IDLE);
    this.label.setScale(1).setAlpha(SB.FireButton.IDLE);
  }

  consumePress() {
    const v = this.pressed;
    this.pressed = false;
    return v;
  }
};

SB.FireButton.IDLE = 0.38;   // how solid the button looks when not pressed
SB.FireButton.DOWN = 0.6;
