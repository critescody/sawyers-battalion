// Times in ms, speeds in px/s.
SB.ENEMIES = {
  rifleman: {
    texture: 'soldier_tan',
    hp: 1,
    speed: 70,
    bodyRadius: 18,
    aimTime: 900,        // the clear pause (with "!") before firing
    cooldownMin: 1800,
    cooldownMax: 3000,
    bullet: 'ebullet',
    bulletSpeed: 260,    // slow and easy to see
    range: 560,
    firstShotDelay: 1200, // grace time after reaching its post
    strafe: 40            // how far it sidesteps around its post
  }
};
