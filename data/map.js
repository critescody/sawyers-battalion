// The map on the level-select screen, in play order: the house rooms side by side on top,
// and the garden outside (outside: true) in a strip along the bottom, played right to left.
// A level shows as locked until the one before it is finished, or if it isn't built yet (no SB.LEVELS entry).
SB.ROOMS = [
  { name: 'KITCHEN',  floor: 0xe8e2d0, tile: 0xd2c9b0 },
  { name: 'BACKYARD', floor: 0x6dbb4a, tile: 0x5aa83c },
  { name: 'BATHROOM', floor: 0x8fd3ea, tile: 0xeaf6fb },
  { name: 'BEDROOM',  floor: 0x7a5aa6, tile: 0x6a4b94 },
  { name: 'GARDEN',   floor: 0x4f8a34, tile: 0x5c9a3e, outside: true }
];

SB.MAP = [
  { id: 'kitchen1', room: 0 },
  { id: 'kitchen2', room: 0 },
  { id: 'sandbox1', room: 1 },
  { id: 'sandbox_tank', room: 1, special: true, icon: 'icon_tank' },
  { id: 'bath_boat', room: 2, special: true, icon: 'icon_boat' },
  { id: 'bed1', room: 3 },
  { id: 'bed_plane', room: 3, special: true, icon: 'icon_plane' },
  { id: 'garden_jungle', room: 4 },
  { id: 'garden_forest', room: 4 },
  { id: 'garden_desert', room: 4 },
  { id: 'garden_mountain', room: 4 }
];

SB.LEVEL_ORDER = SB.MAP.map((m) => m.id);
