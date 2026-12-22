// Levels in play order.
SB.LEVEL_ORDER = ['kitchen1'];

// Each wave starts `delay` ms after the previous one is cleared.
// Enemies pop out at `from` (behind cover) and run to `to` (their post).
SB.LEVELS = {
  kitchen1: {
    name: 'Kitchen Table',
    width: 2800,
    height: 1200,
    floor: 'wood',
    start: [300, 720],
    flag: [2650, 620],
    decor: [
      { kind: 'placemat', x: 800, y: 620 },
      { kind: 'plate', x: 820, y: 640 },
      { kind: 'spoon', x: 1560, y: 1040 }
    ],
    props: [
      { kind: 'salt', x: 260, y: 520 },
      { kind: 'pepper', x: 420, y: 400 },
      { kind: 'cereal', x: 1300, y: 420 },
      { kind: 'mug', x: 1180, y: 880 },
      { kind: 'fruitbowl', x: 2000, y: 640 },
      { kind: 'juice', x: 2380, y: 260 },
      { kind: 'napkins', x: 2380, y: 1000 }
    ],
    targets: [[640, 180], [1650, 160], [2560, 900]],
    pickups: [
      { kind: 'heart', x: 1000, y: 1080 },
      { kind: 'heart', x: 1700, y: 640 }
    ],
    waves: [
      { delay: 900, enemies: [
        { type: 'rifleman', from: [1510, 320], to: [1300, 310] },
        { type: 'rifleman', from: [1510, 520], to: [1300, 535] }
      ] },
      { delay: 1500, enemies: [
        { type: 'rifleman', from: [1290, 960], to: [1290, 760] },
        { type: 'rifleman', from: [1510, 320], to: [1150, 300] },
        { type: 'rifleman', from: [1510, 520], to: [1450, 620] }
      ] },
      { delay: 1500, enemies: [
        { type: 'rifleman', from: [2220, 440], to: [1980, 440] },
        { type: 'rifleman', from: [2220, 840], to: [1980, 845] },
        { type: 'rifleman', from: [2200, 640], to: [2200, 450] }
      ] },
      { delay: 1500, enemies: [
        { type: 'rifleman', from: [2520, 400], to: [2360, 400] },
        { type: 'rifleman', from: [2520, 900], to: [2360, 900] },
        { type: 'rifleman', from: [2220, 440], to: [1980, 440] },
        { type: 'rifleman', from: [2220, 840], to: [1980, 845] }
      ] }
    ]
  }
};
