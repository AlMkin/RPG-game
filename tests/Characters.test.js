import Player from '../src/js/Player';
import Warrior from '../src/js/Warrior';
import Archer from '../src/js/Archer';
import Mage from '../src/js/Mage';
import Dwarf from '../src/js/Dwarf';
import Crossbowman from '../src/js/Crossbowman';
import Demiurge from '../src/js/Demiurge';
import Sword from '../src/js/Sword';
import Bow from '../src/js/Bow';
import Staff from '../src/js/Staff';
import Axe from '../src/js/Axe';
import LongBow from '../src/js/LongBow';
import StormStaff from '../src/js/StormStaff';
import Knife from '../src/js/Knife';
import Arm from '../src/js/Arm';

beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('Характеристики персонажей', () => {
  test.each`
    Character      | ParentClass | WeaponClass   | life   | magic  | speed | attack | agility | luck  | description
    ${Warrior}     | ${Player}   | ${Sword}      | ${120} | ${20}  | ${2}  | ${10}  | ${5}    | ${10} | ${'Воин'}
    ${Archer}      | ${Player}   | ${Bow}        | ${80}  | ${35}  | ${1}  | ${5}   | ${10}   | ${10} | ${'Лучник'}
    ${Mage}        | ${Player}   | ${Staff}      | ${70}  | ${100} | ${1}  | ${5}   | ${8}    | ${10} | ${'Маг'}
    ${Dwarf}       | ${Warrior}  | ${Axe}        | ${130} | ${20}  | ${2}  | ${15}  | ${5}    | ${20} | ${'Гном'}
    ${Crossbowman} | ${Archer}   | ${LongBow}    | ${85}  | ${35}  | ${1}  | ${8}   | ${20}   | ${15} | ${'Арбалетчик'}
    ${Demiurge}    | ${Mage}     | ${StormStaff} | ${80}  | ${120} | ${1}  | ${6}   | ${8}    | ${12} | ${'Демиург'}
  `('$description: характеристики и смена оружия', ({
    Character,
    ParentClass,
    WeaponClass,
    ...properties
  }) => {
    const player = new Character(10, 'Герой');

    expect(player).toBeInstanceOf(ParentClass);
    expect(player).toMatchObject({
      ...properties,
      position: 10,
      name: 'Герой',
    });
    expect(player.weapon).toBeInstanceOf(WeaponClass);

    player.weapon.takeDamage(player.weapon.durability);
    player.checkWeapon();
    expect(player.weapon).toBeInstanceOf(Knife);
    player.weapon.takeDamage(300);
    player.checkWeapon();
    expect(player.weapon).toBeInstanceOf(Arm);
  });
});

