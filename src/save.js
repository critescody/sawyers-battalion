// Safe localStorage wrapper. A missing, blocked or corrupt save never crashes the game.
SB.Save = (function () {
  const KEY = 'sawyers-battalion-save';

  function defaults() {
    return { version: 1, knockdowns: 0, visits: 0, levels: {} };
  }

  function num(v, max) {
    return Number.isFinite(v) && v >= 0 ? Math.min(Math.floor(v), max) : 0;
  }

  function clean(d) {
    const out = defaults();
    if (!d || typeof d !== 'object') return out;
    out.knockdowns = num(d.knockdowns, 1e9);
    out.visits = num(d.visits, 1e9);
    if (d.levels && typeof d.levels === 'object') {
      for (const id in d.levels) {
        if (!SB.LEVELS[id]) continue;
        const l = d.levels[id];
        out.levels[id] = { stars: num(l && l.stars, 3) };
      }
    }
    return out;
  }

  return {
    available() {
      try {
        const k = '__sb_test';
        localStorage.setItem(k, '1');
        const ok = localStorage.getItem(k) === '1';
        localStorage.removeItem(k);
        return ok;
      } catch (e) {
        return false;
      }
    },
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
    // Keeps the best star score for a level. Returns true if it improved.
    recordStars(data, levelId, stars) {
      const prev = (data.levels[levelId] && data.levels[levelId].stars) || 0;
      if (stars <= prev) return false;
      data.levels[levelId] = { stars };
      this.write(data);
      return true;
    }
  };
})();
