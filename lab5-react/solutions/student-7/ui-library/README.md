# @my-app/ui-library

Библиотека переиспользуемых UI компонентов на React с полной типизацией TypeScript.

## 📋 Описание

Это пакет npm, содержащий набор компонентов для построения пользовательских интерфейсов:

- **Button** - компонент кнопки с различными вариантами и размерами
- **Card** - компонент карточки для группировки содержимого
- **Navigation** - компонент навигационного меню с адаптивностью

Библиотека разработана на:
- React 19
- TypeScript
- Vite (для сборки)
- Jest (для тестирования)
- CSS Modules (для стилизации)

## 📦 Установка

```bash
cd ../ui-library
npm install
```


## 📚 Структура проекта

```
src/
├── index.ts                 # Экспорт всех компонентов
├── setupTests.ts            # Конфигурация Jest
├── Button/
│   ├── Button.tsx           # Компонент Button
│   ├── Button.module.css    # Стили Button
│   └── Button.test.tsx      # Тесты Button
├── Card/
│   ├── Card.tsx             # Компонент Card
│   ├── Card.css             # Стили Card
│   └── Card.test.tsx        # Тесты Card
└── Navigation/
    ├── Navigation.tsx           # Компонент Navigation
    ├── Navigation.module.css    # Стили Navigation
    └── Navigation.test.tsx      # Тесты Navigation
```

## 🧪 Тестирование

### Запуск тестов

```bash
npm test
```

### Запуск тестов с покрытием

```bash
npm run test:coverage
```

## 📝 ESLint

### Проверка кода

```bash
npm run lint
```

### Автоматическое исправление

```bash
npm run lint:fix
```

## 🔨 Сборка

```bash
npm run build
```

Собранные файлы находятся в папке `dist/`:
- `dist/index.js` - основной файл библиотеки
- `dist/index.d.ts` - TypeScript типы
- `dist/index.css` - стили

## 🚀 Development

### Режим разработки

```bash
npm run dev
```

Библиотека будет пересобираться при изменении файлов.

## 📦 Package.json Scripts

- `dev` - запуск Vite в режиме watch
- `build` - сборка библиотеки
- `lint` - проверка кода с ESLint
- `lint:fix` - исправление ESLint ошибок
- `test` - запуск Jest тестов
- `test:watch` - запуск Jest в режиме watch
- `test:coverage` - запуск Jest с отчетом о покрытии


