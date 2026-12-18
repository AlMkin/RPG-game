import Warrior from './Warrior';
import Axe from './Axe';

class Dwarf extends Warrior {
  constructor(position, name) {
    super(position, name);
    this.life = 130;
    this.initLife = this.life;
    this.attack = 15;
    this.luck = 20;
    this.description = 'Гном';
    this.hits = 0;
    this.weapon = new Axe();
  }

  takeDamage(damage) {
    this.hits += 1;

    if (this.hits % 6 === 0 && this.getLuck() > 0.5) {
      super.takeDamage(damage / 2);
    } else {
      super.takeDamage(damage);
    }
  }
}

export default Dwarf;
