import Player from './Player';
import Staff from './Staff';

class Mage extends Player {
  constructor(name) {
    super(name);
    this.weapon = new Staff();
  }
}

export default Mage;
