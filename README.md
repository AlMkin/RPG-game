# RPG-game

Учебный проект ролевой игры: сборка через webpack, модульная структура на ES-модулях, транспиляция Babel и проверка код-стайла ESLint.

## Задания

- **4.1. Рабочее окружение современного проекта** — npm-пакет, `.gitignore`, Babel, CoreJS, ESLint (Airbnb).
- **4.2. Модули и webpack** — webpack-сборка, `HtmlWebpackPlugin`, `MiniCssExtractPlugin`, разделение приложения на модули.

## Структура

```text
src/
  css/
    style.css               — стили приложения
  js/
    Weapon.js               — базовый класс оружия
    Arm.js                  — рука
    Bow.js                  — лук
    Sword.js                — меч
    Knife.js                — нож
    Staff.js                — посох
    LongBow.js              — длинный лук (наследует Bow)
    Axe.js                  — секира (наследует Sword)
    StormStaff.js           — посох Бури (наследует Staff)
    Player.js               — базовый класс игрока
    Warrior.js              — воин
    Archer.js               — лучник
    Mage.js                 — маг
    Dwarf.js                — гном (наследует Warrior)
    Crossbowman.js          — арбалетчик (наследует Archer)
    Demiurge.js             — демиург (наследует Mage)
    game.js                 — функция play(), создающая игроков
  index.html                — шаблон для HtmlWebpackPlugin
  index.js                  — точка входа webpack
webpack.config.js
babel.config.json
eslint.config.mjs
.eslintignore
.browserslistrc
```

## Скрипты

| Команда | Назначение |
| --- | --- |
| `npm run build` | production-сборка webpack в каталог `dist` |
| `npm run build:babel` | транспиляция `src` в `dist-babel` через Babel (демонстрация настройки Babel из задания 4.1) |
| `npm run lint` | проверка кода ESLint по конфигу Airbnb |
| `npm start` | HTTP-сервер для каталога `dist` (`http-server`) |

Скрипты и стили подключаются в `dist/index.html` автоматически через `HtmlWebpackPlugin` и `MiniCssExtractPlugin`.

После запуска на странице отображается список персонажей, созданных в `play()`.

## Сборка и проверка

```bash
npm install
npm run lint
npm run build
npm start
```
