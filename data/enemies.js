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
  },

  // ----- Enemy aircraft (plane levels). ir names the picture in src/art/aircraft.js. -----
  // dogfight: circles the player, then lines up ("!") and fires a short burst, then breaks away.
  // jet: a red arrow at the screen edge warns where it will come from, then it streaks across, firing.
  // bomber: slow and tough; its gunners fire ("!") at you; the boss also fires rings of shots.
  biplane: {
    behaviour: 'dogfight', air: 'biplane', colour: 'tan',
    hp: 2, speed: 190, turnRate: 1.5, scale: 0.9, bodyRadius: 40,
    orbit: 400,           // how far out it circles
    aimTime: 1000, burst: 2, burstGap: 180,
    cooldownMin: 3600, cooldownMax: 5000, firstShotDelay: 2200,
    bulletSpeed: 290, range: 560
  },
  fighter: {
    behaviour: 'dogfight', air: 'fighter', colour: 'tan',
    hp: 3, speed: 245, turnRate: 1.9, scale: 1, bodyRadius: 42,
    orbit: 360,
    aimTime: 900, burst: 3, burstGap: 150,
    cooldownMin: 3200, cooldownMax: 4400, firstShotDelay: 1800,
    bulletSpeed: 320, range: 600
  },
  jet: {
    behaviour: 'jet', air: 'jet', colour: 'tan',
    hp: 2, speed: 620, scale: 1, bodyRadius: 46,
    warnTime: 1700,       // the warning arrow shows this long before it comes
    burst: 2, burstGap: 130,
    restMin: 2600, restMax: 4000,
    bulletSpeed: 480, range: 600
  },
  bomber: {
    behaviour: 'bomber', air: 'bomber', colour: 'tan',
    hp: 8, speed: 120, turnRate: 0.7, scale: 1, bodyRadius: 74,
    orbit: 470,
    aimTime: 1100, cooldownMin: 3400, cooldownMax: 4400, firstShotDelay: 2400,
    spread: 1,            // shots per gunner
    bulletSpeed: 250, range: 640
  },
  bossBomber: {
    behaviour: 'bomber', air: 'boss', colour: 'tan', boss: true,
    hp: 50, speed: 105, turnRate: 0.55, scale: 1, bodyRadius: 110,
    orbit: 540,
    aimTime: 1200, cooldownMin: 2800, cooldownMax: 3400, firstShotDelay: 2400,
    spread: 3,            // a fan of shots
    ring: 10,             // every third volley: a ring of this many slow shots
    bulletSpeed: 230, range: 760
  }
};
