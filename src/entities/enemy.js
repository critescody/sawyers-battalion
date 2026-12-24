// Tan soldier driven by its data entry in SB.ENEMIES.
// Shooter: enter (run from cover to post) -> hold (sidestep near post, or advance if the
//   player is far) -> aim (clear pause with "!") -> fire -> hold ...
// Runner:  enter -> hold -> windup ("!") -> charge (steers a little; dodge it) -> hold,
//   or bump into the player -> dizzy -> hold ...
// `sprite` is an invisible physics body at the feet; `view` is what you see.
SB.Enemy = class {
  // hard: 0..1, how much tougher than its data this one is (later waves and levels are harder).
  constructor(scene, type, from, to, hard) {
    const d = SB.Enemy.toughen(SB.ENEMIES[type], hard || 0);
    this.scene = scene;
    this.def = d;
    this.hp = d.hp;
    this.alive = true;
    this.side = Math.random() < 0.5 ? -1 : 1;
    this.postX = to[0];
    this.postY = to[1];

    // Start hidden under the nearest cover, then run out to `from` and on to the post.
    this.hideIn = SB.Enemy.coverNear(scene, from);
    const start = this.hideIn ? SB.Enemy.hideSpot(this.hideIn, from) : from;
    this.path = [from, to];

    const s = scene.physics.add.image(start[0], start[1], 'base_' + d.colour).setVisible(false);
    scene.enemyGroup.add(s);
    s.body.setCircle(d.bodyRadius, s.width / 2 - d.bodyRadius, s.height / 2 - d.bodyRadius);
    s.setCollideWorldBounds(true);
    s.ctrl = this;
    this.sprite = s;

    this.view = new SB.SoldierView(scene, s.x, s.y, d.colour, { weapon: d.weapon || 'rifle', bare: d.bare });
    if (d.behaviour === 'runner') {
      this.dizzyStar = scene.add.image(s.x, s.y, 'star').setDepth(SB.DEPTH.fx).setScale(0.7).setVisible(false);
    }
    this.view.setAim(Math.PI);
    this.alert = scene.add.image(s.x, s.y, 'alert').setDepth(SB.DEPTH.fx).setVisible(false);

    const now = scene.time.now;
    this.state = 'enter';
    this.stateEnd = now + 4000;
    this.nextAim = Infinity;
    this.sync(0);
  }

  // A copy of an enemy's data made tougher: shoots and charges more often and faster, moves
  // quicker. The "!" warning shrinks least, so there's always time to react.
  static toughen(d, k) {
    if (!k) return d;
    const t = Object.assign({}, d);
    const less = (v, by) => v && v * (1 - by * k);
    const more = (v, by) => v && v * (1 + by * k);
    t.cooldownMin = less(d.cooldownMin, 0.4);
    t.cooldownMax = less(d.cooldownMax, 0.4);
    t.firstShotDelay = less(d.firstShotDelay, 0.4);
    t.aimTime = less(d.aimTime, 0.2);
    t.windup = less(d.windup, 0.2);
    t.bulletSpeed = more(d.bulletSpeed, 0.3);
    t.speed = more(d.speed, 0.3);
    t.chargeSpeed = more(d.chargeSpeed, 0.2);
    return t;
  }

  // The prop whose edge is within 120px of point p, if any.
  static coverNear(scene, p) {
    let best = null, bestD = 120;
    for (const prop of scene.arena.props.getChildren()) {
      const b = prop.body;
      const d = b.isCircle
        ? Phaser.Math.Distance.Between(p[0], p[1], b.center.x, b.center.y) - b.halfWidth
        : Math.hypot(Math.max(b.x - p[0], 0, p[0] - b.right), Math.max(b.y - p[1], 0, p[1] - b.bottom));
      if (d < bestD) { best = prop; bestD = d; }
    }
    return best;
  }

  // A point inside a prop's footprint, low enough that a standing soldier is mostly covered by it.
  static hideSpot(prop, p) {
    const b = prop.body;
    if (b.isCircle) {
      const r = b.halfWidth;
      return [b.center.x + Phaser.Math.Clamp(p[0] - b.center.x, -r * 0.4, r * 0.4), b.center.y + r * 0.45];
    }
    return [Phaser.Math.Clamp(p[0], b.x + 30, b.right - 30), b.bottom - 14];
  }

  static insideProp(prop, x, y) {
    const b = prop.body;
    if (b.isCircle) return Phaser.Math.Distance.Between(x, y, b.center.x, b.center.y) < b.halfWidth;
    return x > b.x && x < b.right && y > b.y && y < b.bottom;
  }

  moveTo(x, y, speed) {
    const s = this.sprite;
    const dist = Phaser.Math.Distance.Between(s.x, s.y, x, y);
    if (dist < 6) {
      s.body.setVelocity(0, 0);
      return true;
    }
    this.scene.physics.velocityFromRotation(Math.atan2(y - s.y, x - s.x), speed, s.body.velocity);
    return false;
  }

  turnTo(angle, rate) {
    this.view.setAim(Phaser.Math.Angle.RotateTo(this.view.aim, angle, rate));
  }

  update(time, player) {
    if (!this.alive) return;
    const d = this.def;
    const s = this.sprite;
    const p = player.sprite;
    const dist = Phaser.Math.Distance.Between(s.x, s.y, p.x, p.y);
    const toPlayer = Math.atan2(p.y - s.y, p.x - s.x);

    if (this.state === 'enter') {
      // Run out from cover along the path, then to the post.
      const wp = this.path[0];
      const there = this.moveTo(wp[0], wp[1], d.speed * 2.6);
      if (there && this.path.length > 1) this.path.shift();
      const vx = s.body.velocity.x, vy = s.body.velocity.y;
      this.turnTo(vx || vy ? Math.atan2(vy, vx) : toPlayer, 0.2);
      if ((there && this.path.length === 1) || time >= this.stateEnd) {
        this.state = 'hold';
        this.nextAim = time + d.firstShotDelay + SB.rand(0, 800);
      }
    } else if (d.behaviour === 'runner') {
      this.updateRunner(time, player, dist, toPlayer);
    } else if (this.state === 'hold') {
      if (dist > d.range + 100) {
        // Player is far away: walk toward them and make this the new post.
        this.scene.physics.velocityFromRotation(this.detour(time, toPlayer), d.speed, s.body.velocity);
        this.postX = s.x;
        this.postY = s.y;
      } else {
        const perp = toPlayer + Math.PI / 2;
        this.moveTo(this.postX + Math.cos(perp) * d.strafe * this.side,
          this.postY + Math.sin(perp) * d.strafe * this.side, d.speed);
      }
      this.turnTo(toPlayer, 0.08);
      if (time >= this.nextAim && dist < d.range && !player.dead) {
        this.state = 'aim';
        this.stateEnd = time + d.aimTime;
        s.body.setVelocity(0, 0);
        this.showAlert();
      }
    } else if (this.state === 'aim') {
      s.body.setVelocity(0, 0);
      this.turnTo(toPlayer, 0.12);
      if (time >= this.stateEnd) this.fire(time);
    }
  }

  updateRunner(time, player, dist, toPlayer) {
    const d = this.def;
    const s = this.sprite;
    if (this.state === 'hold') {
      if (dist > 700) this.scene.physics.velocityFromRotation(this.detour(time, toPlayer), d.speed, s.body.velocity);
      else s.body.setVelocity(0, 0);
      this.turnTo(toPlayer, 0.1);
      if (time >= this.nextAim && dist < 700 && !player.dead) {
        this.state = 'windup';
        this.stateEnd = time + d.windup;
        s.body.setVelocity(0, 0);
        this.showAlert();
      }
    } else if (this.state === 'windup') {
      this.turnTo(toPlayer, 0.15);
      if (time >= this.stateEnd) {
        this.hideAlert();
        this.state = 'charge';
        this.stateEnd = time + d.chargeTime;
        this.heading = toPlayer;
      }
    } else if (this.state === 'charge') {
      // Turns only slowly, so stepping aside makes it run past.
      this.heading = Phaser.Math.Angle.RotateTo(this.heading, toPlayer, d.chargeTurn * this.scene.game.loop.delta / 1000);
      this.scene.physics.velocityFromRotation(this.heading, d.chargeSpeed, s.body.velocity);
      this.turnTo(this.heading, 0.3);
      if (time >= this.stateEnd || player.dead) this.rest(time, 700);
    } else if (this.state === 'dizzy') {
      if (time >= this.stateEnd) {
        this.dizzyStar.setVisible(false);
        this.rest(time, 900);
      }
    }
  }

  // Walking toward `angle`, but bumped into cover: sidestep along it for a moment, then try again.
  detour(time, angle) {
    const b = this.sprite.body;
    if (time > (this.detourUntil || 0) && !(b.touching.none && b.blocked.none)) {
      this.detourUntil = time + 900;
      this.detourSide = Math.random() < 0.5 ? -1 : 1;
    }
    return time < (this.detourUntil || 0) ? angle + this.detourSide * 1.3 : angle;
  }

  rest(time, wait) {
    this.state = 'hold';
    this.sprite.body.setVelocity(0, 0);
    this.nextAim = time + wait + SB.rand(0, 600);
  }

  // A charging runner ran into the player: bounce off and sit dazed.
  bump(time) {
    const d = this.def;
    const s = this.sprite;
    this.state = 'dizzy';
    this.stateEnd = time + d.dizzy;
    this.scene.physics.velocityFromRotation(this.heading + Math.PI, d.bounce, s.body.velocity);
    this.scene.time.delayedCall(180, () => { if (this.alive) s.body.setVelocity(0, 0); });
    this.dizzyStar.setVisible(true);
    SB.Sound.play('boing');
  }

  showAlert() {
    SB.Sound.play('alert');
    this.alert.setVisible(true).setScale(0.6);
    this.scene.tweens.add({ targets: this.alert, scale: 1.1, duration: 220, yoyo: true, repeat: -1 });
  }

  // Called after physics each frame (dt in ms; 0 = just place it).
  sync(dt) {
    if (!this.alive) return;
    const s = this.sprite;
    this.view.sync(s.x, s.y, dt);
    // While still under its cover, draw it beneath the prop so it looks hidden behind it.
    if (this.hideIn) {
      if (SB.Enemy.insideProp(this.hideIn, s.x, s.y)) this.view.c.setDepth(SB.DEPTH.prop - 0.5);
      else this.hideIn = null;
    }
    this.alert.setPosition(s.x, s.y - 100);
    if (this.dizzyStar && this.dizzyStar.visible) {
      const t = this.scene.time.now / 160;
      this.dizzyStar.setPosition(s.x + Math.cos(t) * 22, s.y - 96 + Math.sin(t) * 7).setRotation(t);
    }
  }

  fire(time) {
    const d = this.def;
    const ang = this.view.aim;
    const m = this.view.muzzle();
    if (d.shot === 'rocket') {
      const r = this.scene.enemyRockets.fire(m.gx, m.gy, ang, d.bulletSpeed, d.range + 200, 1);
      if (r) r.blast = d.blast;
      SB.Sound.play('erocket');
      this.scene.fx.shake(70, 0.003);
    } else {
      this.scene.enemyBullets.fire(m.gx, m.gy, ang, d.bulletSpeed, d.range + 200, 1);
      SB.Sound.play('eshot');
    }
    this.scene.fx.muzzleFlash(m.x, m.y, ang);
    this.hideAlert();
    this.state = 'hold';
    this.side = -this.side;
    this.nextAim = time + SB.rand(d.cooldownMin, d.cooldownMax);
  }

  hideAlert() {
    this.scene.tweens.killTweensOf(this.alert);
    this.alert.setVisible(false);
  }

  hit(damage, fromAngle) {
    if (!this.alive) return;
    this.hp -= damage;
    if (this.hp <= 0) this.knockDown(fromAngle);
  }

  knockDown(fromAngle) {
    this.alive = false;
    SB.Sound.play('hit');
    this.hideAlert();
    this.alert.destroy();
    if (this.dizzyStar) this.dizzyStar.destroy();
    this.sprite.disableBody(false, false);
    const fx = this.scene.fx;
    this.view.knockDown(fromAngle, {
      push: SB.freeSlide(this.scene, this.sprite.x, this.sprite.y, fromAngle, SB.rand(34, 48)),
      onLand: (x, y) => { fx.burst(x, y - 10, 8); fx.shake(60, 0.003); SB.Sound.play('clack'); },
      onDone: () => this.sprite.destroy()
    });
    this.scene.onEnemyDown(this);
  }
};
