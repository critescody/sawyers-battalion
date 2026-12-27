// The visible soldier. Layout (all origins at the feet):
//   c (container, follows the physics body)
//     shadow            stays on the ground
//     body (container)  base + figure + hat + arms/weapon; hops, rocks and falls over
// The physics body lives on a separate invisible sprite; call sync() after physics each frame.
// colour: a player colour (data/player.js) or 'tan'.
// opts: { weapon: 'rifle' | 'bazooka' | 'flamer' | 'none', hat: texture key or undefined (built-in helmet), bare: no helmet }
SB.SoldierView = class {
  constructor(scene, x, y, colour, opts) {
    const S = SB.SOLDIER;
    opts = opts || {};
    this.scene = scene;
    this.left = false;
    this.gunBehind = false;
    this.aim = 0;
    this.down = false;
    this.muzzleLen = (SB.WEAPONS[opts.weapon || 'rifle'] || { muzzle: 30 }).muzzle;

    // Toy-hop state.
    this.hopPhase = 0;
    this.hopAmp = 0;
    this.lastX = x;
    this.lastY = y;

    this.shadow = scene.add.image(2, 2, 'shadow_soldier');
    this.base = scene.add.image(0, 0, 'base_' + colour).setOrigin(0.5, S.baseCY / S.baseH);
    this.figure = scene.add.image(0, 4, 'fig_' + colour + (opts.hat || opts.bare ? '_bare' : '')).setOrigin(0.5, 1);
    this.gun = scene.add.image(S.shoulderX, S.shoulderY, 'gun_' + colour + '_' + (opts.weapon || 'rifle'))
      .setOrigin(S.gunPivotX / S.gunW, 0.5);
    this.parts = [this.base, this.figure];
    if (opts.hat) {
      this.hat = scene.add.image(S.headX, S.headY, SB.colourKey(opts.hat, colour === 'tan' ? 'green' : colour)).setOrigin(S.hatHeadX / S.hatW, S.hatHeadY / S.hatH);
      this.parts.push(this.hat);
    }
    this.parts.push(this.gun);
    this.body = scene.add.container(0, 0, this.parts);
    this.c = scene.add.container(x, y, [this.shadow, this.body]);
    this.sync(x, y);
  }

  // Follow the physics body; with dt (ms) it also works out speed and plays the hop.
  sync(x, y, dt) {
    if (this.down) return;
    this.c.setPosition(x, y);
    this.c.setDepth(SB.DEPTH.unit + y / 1000);   // lower on screen draws in front
    if (dt) {
      const speed = (Phaser.Math.Distance.Between(x, y, this.lastX, this.lastY) / dt) * 1000;
      this.hop(dt, speed, x - this.lastX);
    }
    this.lastX = x;
    this.lastY = y;
  }

  // Plastic army men can't walk, so they hop and rock from side to side on their bases.
  hop(dt, speed, dx) {
    const moving = speed > 25;
    const target = moving ? Math.min(1, speed / 180) : 0;
    this.hopAmp += (target - this.hopAmp) * Math.min(1, dt / 90);
    const hz = Phaser.Math.Clamp(speed / 75, 2.6, 4.6);          // faster when running
    if (this.hopAmp > 0.01) this.hopPhase += (dt / 1000) * Math.PI * hz;
    const s = Math.sin(this.hopPhase);
    const lift = Math.abs(s);                                      // one hop per half turn
    const a = this.hopAmp;
    this.body.y = -11 * a * lift;
    this.body.rotation = a * (0.13 * s + 0.06 * Math.sign(dx));    // rock side to side, lean into the move
    const squash = a * Math.pow(1 - lift, 6) * 0.09;               // squash a little on landing
    this.body.setScale(1 + squash * 0.6, 1 - squash);
    this.shadow.setScale(1 - 0.25 * a * lift);
  }

  setAim(a) {
    const S = SB.SOLDIER;
    this.aim = a;
    const cos = Math.cos(a);
    if (Math.abs(cos) > 0.15) this.left = cos < 0;
    this.figure.setFlipX(this.left);
    if (this.hat) this.hat.setFlipX(this.left).setX(this.left ? -S.headX : S.headX)
      .setOrigin((this.left ? S.hatW - S.hatHeadX : S.hatHeadX) / S.hatW, S.hatHeadY / S.hatH);
    this.gun.setFlipY(this.left);
    this.gun.x = this.left ? -S.shoulderX : S.shoulderX;
    this.gun.rotation = a;
    // Aiming away from the camera puts the weapon behind the body.
    const behind = Math.sin(a) < -0.5;
    if (behind !== this.gunBehind) {
      this.gunBehind = behind;
      if (behind) this.body.moveBelow(this.gun, this.figure);
      else this.body.bringToTop(this.gun);
    }
  }

  // Weapon tip: `x,y` where it is drawn, `gx,gy` the matching point on the ground.
  muzzle() {
    const S = SB.SOLDIER;
    const dx = this.gun.x + Math.cos(this.aim) * this.muzzleLen;
    const dy = Math.sin(this.aim) * this.muzzleLen;
    return { x: this.c.x + dx, y: this.c.y + S.shoulderY + dy, gx: this.c.x + dx, gy: this.c.y + dy };
  }

  // Knocked over by a shot travelling at angle `dir`: shoved back, jolted up, falls sideways with
  // gravity, bounces on the table, settles, then fades. cb: { push (px slid back), onLand, onDone }.
  knockDown(dir, cb) {
    cb = cb || {};
    const scene = this.scene;
    const b = this.body;
    this.down = true;
    scene.tweens.killTweensOf([this.c, b, this.shadow]);
    b.setScale(1);
    b.rotation = 0;
    b.y = 0;
    this.shadow.setScale(1);

    const cos = Math.cos(dir), sin = Math.sin(dir);
    const push = cb.push !== undefined ? cb.push : SB.rand(34, 48);
    scene.tweens.add({ targets: this.c, x: this.c.x + cos * push, y: this.c.y + sin * push, duration: 520, ease: 'Cubic.easeOut' });

    const land = () => {
      this.c.setDepth(SB.DEPTH.down + this.c.y / 10000);
      if (cb.onLand) cb.onLand(this.c.x, this.c.y);
    };
    // Always falls sideways (reads clearly from this angle): the way the shot was going,
    // or either way at random if the shot came straight up or down the screen.
    const side = Math.abs(cos) > 0.2 ? Math.sign(cos) : (Math.random() < 0.5 ? -1 : 1);
    const flat = side * SB.rand(84, 94);
    const steps = [
      { y: -16, angle: side * 14, duration: 110, ease: 'Quad.easeOut' },
      { y: 0, angle: flat, duration: 250, ease: 'Quad.easeIn', onComplete: land },
      { y: -7, angle: flat - side * 20, duration: 110, ease: 'Quad.easeOut' },
      { y: 0, angle: flat, duration: 120, ease: 'Quad.easeIn' },
      { angle: flat - side * 6, duration: 70, ease: 'Sine.easeOut' },
      { angle: flat, duration: 80, ease: 'Sine.easeIn' }
    ];
    scene.tweens.add({ targets: this.shadow, scaleX: 1.7, x: side * 34, duration: 360, ease: 'Quad.easeIn' });    scene.tweens.chain({
      targets: b,
      tweens: steps,
      onComplete: () => {
        scene.tweens.add({
          targets: this.c, alpha: 0, delay: 900, duration: 450,
          onComplete: () => { this.c.destroy(); if (cb.onDone) cb.onDone(); }
        });
      }
    });
  }

  setTint(col) {
    for (const p of this.parts) p.setTint(col);
  }

  clearTint() {
    for (const p of this.parts) p.clearTint();
  }

  destroy() {
    this.c.destroy();
  }
};

// Height above the ground that bullets fly at (shoulder height).
SB.GUN_HEIGHT = -SB.SOLDIER.shoulderY;
