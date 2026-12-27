(function () {
  // Block page scroll, pinch zoom, double-tap zoom and long-press menus.
  const stop = (e) => e.preventDefault();
  document.addEventListener('touchmove', stop, { passive: false });
  document.addEventListener('gesturestart', stop);
  document.addEventListener('contextmenu', stop);
  document.addEventListener('dblclick', stop);
  document.addEventListener('selectstart', stop);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    backgroundColor: '#1e2a17',
    banner: false,
    scale: {
      mode: Phaser.Scale.EXPAND,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: 1280,
      height: 720
    },
    input: { activePointers: 4 },
    audio: { noAudio: true },   // sound effects use our own Web Audio code (src/audio/sound.js)
    physics: { default: 'arcade', arcade: { debug: false } },
    fps: { target: 60 },
    scene: [SB.BootScene, SB.TitleScene, SB.MapScene, SB.BarracksScene, SB.PlayScene, SB.PauseScene, SB.WinScene, SB.ColourScene]
  });
  SB.game = game;

  // Pause while the tablet is held in portrait ("turn your tablet" is shown by CSS).
  const portrait = window.matchMedia('(orientation: portrait)');
  const check = () => {
    if (portrait.matches) game.pause();
    else game.resume();
  };
  if (portrait.addEventListener) portrait.addEventListener('change', check);
  else if (portrait.addListener) portrait.addListener(check);
  game.events.once('ready', check);

  // Offline play where the browser allows it. Not needed for the game to work.
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* optional */ }
  }
})();
