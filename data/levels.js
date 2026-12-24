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
        {type: 'runner', from: [1479, 1711], to: [1292, 1826]}
      ] },
      { delay: 1500, enemies: [
        {type: 'rifleman', from: [1605, 1181], to: [1479, 1306]},
        {type: 'runner', from: [1554, 560], to: [1453, 630]},
        {type: 'runner', from: [1496, 1711], to: [1364, 1780]},
        {type: 'bazooka', from: [2094, 389], to: [1993, 448]}
      ] },
      { delay: 1500, enemies: [
        {type: 'rifleman', from: [2649, 1018], to: [2452, 1091]},
        {type: 'rifleman', from: [2121, 1267], to: [1994, 1321]},
        {type: 'bazooka', from: [3016, 1112], to: [2864, 1201]},
        {type: 'runner', from: [2720, 1502], to: [2623, 1577]}
      ] },
      { delay: 1500, enemies: [
        {type: 'bazooka', from: [3711, 720], to: [3552, 783]},
        {type: 'rifleman', from: [3269, 606], to: [3147, 662]},
        {type: 'runner', from: [3113, 1112], to: [2939, 1181]},
        {type: 'runner', from: [3585, 1781], to: [3455, 1875]},
        {type: 'rifleman', from: [3731, 1320], to: [3562, 1366]}
      ] },
      { delay: 1500, enemies: [
        {type: 'rifleman', from: [3721, 720], to: [3618, 791]},
        {type: 'bazooka', from: [3770, 1320], to: [3665, 1424]},
        {type: 'bazooka', from: [4301, 1291], to: [4125, 1394]},
        {type: 'runner', from: [4035, 752], to: [3944, 886]},
        {type: 'runner', from: [3997, 1691], to: [3937, 1780]}
      ] },
      { delay: 1500, enemies: [
        {type: 'bazooka', from: [4601, 957], to: [4535, 1049]},
        {type: 'rifleman', from: [4733, 499], to: [4633, 543]},
        {type: 'rifleman', from: [4774, 1695], to: [4660, 1622]},
        {type: 'runner', from: [4648, 957], to: [4538, 1006]},
        {type: 'runner', from: [4686, 499], to: [4538, 602]},
        {type: 'bazooka', from: [4673, 1695], to: [4574, 1570]}
      ] }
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
      { kind: 'sock', x: 1500, y: 2300 },
      { kind: 'sock', x: 4200, y: 300 }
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
    waves: [
      { delay: 900, enemies: [
        {type: 'rifleman', from: [1175, 533], to: [1103, 625]},
        {type: 'rifleman', from: [1904, 1318], to: [1706, 1411]},
        {type: 'rifleman', from: [1562, 2259], to: [1436, 2153]}
      ] },
      { delay: 1500, enemies: [
        {type: 'rifleman', from: [1903, 1318], to: [1842, 1359]},
        {type: 'rifleman', from: [2304, 1886], to: [2244, 1977]},
        {type: 'bazooka', from: [2359, 1213], to: [2228, 1302]},
        {type: 'rifleman', from: [1815, 1891], to: [1727, 2011]}
      ] },
      { delay: 1500, enemies: [
        {type: 'rifleman', from: [3356, 1898], to: [3220, 2000]},
        {type: 'bazooka', from: [2895, 1539], to: [2820, 1592]},
        {type: 'rifleman', from: [3514, 1143], to: [3439, 1265]},
        {type: 'rifleman', from: [3390, 2186], to: [3244, 2051]},
        {type: 'rifleman', from: [3565, 593], to: [3402, 720]}
      ] },
      { delay: 1500, enemies: [
        {type: 'bazooka', from: [3618, 593], to: [3517, 672]},
        {type: 'rifleman', from: [4199, 1282], to: [4126, 1369]},
        {type: 'rifleman', from: [3559, 1143], to: [3396, 1240]},
        {type: 'bazooka', from: [4205, 2172], to: [4098, 2258]},
        {type: 'rifleman', from: [4103, 571], to: [4025, 624]}
      ] },
      { delay: 1500, enemies: [
        {type: 'rifleman', from: [5196, 578], to: [5015, 625]},
        {type: 'rifleman', from: [4727, 1669], to: [4612, 1753]},
        {type: 'bazooka', from: [4671, 2089], to: [4609, 2222]},
        {type: 'rifleman', from: [5114, 1693], to: [5045, 1767]},
        {type: 'rifleman', from: [5089, 2216], to: [4970, 2110]},
        {type: 'bazooka', from: [4671, 1004], to: [4519, 1081]}
      ] },
      { delay: 1500, enemies: [
        {type: 'bazooka', from: [5733, 460], to: [5568, 512]},
        {type: 'rifleman', from: [5775, 1087], to: [5713, 1134]},
        {type: 'bazooka', from: [5662, 460], to: [5589, 593]},
        {type: 'rifleman', from: [5836, 1087], to: [5676, 1155]},
        {type: 'rifleman', from: [5709, 460], to: [5647, 599]},
        {type: 'bazooka', from: [5784, 1087], to: [5616, 1205]},
        {type: 'rifleman', from: [5720, 460], to: [5548, 541]}
      ] }
    ]
  }
};