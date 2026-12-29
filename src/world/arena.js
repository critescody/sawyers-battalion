// Builds a level's table, decor, cover, bonus targets, pickups and (hidden) flag from data.

// Centres a static body on its image. Static bodies ignore setCircle offsets, so place them by hand.
SB.fitStatic = function (scene, img, shape, w, h) {
  const b = img.body;
  if (shape === 'circle') b.setCircle(w / 2);
  else b.setSize(w, h, false);
  b.position.set(img.x - w / 2, img.y - h / 2);
  b.updateCenter();
  const tree = scene.physics.world.staticTree;
  tree.remove(b);
  tree.insert(b);
};

// How far (up to `max`) something at (x, y) can slide along `dir` before it would end up on a prop.
SB.freeSlide = function (scene, x, y, dir, max) {
  const props = scene.arena.props.getChildren();
  const blocked = (px, py) => props.some((p) => {
    const b = p.body;
    if (b.isCircle) return Phaser.Math.Distance.Between(px, py, b.center.x, b.center.y) < b.halfWidth + 20;
    return px > b.x - 20 && px < b.right + 20 && py > b.y - 20 && py < b.bottom + 20;
  });
  for (let d = max; d > 0; d -= 4) {
    if (!blocked(x + Math.cos(dir) * d, y + Math.sin(dir) * d)) return d;
  }
  return 0;
};

// True if (x, y) is inside the level and at least `pad` px clear of every prop.
SB.openSpot = function (scene, x, y, pad) {
  const L = scene.level;
  if (x < 80 || y < 80 || x > L.width - 80 || y > L.height - 80) return false;
  return !scene.arena.props.getChildren().some((p) => {
    const b = p.body;
    if (b.isCircle) return Phaser.Math.Distance.Between(x, y, b.center.x, b.center.y) < b.halfWidth + pad;
    return x > b.x - pad && x < b.right + pad && y > b.y - pad && y < b.bottom + pad;
  });
};

SB.buildArena = function (scene, L) {
  SB.prepareLevelArt(scene, L);
  scene.physics.world.setBounds(0, 0, L.width, L.height);
  scene.add.tileSprite(0, 0, L.width, L.height, L.floor).setOrigin(0).setDepth(SB.DEPTH.floor);
  scene.add.graphics().lineStyle(24, (SB.FLOORS[L.floor] || SB.FLOORS.wood).edge, 1).strokeRect(0, 0, L.width, L.height).setDepth(SB.DEPTH.floor);

  SB.drawGround(scene, L);

  for (const d of L.decor || []) {
    scene.add.image(d.x, d.y, 'decor_' + d.kind).setDepth(SB.DEPTH.decor);
  }

  const props = scene.physics.add.staticGroup();
  for (const p of L.props || []) {
    const def = SB.PROPS[p.kind];
    const img = props.create(p.x, p.y, 'prop_' + p.kind).setDepth(SB.DEPTH.prop);
    if (def.shape === 'circle') SB.fitStatic(scene, img, 'circle', def.r * 2, def.r * 2);
    else SB.fitStatic(scene, img, 'rect', def.w, def.h);
  }

  const targets = scene.physics.add.staticGroup();
  const castles = L.targetKind === 'castle';
  for (const [x, y] of L.targets || []) {
    if (castles) {
      // Sandcastle: solid until smashed by a shell or driven into.
      const t = targets.create(x, y, 'castle').setOrigin(0.5, SB.CASTLE.groundY / SB.CASTLE.h).setDepth(SB.DEPTH.unit + y / 1000);
      t.castle = true;
      SB.fitStatic(scene, t, 'circle', 130, 130);
      t.body.position.y -= 45;   // footprint sits a little behind the front wall
      t.body.updateCenter();
      scene.physics.world.staticTree.remove(t.body);
      scene.physics.world.staticTree.insert(t.body);
    } else {
      const t = targets.create(x, y, 'target').setOrigin(0.5, SB.TARGET_GROUND_Y).setDepth(SB.DEPTH.unit + y / 1000);
      SB.fitStatic(scene, t, 'circle', 56, 56);
    }
  }

  const pickups = scene.physics.add.staticGroup();
  for (const p of L.pickups || []) {
    const k = pickups.create(p.x, p.y, p.kind).setDepth(SB.DEPTH.unit).setScale(1.3);
    k.kind = p.kind;
    SB.fitStatic(scene, k, 'circle', 60, 60);
    scene.tweens.add({ targets: k, scale: 1.55, duration: 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  }

  const [fx, fy] = L.flag;
  const flagRing = scene.add.image(fx, fy, 'ring').setDepth(SB.DEPTH.prop).setVisible(false).setTint(0xffd400);
  const flag = scene.physics.add.staticImage(fx, fy, 'flag').setOrigin(SB.FLAG_GROUND[0], SB.FLAG_GROUND[1]).setDepth(SB.DEPTH.unit + fy / 1000).setVisible(false);
  SB.fitStatic(scene, flag, 'circle', 100, 100); // PlayScene adds the overlap only once the flag appears

  return { props, targets, pickups, flag, flagRing };
};
