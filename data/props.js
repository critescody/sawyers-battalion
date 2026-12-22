// Household objects. Props are solid cover (block soldiers and bullets).
// Decor is flat stuff on the table that you walk over.
// Art for each kind is drawn in src/art/props.js under the same name.
SB.PROPS = {
  salt:      { shape: 'circle', r: 60 },
  pepper:    { shape: 'circle', r: 55 },
  mug:       { shape: 'circle', r: 75 },
  fruitbowl: { shape: 'circle', r: 170 },
  cereal:    { shape: 'rect', w: 340, h: 120 },
  juice:     { shape: 'rect', w: 150, h: 150 },
  napkins:   { shape: 'rect', w: 230, h: 80 }
};

SB.DECOR = {
  placemat: { w: 720, h: 520 },
  plate:    { w: 340, h: 340 },
  spoon:    { w: 300, h: 70 }
};
