SB.PLAYER = {
  speed: 260,       // pixels per second
  bodyRadius: 18,
  turnRate: 0.35,   // radians per frame the sprite turns toward its facing
  invulnMs: 700     // safe time after being hit
};

// Colours the player can pick for his soldier (and his tank and plane). All free.
// No tan or anything close to it: tan is the enemy.
SB.PLAYER_COLOURS = {
  green:  { name: 'GREEN',  main: 0x3f8f3a, dark: 0x2a6326, light: 0x8fe07f },
  blue:   { name: 'BLUE',   main: 0x2f6fd0, dark: 0x1d4790, light: 0x8ab8ff },
  red:    { name: 'RED',    main: 0xd0352b, dark: 0x8a1c16, light: 0xff9a8a },
  black:  { name: 'BLACK',  main: 0x34343c, dark: 0x111115, light: 0x9a9aac },
  gray:   { name: 'GRAY',   main: 0x8a9098, dark: 0x565b62, light: 0xd8dce2 },
  orange: { name: 'ORANGE', main: 0xf07a12, dark: 0xa04e08, light: 0xffc78a },
  purple: { name: 'PURPLE', main: 0x8a4ad0, dark: 0x562a90, light: 0xd4b0ff }
};
SB.COLOUR_ORDER = Object.keys(SB.PLAYER_COLOURS);
