// Floating joystick: appears where the left thumb lands, rests bottom-left when idle.
SB.Joystick = class {
  constructor(scene) {
    this.radius = 90;
    this.deadZone = 0.15;
    this.id = null;
    this.vec = { x: 0, y: 0 };
    this.base = scene.add.image(0, 0, 'joy_base').setScrollFactor(0).setDepth(SB.DEPTH.hud);
    this.knob = scene.add.image(0, 0, 'joy_knob').setScrollFactor(0).setDepth(SB.DEPTH.hud + 1);
    this.idle();
  }

  layout(w, h) {
    this.homeX = 180;
    this.homeY = h - 180;
    if (this.id === null) this.idle();
  }

  idle() {
    this.base.setPosition(this.homeX || 0, this.homeY || 0).setAlpha(0.5);
    this.knob.setPosition(this.homeX || 0, this.homeY || 0).setAlpha(0.5);
  }

  down(p) {
    if (this.id !== null) return;
    this.id = p.id;
    this.ox = p.x;
    this.oy = p.y;
    this.base.setPosition(p.x, p.y).setAlpha(1);
    this.knob.setAlpha(1);
    this.move(p);
  }

  move(p) {
    if (p.id !== this.id) return;
    let dx = p.x - this.ox;
    let dy = p.y - this.oy;
    const len = Math.hypot(dx, dy);
    if (len > this.radius) {
      dx = (dx / len) * this.radius;
      dy = (dy / len) * this.radius;
    }
    this.knob.setPosition(this.ox + dx, this.oy + dy);
    const mag = Math.min(len, this.radius) / this.radius;
    if (mag < this.deadZone) {
      this.vec.x = this.vec.y = 0;
    } else {
      this.vec.x = dx / this.radius;
      this.vec.y = dy / this.radius;
    }
  }

  up(p) {
    if (p.id !== this.id) return;
    this.reset();
  }

  reset() {
    this.id = null;
    this.vec.x = this.vec.y = 0;
    this.idle();
  }
};
