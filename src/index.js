import './css/style.css';
import play from './js/game';

const playerList = document.querySelector('#players');

play().forEach((player) => {
  const item = document.createElement('li');
  item.textContent = player.name;
  playerList.append(item);
});
