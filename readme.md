# Combinatorics Calculator - Combinations Without Repetition

### Laboratory Work No. 2: "Discrete Mathematics - Combinations"

An interactive web application for calculating and displaying combinations without repetition C(n,k), developed as part of a discrete mathematics laboratory work using Vite, JavaScript, HTML, CSS, and SCSS.

---

## Project Overview

This project implements a modern, interactive calculator for combinatorial operations, specifically focused on combinations without repetition. The application provides an intuitive interface for users to input values, calculates results with detailed step-by-step explanations, and generates all possible combinations for visual representation.

---

## Task Description

Write a program that implements one of 6 variants of combinatorial operations, performing:

- Location without repetition and with repetition
- Combination without repetition and with repetition
- Permutation without repetition and with repetition of ordinary and repeated elements

Combinations are selected by variant number according to the knowledge of their quantity.

### Variant 3: C(n,k) - Combinations Without Repetition

For this variant, the program must implement:

#### 1) Input and Output of Initial Data

- Input from keyboard: Natural numbers **n** and **k** in readable form
- Output spacing: Without repetition and with repetition
- Display numbers: n for mandatory permutations
- For permutations with repetition: Numbers k, n₁, n₂, ..., nₖ

#### 2) Display of Results on Screen

- Display ordinary combinations on screen
- Show the number of received combinations
- Support calculation of numbers: Aₙᵏ, Āₙᵏ, Cₙᵏ, C̄ₙᵏ, Pₙ, P(n₁,n₂,...,nₖ)
- Present results in accordance with the variant combination

---

## Requirements and Implementation

### Core Requirements

- Calculate combinations without repetition using formula: **C(n,k) = n! / (k! × (n−k)!)**
- Accept natural numbers **n** and **k** as user input
- Provide detailed calculation steps and intermediate results
- Generate and display all possible combinations
- Implement comprehensive input validation
- Ensure proper error handling and user feedback

### Functional Requirements

- Accept valid natural numbers only
- Validate condition: k ≤ n
- Calculate and display the total number of combinations
- List all generated combinations in organized format
- Show calculation breakdown with factorial values
- Prevent calculations for overly large datasets (limit at 5000 combinations)

---

## Technologies and Tools

### Development Stack

- **Vite** - Next generation frontend build tool and bundler
- **JavaScript (ES6+)** - Main programming language for logic and calculations
- **HTML5** - Semantic markup structure
- **CSS3** - Basic styling and layout
- **SCSS** - Advanced styling with variables, mixins, and functions

### Build Configuration

- Module-based project structure
- Development and production build modes
- Hot Module Replacement (HMR) for rapid development

---

## Project Structure

```
Combinatorics-Calculator-Vite/
├── src/
│   ├── index.html
│   ├── style.scss
│   └── combinations.js
├── dist/
│   ├── index.html
│   ├── style.css
│   └── combinations.js
├── public/
│   └── favicon.svg
├── vite.config.js
├── package.json
├── package-lock.json
└── .gitignore
```

---

## Key Features

### Calculation Features

- Factorial calculation with optimization
- Combination calculation using mathematical formula
- Support for natural numbers up to n=20
- Step-by-step display of calculation process
- Formatted output with thousands separators

### Combination Generation

- Generate all possible combinations without repetition
- Display combinations in lexicographic order
- Number all combinations for easy reference
- Efficient memory usage for large datasets
- Performance limit: 5000+ combinations warning

### User Interface

- Intuitive input form for n and k values
- Real-time input validation
- Interactive button states based on input validity
- Animated presentation of results
- Responsive design for all screen sizes
- Color-coded information sections
- Gradient backgrounds and smooth transitions

### Error Handling

- Validation of natural numbers only
- Check condition k ≤ n
- Prevent negative or invalid input
- Clear error messages to user
- Warning messages for edge cases

---

## Getting Started

### Installation

Install project dependencies:
```bash
npm install
```

### Development

Start the development server with hot reload:
```bash
npm run dev
```

### Production Build

Create optimized production build:
```bash
npm run build
```

### Preview

Preview the production build locally:
```bash
npm run preview
```

---

## User Interface Components

### Input Section

- Input field for **n** (total number of elements)
- Input field for **k** (number of elements to choose)
- Calculate button with visual feedback
- Formula display box showing C(n,k) definition

### Results Section

