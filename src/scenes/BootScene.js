SB.BootScene = class extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create() {
    SB.makeTextures(this);
    this.scene.start('Play', { level: SB.LEVEL_ORDER[0] });
  }
};
