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
  },

  sandbox_tank: {
    name: 'Sandbox Tank Assault',
    vehicle: 'tank',
    targetKind: 'castle',     // the bonus targets are sandcastles to smash
    width: 3400,
    height: 1300,
    floor: 'sand',
    start: [260, 650],
    flag: [3200, 650],
    decor: [],
    props: [
      { kind: 'sandhillL', x: 800, y: 300 },
      { kind: 'bucket', x: 850, y: 1000 },
      { kind: 'ball', x: 1500, y: 650 },
      { kind: 'shovel', x: 2050, y: 230 },
      { kind: 'sandhill', x: 2100, y: 1020 },
      { kind: 'bucketBlue', x: 2700, y: 450 },
      { kind: 'sandhillS', x: 2750, y: 980 }
    ],
    targets: [[1150, 600], [1700, 1080], [2400, 650], [2950, 250]],
    pickups: [
      { kind: 'heart', x: 1500, y: 180 },
      { kind: 'heart', x: 2500, y: 1150 }
    ],
    waves: [
      { delay: 900, enemies: [
        { type: 'rifleman', from: [950, 320], to: [980, 450] },
        { type: 'rifleman', from: [960, 980], to: [980, 850] },
        { type: 'runner', from: [920, 330], to: [900, 500] }
      ] },
      { delay: 1500, enemies: [
        { type: 'rifleman', from: [1620, 650], to: [1650, 520] },
        { type: 'bazooka', from: [1620, 700], to: [1660, 820] },
        { type: 'runner', from: [1380, 650], to: [1300, 760] },
        { type: 'runner', from: [1500, 520], to: [1450, 420] }
      ] },
      { delay: 1500, enemies: [
        { type: 'rifleman', from: [2050, 300], to: [2000, 420] },
        { type: 'rifleman', from: [2230, 1000], to: [2230, 880] },
        { type: 'bazooka', from: [2150, 280], to: [2200, 380] },
        { type: 'runner', from: [2100, 900], to: [2000, 820] }
      ] },
      { delay: 1500, enemies: [
        { type: 'bazooka', from: [2800, 450], to: [2820, 580] },
        { type: 'rifleman', from: [2600, 450], to: [2580, 350] },
        { type: 'rifleman', from: [2850, 980], to: [2850, 860] },
        { type: 'runner', from: [2650, 950], to: [2600, 820] },
        { type: 'runner', from: [2750, 560], to: [2700, 700] }
      ] }
    ]
  },

  bed_plane: {
    name: 'Bedroom Air Raid',
    vehicle: 'plane',
    width: 3800,
    height: 1400,
    floor: 'carpet',
    start: [250, 700],
    flag: [3550, 700],
    decor: [
      { kind: 'sock', x: 900, y: 1150 },
      { kind: 'sock', x: 2600, y: 250 }
    ],
    props: [
      { kind: 'shoe', x: 700, y: 350 },
      { kind: 'block', x: 1100, y: 900 },
      { kind: 'toycar', x: 1500, y: 450 },
      { kind: 'dustbunnyL', x: 1900, y: 1000 },
      { kind: 'slipper', x: 2300, y: 600 },
      { kind: 'block', x: 2700, y: 1050 },
      { kind: 'shoe', x: 3100, y: 400 },
      { kind: 'dustbunny', x: 3300, y: 1000 }
    ],
    targets: [[1300, 200], [2100, 1250], [3400, 250]],
    pickups: [
      { kind: 'heart', x: 1700, y: 750 },
      { kind: 'heart', x: 2900, y: 700 }
    ],
    waves: [
      { delay: 900, enemies: [
        { type: 'rifleman', from: [850, 350], to: [900, 480] },
        { type: 'rifleman', from: [1220, 900], to: [1250, 780] },
        { type: 'rifleman', from: [800, 450], to: [760, 560] }
      ] },
      { delay: 1300, enemies: [
        { type: 'rifleman', from: [1500, 560], to: [1520, 680] },
        { type: 'bazooka', from: [1650, 450], to: [1700, 560] },
        { type: 'rifleman', from: [1350, 450], to: [1300, 330] },
        { type: 'rifleman', from: [1500, 350], to: [1560, 250] }
      ] },
      { delay: 1300, enemies: [
        { type: 'rifleman', from: [1950, 880], to: [1900, 780] },
        { type: 'rifleman', from: [2050, 1000], to: [2150, 1000] },
        { type: 'bazooka', from: [1780, 1000], to: [1700, 1100] },
        { type: 'rifleman', from: [2300, 680], to: [2300, 800] }
      ] },
      { delay: 1300, enemies: [
        { type: 'bazooka', from: [2440, 600], to: [2480, 500] },
        { type: 'rifleman', from: [2160, 600], to: [2150, 480] },
        { type: 'rifleman', from: [2820, 1050], to: [2850, 930] },
        { type: 'rifleman', from: [2700, 950], to: [2650, 850] }
      ] },
      { delay: 1300, enemies: [
        { type: 'bazooka', from: [3100, 500], to: [3050, 620] },
        { type: 'rifleman', from: [3250, 400], to: [3300, 520] },
        { type: 'rifleman', from: [3300, 900], to: [3250, 800] },
        { type: 'bazooka', from: [3400, 1000], to: [3450, 900] },
        { type: 'rifleman', from: [2950, 400], to: [2900, 300] }
      ] }
    ]
  }
};