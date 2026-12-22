// Safe localStorage wrapper. A missing, blocked or corrupt save never crashes the game.
SB.Save = (function () {
  const KEY = 'sawyers-battalion-save';

  function defaults() {
    return { version: 1, knockdowns: 0, visits: 0 };
  }

  function num(v) {
    return Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
  }

  function clean(d) {
    const out = defaults();
    if (d && typeof d === 'object') {
      out.knockdowns = num(d.knockdowns);
      out.visits = num(d.visits);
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
    }
  };
})();
