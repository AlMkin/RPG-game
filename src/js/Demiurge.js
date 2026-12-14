import Mage from './Mage';
import StormStaff from './StormStaff';

class Demiurge extends Mage {
  constructor(name) {
    super(name);
    this.weapon = new StormStaff();
  }
}

export default Demiurge;
