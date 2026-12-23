// Times in ms, speeds in px/s.
// behaviour: shooter (stays near its post, pauses with "!" then fires) | runner (pauses with "!" then charges).
SB.ENEMIES = {
  rifleman: {
    behaviour: 'shooter',
    colour: 'tan',
    weapon: 'rifle',
    shot: 'bullet',
    hp: 1,
    speed: 70,
    bodyRadius: 18,
    aimTime: 900,         // the clear pause (with "!") before firing
    cooldownMin: 1800,
    cooldownMax: 3000,
    bulletSpeed: 260,     // slow and easy to see
    range: 560,
    firstShotDelay: 1200, // grace time after reaching its post
    strafe: 40            // how far it sidesteps around its post
  },
  bazooka: {
    behaviour: 'shooter',
    colour: 'tan',
    weapon: 'bazooka',
    shot: 'rocket',
    hp: 1,
    speed: 50,            // slow
    bodyRadius: 18,
    aimTime: 1300,        // longer warning than the rifleman
    cooldownMin: 3800,
    cooldownMax: 5200,
    bulletSpeed: 210,     // a slow rocket you can see coming and step away from
    range: 620,
    blast: 75,            // hurts you if it bursts this close
    firstShotDelay: 1500,
    strafe: 25
  },
  runner: {
    behaviour: 'runner',
    colour: 'tan',
    weapon: 'none',
    bare: true,           // no helmet, no gun: easy to tell apart
    hp: 1,
    speed: 60,
    chargeSpeed: 230,
    chargeTurn: 1.6,      // rad/s it can steer while charging (so you can sidestep)
    chargeTime: 2600,
    windup: 600,          // "!" before each charge
    dizzy: 1000,          // stunned after bumping into you
    bounce: 160,          // how hard it bounces off you
    bodyRadius: 18,
    firstShotDelay: 500
  }
};
