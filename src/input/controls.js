// Combines touch (joystick + FIRE, multi-touch) and keyboard (WASD/arrows + Space/J).
SB.Controls = class {
  constructor(scene) {
    this.scene = scene;
    this.joy = new SB.Joystick(scene);
    this.fire = new SB.FireButton(scene);
    this.prevKeyFire = false;
    this.keys = scene.input.keyboard
      ? scene.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,SPACE,J')
      : null;

    const input = scene.input;
    input.on('pointerdown', (p, over) => {
      if (over && over.length) return;          // touched a button (e.g. pause), not the play area
      if (p.x < scene.scale.width * 0.5) this.joy.down(p);
      else this.fire.down(p);
    });
    input.on('pointermove', (p) => this.joy.move(p));
    const up = (p) => { this.joy.up(p); this.fire.up(p); };
    input.on('pointerup', up);
    input.on('pointerupoutside', up);

    // Never leave a stuck finger when the tab loses focus.
    this.onBlur = () => this.reset();
    scene.game.events.on('blur', this.onBlur);
    scene.game.events.on('hidden', this.onBlur);

    this.onResize = (size) => this.layout(size.width, size.height);
    scene.scale.on('resize', this.onResize);
    this.layout(scene.scale.width, scene.scale.height);

    scene.events.once('shutdown', () => {
      scene.game.events.off('blur', this.onBlur);
      scene.game.events.off('hidden', this.onBlur);
      scene.scale.off('resize', this.onResize);
    });
  }

  layout(w, h) {
    this.joy.layout(w, h);
    this.fire.layout(w, h);
  }

  reset() {
    this.joy.reset();
    this.fire.release();
    this.fire.pressed = false;
  }

  read() {
    let x = this.joy.vec.x;
    let y = this.joy.vec.y;
    let keyFire = false;
    const k = this.keys;
    if (k) {
      const kx = (k.D.isDown || k.RIGHT.isDown ? 1 : 0) - (k.A.isDown || k.LEFT.isDown ? 1 : 0);
      const ky = (k.S.isDown || k.DOWN.isDown ? 1 : 0) - (k.W.isDown || k.UP.isDown ? 1 : 0);
      if (kx || ky) {
        const len = Math.hypot(kx, ky);
        x = kx / len;
        y = ky / len;
      }
      keyFire = k.SPACE.isDown || k.J.isDown;
    }
    const pressed = this.fire.consumePress() || (keyFire && !this.prevKeyFire);
    this.prevKeyFire = keyFire;
    return { x, y, firing: this.fire.isDown || keyFire, pressed };
  }
};
