import Warrior from './Warrior';
import Axe from './Axe';

class Dwarf extends Warrior {
  constructor(name) {
    super(name);
    this.weapon = new Axe();
  }
}

export default Dwarf;