- Calculation steps with detailed breakdown
- Main result display with prominent styling
- Show/Hide button for combinations list
- Complete numbered list of all combinations
- Total count of generated combinations

### Information Section

- Definition of combinations
- Explanation of n and k parameters
- Note about order independence in combinations
- Practical example demonstration

---

## Mathematical Concepts

### Formula

**C(n,k) = n! / (k! × (n−k)!)**

### Definition

Combination is a selection of elements where:
- Order does not matter
- Each element is used at most once
- All elements are distinct

### Properties

- C(n,0) = 1 (choosing nothing from n elements)
- C(n,n) = 1 (choosing all elements)
- C(n,k) = C(n, n-k) (symmetry property)
- Sum of C(n,k) for k=0 to n equals 2ⁿ

---

## Design Features

### Visual Design

- Modern dark theme with blue accent colors
- Gradient backgrounds and text effects
- Smooth animations and transitions
- Clear visual hierarchy
- Intuitive color coding for different sections

### Responsive Layout

- Desktop layout with full-width display
- Tablet optimization for medium screens
- Mobile-first approach for small devices
- Flexible grid and flexbox layouts
- Touch-friendly button sizes

### Accessibility

- Semantic HTML structure
- Clear label text for input fields
- Readable font sizes and contrast ratios
- Keyboard navigation support
- Screen reader friendly

---

## Validation and Error Handling

### Input Validation

- Check for valid natural numbers
- Verify k ≤ n condition
- Prevent negative or fractional values
- Limit maximum value to 20 for performance
- Real-time validation feedback

### Error Messages

- "Please enter valid natural numbers n and k"
- "k cannot be greater than n"
- "Value n is too large (maximum 20)"
- "Cannot generate combinations"

### Success Feedback

- Display calculated result prominently
- Show step-by-step calculation details
- Enable combinations list when appropriate
- Update button states dynamically

---

## Performance Considerations

### Optimization

- Efficient factorial calculation algorithm
- Optimized combination calculation using C(n,k) = C(n, n-k) when k > n-k
- Lazy loading of combinations display
- Limit display for large result sets
- Minimal JavaScript dependencies

### Limits

- Maximum n value: 20
- Maximum k value: 20
- Warning threshold: 5000+ combinations
- Performance maintained for all valid inputs

---

## Browser Compatibility

