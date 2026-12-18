import './css/style.css';
import play from './js/game';
import Warrior from './js/Warrior';
import Archer from './js/Archer';
import Mage from './js/Mage';
import Dwarf from './js/Dwarf';
import Crossbowman from './js/Crossbowman';
import Demiurge from './js/Demiurge';

const players = [
  new Warrior(0, 'Алёша Попович'),
  new Archer(3, 'Леголас'),
  new Mage(6, 'Гендальф'),
  new Dwarf(9, 'Торин'),
  new Crossbowman(12, 'Бард'),
  new Demiurge(15, 'Саурон'),
];
const playerList = document.querySelector('#players');

players.forEach((player) => {
  const item = document.createElement('li');
  item.textContent = `${player.description}: ${player.name}`;
  playerList.append(item);
});

const winner = play(players);
document.querySelector('#winner').textContent = `Победитель: ${winner.name}`;
