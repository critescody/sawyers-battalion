// The house map on the level-select screen, in play order.
// A level shows as locked until the one before it is finished, or if it isn't built yet (no SB.LEVELS entry).
SB.ROOMS = [
  { name: 'KITCHEN',  floor: 0xe8e2d0, tile: 0xd2c9b0 },
  { name: 'BACKYARD', floor: 0x6dbb4a, tile: 0x5aa83c },
  { name: 'BEDROOM',  floor: 0x7a5aa6, tile: 0x6a4b94 }
];

SB.MAP = [
  { id: 'kitchen1', room: 0 },
  { id: 'kitchen2', room: 0 },
  { id: 'sandbox1', room: 1 },
  { id: 'sandbox_tank', room: 1, special: true, icon: 'icon_tank' },
  { id: 'bed1', room: 2 },
  { id: 'bed_plane', room: 2, special: true, icon: 'icon_plane' }
];

SB.LEVEL_ORDER = SB.MAP.map((m) => m.id);