- Chrome/Chromium (latest versions)
- Firefox (latest versions)
- Safari (latest versions)
- Microsoft Edge (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Development Notes

### Build Tool

Vite provides:
- Lightning fast cold start
- Instant HMR (Hot Module Replacement)
- Optimized production builds
- Native ES modules support
- SCSS preprocessing built-in

### Code Organization

- Clear separation of concerns (HTML, CSS, JavaScript)
- Modular SCSS with variables and mixins
- Well-commented JavaScript functions
- Maintainable and scalable structure

---

## Learning Outcomes

- Understanding of combinatorics and combinations without repetition
- Implementation of mathematical algorithms in JavaScript
- Modern frontend development with Vite
- Responsive web design principles
- SCSS preprocessing and styling techniques
- User interface and user experience design
- Input validation and error handling
- Performance optimization for web applications

---

# Калькулятор Комбінаторики - Сполучення без повторень

### Лабораторна робота No. 2: "Дискретна математика - Сполучення"

Інтерактивне веб-застосування для розрахування та відображення сполучень без повторень C(n,k), розроблене як частина лабораторної роботи з дискретної математики з використанням Vite, JavaScript, HTML, CSS та SCSS.

---

## Огляд проекту

Цей проект реалізує сучасний, інтерактивний калькулятор комбінаторних операцій, спеціалізований на сполученнях без повторень. Застосування надає інтуїтивний інтерфейс для введення користувачем значень, розраховує результати з детальними пошаговими поясненнями та генерує всі можливі сполучення для візуального представлення.

---

## Опис завдання

Написати програму, що реалізує один з 6 варіантів комбінаторних операцій, виконуючи:

- Розміщення без повторень та з повтореннями
- Сполучення без повторень та з повтореннями
- Перестановки без повторень та з повтореннями звичайних та повторюваних елементів

Комбінації обираються за номером варіанту відповідно до позначення їх кількості.

### Вариант 3: C(n,k) - Сполучення без повторень

Для цього варіанту програма повинна реалізувати:

#### 1) Введення та виведення вихідних даних

- Введення з клавіатури: Натуральні числа **n** та **k** у читаному вигляді
- Виведення розміщення: Без повторень та з повтореннями
- Виведення чисел: n для обов'язкових перестановок
- Для перестановок з повтореннями: Числа k, n₁, n₂, ..., nₖ

#### 2) Виведення результатів на екран

- Виведення звичайних сполучень на екран
- Показ кількості отриманих сполучень
- Підтримка розрахунку чисел: Aₙᵏ, Āₙᵏ, Cₙᵏ, C̄ₙᵏ, Pₙ, P(n₁,n₂,...,nₖ)
- Представлення результатів відповідно до варіанту сполучення

---

## Вимоги та реалізація

### Основні вимоги

- Розраховувати сполучення без повторень за формулою: **C(n,k) = n! / (k! × (n−k)!)**
- Приймати натуральні числа **n** та **k** як введення користувача
- Надавати детальні кроки розрахунку та проміжні результати
- Генерувати та відображати всі можливі сполучення
- Реалізувати комплексну валідацію вхідних даних
- Забезпечити правильну обробку помилок та зворотній зв'язок користувачу

### Функціональні вимоги

- Приймати тільки дійсні натуральні числа
- Перевіряти умову: k ≤ n
- Розраховувати та відображати загальну кількість сполучень
- Перелічити всі генеровані сполучення в організованому форматі
- Показати розбір розрахунків з факторіальними значеннями
- Запобігати розрахункам для надто великих наборів даних (обмеження на 5000 сполучень)

---

## Технології та інструменти

### Стек розробки

- **Vite** - Сучасний інструмент збірки та бандлер frontend
- **JavaScript (ES6+)** - Основна мова програмування для логіки та розрахунків
- **HTML5** - Семантична структура розмітки
- **CSS3** - Базова стилізація та макет
- **SCSS** - Розширена стилізація зі змінними, mixins та функціями

### Конфігурація збірки

- Модульна структура проекту
- Режими розробки та виробництва
- Hot Module Replacement (HMR) для швидкої розробки

---

## Структура проекту

```
Combinatorics-Calculator-Vite/
├── src/
│   ├── index.html
│   ├── style.scss
│   └── combinations.js
├── dist/
│   ├── index.html
│   ├── style.css
│   └── combinations.js
├── public/
│   └── favicon.svg
├── vite.config.js
├── package.json
├── package-lock.json
└── .gitignore
```

---

## Основні функції

### Функції розрахунку

- Розрахунок факторіалу з оптимізацією
- Розрахунок сполучень за математичною формулою
- Підтримка натуральних чисел до n=20
- Пошаговий показ процесу розрахунку
- Форматований вивід з роздільниками тисяч

### Генерація сполучень

- Генерація всіх можливих сполучень без повторень
- Вивід сполучень в лексикографічному порядку
- Нумерація всіх сполучень для легкого посилання
- Ефективне використання пам'яті для великих наборів даних
- Обмеження продуктивності: попередження при 5000+ сполученнях

### Користувацький інтерфейс

- Інтуїтивна форма введення для значень n та k
- Валідація введення в реальному часі
- Інтерактивні стани кнопок на основі валідності вхідних даних
- Анімована презентація результатів
- Адаптивний дизайн для всіх розмірів екрану
- Кольорова кодифікація інформаційних розділів
- Градієнтні фони та плавні переходи

### Обробка помилок

- Валідація тільки натуральних чисел
- Перевірка умови k ≤ n
- Запобігання від'ємному або недійсному вводу
- Чіткі повідомлення про помилки для користувача
- Попередження для граничних випадків

---

## Початок роботи

### Установка

Установіть залежності проекту:
```bash
npm install
```

### Розробка

Запустіть сервер розробки з гарячою перезавантажуванням:
```bash
npm run dev
```

### Виробнича збірка

Створіть оптимізовану виробничу збірку:
```bash
npm run build
```

### Попередній перегляд

Переглядайте виробничу збірку локально:
```bash
npm run preview
```

---

## Компоненти користувацького інтерфейсу

### Розділ введення

- Поле введення для **n** (загальна кількість елементів)
- Поле введення для **k** (кількість елементів для вибору)
- Кнопка розрахунку з візуальним зворотнім зв'язком
- Коробка відображення формули, що показує визначення C(n,k)

### Розділ результатів

- Кроки розрахунку з детальним розбором
- Основне відображення результату з видатним стилізуванням
- Кнопка показу/приховування списку сполучень
- Повний пронумерований список всіх сполучень
- Загальна кількість генерованих сполучень

### Інформаційний розділ

- Визначення сполучень
- Пояснення параметрів n та k
- Примітка про незалежність порядку в сполученнях
- Демонстрація практичного прикладу

---

## Математичні концепції

### Формула

**C(n,k) = n! / (k! × (n−k)!)**

### Визначення

Сполучення - це вибір елементів, де:
- Порядок не важливий
- Кожен елемент використовується не більше одного разу
- Всі елементи різні

### Властивості

- C(n,0) = 1 (вибір нічого з n елементів)
- C(n,n) = 1 (вибір всіх елементів)
- C(n,k) = C(n, n-k) (властивість симетрії)
- Сума C(n,k) для k=0 до n дорівнює 2ⁿ

---

## Особливості дизайну

### Візуальний дизайн

- Сучасна темна тема з синіми акцентними кольорами
- Градієнтні фони та текстові ефекти
- Плавні анімації та переходи
- Чітка візуальна ієрархія
- Інтуїтивна кольорова кодифікація для різних розділів

### Адаптивний макет

- Настільний макет з повнощирокою відображенням
- Оптимізація для планшетів для екранів середнього розміру
- Мобільно-перший підхід для маленьких пристроїв
- Гнучкі макети grid та flexbox
- Розміри кнопок, зручні для дотику

### Доступність

- Семантична структура HTML
- Чіткий текст мітки для полів введення
- Читаємі розміри шрифтів та коефіцієнти контрастності
- Підтримка навігації клавіатури
- Дружелюбна до читачів екрану

---

## Валідація та обробка помилок

### Валідація введення

- Перевірка дійсних натуральних чисел
- Перевірка умови k ≤ n
- Запобігання від'ємним або дробовим значенням
- Обмеження максимального значення до 20 для продуктивності
- Зворотний зв'язок про валідацію в реальному часі

### Повідомлення про помилки

- "Будь ласка, введіть коректні натуральні числа n та k"
- "k не може бути більшим за n"
- "Значення n занадто велике (максимум 20)"
- "Не вдалося згенерувати сполучення"

### Зворотний зв'язок про успіх

- Виведення розрахованого результату помітно
- Показ пошаговисту розбору деталей розрахунку
- Активація списку сполучень при відповідності
- Динамічне оновлення станів кнопок

---

## Розгляд продуктивності

### Оптимізація

- Ефективний алгоритм розрахунку факторіалу
- Оптимізований розрахунок сполучень з використанням C(n,k) = C(n, n-k) коли k > n-k
- Ліниве завантаження відображення сполучень
- Обмеження відображення для великих наборів результатів
- Мінімальні залежності JavaScript

### Обмеження

- Максимальне значення n: 20
- Максимальне значення k: 20
- Порог попередження: 5000+ сполучень
- Продуктивність підтримується для всіх дійсних вхідних даних

---

## Сумісність браузерів

- Chrome/Chromium (останні версії)
- Firefox (останні версії)
- Safari (останні версії)
- Microsoft Edge (останні версії)
- Мобільні браузери (iOS Safari, Chrome Mobile)

---

## Примітки розробника

### Інструмент збірки

Vite забезпечує:
- Блискавичне холодне стартування
- Миттєве HMR (Hot Module Replacement)
- Оптимізовані виробничі збірки
- Вбудована підтримка нативних модулів ES
- Вбудована обробка SCSS

### Організація коду

- Чіткий розділ зацікавлень (HTML, CSS, JavaScript)
- Модульна SCSS зі змінними та mixins
- Добре коментований код функцій JavaScript
- Підтримувана та масштабована структура

---

## Результати навчання

- Розуміння комбінаторики та сполучень без повторень
- Реалізація математичних алгоритмів у JavaScript
- Сучасна frontend розробка з Vite
- Принципи адаптивного веб-дизайну
- Методи препроцесування та стилізації SCSS
- Дизайн користувацького інтерфейсу та користувацького досвіду
- Валідація введення та обробка помилок
- Оптимізація продуктивності для веб-застосувань
