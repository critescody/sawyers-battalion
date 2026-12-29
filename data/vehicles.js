// Vehicles, used only in special levels (a level with `vehicle: '<id>'`).
// Times in ms, speeds in px/s, turn rates in rad/s. `gun` uses the same fields as SB.WEAPONS.
SB.VEHICLES = {
  tank: {
    hpBonus: 4,           // extra hearts on top of the rank's
    speed: 300,           // quicker than a soldier on foot (260)
    turnRate: 7,          // how fast the hull swings round to the stick direction
    bodyRadius: 46,
    crush: true,          // drives over tan soldiers and sandcastles
    invulnMs: 900,
    gun: {
      kind: 'rocket',
      bullet: 'shell',
      pool: 6,
      fireRate: 650,
      tapRate: 450,
      bulletSpeed: 650,
      range: 720,
      blast: 120,
      damage: 99,
      muzzle: 74,
      assistRange: 620,
      assistAngle: 0.5
    }
  },
  plane: {
    hpBonus: 3,
    speed: 330,           // full stick
    minSpeed: 170,        // it never stops: hands off, it keeps cruising
    turnRate: 4.2,
    bodyRadius: 34,
    height: 70,           // drawn this far above its shadow
    flying: true,         // passes over cover; nothing blocks it
    invulnMs: 900,
    gun: {
      kind: 'bullet',
      bullet: 'bullet',
      pool: 60,
      fireRate: 120,
      tapRate: 90,
      bulletSpeed: 1150,
      range: 720,
      damage: 1,
      muzzle: 52,
      twin: 16,           // two guns, one on each wing
      assistRange: 620,
      assistAngle: 0.5
    }
  },
  boat: {
    hpBonus: 4,
    speed: 290,
    accel: 0.05,          // share of the way to the stick's speed each frame: it glides
    turnRate: 5,
    bodyRadius: 36,
    boat: true,           // floats: blocked by cover, deck gun turns to aim
    invulnMs: 900,
    gun: {
      kind: 'bullet',
      bullet: 'shell',
      pool: 30,
      fireRate: 230,
      tapRate: 160,
      bulletSpeed: 900,
      range: 700,
      damage: 1,
      muzzle: 40,
      assistRange: 680,
      assistAngle: 0.6
    }
  }
};
