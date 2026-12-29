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
      {kind: 'placemat', x: 800, y: 620},
      {kind: 'plate', x: 820, y: 640},
      {kind: 'spoon', x: 1560, y: 1040}
    ],
    props: [
      {kind: 'salt', x: 260, y: 520},
      {kind: 'pepper', x: 420, y: 400},
      {kind: 'cereal', x: 1300, y: 420},
      {kind: 'mug', x: 1180, y: 880},
      {kind: 'fruitbowl', x: 2000, y: 640},
      {kind: 'juice', x: 2380, y: 260},
      {kind: 'napkins', x: 2380, y: 1000}
    ],
    targets: [[640, 180], [1650, 160], [2560, 900]],
    pickups: [
      {kind: 'heart', x: 1000, y: 1080},
      {kind: 'heart', x: 1700, y: 640}
    ],
    waves: [
      { delay: 900, enemies: [
        {type: 'rifleman', from: [1510, 320], to: [1300, 310]},
        {type: 'rifleman', from: [1510, 520], to: [1300, 535]},
        {type: 'rifleman', from: [1290, 960], to: [1290, 760]}
      ] },
      { delay: 1800, enemies: [
        {type: 'rifleman', from: [1510, 320], to: [1150, 300]},
        {type: 'rifleman', from: [1510, 520], to: [1450, 620]},
        {type: 'rifleman', from: [2220, 440], to: [1980, 440]},
        {type: 'rifleman', from: [2220, 840], to: [1980, 845]}
      ] },
      { delay: 1800, enemies: [
        {type: 'rifleman', from: [2200, 640], to: [2200, 450]},
        {type: 'rifleman', from: [2520, 400], to: [2360, 400]},
        {type: 'rifleman', from: [2520, 900], to: [2360, 900]},
        {type: 'rifleman', from: [2220, 440], to: [1980, 440]},
        {type: 'rifleman', from: [2220, 840], to: [1980, 845]}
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
      {kind: 'placemat', x: 600, y: 650},
      {kind: 'spoon', x: 1400, y: 1060}
    ],
    props: [
      {kind: 'salt', x: 380, y: 420},
      {kind: 'pepper', x: 500, y: 880},
      {kind: 'toaster', x: 900, y: 380},
      {kind: 'bread', x: 950, y: 860},
      {kind: 'mug', x: 1350, y: 620},
      {kind: 'cereal', x: 1750, y: 330},
      {kind: 'teapot', x: 1800, y: 900},
      {kind: 'fruitbowl', x: 2300, y: 600},
      {kind: 'juice', x: 2650, y: 250},
      {kind: 'napkins', x: 2650, y: 1000}
    ],
    targets: [[600, 150], [1350, 1100], [2880, 1080]],
    pickups: [
      {kind: 'heart', x: 1350, y: 180},
      {kind: 'heart', x: 2050, y: 1100}
    ],
    waves: [
      { delay: 900, enemies: [
        {type: 'rifleman', from: [1080, 330], to: [1080, 250]},
        {type: 'rifleman', from: [1080, 500], to: [1000, 520]},
        {type: 'rifleman', from: [1150, 860], to: [1150, 740]},
        {type: 'rifleman', from: [1440, 620], to: [1450, 760]}
      ] },
      { delay: 1800, enemies: [
        {type: 'rifleman', from: [1440, 560], to: [1440, 470]},
        {type: 'bazooka', from: [1960, 330], to: [1960, 460]},
        {type: 'rifleman', from: [1620, 230], to: [1700, 220]},
        {type: 'rifleman', from: [1920, 900], to: [1960, 800]},
        {type: 'rifleman', from: [2100, 600], to: [2080, 420]}
      ] },
      { delay: 1800, enemies: [
        {type: 'rifleman', from: [2480, 430], to: [2500, 400]},
        {type: 'bazooka', from: [2520, 760], to: [2520, 820]},
        {type: 'rifleman', from: [2560, 330], to: [2540, 380]},
        {type: 'rifleman', from: [2560, 960], to: [2500, 900]},
        {type: 'bazooka', from: [2770, 250], to: [2790, 380]}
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
      {kind: 'sandhill', x: 650, y: 350},
      {kind: 'sandhillS', x: 700, y: 900},
      {kind: 'bucket', x: 1100, y: 600},
      {kind: 'shovel', x: 1450, y: 300},
      {kind: 'sandhillL', x: 1550, y: 850},
      {kind: 'bucketBlue', x: 2000, y: 450},
      {kind: 'ball', x: 2050, y: 1000},
      {kind: 'rake', x: 2500, y: 300},
      {kind: 'sandhill', x: 2450, y: 800}
    ],
    targets: [[300, 1080], [1800, 150], [2850, 1050]],
    pickups: [
      {kind: 'heart', x: 1100, y: 1050},
      {kind: 'heart', x: 2200, y: 650}
    ],
    waves: [
      { delay: 900, enemies: [
        {type: 'rifleman', from: [800, 300], to: [820, 470]},
        {type: 'rifleman', from: [850, 900], to: [860, 760]},
        {type: 'runner', from: [1180, 600], to: [1200, 720]},
        {type: 'rifleman', from: [1180, 560], to: [1220, 470]}
      ] },
      { delay: 1800, enemies: [
        {type: 'rifleman', from: [1640, 300], to: [1650, 400]},
        {type: 'bazooka', from: [1720, 850], to: [1760, 700]},
        {type: 'runner', from: [1400, 640], to: [1300, 640]},
        {type: 'runner', from: [2100, 450], to: [2000, 580]},
        {type: 'runner', from: [2150, 1000], to: [2000, 880]}
      ] },
      { delay: 1800, enemies: [
        {type: 'rifleman', from: [2090, 380], to: [2100, 300]},
        {type: 'bazooka', from: [2660, 300], to: [2700, 420]},
        {type: 'rifleman', from: [2350, 240], to: [2300, 200]},
        {type: 'runner', from: [2600, 800], to: [2640, 640]},
        {type: 'rifleman', from: [2320, 950], to: [2300, 1000]}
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
      {kind: 'sock', x: 1200, y: 1060}
    ],
    props: [
      {kind: 'shoe', x: 650, y: 350},
      {kind: 'dustbunny', x: 700, y: 880},
      {kind: 'block', x: 1100, y: 600},
      {kind: 'toycar', x: 1500, y: 330},
      {kind: 'slipper', x: 1550, y: 900},
      {kind: 'dustbunnyL', x: 1950, y: 560},
      {kind: 'block', x: 2300, y: 300},
      {kind: 'shoe', x: 2350, y: 850},
      {kind: 'dustbunny', x: 2700, y: 450}
    ],
    targets: [[400, 1080], [1750, 150], [2900, 1080]],
    pickups: [
      {kind: 'heart', x: 1100, y: 1000},
      {kind: 'heart', x: 2100, y: 1050}
    ],
    waves: [
      { delay: 900, enemies: [
        {type: 'rifleman', from: [810, 350], to: [830, 460]},
        {type: 'runner', from: [800, 880], to: [820, 760]},
        {type: 'bazooka', from: [1190, 600], to: [1220, 720]},
        {type: 'rifleman', from: [1190, 520], to: [1210, 460]}
      ] },
      { delay: 1800, enemies: [
        {type: 'runner', from: [1640, 330], to: [1660, 440]},
        {type: 'runner', from: [1700, 900], to: [1720, 780]},
        {type: 'rifleman', from: [1640, 300], to: [1680, 250]},
        {type: 'bazooka', from: [2060, 560], to: [2080, 700]},
        {type: 'rifleman', from: [2380, 300], to: [2380, 420]}
      ] },
      { delay: 1800, enemies: [
        {type: 'runner', from: [2050, 500], to: [2100, 420]},
        {type: 'bazooka', from: [2500, 850], to: [2540, 740]},
        {type: 'runner', from: [2780, 450], to: [2780, 560]},
        {type: 'rifleman', from: [2620, 450], to: [2600, 330]},
        {type: 'runner', from: [2400, 920], to: [2560, 960]}
      ] }
    ]
  },

  sandbox_tank: {
    name: 'Sandbox Tank Assault',
    vehicle: 'tank',
    targetKind: 'castle',     // the bonus targets are sandcastles to smash
    width: 5200,
    height: 2000,
    floor: 'sand',
    start: [300, 1000],
    flag: [4950, 1000],
    decor: [],
    props: [
      {kind: 'sandhill', x: 661, y: 369},
      {kind: 'ball', x: 684, y: 825},
      {kind: 'bucketBlue', x: 559, y: 1535},
      {kind: 'ball', x: 1211, y: 439},
      {kind: 'sandhillL', x: 1073, y: 1030},
      {kind: 'rake', x: 1058, y: 1743},
      {kind: 'ball', x: 1583, y: 435},
      {kind: 'rake', x: 1556, y: 1101},
      {kind: 'rake', x: 1519, y: 1631},
      {kind: 'bucket', x: 2123, y: 279},
      {kind: 'rake', x: 2171, y: 1187},
      {kind: 'ball', x: 2085, y: 1641},
      {kind: 'rake', x: 2544, y: 372},
      {kind: 'sandhill', x: 2597, y: 848},
      {kind: 'ball', x: 2744, y: 1377},
      {kind: 'sandhillS', x: 3248, y: 456},
      {kind: 'sandhillL', x: 3053, y: 922},
      {kind: 'sandhill', x: 3179, y: 1628},
      {kind: 'sandhillS', x: 3677, y: 570},
      {kind: 'rake', x: 3699, y: 1240},
      {kind: 'ball', x: 3566, y: 1656},
      {kind: 'sandhillS', x: 4079, y: 602},
      {kind: 'ball', x: 4260, y: 1166},
      {kind: 'ball', x: 4009, y: 1566},
      {kind: 'shovel', x: 4730, y: 424},
      {kind: 'ball', x: 4620, y: 832},
      {kind: 'shovel', x: 4724, y: 1770}
    ],
    targets: [[695, 1191], [1843, 702], [2478, 1611], [4652, 1271]],
    pickups: [
      {kind: 'heart', x: 2143, y: 591},
      {kind: 'heart', x: 3117, y: 1284},
      {kind: 'heart', x: 3596, y: 882}
    ],
    waves: [
      { delay: 900, enemies: [
        {type: 'rifleman', from: [1580, 1181], to: [1408, 1298]},
        {type: 'rifleman', from: [1171, 564], to: [1096, 622]},
        {type: 'runner', from: [1479, 1711], to: [1292, 1826]},
        {type: 'rifleman', from: [1605, 1181], to: [1479, 1306]},
        {type: 'runner', from: [1554, 560], to: [1453, 630]},
        {type: 'runner', from: [1496, 1711], to: [1364, 1780]},
        {type: 'bazooka', from: [2094, 389], to: [1993, 448]}
      ] },
      { delay: 1800, enemies: [
        {type: 'rifleman', from: [2649, 1018], to: [2452, 1091]},
        {type: 'rifleman', from: [2121, 1267], to: [1994, 1321]},
        {type: 'bazooka', from: [3016, 1112], to: [2864, 1201]},
        {type: 'runner', from: [2720, 1502], to: [2623, 1577]},
        {type: 'bazooka', from: [3711, 720], to: [3552, 783]},
        {type: 'rifleman', from: [3269, 606], to: [3147, 662]},
        {type: 'runner', from: [3113, 1112], to: [2939, 1181]},
        {type: 'runner', from: [3585, 1781], to: [3455, 1875]},
        {type: 'rifleman', from: [3731, 1320], to: [3562, 1366]}
      ] },
      { delay: 1800, enemies: [
        {type: 'rifleman', from: [3721, 720], to: [3618, 791]},
        {type: 'bazooka', from: [3770, 1320], to: [3665, 1424]},
        {type: 'bazooka', from: [4301, 1291], to: [4125, 1394]},
        {type: 'runner', from: [4035, 752], to: [3944, 886]},
        {type: 'runner', from: [3997, 1691], to: [3937, 1780]},
        {type: 'bazooka', from: [4601, 957], to: [4535, 1049]},
        {type: 'rifleman', from: [4733, 499], to: [4633, 543]},
        {type: 'rifleman', from: [4774, 1695], to: [4660, 1622]},
        {type: 'runner', from: [4648, 957], to: [4538, 1006]},
        {type: 'runner', from: [4686, 499], to: [4538, 602]},
        {type: 'bazooka', from: [4673, 1695], to: [4574, 1570]}
      ] }
    ]
  },

  bath_boat: {
    name: 'Bathtub Battle',
    vehicle: 'boat',
    shortcut: true,           // playable from the title screen before the map reaches it
    width: 5600,
    height: 2400,
    floor: 'water',
    start: [300, 1200],
    flag: [5300, 1200],
    decor: [
      {kind: 'foam', x: 900, y: 420},
      {kind: 'foam', x: 2300, y: 2000},
      {kind: 'foam', x: 3500, y: 380},
      {kind: 'foam', x: 4700, y: 1980}
    ],
    props: [
      {kind: 'duck', x: 700, y: 1750},
      {kind: 'soap', x: 1250, y: 700},
      {kind: 'sponge', x: 1500, y: 1650},
      {kind: 'duck', x: 2150, y: 450},
      {kind: 'duck', x: 2500, y: 1250},
      {kind: 'soap', x: 3050, y: 1900},
      {kind: 'sponge', x: 3200, y: 750},
      {kind: 'duck', x: 3850, y: 1450},
      {kind: 'soap', x: 4450, y: 600},
      {kind: 'duck', x: 4600, y: 1500},
      {kind: 'sponge', x: 5100, y: 2000}
    ],
    targets: [[1050, 1950], [2700, 380], [3600, 2100], [4950, 420]],
    pickups: [
      {kind: 'heart', x: 1900, y: 1150},
      {kind: 'heart', x: 3500, y: 1150},
      {kind: 'heart', x: 4300, y: 2100}
    ],
    // Sea battle: ships come in from off screen (no from/to). One new kind per wave.
    hardness: 0.2,
    waves: [
      { delay: 1500, gap: 900, say: 'PATROL BOATS!', enemies: [{type: 'patrol'}, {type: 'patrol'}, {type: 'patrol'}, {type: 'patrol'}, {type: 'patrol'}, {type: 'patrol'}] },
      { delay: 2200, gap: 900, say: 'DESTROYERS!', enemies: [{type: 'destroyer'}, {type: 'patrol'}, {type: 'patrol'}, {type: 'destroyer'}, {type: 'patrol'}, {type: 'patrol'}, {type: 'patrol'}] },
      { delay: 2200, gap: 900, say: 'SUBMARINES!', enemies: [{type: 'sub'}, {type: 'patrol'}, {type: 'sub'}, {type: 'destroyer'}, {type: 'patrol'}, {type: 'sub'}, {type: 'patrol'}] },
      { delay: 2200, gap: 1000, say: 'AIRCRAFT CARRIER!', enemies: [{type: 'carrier'}, {type: 'patrol'}, {type: 'destroyer'}, {type: 'sub'}, {type: 'patrol'}, {type: 'patrol'}] },
      { delay: 2500, gap: 1400, say: 'BATTLESHIP!', enemies: [{type: 'battleship'}, {type: 'patrol'}, {type: 'sub'}, {type: 'destroyer'}, {type: 'patrol'}] }
    ]
  },

  bed_plane: {
    name: 'Bedroom Air Raid',
    vehicle: 'plane',
    width: 6400,
    height: 2600,
    floor: 'carpet',
    start: [300, 1300],
    flag: [6100, 1300],
    decor: [
      {kind: 'sock', x: 1500, y: 2300},
      {kind: 'sock', x: 4200, y: 300}
    ],
    props: [
      {kind: 'toycar', x: 516, y: 884},
      {kind: 'shoe', x: 554, y: 1628},
      {kind: 'toycar', x: 449, y: 2034},
      {kind: 'block', x: 1195, y: 428},
      {kind: 'block', x: 1266, y: 1371},
      {kind: 'dustbunnyL', x: 1179, y: 2003},
      {kind: 'dustbunny', x: 1882, y: 1203},
      {kind: 'slipper', x: 1846, y: 1796},
      {kind: 'block', x: 1536, y: 2364},
      {kind: 'toycar', x: 2457, y: 211},
      {kind: 'dustbunnyL', x: 2350, y: 1083},
      {kind: 'dustbunnyL', x: 2303, y: 1756},
      {kind: 'toycar', x: 2436, y: 2166},
      {kind: 'toycar', x: 2927, y: 956},
      {kind: 'shoe', x: 2874, y: 1439},
      {kind: 'block', x: 3101, y: 1984},
      {kind: 'dustbunnyL', x: 3600, y: 463},
      {kind: 'dustbunnyL', x: 3548, y: 1013},
      {kind: 'block', x: 3380, y: 1793},
      {kind: 'dustbunny', x: 3399, y: 2301},
      {kind: 'dustbunnyL', x: 4063, y: 441},
      {kind: 'shoe', x: 4159, y: 1182},
      {kind: 'dustbunny', x: 4001, y: 1741},
      {kind: 'slipper', x: 4169, y: 2077},
      {kind: 'block', x: 4648, y: 899},
      {kind: 'toycar', x: 4692, y: 1569},
      {kind: 'toycar', x: 4653, y: 1989},
      {kind: 'dustbunny', x: 5228, y: 463},
      {kind: 'dustbunny', x: 5176, y: 844},
      {kind: 'toycar', x: 5127, y: 1593},
      {kind: 'toycar', x: 5116, y: 2316},
      {kind: 'dustbunny', x: 5699, y: 345},
      {kind: 'toycar', x: 5815, y: 987}
    ],
    targets: [[1735, 822], [2128, 1424], [4395, 486], [5421, 1726]],
    pickups: [
      {kind: 'heart', x: 2066, y: 697},
      {kind: 'heart', x: 3599, y: 2007},
      {kind: 'heart', x: 4363, y: 749}
    ],
    // Dogfight: enemy aircraft come in from off screen (no from/to). One new kind per wave.
    hardness: 0.2,
    waves: [
      { delay: 1500, gap: 900, say: 'ENEMY PLANES!', enemies: [{type: 'biplane'}, {type: 'biplane'}, {type: 'biplane'}, {type: 'biplane'}, {type: 'biplane'}] },
      { delay: 2200, gap: 800, say: 'FIGHTERS!', enemies: [{type: 'fighter'}, {type: 'biplane'}, {type: 'fighter'}, {type: 'biplane'}, {type: 'fighter'}, {type: 'biplane'}, {type: 'fighter'}] },
      { delay: 2200, gap: 800, say: 'JETS!', enemies: [{type: 'jet'}, {type: 'fighter'}, {type: 'biplane'}, {type: 'fighter'}, {type: 'jet'}, {type: 'biplane'}, {type: 'fighter'}, {type: 'biplane'}] },
      { delay: 2200, gap: 900, say: 'BOMBERS!', enemies: [{type: 'bomber'}, {type: 'fighter'}, {type: 'biplane'}, {type: 'fighter'}, {type: 'bomber'}, {type: 'jet'}, {type: 'fighter'}, {type: 'biplane'}] },
      { delay: 2500, gap: 1400, say: 'BIG BOMBER!', enemies: [{type: 'bossBomber'}, {type: 'fighter'}, {type: 'biplane'}, {type: 'biplane'}, {type: 'fighter'}, {type: 'biplane'}] }
    ]
  },

  garden_jungle: {
    name: 'Garden Jungle',
    width: 3600,
    height: 1400,
    floor: 'jungle',
    start: [300, 700],
    flag: [3350, 700],
    decor: [],
    props: [
      {kind: 'fern', x: 540, y: 282},
      {kind: 'gnome', x: 382, y: 1159},
      {kind: 'hosta', x: 1061, y: 960},
      {kind: 'fern', x: 1448, y: 525},
      {kind: 'flowerpot', x: 1379, y: 881},
      {kind: 'wateringcan', x: 1849, y: 994},
      {kind: 'fern', x: 2298, y: 295},
      {kind: 'wateringcan', x: 2246, y: 1122},
      {kind: 'gnome', x: 2619, y: 463},
      {kind: 'gnome', x: 2991, y: 265},
      {kind: 'gnome', x: 2949, y: 1185}
    ],
    targets: [[800, 670], [1815, 514], [2634, 895]],
    pickups: [
      {kind: 'heart', x: 1064, y: 353},
      {kind: 'heart', x: 2088, y: 759},
      {kind: 'heart', x: 2986, y: 782}
    ],
    waves: [
      { delay: 900, enemies: [
        {type: 'rifleman', from: [1060, 1095], to: [906, 1166]},
        {type: 'rifleman', from: [1430, 370], to: [1300, 231]},
        {type: 'runner', from: [1857, 1094], to: [1701, 1186]},
        {type: 'rifleman', from: [1362, 996], to: [1290, 1061]}
      ] },
      { delay: 1800, enemies: [
        {type: 'rifleman', from: [2260, 450], to: [2078, 561]},
        {type: 'bazooka', from: [1909, 1094], to: [1809, 1157]},
        {type: 'runner', from: [2275, 1022], to: [2209, 894]},
        {type: 'rifleman', from: [2593, 565], to: [2493, 685]},
        {type: 'rifleman', from: [2260, 450], to: [2103, 501]}
      ] },
      { delay: 1800, enemies: [
        {type: 'runner', from: [2970, 1083], to: [2829, 1003]},
        {type: 'rifleman', from: [2998, 367], to: [2935, 480]},
        {type: 'bazooka', from: [2611, 565], to: [2414, 632]},
        {type: 'rifleman', from: [2933, 1083], to: [2847, 974]},
        {type: 'runner', from: [2986, 367], to: [2797, 453]},
        {type: 'rifleman', from: [2636, 565], to: [2502, 642]}
      ] }
    ]
  },

  garden_forest: {
    name: 'Backyard Forest',
    width: 3600,
    height: 1400,
    floor: 'forest',
    start: [300, 700],
    flag: [3350, 700],
    decor: [],
    props: [
      {kind: 'pinecone', x: 560, y: 396},
      {kind: 'stump', x: 624, y: 1049},
      {kind: 'log', x: 939, y: 582},
      {kind: 'mushrooms', x: 1068, y: 978},
      {kind: 'mushrooms', x: 1448, y: 582},
      {kind: 'stump', x: 1458, y: 968},
      {kind: 'mushrooms', x: 1786, y: 436},
      {kind: 'stump', x: 1782, y: 1137},
      {kind: 'stump', x: 2224, y: 342},
      {kind: 'stump', x: 2225, y: 1058},
      {kind: 'bush', x: 2727, y: 387},
      {kind: 'bush', x: 2663, y: 929},
      {kind: 'stump', x: 3147, y: 272},
      {kind: 'stump', x: 3051, y: 919}
    ],
    targets: [[1260, 368], [1896, 838], [2383, 733]],
    pickups: [
      {kind: 'heart', x: 2012, y: 587},
      {kind: 'heart', x: 2867, y: 670}
    ],
    waves: [
      { delay: 900, enemies: [
        {type: 'rifleman', from: [1015, 672], to: [926, 787]},
        {type: 'rifleman', from: [1456, 1103], to: [1258, 1239]},
        {type: 'runner', from: [1775, 1002], to: [1651, 865]},
        {type: 'bazooka', from: [1095, 1090], to: [967, 1175]},
        {type: 'rifleman', from: [1468, 694], to: [1281, 816]}
      ] },
      { delay: 1800, enemies: [
        {type: 'runner', from: [2203, 1193], to: [2076, 1252]},
        {type: 'rifleman', from: [1822, 548], to: [1688, 621]},
        {type: 'bazooka', from: [1811, 1002], to: [1727, 871]},
        {type: 'rifleman', from: [2188, 477], to: [2009, 521]},
        {type: 'runner', from: [2702, 547], to: [2638, 591]},
        {type: 'rifleman', from: [2625, 1089], to: [2516, 1161]}
      ] },
      { delay: 1800, enemies: [
        {type: 'rifleman', from: [3047, 1054], to: [2875, 1179]},
        {type: 'bazooka', from: [3103, 407], to: [2919, 525]},
        {type: 'runner', from: [2741, 547], to: [2680, 606]},
        {type: 'rifleman', from: [2649, 1089], to: [2483, 1216]},
        {type: 'bazooka', from: [3021, 1054], to: [2907, 1154]},
        {type: 'runner', from: [3104, 407], to: [2993, 519]},
        {type: 'rifleman', from: [2739, 547], to: [2608, 597]}
      ] }
    ]
  },

  garden_desert: {
    name: 'Dirt Patch Desert',
    width: 3600,
    height: 1400,
    floor: 'desert',
    start: [300, 700],
    flag: [3350, 700],
    decor: [],
    props: [
      {kind: 'cactus', x: 634, y: 223},
      {kind: 'redrock', x: 599, y: 976},
      {kind: 'cactus', x: 1003, y: 278},
      {kind: 'redrock', x: 954, y: 1128},
      {kind: 'cactus', x: 1290, y: 433},
      {kind: 'cactusBig', x: 1319, y: 948},
      {kind: 'cactusBig', x: 1832, y: 422},
      {kind: 'redrock', x: 1773, y: 865},
      {kind: 'tumbleweed', x: 2197, y: 598},
      {kind: 'pricklypear', x: 2175, y: 1170},
      {kind: 'redrock', x: 2619, y: 436},
      {kind: 'pricklypear', x: 2582, y: 1114},
      {kind: 'pricklypear', x: 3037, y: 330},
      {kind: 'cactusBig', x: 3118, y: 1050}
    ],
    targets: [[825, 663], [1538, 658], [2549, 753]],
    pickups: [
      {kind: 'heart', x: 1074, y: 692},
      {kind: 'heart', x: 2197, y: 861},
      {kind: 'heart', x: 2853, y: 788}
    ],
    waves: [
      { delay: 900, enemies: [
        {type: 'bazooka', from: [992, 978], to: [842, 884]},
        {type: 'rifleman', from: [1731, 1015], to: [1650, 1133]},
        {type: 'runner', from: [1036, 390], to: [938, 431]},
        {type: 'rifleman', from: [1852, 562], to: [1690, 653]},
        {type: 'rifleman', from: [1332, 1088], to: [1238, 1226]}
      ] },
      { delay: 1800, enemies: [
        {type: 'rifleman', from: [2627, 586], to: [2445, 682]},
        {type: 'runner', from: [1814, 562], to: [1647, 635]},
        {type: 'bazooka', from: [2180, 1060], to: [1991, 998]},
        {type: 'rifleman', from: [2187, 704], to: [2058, 772]},
        {type: 'runner', from: [1753, 1015], to: [1598, 1148]},
        {type: 'bazooka', from: [2575, 1004], to: [2476, 880]}
      ] },
      { delay: 1800, enemies: [
        {type: 'runner', from: [3166, 910], to: [3041, 839]},
        {type: 'bazooka', from: [2607, 586], to: [2456, 692]},
        {type: 'rifleman', from: [2577, 1004], to: [2437, 912]},
        {type: 'runner', from: [3053, 440], to: [2933, 503]},
        {type: 'rifleman', from: [3111, 910], to: [2979, 797]},
        {type: 'bazooka', from: [2598, 586], to: [2472, 698]},
        {type: 'rifleman', from: [2556, 1224], to: [2389, 1272]}
      ] }
    ]
  },

  garden_mountain: {
    name: 'Rock Garden Mountains',
    width: 3600,
    height: 1400,
    floor: 'gravel',
    start: [300, 700],
    flag: [3350, 700],
    decor: [],
    props: [
      {kind: 'boulder', x: 514, y: 317},
      {kind: 'boulderS', x: 509, y: 1044},
      {kind: 'pine', x: 888, y: 558},
      {kind: 'boulderM', x: 931, y: 1089},
      {kind: 'boulderM', x: 1279, y: 892},
      {kind: 'slab', x: 1851, y: 588},
      {kind: 'pine', x: 1851, y: 1144},
      {kind: 'boulderS', x: 2326, y: 497},
      {kind: 'boulderS', x: 2272, y: 967},
      {kind: 'boulderS', x: 2724, y: 398},
      {kind: 'slab', x: 2696, y: 936},
      {kind: 'pine', x: 3123, y: 348},
      {kind: 'pine', x: 3107, y: 1063}
    ],
    targets: [[1392, 420], [1578, 958], [2903, 626]],
    pickups: [
      {kind: 'heart', x: 1097, y: 357},
      {kind: 'heart', x: 2000, y: 300},
      {kind: 'heart', x: 2950, y: 760}
    ],
    waves: [
      { delay: 900, enemies: [
        {type: 'rifleman', from: [917, 1244], to: [817, 1286]},
        {type: 'bazooka', from: [1885, 693], to: [1744, 777]},
        {type: 'runner', from: [1336, 1047], to: [1138, 1099]},
        {type: 'rifleman', from: [1864, 1014], to: [1699, 947]},
        {type: 'rifleman', from: [849, 688], to: [715, 730]},
        {type: 'runner', from: [937, 934], to: [857, 854]}
      ] },
      { delay: 1800, enemies: [
        {type: 'bazooka', from: [2236, 1092], to: [2152, 1205]},
        {type: 'rifleman', from: [1822, 1014], to: [1695, 955]},
        {type: 'runner', from: [2341, 622], to: [2254, 672]},
        {type: 'rifleman', from: [2727, 1041], to: [2546, 1174]},
        {type: 'bazooka', from: [1859, 693], to: [1779, 815]},
        {type: 'runner', from: [2708, 523], to: [2543, 591]},
        {type: 'rifleman', from: [2272, 1092], to: [2199, 1212]}
      ] },
      { delay: 1800, enemies: [
        {type: 'runner', from: [2666, 1041], to: [2506, 1161]},
        {type: 'bazooka', from: [2703, 523], to: [2519, 564]},
        {type: 'rifleman', from: [3073, 1193], to: [2905, 1276]},
        {type: 'bazooka', from: [3133, 478], to: [3017, 521]},
        {type: 'runner', from: [2678, 1041], to: [2537, 1151]},
        {type: 'rifleman', from: [2736, 523], to: [2667, 623]},
        {type: 'runner', from: [3116, 1193], to: [3020, 1245]},
        {type: 'bazooka', from: [3089, 478], to: [2947, 582]}
      ] }
    ]
  }
};