describe('Особенности классов', () => {
  test.each`
    Character  | life  | magic | luck    | expectedLife | expectedMagic
    ${Warrior} | ${61} | ${20} | ${0.9}  | ${51}        | ${20}
    ${Warrior} | ${60} | ${20} | ${0.9}  | ${50}        | ${20}
    ${Warrior} | ${59} | ${20} | ${0.8}  | ${49}        | ${20}
    ${Warrior} | ${59} | ${20} | ${0.81} | ${59}        | ${10}
    ${Warrior} | ${59} | ${5}  | ${0.9}  | ${59}        | ${0}
    ${Warrior} | ${59} | ${0}  | ${0.9}  | ${49}        | ${0}
    ${Dwarf}   | ${64} | ${20} | ${0.9}  | ${64}        | ${10}
    ${Dwarf}   | ${65} | ${20} | ${0.9}  | ${55}        | ${20}
  `('$Character.name: здоровье $life, мана $magic, удача $luck', ({
    Character,
    life,
    magic,
    luck,
    expectedLife,
    expectedMagic,
  }) => {
    const player = new Character(0, 'Воин');
    player.life = life;
    player.magic = magic;
    jest.spyOn(player, 'getLuck').mockReturnValue(luck);
    player.takeDamage(10);

    expect(player.life).toBe(expectedLife);
    expect(player.magic).toBe(expectedMagic);
  });

  test('воин после исчерпания маны получает следующий урон здоровьем', () => {
    const warrior = new Warrior(0, 'Алёша');
    warrior.life = 50;
    jest.spyOn(warrior, 'getLuck').mockReturnValue(0.9);
    warrior.takeDamage(30);
    expect(warrior.life).toBe(50);
    expect(warrior.magic).toBe(0);
    warrior.takeDamage(60);
    expect(warrior.isDead()).toBe(true);
  });

  test.each`
    Character   | magic | life  | remainingMagic
    ${Mage}     | ${51} | ${60} | ${39}
    ${Mage}     | ${50} | ${50} | ${50}
    ${Mage}     | ${0}  | ${50} | ${0}
    ${Demiurge} | ${61} | ${70} | ${49}
    ${Demiurge} | ${60} | ${60} | ${60}
  `('$Character.name: поглощение урона при мане $magic', ({
    Character,
    magic,
    life,
    remainingMagic,
  }) => {
    const player = new Character(0, 'Маг');
    player.magic = magic;
    player.takeDamage(20);

    expect(player.life).toBe(life);
    expect(player.magic).toBe(remainingMagic);
  });

  test('маг воспроизводит последовательность из условия задания', () => {
    const mage = new Mage(10, 'Гендальф');
    const attacks = [50, 20, 10, 20, 20, 10];
    const states = attacks.map((damage) => {
      mage.takeDamage(damage);
      return [mage.life, mage.magic];
    });

    expect(states).toEqual([
      [45, 88],
      [35, 76],
      [30, 64],
      [20, 52],
      [10, 40],
      [0, 40],
    ]);
  });

  test.each`
    Character
    ${Archer}
    ${Crossbowman}
  `('$Character.name: урон растёт с расстоянием в пределах дальности', ({ Character }) => {
    const player = new Character(0, 'Лучник');
    jest.spyOn(player, 'getLuck').mockReturnValue(0.5);
    const damage = player.attack + player.weapon.attack;
    const { range } = player.weapon;

    expect(player.getDamage(1)).toBeCloseTo((damage * 0.5) / range);
    expect(player.getDamage(range)).toBe(damage * 0.5);
    expect(player.getDamage(range + 1)).toBe(0);
    expect(player.getDamage(0)).toBe(0);
  });

  test('гном уменьшает каждый шестой удар, затем счёт начинается заново', () => {
    const dwarf = new Dwarf(0, 'Торин');
    jest.spyOn(dwarf, 'getLuck').mockReturnValue(0.6);

    for (let i = 0; i < 5; i += 1) {
      dwarf.takeDamage(2);
    }

    expect(dwarf.life).toBe(120);
    dwarf.takeDamage(2);
    expect(dwarf.life).toBe(119);

    for (let i = 0; i < 6; i += 1) {
      dwarf.takeDamage(2);
    }

    expect(dwarf.life).toBe(108);
  });

  test('при удаче 0.5 шестой удар по гному не ослабляется', () => {
    const dwarf = new Dwarf(0, 'Торин');
    jest.spyOn(dwarf, 'getLuck').mockReturnValue(0.5);

    for (let i = 0; i < 6; i += 1) {
      dwarf.takeDamage(2);
    }

    expect(dwarf.life).toBe(118);
  });

  test.each([
    [120, 0.7, 8.4],
    [120, 0.6, 4.8],
    [0, 0.7, 5.6],
  ])('демиург: мана %s, удача %s, урон %s', (magic, luck, damage) => {
    const player = new Demiurge(0, 'Саурон');
    player.magic = magic;
    jest.spyOn(player, 'getLuck').mockReturnValue(luck);
    expect(player.getDamage(2)).toBeCloseTo(damage);
    expect(player.getDamage(4)).toBe(0);
  });
});
