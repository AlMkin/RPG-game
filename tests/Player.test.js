import Player from '../src/js/Player';
import Arm from '../src/js/Arm';
import Knife from '../src/js/Knife';
import Sword from '../src/js/Sword';

beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('Игрок', () => {
  test('получает начальные характеристики, позицию и имя', () => {
    const player = new Player(10, 'Хоббит');

    expect(player).toMatchObject({
      life: 100,
      magic: 20,
      speed: 1,
      attack: 10,
      agility: 5,
      luck: 10,
      description: 'Игрок',
      position: 10,
      name: 'Хоббит',
    });
    expect(player.weapon).toBeInstanceOf(Arm);
  });

  test.each([0, 0.5, 0.999])('рассчитывает удачу при Math.random() = %s', (random) => {
    jest.spyOn(Math, 'random').mockReturnValue(random);
    const player = new Player(0, 'Хоббит');
    expect(player.getLuck()).toBeCloseTo(random + 0.1);
  });

  test('рассчитывает урон с учётом оружия, удачи и расстояния', () => {
    const player = new Player(0, 'Хоббит');
    jest.spyOn(player, 'getLuck').mockReturnValue(0.5);
    expect(player.getDamage(1)).toBe(5.5);
    expect(player.getDamage(2)).toBe(0);
    expect(player.getDamage(0)).toBe(0);

    player.weapon.range = 2;
    expect(player.getDamage(2)).toBe(2.75);
  });

  test('вычитает урон из здоровья и определяет смерть', () => {
    const player = new Player(0, 'Хоббит');
    player.takeDamage(10);
    expect(player.life).toBe(90);
    expect(player.isDead()).toBe(false);

    player.takeDamage(200);
    expect(player.life).toBe(0);
    expect(player.isDead()).toBe(true);
  });

  test('двигается в обе стороны не быстрее своей скорости', () => {
    const player = new Player(6, 'Хоббит');
    player.speed = 2;
    player.moveLeft(5);
    expect(player.position).toBe(4);
    player.moveRight(2);
    expect(player.position).toBe(6);
    player.moveRight(1);
    expect(player.position).toBe(7);
    player.move(-5);
    expect(player.position).toBe(5);
    player.move(1);
    expect(player.position).toBe(6);
    player.move(0);
    expect(player.position).toBe(6);
  });

  test.each([
    ['isAttackBlocked', 0.9, false],
    ['isAttackBlocked', 0.901, true],
    ['dodged', 0.92, false],
    ['dodged', 0.921, true],
  ])('%s при удаче %s возвращает %s', (method, luck, result) => {
    const player = new Player(0, 'Хоббит');
    jest.spyOn(player, 'getLuck').mockReturnValue(luck);
    expect(player[method]()).toBe(result);
  });

  test('порог уклонения учитывает скорость и ловкость', () => {
    const player = new Player(0, 'Хоббит');
    player.speed = 2;
    player.agility = 20;
    jest.spyOn(player, 'getLuck').mockReturnValue(0.75);
    expect(player.dodged()).toBe(true);
  });
});

describe('Получение атаки', () => {
  test('блок повреждает оружие и проверяется до уклонения', () => {
    const player = new Player(0, 'Хоббит');
    player.weapon = new Sword();
    jest.spyOn(player, 'isAttackBlocked').mockReturnValue(true);
    const dodge = jest.spyOn(player, 'dodged');
    player.takeAttack(20);

    expect(player.weapon.durability).toBe(480);
    expect(player.life).toBe(100);
    expect(dodge).not.toHaveBeenCalled();
  });

  test('уклонение сохраняет здоровье и оружие', () => {
    const player = new Player(0, 'Хоббит');
    player.weapon = new Sword();
    jest.spyOn(player, 'isAttackBlocked').mockReturnValue(false);
    jest.spyOn(player, 'dodged').mockReturnValue(true);
    player.takeAttack(20);

    expect(player.life).toBe(100);
    expect(player.weapon.durability).toBe(500);
  });

  test('без блока и уклонения урон получает персонаж', () => {
    const player = new Player(0, 'Хоббит');
    jest.spyOn(player, 'getLuck').mockReturnValue(0.1);
    player.takeAttack(20);
    expect(player.life).toBe(80);
  });

  test('сломанное при блоке оружие заменяется ножом, затем рукой', () => {
    const player = new Player(0, 'Хоббит');
    player.weapon = new Sword();
    jest.spyOn(player, 'isAttackBlocked').mockReturnValue(true);
    player.takeAttack(500);
    expect(player.weapon).toBeInstanceOf(Knife);
    player.takeAttack(300);
    expect(player.weapon).toBeInstanceOf(Arm);
    player.takeAttack(1000);
    expect(player.weapon).toBeInstanceOf(Arm);
    expect(player.weapon.isBroken()).toBe(false);
  });

  test('исправное оружие не заменяется', () => {
    const player = new Player(0, 'Хоббит');
    const { weapon } = player;
    player.checkWeapon();
    expect(player.weapon).toBe(weapon);
  });
});

