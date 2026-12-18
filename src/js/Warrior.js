import Player from './Player';
import Sword from './Sword';

class Warrior extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 120;
    this.initLife = this.life;
    this.speed = 2;
    this.description = 'Воин';
    this.weapon = new Sword();
  }

  takeDamage(damage) {
    if (this.life < this.initLife / 2 && this.magic > 0 && this.getLuck() > 0.8) {
      this.magic = Math.max(0, this.magic - damage);
    } else {
      super.takeDamage(damage);
    }
  }
}

export default Warrior;
