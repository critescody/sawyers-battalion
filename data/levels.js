// Play order and map placement are in data/map.js.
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
  },

  kitchen2: {
    name: 'Kitchen Table 2',
    width: 3000,
    height: 1200,
    floor: 'wood',
    start: [250, 650],
    flag: [2800, 600],
    decor: [
      { kind: 'placemat', x: 600, y: 650 },
      { kind: 'spoon', x: 1400, y: 1060 }
    ],
    props: [
      { kind: 'salt', x: 380, y: 420 },
      { kind: 'pepper', x: 500, y: 880 },
      { kind: 'toaster', x: 900, y: 380 },
      { kind: 'bread', x: 950, y: 860 },
      { kind: 'mug', x: 1350, y: 620 },
      { kind: 'cereal', x: 1750, y: 330 },
      { kind: 'teapot', x: 1800, y: 900 },
      { kind: 'fruitbowl', x: 2300, y: 600 },
      { kind: 'juice', x: 2650, y: 250 },
      { kind: 'napkins', x: 2650, y: 1000 }
    ],
    targets: [[600, 150], [1350, 1100], [2880, 1080]],
    pickups: [
      { kind: 'heart', x: 1350, y: 180 },
      { kind: 'heart', x: 2050, y: 1100 }
    ],
    waves: [
      { delay: 900, enemies: [
        { type: 'rifleman', from: [1080, 330], to: [1080, 250] },
        { type: 'rifleman', from: [1080, 500], to: [1000, 520] }
      ] },
      { delay: 1500, enemies: [
        { type: 'rifleman', from: [1150, 860], to: [1150, 740] },
        { type: 'rifleman', from: [1440, 620], to: [1450, 760] },
        { type: 'rifleman', from: [1440, 560], to: [1440, 470] }
      ] },
      { delay: 1500, enemies: [
        { type: 'bazooka', from: [1960, 330], to: [1960, 460] },
        { type: 'rifleman', from: [1620, 230], to: [1700, 220] }
      ] },
      { delay: 1500, enemies: [
        { type: 'rifleman', from: [1920, 900], to: [1960, 800] },
        { type: 'rifleman', from: [2100, 600], to: [2080, 420] },
        { type: 'rifleman', from: [2480, 430], to: [2500, 400] }
      ] },
      { delay: 1500, enemies: [
        { type: 'bazooka', from: [2520, 760], to: [2520, 820] },
        { type: 'rifleman', from: [2560, 330], to: [2540, 380] },
        { type: 'rifleman', from: [2560, 960], to: [2500, 900] },
        { type: 'bazooka', from: [2770, 250], to: [2790, 380] }
      ] }
    ]
  },

  sandbox1: {
    name: 'Backyard Sandbox',
    width: 3000,
    height: 1200,
    floor: 'sand',
    start: [250, 600],
    flag: [2800, 600],
    decor: [],
    props: [
      { kind: 'sandhill', x: 650, y: 350 },
      { kind: 'sandhillS', x: 700, y: 900 },
      { kind: 'bucket', x: 1100, y: 600 },
      { kind: 'shovel', x: 1450, y: 300 },
      { kind: 'sandhillL', x: 1550, y: 850 },
      { kind: 'bucketBlue', x: 2000, y: 450 },
      { kind: 'ball', x: 2050, y: 1000 },
      { kind: 'rake', x: 2500, y: 300 },
      { kind: 'sandhill', x: 2450, y: 800 }
    ],
    targets: [[300, 1080], [1800, 150], [2850, 1050]],
    pickups: [
      { kind: 'heart', x: 1100, y: 1050 },
      { kind: 'heart', x: 2200, y: 650 }
    ],
    waves: [
      { delay: 900, enemies: [
        { type: 'rifleman', from: [800, 300], to: [820, 470] },
        { type: 'rifleman', from: [850, 900], to: [860, 760] }
      ] },
      { delay: 1500, enemies: [
        { type: 'runner', from: [1180, 600], to: [1200, 720] },
        { type: 'rifleman', from: [1180, 560], to: [1220, 470] }
      ] },
      { delay: 1500, enemies: [
        { type: 'rifleman', from: [1640, 300], to: [1650, 400] },
        { type: 'bazooka', from: [1720, 850], to: [1760, 700] },
        { type: 'runner', from: [1400, 640], to: [1300, 640] }
      ] },
      { delay: 1500, enemies: [
        { type: 'runner', from: [2100, 450], to: [2000, 580] },
        { type: 'runner', from: [2150, 1000], to: [2000, 880] },
        { type: 'rifleman', from: [2090, 380], to: [2100, 300] }
      ] },
      { delay: 1500, enemies: [
        { type: 'bazooka', from: [2660, 300], to: [2700, 420] },
        { type: 'rifleman', from: [2350, 240], to: [2300, 200] },
        { type: 'runner', from: [2600, 800], to: [2640, 640] },
        { type: 'rifleman', from: [2320, 950], to: [2300, 1000] }
      ] }
    ]
  },

  bed1: {
    name: 'Under the Bed',
    width: 3000,
    height: 1200,
    floor: 'carpet',
    start: [250, 600],
    flag: [2800, 600],
    decor: [
      { kind: 'sock', x: 1200, y: 1060 }
    ],
    props: [
      { kind: 'shoe', x: 650, y: 350 },
      { kind: 'dustbunny', x: 700, y: 880 },
      { kind: 'block', x: 1100, y: 600 },
      { kind: 'toycar', x: 1500, y: 330 },
      { kind: 'slipper', x: 1550, y: 900 },
      { kind: 'dustbunnyL', x: 1950, y: 560 },
      { kind: 'block', x: 2300, y: 300 },
      { kind: 'shoe', x: 2350, y: 850 },
      { kind: 'dustbunny', x: 2700, y: 450 }
    ],
    targets: [[400, 1080], [1750, 150], [2900, 1080]],
    pickups: [
      { kind: 'heart', x: 1100, y: 1000 },
      { kind: 'heart', x: 2100, y: 1050 }
    ],
    waves: [
      { delay: 900, enemies: [
        { type: 'rifleman', from: [810, 350], to: [830, 460] },
        { type: 'runner', from: [800, 880], to: [820, 760] }
      ] },
      { delay: 1500, enemies: [
        { type: 'bazooka', from: [1190, 600], to: [1220, 720] },
        { type: 'rifleman', from: [1190, 520], to: [1210, 460] }
      ] },
      { delay: 1500, enemies: [
        { type: 'runner', from: [1640, 330], to: [1660, 440] },
        { type: 'runner', from: [1700, 900], to: [1720, 780] },
        { type: 'rifleman', from: [1640, 300], to: [1680, 250] }
      ] },
      { delay: 1500, enemies: [
        { type: 'bazooka', from: [2060, 560], to: [2080, 700] },
        { type: 'rifleman', from: [2380, 300], to: [2380, 420] },
        { type: 'runner', from: [2050, 500], to: [2100, 420] }
      ] },
      { delay: 1500, enemies: [
        { type: 'bazooka', from: [2500, 850], to: [2540, 740] },
        { type: 'runner', from: [2780, 450], to: [2780, 560] },
        { type: 'rifleman', from: [2620, 450], to: [2600, 330] },
        { type: 'runner', from: [2400, 920], to: [2560, 960] }
      ] }
    ]
  }
};