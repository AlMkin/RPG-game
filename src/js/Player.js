import Arm from './Arm';
import Knife from './Knife';

class Player {
  constructor(name) {
    this.name = name;
    this.weapon = new Arm();
    this.spareWeapon = new Knife();
  }
}

export default Player;
