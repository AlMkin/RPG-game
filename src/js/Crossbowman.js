import Archer from './Archer';
import LongBow from './LongBow';

class Crossbowman extends Archer {
  constructor(name) {
    super(name);
    this.weapon = new LongBow();
  }
}

export default Crossbowman;
