// Shared UI pieces: big round icon buttons, a hold-to-confirm button, stencil title text.
SB.UI = {};

SB.UI.text = function (scene, x, y, str, size, color, stroke) {
  return scene.add.text(x, y, str, {
    fontFamily: SB.FONT, fontSize: size + 'px', color: color || '#ffffff',
    stroke: stroke || '#000000', strokeThickness: Math.max(4, Math.round(size / 8))
  }).setOrigin(0.5);
};

// Round button: tinted base + icon image (or any texture). Plain images, no container,
// so it also works fixed to the screen (setScrollFactor(0)) during play.
SB.Button = class {
  constructor(scene, x, y, opts) {
    this.scene = scene;
    this.size = opts.size || 120;
    this.bg = scene.add.image(x, y, 'btn_round').setTint(opts.color || 0x4caf50);
    this.icon = opts.icon ? scene.add.image(x, y, opts.icon) : null;   // icon is optional
    this.iconScale = (opts.iconScale !== undefined ? opts.iconScale : 0.55) * this.size / 100;
    this.parts = this.icon ? [this.bg, this.icon] : [this.bg];
    this.setScale(1);
    this.bg.setInteractive({ useHandCursor: true });
    // A tap must start and end on the button, so a finger lifting after a screen change does nothing.
    this.pressed = false;
    this.bg.on('pointerdown', (p, lx, ly, ev) => {
      this.pressed = true;
      this.setScale(0.9);
      if (ev) ev.stopPropagation();
      if (opts.onDown) opts.onDown();
    });
    this.bg.on('pointerup', () => {
      this.setScale(1);
      if (!this.pressed) return;
      this.pressed = false;
      SB.Sound.play('tap');
      if (opts.onTap) opts.onTap();
    });
    this.bg.on('pointerout', () => {
      this.pressed = false;
      this.setScale(1);
      if (opts.onCancel) opts.onCancel();
    });
  }

  setScale(k) {
    this.bg.setScale((this.size / 200) * k);
    if (this.icon) this.icon.setScale(this.iconScale * k);
    return this;
  }

  setPosition(x, y) {
    for (const p of this.parts) p.setPosition(x, y);
    return this;
  }

  setDepth(d) {
    this.bg.setDepth(d);
    if (this.icon) this.icon.setDepth(d + 0.1);
    return this;
  }

  setScrollFactor(f) {
    for (const p of this.parts) p.setScrollFactor(f);
    return this;
  }

  setIcon(key) {
    if (this.icon) this.icon.setTexture(key);
    return this;
  }

  setVisible(v) {
    for (const p of this.parts) p.setVisible(v);
    return this;
  }
};

// Must be held for `ms` to fire. A ring fills while held; letting go early cancels.
SB.HoldButton = class extends SB.Button {
  constructor(scene, x, y, opts) {
    const ms = opts.ms || 2000;
    let timer = null, start = 0;
    const ring = scene.add.graphics();
    const stop = () => {
      if (timer) timer.remove();
      timer = null;
      ring.clear();
    };
    super(scene, x, y, Object.assign({}, opts, {
      onDown: () => {
        stop();
        start = scene.time.now;
        timer = scene.time.addEvent({
          delay: 16, loop: true, callback: () => {
            const t = Math.min(1, (scene.time.now - start) / ms);
            ring.clear().lineStyle(12, 0xffd400, 1).beginPath()
              .arc(this.bg.x, this.bg.y, this.size / 2 + 12, -Math.PI / 2, -Math.PI / 2 + t * Math.PI * 2).strokePath();
            if (t >= 1) { stop(); opts.onConfirm(); }
          }
        });
      },
      onTap: stop,
      onCancel: stop
    }));
    this.ring = ring;
    this.parts.push(ring);
  }

  setDepth(d) {
    super.setDepth(d);
    this.ring.setDepth(d + 0.2);
    return this;
  }
};

// Military stencil lettering: Impact text with stencil bridges and worn spots cut out.
SB.UI.stencil = function (scene, x, y, str, size, color) {
  const t = scene.make.text({
    x: 0, y: 0, text: str, add: false,
    style: { fontFamily: SB.FONT, fontSize: size + 'px', color: color || '#efe6c8' }
  });
  const pad = 10;
  const w = Math.ceil(t.width + pad * 2), h = Math.ceil(t.height + pad * 2);
  const rt = scene.add.renderTexture(x, y, w, h).setOrigin(0.5);
  rt.draw(t, pad, pad);
  const cut = scene.make.graphics({ x: 0, y: 0, add: false }).fillStyle(0xffffff, 1);
  cut.fillRect(0, pad + t.height * 0.52, w, Math.max(4, size * 0.06));      // stencil bridge
  let seed = str.length * 97;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let i = 0; i < w / 6; i++) cut.fillCircle(rnd() * w, pad + rnd() * t.height, 1 + rnd() * 2.5);   // worn paint
  rt.erase(cut, 0, 0);
  t.destroy();
  cut.destroy();
  return rt;
};

// Menu screens rebuild themselves when the screen size changes (browser bars, rotation).
SB.UI.restartOnResize = function (scene) {
  let pending = null;
  const onResize = () => {
    if (pending) pending.remove();
    pending = scene.time.delayedCall(250, () => scene.scene.restart());
  };
  scene.scale.on('resize', onResize);
  scene.events.once('shutdown', () => scene.scale.off('resize', onResize));
};

// Fade in on arrival; fadeTo() fades out then starts another scene.
SB.UI.fadeIn = function (scene) {
  scene.leaving = false;
  scene.cameras.main.fadeIn(200, 0, 0, 0);
};
SB.UI.fadeTo = function (scene, key, data) {
  if (scene.leaving) return;
  scene.leaving = true;
  scene.cameras.main.fadeOut(180, 0, 0, 0);
  scene.cameras.main.once('camerafadeoutcomplete', () => scene.scene.start(key, data));
};
