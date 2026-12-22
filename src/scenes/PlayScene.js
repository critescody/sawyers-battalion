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

    this.saveOk = SB.Save.available();
    this.save = SB.Save.load();
    if (!SB.visitCounted) {
      SB.visitCounted = true;
      this.save.visits++;
      SB.Save.write(this.save);
    }

    this.arena = SB.buildArena(this, L);
    this.fx = new SB.Effects(this);
    this.playerBullets = new SB.BulletPool(this, SB.WEAPONS.rifle.bullet, 40);
    this.enemyBullets = new SB.BulletPool(this, 'ebullet', 30);
    this.player = new SB.Player(this, L.start[0], L.start[1], SB.WEAPONS.rifle);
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
    this.hud = new SB.Hud(this, this.player.maxHp, this.targetTotal, this.saveOk, this.save.visits);

    this.fx.banner('GO!');
    this.waveIndex = -1;
    this.nextWave();
  }

  addCollisions() {
    const a = this.arena;
    const bullet = (x, y) => (x.isBullet ? x : y);
    const other = (x, y) => (x.isBullet ? y : x);

    this.physics.add.collider(this.player.sprite, a.props);
    this.physics.add.collider(this.enemyGroup, a.props);
    this.physics.add.collider(this.player.sprite, this.enemyGroup);
    this.physics.add.collider(this.enemyGroup, this.enemyGroup);

    const blockBullet = (pool) => (x, y) => {
      const b = bullet(x, y);
      if (!b.active) return;
      pool.kill(b);
      this.fx.burst(b.x, b.y, 3);
    };
    this.physics.add.overlap(this.playerBullets.group, a.props, blockBullet(this.playerBullets));
    this.physics.add.overlap(this.enemyBullets.group, a.props, blockBullet(this.enemyBullets));

    this.physics.add.overlap(this.playerBullets.group, this.enemyGroup, (x, y) => {
      const b = bullet(x, y), es = other(x, y);
      if (!b.active || !es.ctrl || !es.ctrl.alive) return;
      this.playerBullets.kill(b);
      this.fx.burst(es.x, es.y - 40, 6);
      es.ctrl.hit(b.damage, b.rotation);
    });

    this.physics.add.overlap(this.playerBullets.group, a.targets, (x, y) => {
      const b = bullet(x, y), t = other(x, y);
      if (!b.active || t.hit) return;
      this.playerBullets.kill(b);
      this.hitTarget(t, b.rotation);
    });

    this.physics.add.overlap(this.player.sprite, this.enemyBullets.group, (x, y) => {
      const b = bullet(x, y);
      if (!b.active) return;
      this.enemyBullets.kill(b);
      if (this.over) return;
      if (this.player.hurt(b.rotation)) {
        this.hud.setHp(this.player.hp);
        if (this.player.dead) this.lose();
      }
    });

    this.physics.add.overlap(this.player.sprite, a.pickups, (x, y) => {
      const k = x === this.player.sprite ? y : x;
      if (!k.active || this.player.dead) return;
      k.disableBody(true, true);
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
      this.showFlag();
      return;
    }
    const wave = waves[this.waveIndex];
    this.waveLeft = wave.enemies.length;
    this.time.delayedCall(wave.delay || 1000, () => {
      wave.enemies.forEach((e, i) => {
        this.time.delayedCall(i * 350, () => {
          if (!this.over) this.enemies.push(new SB.Enemy(this, e.type, e.from, e.to));
        });
      });
    });
  }

  onEnemyDown(enemy) {
    const s = enemy.sprite;
    this.enemies = this.enemies.filter((e) => e !== enemy);
    this.fx.burst(s.x, s.y - 40, 24);
    this.fx.popStar(s.x, s.y - 90);
    this.fx.shake(90, 0.004);
    this.save.knockdowns++;
    SB.Save.write(this.save);

    this.waveLeft--;
    if (this.waveLeft === 0 && !this.over) {
      if (this.waveIndex < this.level.waves.length - 1) this.fx.banner('WAVE CLEAR!');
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
    this.fx.tipOver(t, fromAngle);
    if (this.targetsHit === this.targetTotal) this.fx.banner('ALL TARGETS!', '#ff8cf0');
  }

  syncViews() {
    this.player.sync();
    for (const e of this.enemies) e.sync();
  }
  showFlag() {
    const { flag, flagRing } = this.arena;
    this.fx.banner('GET THE FLAG!', '#7cff6b');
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
    const best = SB.Save.recordStars(this.save, this.levelId, stars);
    this.player.sprite.body.setVelocity(0, 0);
    this.fx.burst(this.player.sprite.x, this.player.sprite.y, 60);
    this.time.delayedCall(400, () => {
      this.scene.pause();
      this.scene.launch('Win', {
        level: this.levelId,
        stars,
        got: [true, this.player.hp >= this.player.maxHp / 2, this.targetsHit === this.targetTotal],
        best
      });
    });
  }

  lose() {
    this.over = true;
    this.time.delayedCall(1100, () => this.scene.restart({ level: this.levelId }));
  }

  update(time) {
    const c = this.controls.read();
    const targets = this.enemies.map((e) => e.sprite).concat(
      this.arena.targets.getChildren().filter((t) => !t.hit)
    );
    if (!this.over) this.player.update(time, c, targets);
    else this.player.sprite.body.setVelocity(0, 0);
    for (const e of this.enemies) e.update(time, this.player);
    this.playerBullets.update(time);
    this.enemyBullets.update(time);
    const f = this.arena.flag;
    this.hud.pointAt(this.flagUp && !this.over ? f.x : null, f.y);
  }
};
