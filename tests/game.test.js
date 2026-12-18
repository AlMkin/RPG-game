import play from '../src/js/game';
import Player from '../src/js/Player';
import Warrior from '../src/js/Warrior';
import Archer from '../src/js/Archer';
import Mage from '../src/js/Mage';
import Dwarf from '../src/js/Dwarf';
import Crossbowman from '../src/js/Crossbowman';
import Demiurge from '../src/js/Demiurge';

beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('Королевская битва', () => {
  test('возвращает undefined для пустого поля и поля без живых игроков', () => {
    const player = new Player(0, 'Хоббит');
    player.life = 0;
    expect(play([])).toBeUndefined();
    expect(play([player])).toBeUndefined();
  });

  test('единственный живой игрок побеждает без хода', () => {
    const player = new Player(0, 'Хоббит');
    const dead = new Player(1, 'Орк');
    dead.life = 0;
    const turn = jest.spyOn(player, 'turn');

    expect(play([dead, player])).toBe(player);
    expect(turn).not.toHaveBeenCalled();
  });

  test('погибшие в текущем круге игроки пропускают ход', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.4);
    const player = new Player(0, 'Хоббит');
    const enemy = new Player(1, 'Орк');
    enemy.life = 1;
    const turn = jest.spyOn(enemy, 'turn');

    expect(play([player, enemy])).toBe(player);
    expect(enemy.isDead()).toBe(true);
    expect(turn).not.toHaveBeenCalled();
  });

  test('бой всех шести классов завершается одним живым победителем', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.4);
    const battleLog = jest.spyOn(console, 'log');
    const players = [
      new Warrior(0, 'Алёша Попович'),
      new Archer(3, 'Леголас'),
      new Mage(6, 'Гендальф'),
      new Dwarf(9, 'Торин'),
      new Crossbowman(12, 'Бард'),
      new Demiurge(15, 'Саурон'),
    ];
    const order = [...players];
    const winner = play(players);

    expect(players.filter((player) => !player.isDead())).toEqual([winner]);
    expect(players).toEqual(order);
    expect(battleLog).toHaveBeenLastCalledWith(`Победитель: ${winner.name}.`);
    players.forEach((player) => {
      expect(Number.isFinite(player.life)).toBe(true);
      expect(player.life).toBeGreaterThanOrEqual(0);
      expect(player.magic).toBeGreaterThanOrEqual(0);
    });
  });
});