describe('Атака и ход', () => {
  test('недоступный враг не получает урон, оружие не изнашивается', () => {
    const player = new Player(0, 'Хоббит');
    const enemy = new Player(2, 'Орк');
    player.weapon = new Sword();
    const attack = jest.spyOn(enemy, 'takeAttack');
    player.tryAttack(enemy);

    expect(attack).not.toHaveBeenCalled();
    expect(player.weapon.durability).toBe(500);
  });

  test('оружие изнашивается перед расчётом урона', () => {
    const player = new Player(0, 'Хоббит');
    const enemy = new Player(1, 'Орк');
    player.weapon = new Sword();
    player.weapon.durability = 151;
    jest.spyOn(player, 'getLuck').mockReturnValue(0.5);
    const attack = jest.spyOn(enemy, 'takeAttack').mockImplementation(() => {});
    player.tryAttack(enemy);

    expect(player.weapon.durability).toBe(146);
    expect(attack).toHaveBeenCalledWith(11.25);
    expect(enemy.position).toBe(1);
  });

  test('расстояние меньше единицы не округляется при атаке', () => {
    const player = new Player(0, 'Хоббит');
    const enemy = new Player(0.5, 'Орк');
    jest.spyOn(player, 'getLuck').mockReturnValue(0.5);
    const attack = jest.spyOn(enemy, 'takeAttack').mockImplementation(() => {});

    player.tryAttack(enemy);

    expect(attack).toHaveBeenCalledWith(11);
    expect(enemy.position).toBe(0.5);
  });

  test('на одной позиции наносится один двойной удар и враг отскакивает', () => {
    const player = new Player(0, 'Хоббит');
    const enemy = new Player(0, 'Орк');
    jest.spyOn(player, 'getLuck').mockReturnValue(0.5);
    const attack = jest.spyOn(enemy, 'takeAttack').mockImplementation(() => {});
    player.tryAttack(enemy);

    expect(attack).toHaveBeenCalledTimes(1);
    expect(attack).toHaveBeenCalledWith(11);
    expect(enemy.position).toBe(1);
  });

  test('сломанное при атаке оружие заменяется', () => {
    const player = new Player(0, 'Хоббит');
    const enemy = new Player(1, 'Орк');
    player.weapon = new Sword();
    player.weapon.durability = 1;
    jest.spyOn(player, 'getLuck').mockReturnValue(0.5);
    jest.spyOn(enemy, 'takeAttack').mockImplementation(() => {});
    player.tryAttack(enemy);
    expect(player.weapon).toBeInstanceOf(Knife);
  });

  test('выбирает живого врага с минимальным здоровьем, исключая себя', () => {
    const player = new Player(0, 'Хоббит');
    const enemy = new Player(1, 'Орк');
    const weaker = new Player(2, 'Гоблин');
    const dead = new Player(3, 'Тролль');
    player.life = 1;
    weaker.life = 20;
    dead.life = 0;

    expect(player.chooseEnemy([player, enemy, dead, weaker])).toBe(weaker);
    expect(player.chooseEnemy([player, dead])).toBeUndefined();
  });

  test('двигается к врагу с учётом скорости', () => {
    const player = new Player(0, 'Хоббит');
    const enemy = new Player(5, 'Орк');
    player.moveToEnemy(enemy);
    expect(player.position).toBe(1);
    enemy.position = -3;
    player.moveToEnemy(enemy);
    expect(player.position).toBe(0);
  });

  test('за ход выбирает врага, затем двигается и атакует', () => {
    const player = new Player(0, 'Хоббит');
    const enemy = new Player(2, 'Орк');
    const choose = jest.spyOn(player, 'chooseEnemy');
    const move = jest.spyOn(player, 'moveToEnemy');
    const attack = jest.spyOn(player, 'tryAttack');
    jest.spyOn(enemy, 'takeAttack').mockImplementation(() => {});
    player.turn([player, enemy]);

    expect(player.position).toBe(1);
    expect(choose).toHaveBeenCalledWith([player, enemy]);
    expect(move).toHaveBeenCalledWith(enemy);
    expect(attack).toHaveBeenCalledWith(enemy);
    expect(choose.mock.invocationCallOrder[0]).toBeLessThan(move.mock.invocationCallOrder[0]);
    expect(move.mock.invocationCallOrder[0]).toBeLessThan(attack.mock.invocationCallOrder[0]);
  });

  test('мёртвый игрок и игрок без соперников не атакуют', () => {
    const player = new Player(0, 'Хоббит');
    const attack = jest.spyOn(player, 'tryAttack');
    player.turn([player]);
    player.life = 0;
    player.turn([player, new Player(1, 'Орк')]);
    expect(attack).not.toHaveBeenCalled();
  });
});
