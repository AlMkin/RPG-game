import Weapon from '../src/js/Weapon';
import Arm from '../src/js/Arm';
import Bow from '../src/js/Bow';
import Sword from '../src/js/Sword';
import Knife from '../src/js/Knife';
import Staff from '../src/js/Staff';
import LongBow from '../src/js/LongBow';
import Axe from '../src/js/Axe';
import StormStaff from '../src/js/StormStaff';

describe('Оружие', () => {
  test.each`
    WeaponClass   | ParentClass | name             | attack | durability  | range
    ${Arm}        | ${Weapon}   | ${'Рука'}        | ${1}   | ${Infinity} | ${1}
    ${Bow}        | ${Weapon}   | ${'Лук'}         | ${10}  | ${200}      | ${3}
    ${Sword}      | ${Weapon}   | ${'Меч'}         | ${25}  | ${500}      | ${1}
    ${Knife}      | ${Weapon}   | ${'Нож'}         | ${5}   | ${300}      | ${1}
    ${Staff}      | ${Weapon}   | ${'Посох'}       | ${8}   | ${300}      | ${2}
    ${LongBow}    | ${Bow}      | ${'Длинный лук'} | ${15}  | ${200}      | ${4}
    ${Axe}        | ${Sword}    | ${'Секира'}      | ${27}  | ${800}      | ${1}
    ${StormStaff} | ${Staff}    | ${'Посох Бури'}  | ${10}  | ${300}      | ${3}
  `('$name: начальные характеристики и наследование', ({
    WeaponClass,
    ParentClass,
    name,
    attack,
    durability,
    range,
  }) => {
    const weapon = new WeaponClass();

    expect(weapon).toBeInstanceOf(ParentClass);
    expect(weapon).toEqual({
      name,
      attack,
      durability,
      initDurability: durability,
      range,
    });
    expect(weapon.getDamage()).toBe(attack);
    expect(weapon.isBroken()).toBe(false);
  });

  test('повреждения накапливаются, прочность не опускается ниже нуля', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);
    weapon.takeDamage(5);
    expect(weapon.durability).toBe(5);
    expect(weapon.initDurability).toBe(10);

    weapon.takeDamage(50);
    expect(weapon.durability).toBe(0);
    expect(weapon.isBroken()).toBe(true);
    expect(weapon.getDamage()).toBe(0);
  });

  test.each([
    [61, 10],
    [60, 10],
    [59, 5],
    [0, 0],
    [-1, 0],
  ])('при прочности %s лук наносит %s урона', (durability, damage) => {
    const bow = new Bow();
    bow.durability = durability;
    expect(bow.getDamage()).toBe(damage);
  });

  test('порог износа секиры считается от её начальной прочности', () => {
    const axe = new Axe();
    axe.takeDamage(560);
    expect(axe.getDamage()).toBe(27);

    axe.takeDamage(1);
    expect(axe.getDamage()).toBe(13.5);
  });

  test('руки сохраняют прочность и урон', () => {
    const arm = new Arm();
    arm.takeDamage(1000000);
    expect(arm.durability).toBe(Infinity);
    expect(arm.getDamage()).toBe(1);
    expect(arm.isBroken()).toBe(false);
  });
});
