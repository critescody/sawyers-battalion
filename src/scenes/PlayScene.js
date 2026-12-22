SB.PlayScene = class extends Phaser.Scene {
  constructor() {
    super('Play');
  }

  init(data) {
    this.level = SB.LEVELS[(data && data.level) || 'test'];
  }

  create() {
    const L = this.level;
    this.physics.world.setBounds(0, 0, L.width, L.height);
    this.add.tileSprite(0, 0, L.width, L.height, L.floor).setOrigin(0).setDepth(SB.DEPTH.floor);
    this.add.graphics().lineStyle(24, 0x6b4423, 1).strokeRect(0, 0, L.width, L.height).setDepth(SB.DEPTH.floor);

    // Save test: count visits and knockdowns across browser restarts.
    this.saveOk = SB.Save.available();
    this.save = SB.Save.load();
    this.save.visits++;
    SB.Save.write(this.save);

    this.fx = new SB.Effects(this);
    this.playerBullets = new SB.BulletPool(this, SB.WEAPONS.rifle.bullet, 40);
    this.enemyBullets = new SB.BulletPool(this, SB.ENEMIES[L.enemy].bullet, 30);
    this.player = new SB.Player(this, L.width / 2, L.height / 2, SB.WEAPONS.rifle);
    this.enemyGroup = this.physics.add.group();
    this.enemies = [];

    this.physics.add.overlap(this.playerBullets.group, this.enemyGroup, (a, b) => {
      const bullet = a.isBullet ? a : b;
      const es = a.isBullet ? b : a;
      if (!bullet.active || !es.ctrl || !es.ctrl.alive) return;
      const ang = bullet.rotation;
      this.playerBullets.kill(bullet);
      this.fx.burst(es.x, es.y, 6);
      es.ctrl.hit(bullet.damage, ang);
    });
    this.physics.add.overlap(this.player.sprite, this.enemyBullets.group, (a, b) => {
      const bullet = a.isBullet ? a : b;
      if (!bullet.active) return;
      this.enemyBullets.kill(bullet);
      this.player.hurt();
    });
    this.physics.add.collider(this.player.sprite, this.enemyGroup);
    this.physics.add.collider(this.enemyGroup, this.enemyGroup);

    const cam = this.cameras.main;
    cam.setBounds(0, 0, L.width, L.height);
    cam.startFollow(this.player.sprite, true, 0.12, 0.12);

    this.controls = new SB.Controls(this);
    this.makeHud();

    for (let i = 0; i < L.maxEnemies; i++) {
      this.time.delayedCall(400 + i * 700, () => this.spawnEnemy());
    }
  }

  makeHud() {
    const style = {
      fontFamily: SB.FONT, fontSize: '56px', color: '#ffffff', stroke: '#000000', strokeThickness: 8
    };
    const small = {
      fontFamily: SB.FONT, fontSize: '22px', color: '#ffffff', stroke: '#000000', strokeThickness: 5
    };
    const fixed = (o) => o.setScrollFactor(0).setDepth(SB.DEPTH.hud);
    this.hudStar = fixed(this.add.image(54, 54, 'star'));
    this.hudCount = fixed(this.add.text(92, 54, String(this.save.knockdowns), style).setOrigin(0, 0.5));
    this.hudSave = fixed(this.add.text(0, 20, '', small).setOrigin(1, 0));
    this.hudSave.setText((this.saveOk ? 'SAVE OK' : 'SAVE BLOCKED') + '  visits ' + this.save.visits);
    this.hudSave.setColor(this.saveOk ? '#9dff8a' : '#ff8a8a');
    this.hudVer = fixed(this.add.text(0, 0, 'v' + SB.VERSION, small).setOrigin(1, 1).setAlpha(0.6));

    const layout = (w, h) => {
      this.hudSave.setPosition(w - 20, 20);
      this.hudVer.setPosition(w - 20, h - 8);
    };
    layout(this.scale.width, this.scale.height);
    const onResize = (size) => layout(size.width, size.height);
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => this.scale.off('resize', onResize));
  }

  spawnEnemy() {
    const L = this.level;
    const p = this.player.sprite;
    let x = 0, y = 0;
    for (let i = 0; i < 20; i++) {
      x = SB.rand(80, L.width - 80);
      y = SB.rand(80, L.height - 80);
      if (Phaser.Math.Distance.Between(x, y, p.x, p.y) >= L.spawnMinDist) break;
    }
    this.enemies.push(new SB.Enemy(this, L.enemy, x, y));
  }

  onEnemyDown(enemy) {
    const s = enemy.sprite;
    this.enemies = this.enemies.filter((e) => e !== enemy);
    this.fx.burst(s.x, s.y, 24);
    this.fx.popStar(s.x, s.y - 20);
    this.fx.shake(90, 0.004);

    this.save.knockdowns++;
    SB.Save.write(this.save);
    this.hudCount.setText(String(this.save.knockdowns));
    this.tweens.killTweensOf([this.hudStar, this.hudCount]);
    this.hudStar.setScale(1);
    this.hudCount.setScale(1);
    this.tweens.add({ targets: [this.hudStar, this.hudCount], scale: 1.35, duration: 120, yoyo: true });

    this.time.delayedCall(this.level.spawnDelay, () => this.spawnEnemy());
  }

  update(time) {
    const c = this.controls.read();
    const targets = this.enemies.map((e) => e.sprite);
    this.player.update(time, c, targets);
    for (const e of this.enemies) e.update(time, this.player);
    this.playerBullets.update(time);
    this.enemyBullets.update(time);
  }
};
