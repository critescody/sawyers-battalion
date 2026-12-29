// Household objects. Props are solid cover (block soldiers and bullets).
// Decor is flat stuff on the floor that you walk over.
// Art for each kind is drawn in src/art/props.js under the same name.
SB.PROPS = {
  // kitchen
  salt:       { shape: 'circle', r: 60 },
  pepper:     { shape: 'circle', r: 55 },
  mug:        { shape: 'circle', r: 75 },
  fruitbowl:  { shape: 'circle', r: 170 },
  teapot:     { shape: 'circle', r: 95 },
  cereal:     { shape: 'rect', w: 340, h: 120 },
  juice:      { shape: 'rect', w: 150, h: 150 },
  napkins:    { shape: 'rect', w: 230, h: 80 },
  toaster:    { shape: 'rect', w: 260, h: 150 },
  bread:      { shape: 'rect', w: 300, h: 120 },
  // sandbox
  sandhill:   { shape: 'circle', r: 130 },
  sandhillS:  { shape: 'circle', r: 110 },
  sandhillL:  { shape: 'circle', r: 150 },
  bucket:     { shape: 'circle', r: 70 },
  bucketBlue: { shape: 'circle', r: 80 },
  ball:       { shape: 'circle', r: 85 },
  shovel:     { shape: 'rect', w: 320, h: 70 },
  rake:       { shape: 'rect', w: 300, h: 80 },
  // under the bed
  shoe:       { shape: 'rect', w: 280, h: 120 },
  slipper:    { shape: 'rect', w: 260, h: 110 },
  toycar:     { shape: 'rect', w: 240, h: 120 },
  block:      { shape: 'rect', w: 130, h: 130 },
  dustbunny:  { shape: 'circle', r: 75 },
  dustbunnyL: { shape: 'circle', r: 90 },
  // garden jungle (art in src/art/outdoor.js)
  fern:       { shape: 'circle', r: 115 },
  hosta:      { shape: 'circle', r: 95 },
  flowerpot:  { shape: 'circle', r: 75 },
  gnome:      { shape: 'circle', r: 62 },
  wateringcan:{ shape: 'rect', w: 250, h: 120 },
  // backyard forest
  stump:      { shape: 'circle', r: 95 },
  log:        { shape: 'rect', w: 380, h: 100 },
  bush:       { shape: 'circle', r: 120 },
  mushrooms:  { shape: 'circle', r: 72 },
  pinecone:   { shape: 'rect', w: 150, h: 90 },
  // dirt patch desert
  cactus:     { shape: 'circle', r: 72 },
  cactusBig:  { shape: 'circle', r: 100 },
  pricklypear:{ shape: 'rect', w: 230, h: 140 },
  redrock:    { shape: 'circle', r: 110 },
  tumbleweed: { shape: 'circle', r: 66 },
  // rock garden mountains
  boulder:    { shape: 'circle', r: 150 },
  boulderM:   { shape: 'circle', r: 115 },
  boulderS:   { shape: 'circle', r: 85 },
  slab:       { shape: 'rect', w: 320, h: 130 },
  pine:       { shape: 'circle', r: 90 },
  // bathtub (art in src/art/naval.js)
  duck:       { shape: 'circle', r: 95 },
  soap:       { shape: 'rect', w: 240, h: 130 },
  sponge:     { shape: 'rect', w: 260, h: 160 }
};

SB.DECOR = {
  placemat: { w: 720, h: 520 },
  plate:    { w: 340, h: 340 },
  spoon:    { w: 300, h: 70 },
  sock:     { w: 260, h: 110 },
  foam:     { w: 320, h: 220 }
};

// Tileable floor textures (drawn in src/art/props.js) and the colour of the level's edge.
SB.FLOORS = {
  wood:   { edge: 0x6b4423 },
  sand:   { edge: 0x8a5a2b },
  carpet: { edge: 0x221d2b },
  // outdoor floors are drawn in src/art/outdoor.js
  jungle: { edge: 0x1e1810 },
  forest: { edge: 0x3a2814 },
  desert: { edge: 0x6e3518 },
  gravel: { edge: 0x4a4a4e }
};
