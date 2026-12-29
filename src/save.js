// Safe localStorage wrapper. A missing, blocked or corrupt save never crashes the game.
SB.Save = (function () {
  const KEY = 'sawyers-battalion-save';

  function defaults() {
    return { version: 1, knockdowns: 0, levels: {}, weapon: 'rifle', rankSeen: 0, sound: true, colour: 'green' };
  }

  function num(v, max) {
    return Number.isFinite(v) && v >= 0 ? Math.min(Math.floor(v), max) : 0;
  }

  function clean(d) {
    const out = defaults();
    if (!d || typeof d !== 'object') return out;
    out.knockdowns = num(d.knockdowns, 1e9);
    if (d.levels && typeof d.levels === 'object') {
      for (const id of SB.LEVEL_ORDER) {
        const l = d.levels[id];
        if (l && typeof l === 'object') out.levels[id] = { stars: num(l.stars, 3) };
      }
    }
    if (typeof d.weapon === 'string' && SB.WEAPONS[d.weapon]) out.weapon = d.weapon;
    out.rankSeen = num(d.rankSeen, SB.RANKS.length - 1);
    if (typeof d.sound === 'boolean') out.sound = d.sound;
    if (typeof d.colour === 'string' && SB.PLAYER_COLOURS[d.colour]) out.colour = d.colour;
    // A weapon that isn't unlocked (e.g. after a hand-edited save) falls back to the rifle.
    if (!SB.Progress.weaponUnlocked(out, out.weapon)) out.weapon = 'rifle';
    out.rankSeen = Math.min(out.rankSeen, SB.Progress.rankIndex(out));
    return out;
  }

  return {
    load() {
      try {
        const raw = localStorage.getItem(KEY);
        return raw ? clean(JSON.parse(raw)) : defaults();
      } catch (e) {
        return defaults();
      }
    },
    write(data) {
      try {
        localStorage.setItem(KEY, JSON.stringify(data));
        return true;
      } catch (e) {
        return false;
      }
    },
    reset() {
      try { localStorage.removeItem(KEY); } catch (e) { /* nothing to do */ }
    },
    // Keeps the best star score for a level.
    recordStars(data, levelId, stars) {
      const prev = (data.levels[levelId] && data.levels[levelId].stars) || 0;
      if (stars > prev) data.levels[levelId] = { stars };
      this.write(data);
    }
  };
})();

// Rules derived from a save: stars, unlocks, rank.
SB.Progress = {
  totalStars(save) {
    let n = 0;
    for (const id in save.levels) n += save.levels[id].stars;
    return n;
  },
  levelsDone(save) {
    return Object.values(save.levels).filter((l) => l.stars > 0).length;
  },
  rankIndex(save) {
    const stars = this.totalStars(save);
    let r = 0;
    SB.RANKS.forEach((rank, i) => { if (stars >= rank.stars) r = i; });
    return r;
  },
  // The next rank up, or null at the top.
  nextRank(save) {
    return SB.RANKS[this.rankIndex(save) + 1] || null;
  },
  rank(save) {
    return SB.RANKS[this.rankIndex(save)];
  },
  weaponUnlocked(save, id) {
    return this.totalStars(save) >= SB.WEAPONS[id].unlockStars;
  },
  unlockedWeapons(save) {
    return SB.WEAPON_ORDER.filter((id) => this.weaponUnlocked(save, id));
  },
  levelBuilt(id) {
    return !!SB.LEVELS[id];
  },
  // Open if already played, or the nearest earlier level that exists has been finished.
  // (Levels not built yet are skipped, so a missing level never blocks the ones after it.)
  // A shortcut level (playable early from the title screen) only counts once the map reaches it,
  // so winning it early doesn't open the levels after it.
  levelUnlocked(save, id) {
    const i = SB.LEVEL_ORDER.indexOf(id);
    if (i < 0 || !this.levelBuilt(id)) return false;
    if (save.levels[id] && save.levels[id].stars > 0 && !SB.LEVELS[id].shortcut) return true;
    for (let j = i - 1; j >= 0; j--) {
      const prevId = SB.LEVEL_ORDER[j];
      if (!this.levelBuilt(prevId)) continue;
      const prev = save.levels[prevId];
      return !!(prev && prev.stars > 0) && this.levelUnlocked(save, prevId);
    }
    return true;
  },
  // The next level after `id` that can be played now, or null.
  nextLevel(save, id) {
    const i = SB.LEVEL_ORDER.indexOf(id);
    for (let j = i + 1; j < SB.LEVEL_ORDER.length; j++) {
      if (this.levelUnlocked(save, SB.LEVEL_ORDER[j])) return SB.LEVEL_ORDER[j];
    }
    return null;
  }
};

// The player's chosen colour, and texture keys made for each colour ('tank_hull' -> 'tank_hull_blue').
SB.myColour = function () { return SB.Save.load().colour; };
SB.colourKey = function (key, colour) { return key + '_' + (colour || SB.myColour()); };
