import Player from './Player';
import Sword from './Sword';

class Warrior extends Player {
  constructor(name) {
    super(name);
    this.weapon = new Sword();
  }
}

export default Warrior;
