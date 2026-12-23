// Times in ms, speeds in px/s, angles in radians.
// unlockStars: total stars needed. kind: bullet | rocket (blast damage) | flame (short spray).
SB.WEAPON_ORDER = ['rifle', 'bazooka', 'flamer'];

SB.WEAPONS = {
  rifle: {
    name: 'RIFLE',
    unlockStars: 0,
    kind: 'bullet',
    bullet: 'bullet',
    pool: 40,
    fireRate: 200,      // delay between shots while FIRE is held
    tapRate: 110,       // shortest delay between separate taps
    bulletSpeed: 950,
    range: 750,
    damage: 1,
    muzzle: 58,         // shoulder to barrel tip, matches its art
    assistRange: 520,   // aim assist looks this far for enemies
    assistAngle: 0.45   // ...within this angle of where the soldier faces
  },
  bazooka: {
    name: 'BAZOOKA',
    unlockStars: 4,
    kind: 'rocket',
    bullet: 'rocket',
    pool: 6,
    fireRate: 850,
    tapRate: 650,
    bulletSpeed: 560,
    range: 760,
    damage: 1,
    blast: 130,         // everything within this radius is knocked over
    muzzle: 64,
    assistRange: 560,
    assistAngle: 0.5
  },
  flamer: {
    name: 'FLAMER',
    unlockStars: 8,
    kind: 'flame',
    bullet: 'flame',
    pool: 70,
    fireRate: 45,
    tapRate: 45,
    perShot: 2,         // confetti pieces per puff
    spread: 0.3,
    bulletSpeed: 480,
    range: 250,
    damage: 1,
    muzzle: 62,
    assistRange: 300,
    assistAngle: 0.6,
    tints: [0xff7a00, 0xff9a1f, 0xffb84d, 0xffd400, 0xff5a1f]
  }
};
