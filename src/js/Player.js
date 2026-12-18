import Arm from './Arm';
import Knife from './Knife';

class Player {
  constructor(position, name) {
    this.life = 100;
    this.magic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;
    this.description = 'Игрок';
    this.position = position;
    this.name = name;
    this.weapon = new Arm();
  }

  getLuck() {
    return (Math.random() * 100 + this.luck) / 100;
  }

  getDamage(distance) {
    if (distance <= 0 || distance > this.weapon.range) {
      return 0;
    }

    return ((this.attack + this.weapon.getDamage()) * this.getLuck()) / distance;
  }

  takeDamage(damage) {
    this.life = Math.max(0, this.life - damage);
  }

  isDead() {
    return this.life === 0;
  }

  moveLeft(distance) {
    this.position -= Math.min(Math.abs(distance), this.speed);
  }

  moveRight(distance) {
    this.position += Math.min(Math.abs(distance), this.speed);
  }

  move(distance) {
    if (distance < 0) {
      this.moveLeft(distance);
    } else {
      this.moveRight(distance);
    }
  }

  isAttackBlocked() {
    return this.getLuck() > (100 - this.luck) / 100;
  }

  dodged() {
    return this.getLuck() > (100 - this.agility - this.speed * 3) / 100;
  }

  takeAttack(damage) {
    if (this.isAttackBlocked()) {
      this.weapon.takeDamage(damage);
      console.log(`${this.name} блокирует удар оружием «${this.weapon.name}».`);
      this.checkWeapon();
    } else if (this.dodged()) {
      console.log(`${this.name} уклоняется от удара.`);
    } else {
      this.takeDamage(damage);
      console.log(`${this.name}: здоровье ${this.life.toFixed(2)}, мана ${this.magic.toFixed(2)}.`);
    }
  }

  checkWeapon() {
    if (!this.weapon.isBroken()) {
      return;
    }

    this.weapon = this.weapon instanceof Knife ? new Arm() : new Knife();
    console.log(`${this.name} меняет оружие на «${this.weapon.name}».`);
  }

  tryAttack(enemy) {
    const distance = Math.abs(this.position - enemy.position) || 1;
    if (distance > this.weapon.range) {
      return;
    }

    this.weapon.takeDamage(10 * this.getLuck());
    let damage = this.getDamage(distance);

    if (this.position === enemy.position) {
      enemy.moveRight(1);
      damage *= 2;
    }

    console.log(`${this.name} атакует ${enemy.name}: урон ${damage.toFixed(2)}.`);
    enemy.takeAttack(damage);
    this.checkWeapon();
  }

  chooseEnemy(players) {
    const enemies = players.filter((player) => player !== this && !player.isDead());
    return enemies.reduce((enemy, player) => (
      !enemy || player.life < enemy.life ? player : enemy
    ), undefined);
  }

  moveToEnemy(enemy) {
    this.move(enemy.position - this.position);
    console.log(`${this.name} перемещается на позицию ${this.position}.`);
  }

  turn(players) {
    if (this.isDead()) {
      return;
    }

    const enemy = this.chooseEnemy(players);
    if (enemy) {
      this.moveToEnemy(enemy);
      this.tryAttack(enemy);
    }
  }
}

export default Player;
