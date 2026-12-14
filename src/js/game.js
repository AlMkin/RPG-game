import Warrior from './Warrior';
import Archer from './Archer';
import Mage from './Mage';
import Dwarf from './Dwarf';
import Crossbowman from './Crossbowman';
import Demiurge from './Demiurge';

function play() {
  return [
    new Warrior('Алёша Попович'),
    new Archer('Леголас'),
    new Mage('Гендальф'),
    new Dwarf('Торин'),
    new Crossbowman('Бард'),
    new Demiurge('Саурон'),
  ];
}

export default play;
