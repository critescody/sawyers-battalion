SB.BootScene = class extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create() {
    SB.makeTextures(this);
    this.scene.start('Title');
  }
};
