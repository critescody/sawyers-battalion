SB.PlayScene = class extends Phaser.Scene {
  constructor() {
    super('Play');
  }

  init(data) {
    this.levelId = (data && data.level) || SB.LEVEL_ORDER[0];
    this.level = SB.LEVELS[this.levelId];
  }

  create() {
    const L = this.level;
    this.over = false;
    this.flagUp = false;

    this.save = SB.Save.load();
    // Special levels hand you a vehicle instead; its gun replaces your chosen weapon.
    this.vehicle = L.vehicle ? SB.VEHICLES[L.vehicle] : null;
    this.weapon = this.vehicle ? this.vehicle.gun : SB.WEAPONS[this.save.weapon];

    this.arena = SB.buildArena(this, L);
    this.fx = new SB.Effects(this);
    const w = this.weapon;
    this.playerBullets = new SB.BulletPool(this, w.bullet, w.pool, {
      flame: w.kind === 'flame',
      height: this.vehicle ? (this.vehicle.flying ? this.vehicle.height : 0) : undefined,
      onExpire: w.kind === 'rocket' ? (b) => this.explode(b.body.center.x, b.body.center.y, w.blast) : null
    });
    this.enemyBullets = new SB.BulletPool(this, 'ebullet', 60);
    this.enemyRockets = new SB.BulletPool(this, 'rocket_tan', 8, {
      onExpire: (b) => this.enemyBlast(b.body.center.x, b.body.center.y, b.blast)
    });
    // Enemy aircraft (plane levels) and their shots, which fly at plane height.
    this.airGroup = this.physics.add.group();
    this.enemyAirBullets = new SB.BulletPool(this, 'ebullet', 90, { height: SB.PlayScene.airHeight(this) });
    // Enemy ships (bathtub) and submarine torpedoes, which run along the water.
    this.shipGroup = this.physics.add.group();
    this.torpedoes = new SB.BulletPool(this, 'torpedo', 12, { height: 0 });
    this.wake = L.floor === 'water' ? new SB.Wake(this) : null;
    const rank = SB.Progress.rank(this.save);
    this.player = L.vehicle
      ? new SB.Vehicle(this, L.start[0], L.start[1], L.vehicle, rank)
      : new SB.Player(this, L.start[0], L.start[1], this.save.weapon, rank);
    this.enemyGroup = this.physics.add.group();
    this.enemies = [];
    this.targetsHit = 0;
    this.targetTotal = (L.targets || []).length;

    this.addCollisions();

    // Move pictures to their physics bodies after physics runs, so nothing lags a frame.
    this.events.on('postupdate', this.syncViews, this);
    this.events.once('shutdown', () => this.events.off('postupdate', this.syncViews, this));

    const cam = this.cameras.main;
    cam.setBounds(0, 0, L.width, L.height);
    cam.startFollow(this.player.sprite, true, 0.12, 0.12);

    this.controls = new SB.Controls(this);
    this.hud = new SB.Hud(this, this.player.maxHp, this.targetTotal, () => this.pause());
    if (this.input.keyboard) {
      this.input.keyboard.on('keydown-ESC', () => this.pause());
      this.input.keyboard.on('keydown-P', () => this.pause());
    }

    this.fx.banner('GO!');
    this.waveIndex = -1;
    this.nextWave();
  }

  addCollisions() {
    const a = this.arena;
    const bullet = (x, y) => (x.isBullet ? x : y);
    const other = (x, y) => (x.isBullet ? y : x);

    const pl = this.player;
    const flying = !!pl.flying;
    if (!flying) this.physics.add.collider(pl.sprite, a.props);
    // Sandcastles are solid; the tank smashes one by driving into it.
    if (this.level.targetKind === 'castle') {
      this.physics.add.collider(pl.sprite, a.targets, (x, y) => {
        const t = x === pl.sprite ? y : x;
        if (pl.crush && !t.hit) this.hitTarget(t, Math.atan2(t.y - pl.sprite.y, t.x - pl.sprite.x));
      });
      this.physics.add.collider(this.enemyGroup, a.targets, null, (x, y) => {
        const e = x.ctrl || y.ctrl;
        return !(e && e.state === 'enter');
      });
      this.physics.add.overlap(this.enemyBullets.group, a.targets, (x, y) => {
        const b = bullet(x, y);
        if (!b.active) return;
        this.enemyBullets.kill(b);
        this.fx.burst(b.x, b.y, 3);
      });
    }
    // Enemies coming out from under their cover pass through it; after that, cover is solid.
    this.physics.add.collider(this.enemyGroup, a.props, null, (x, y) => {
      const e = x.ctrl || y.ctrl;
      return !(e && e.state === 'enter');
    });
    // A charging runner that reaches the soldier knocks off a heart and bounces away dizzy.
    // The tank just drives over tan soldiers. The plane flies over them.
    this.physics.add.collider(pl.sprite, this.enemyGroup, (x, y) => {
      const e = (x.ctrl || y.ctrl);
      if (!e || !e.alive || this.over) return;
      if (pl.crush) {
        e.hit(99, Math.atan2(e.sprite.y - pl.sprite.y, e.sprite.x - pl.sprite.x));
        this.fx.shake(60, 0.003);
        return;
      }
      if (e.state !== 'charge') return;
      e.bump(this.time.now);
      this.hurtPlayer(e.heading);
    }, () => !flying);
    this.physics.add.collider(this.enemyGroup, this.enemyGroup);

    const w = this.weapon;
    // A player shot ends: rockets blow up, flames just vanish, bullets leave a small puff.
    const endShot = (b) => {
      this.playerBullets.kill(b);
      if (w.kind === 'rocket') this.explode(b.body.center.x, b.body.center.y, w.blast);
      else if (w.kind === 'bullet') this.fx.burst(b.x, b.y, 3);
    };
    // Bullets from the plane fly high over the cover.
    if (!flying) {
      this.physics.add.overlap(this.playerBullets.group, a.props, (x, y) => {
        const b = bullet(x, y);
        if (b.active) endShot(b);
      });
    }
    this.physics.add.overlap(this.enemyBullets.group, a.props, (x, y) => {
      const b = bullet(x, y);
      if (!b.active) return;
      this.enemyBullets.kill(b);
      this.fx.burst(b.x, b.y, 3);
    });

    this.physics.add.overlap(this.playerBullets.group, this.enemyGroup, (x, y) => {
      const b = bullet(x, y), es = other(x, y);
      if (!b.active || !es.ctrl || !es.ctrl.alive) return;
      const ang = b.rotation;
      endShot(b);
      if (es.ctrl.alive) {
        this.fx.burst(es.x, es.y - 40, 6);
        es.ctrl.hit(b.damage, ang);
      }
    });

    this.physics.add.overlap(this.playerBullets.group, this.airGroup, (x, y) => {
      const b = bullet(x, y), es = other(x, y);
      if (!b.active || !es.ctrl || !es.ctrl.alive) return;
      endShot(b);
      this.fx.burst(es.x, es.y - es.ctrl.height, 3);
      es.ctrl.hit(b.damage, b.rotation);
    });
    // Shots hit a ship only on its long hull (and never a submarine under the water).
    this.physics.add.overlap(this.playerBullets.group, this.shipGroup, (x, y) => {
      const b = bullet(x, y), es = other(x, y);
      if (!b.active || !es.ctrl.alive) return;
      endShot(b);
      this.fx.burst(b.x, b.y, 5);
      es.ctrl.hit(b.damage);
    }, (x, y) => {
      const b = bullet(x, y), e = other(x, y).ctrl;
      return b.active && e && e.alive && !e.hidden && e.contains(b.body.center.x, b.body.center.y, 4);
    });
    this.physics.add.overlap(this.player.sprite, this.torpedoes.group, (x, y) => {
      const b = bullet(x, y);
      if (!b.active) return;
      this.torpedoes.kill(b);
      this.fx.explosion(b.x, b.y, 60);
      this.hurtPlayer(b.rotation);
    });
    this.physics.add.overlap(this.torpedoes.group, a.props, (x, y) => {
      const b = bullet(x, y);
      if (!b.active) return;
      this.torpedoes.kill(b);
      this.fx.burst(b.x, b.y, 12);
    });
    this.physics.add.overlap(this.player.sprite, this.enemyAirBullets.group, (x, y) => {
      const b = bullet(x, y);
      if (!b.active) return;
      this.enemyAirBullets.kill(b);
      this.hurtPlayer(b.rotation);
    });

    this.physics.add.overlap(this.playerBullets.group, a.targets, (x, y) => {
      const b = bullet(x, y), t = other(x, y);
      if (!b.active || t.hit) return;
      const ang = b.rotation;
      endShot(b);
      if (!t.hit) this.hitTarget(t, ang);
    });

    this.physics.add.overlap(this.player.sprite, this.enemyBullets.group, (x, y) => {
      const b = bullet(x, y);
      if (!b.active) return;
      this.enemyBullets.kill(b);
      this.hurtPlayer(b.rotation);
    });

    // Enemy rockets burst on cover or on the player.
    const rocketEnd = (b) => {
      if (!b.active) return;
      this.enemyRockets.kill(b);
      this.enemyBlast(b.body.center.x, b.body.center.y, b.blast);
    };
    this.physics.add.overlap(this.enemyRockets.group, a.props, (x, y) => rocketEnd(bullet(x, y)));
    this.physics.add.overlap(this.player.sprite, this.enemyRockets.group, (x, y) => rocketEnd(bullet(x, y)));

    this.physics.add.overlap(this.player.sprite, a.pickups, (x, y) => {
      const k = x === this.player.sprite ? y : x;
      if (!k.active || this.player.dead) return;
      k.disableBody(true, true);
      SB.Sound.play('pickup');
      if (k.kind === 'heart') {
        this.player.heal(1);
        this.hud.setHp(this.player.hp);
      }
      this.fx.burst(k.x, k.y, 16);
      this.fx.popStar(k.x, k.y - 20);
    });
  }

  // ----- waves -----
  nextWave() {
    this.waveIndex++;
    const waves = this.level.waves;
    if (this.waveIndex >= waves.length) {
      this.hud.setWave(waves.length, waves.length, true);
      this.showFlag();
      return;
    }
    const wave = waves[this.waveIndex];
    const last = this.waveIndex === waves.length - 1;
    const list = this.waveList(wave);
    this.waveLeft = list.length;
    this.hud.setWave(this.waveIndex + 1, waves.length);
    const hard = this.waveHardness();
    this.time.delayedCall(wave.delay || 1000, () => {
      // A wave can announce something new ("JETS!"); otherwise the last wave says so.
      if (wave.say && !this.over) { this.fx.banner(wave.say, '#ffd400'); SB.Sound.play('alert'); }
      else if (last && waves.length > 1 && !this.over) { this.fx.banner('LAST WAVE!', '#ff8c42'); SB.Sound.play('alert'); }
      list.forEach((e, i) => {
        this.time.delayedCall(i * (wave.gap || 350), () => {
          if (this.over) return;
          const def = SB.ENEMIES[e.type];
          this.enemies.push(def.sea ? new SB.EnemyShip(this, e.type, hard)
            : def.air ? new SB.EnemyPlane(this, e.type, hard)
              : new SB.Enemy(this, e.type, e.from, e.to, hard));
        });
      });
    });
  }

  // Foot-soldier levels get bigger waves: each wave gets about half again as many enemies.
  // Each extra one comes out from the same cover as a listed one and takes a post beside it.
  waveList(wave) {
    const list = wave.enemies.slice();
    if (this.level.vehicle) return list;
    const extra = Math.min(6, Math.ceil(list.length * 0.5));
    for (let k = 0; k < extra; k++) {
      const src = wave.enemies[k % wave.enemies.length];
      if (!src.from || !src.to) continue;
      const along = Math.atan2(src.to[1] - src.from[1], src.to[0] - src.from[0]);
      let to = null;
      for (const d of [95, -95, 150, -150, 60, -60]) {
        const side = along + Math.PI / 2;
        const x = src.to[0] + Math.cos(side) * d, y = src.to[1] + Math.sin(side) * d;
        if (SB.openSpot(this, x, y, 45)) { to = [Math.round(x), Math.round(y)]; break; }
      }
      if (!to) continue;
      list.splice(Math.min(list.length, 2 * k + 1), 0, { type: src.type, from: src.from, to });
    }
    return list;
  }

  // 0 for the first wave; rises through the level up to a cap that is higher in later
  // levels (kitchen 1 tops out gently, the last level reaches the full amount).
  waveHardness() {
    const n = this.level.waves.length;
    // Climbs over the six house levels to 1, then a little more for each garden level.
    const i = SB.LEVEL_ORDER.indexOf(this.levelId);
    const cap = this.level.hardness !== undefined ? this.level.hardness : 0.35 + 0.65 * Math.min(i, 5) / 5 + 0.05 * Math.max(0, i - 5);
    return n > 1 ? cap * (this.waveIndex / (n - 1)) : 0;
  }

  // An extra enemy joins the current wave (a plane off a carrier): the wave waits for it too.
  addEnemy(e) {
    this.enemies.push(e);
    this.waveLeft++;
  }

  onEnemyDown(enemy) {
    const s = enemy.sprite;
    this.enemies = this.enemies.filter((e) => e !== enemy);
    const lift = enemy.air ? enemy.height : enemy.sea ? 0 : 40;
    this.fx.burst(s.x, s.y - lift, 24);
    this.fx.popStar(s.x, s.y - lift - 50);
    this.fx.shake(90, 0.004);
    this.save.knockdowns++;
    SB.Save.write(this.save);

    this.waveLeft--;
    if (this.waveLeft === 0 && !this.over) {
      if (this.waveIndex < this.level.waves.length - 1) { this.fx.banner('WAVE CLEAR!'); SB.Sound.play('wave'); }
      const p = this.player.sprite;
      this.fx.burst(p.x, p.y, 40);
      this.nextWave();
    }
  }

  hitTarget(t, fromAngle) {
    t.hit = true;
    t.disableBody(false, false);
    this.targetsHit++;
    this.hud.setTargets(this.targetsHit);
    this.fx.burst(t.x, t.y - 50, 30);
    this.fx.popStar(t.x, t.y - 100);
    if (t.castle) this.fx.crumble(t);
    else { this.fx.tipOver(t, fromAngle); SB.Sound.play('target'); }
    if (this.targetsHit === this.targetTotal) this.fx.banner(t.castle ? 'ALL CASTLES!' : 'ALL TARGETS!', '#ff8cf0');
  }

  // Knocks over every enemy and bonus target within `r` of a ground point. Never hurts the player.
  explode(x, y, r) {
    this.fx.explosion(x, y, r);
    for (const e of this.enemies.slice()) {
      const s = e.sprite;
      if (e.alive && Phaser.Math.Distance.Between(x, y, s.x, s.y) <= r) e.hit(99, Math.atan2(s.y - y, s.x - x));
    }
    for (const t of this.arena.targets.getChildren().slice()) {
      if (!t.hit && Phaser.Math.Distance.Between(x, y, t.x, t.y) <= r) this.hitTarget(t, Math.atan2(t.y - y, t.x - x));
    }
  }

  hurtPlayer(fromAngle) {
    if (this.over) return;
    if (this.player.hurt(fromAngle)) {
      this.hud.setHp(this.player.hp);
      if (this.player.dead) this.lose();
    }
  }

  // An enemy rocket bursts: costs the player one heart if close. Never hurts other enemies.
  enemyBlast(x, y, r) {
    this.fx.explosion(x, y, r);
    const p = this.player.sprite;
    if (!this.player.dead && Phaser.Math.Distance.Between(x, y, p.x, p.y) <= r + 18) {
      this.hurtPlayer(Math.atan2(p.y - y, p.x - x));
    }
  }

  syncViews(time, delta) {
    this.player.sync(delta);
    for (const e of this.enemies) e.sync(delta);
  }

  pause() {
    if (this.over || !this.scene.isActive()) return;
    this.controls.reset();
    this.scene.pause();
    this.scene.launch('Pause', { level: this.levelId });
  }
  showFlag() {
    const { flag, flagRing } = this.arena;
    this.fx.banner('GET THE FLAG!', '#7cff6b');
    SB.Sound.play('flag');
    flag.setVisible(true).setScale(0);
    this.tweens.add({ targets: flag, scale: 1, duration: 500, ease: 'Back.easeOut' });
    flagRing.setVisible(true);
    this.tweens.add({ targets: flagRing, scaleX: { from: 0.6, to: 1.3 }, scaleY: { from: 0.3, to: 0.65 }, alpha: { from: 1, to: 0.2 }, duration: 800, repeat: -1 });
    this.fx.burst(flag.x, flag.y, 40);
    this.flagUp = true;
    this.physics.add.overlap(this.player.sprite, flag, () => this.win());
  }

  // ----- end of level -----
  win() {
    if (this.over || this.player.dead) return;
    this.over = true;
    const stars = 1
      + (this.player.hp >= this.player.maxHp / 2 ? 1 : 0)
      + (this.targetsHit === this.targetTotal ? 1 : 0);
    // Work out what this win unlocked, then save.
    const save = this.save;
    const weaponsBefore = SB.Progress.unlockedWeapons(save);
    SB.Save.recordStars(save, this.levelId, stars);
    const newWeapons = SB.Progress.unlockedWeapons(save).filter((id) => !weaponsBefore.includes(id));
    if (newWeapons.length) save.weapon = newWeapons[newWeapons.length - 1];   // try the new toy right away
    const rankI = SB.Progress.rankIndex(save);
    const promoted = rankI > save.rankSeen ? rankI : -1;
    save.rankSeen = Math.max(save.rankSeen, rankI);
    SB.Save.write(save);

    this.player.sprite.body.setVelocity(0, 0);
    this.fx.burst(this.player.sprite.x, this.player.sprite.y, 60);
    SB.Sound.play('win');
    this.time.delayedCall(400, () => {
      this.scene.pause();
      this.scene.launch('Win', {
        level: this.levelId,
        got: [true, this.player.hp >= this.player.maxHp / 2, this.targetsHit === this.targetTotal],
        newWeapons,
        promoted
      });
    });
  }

  lose() {
    this.over = true;
    this.time.delayedCall(1100, () => this.scene.restart({ level: this.levelId }));
  }

  update(time) {
    const c = this.controls.read();
    const targets = this.enemies.filter((e) => !e.hidden).map((e) => e.sprite).concat(
      this.arena.targets.getChildren().filter((t) => !t.hit)
    );
    if (!this.over) this.player.update(time, c, targets);
    else this.player.sprite.body.setVelocity(0, 0);
    for (const e of this.enemies) e.update(time, this.player);
    this.playerBullets.update(time);
    this.enemyBullets.update(time);
    this.enemyRockets.update(time);
    this.enemyAirBullets.update(time);
    this.torpedoes.update(time);
    if (this.wake) {
      this.wake.update(time);
      // Torpedoes leave a line of bubbles.
      if ((this.wakeTick = (this.wakeTick || 0) + 1) % 4 === 0) {
        for (const t of this.torpedoes.group.getChildren()) if (t.active) this.wake.puff(t.x - Math.cos(t.rotation) * 22, t.y - Math.sin(t.rotation) * 22, 0.7);
      }
    }
    const f = this.arena.flag;
    this.hud.pointAt(this.flagUp && !this.over ? f.x : null, f.y);
    if (this.player.flying || this.player.boat) this.pointAtPlanes();
  }

  // Dogfights and sea battles roam: when no enemy is on screen, a red arrow points to the nearest one.
  pointAtPlanes() {
    const view = this.cameras.main.worldView, p = this.player.sprite;
    let best = null, bestD = Infinity, seen = false;
    for (const e of this.enemies) {
      if (!e.alive || e.hidden) continue;
      const s = e.sprite;
      if (view.contains(s.x, s.y - (e.height || 0))) { seen = true; break; }
      const dd = Phaser.Math.Distance.Between(p.x, p.y, s.x, s.y);
      if (dd < bestD) { bestD = dd; best = s; }
    }
    this.hud.pointEnemy(!seen && best && !this.over ? best.x : null, best ? best.y : 0);
  }
};

// How high enemy planes fly: lower over the bath, so the boat's shots and theirs line up better.
SB.PlayScene.airHeight = function (scene) {
  return scene.level && scene.level.floor === 'water' ? 44 : SB.VEHICLES.plane.height;
};