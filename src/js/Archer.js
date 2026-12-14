import Player from './Player';
import Bow from './Bow';

class Archer extends Player {
  constructor(name) {
    super(name);
    this.weapon = new Bow();
  }
}

export default Archer;
