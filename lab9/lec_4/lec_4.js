// ===== Лекція 4. Інструкції (цикли, умови). ДЗ =====

// Завдання 1: вивести фігуру із зірочок за допомогою циклу
// Ширини рядків: 9, 17, 23, 27, 29, 29, 27, 23, 17, 9.
// Різниця з найширшим рядком (29) дорівнює d * (d + 1), де d - відстань від середини (0..4),
// тому ширину рахуємо формулою: width = 29 - d * (d + 1).
console.log('--- Завдання 1: фігура із зірочок ---');
var MAX = 29;
var ROWS = 10;
for (var i = 0; i < ROWS; i++) {
  var d = i < ROWS / 2 ? ROWS / 2 - 1 - i : i - ROWS / 2;  // 4,3,2,1,0,0,1,2,3,4
  var width = MAX - d * (d + 1);
  var line = '';
  for (var s = 0; s < (MAX - width) / 2; s++) line += ' ';  // відступ, щоб фігура була по центру
  for (var k = 0; k < width; k++) line += '*';
  console.log(line);
}

// Завдання 2: таймер на 10 секунд циклом while / do-while
// без setTimeout і setInterval - тільки об'єкт Date
console.log('--- Завдання 2: таймер на 10 секунд ---');
var SECONDS = 10;
var start = Date.now();                  // мілісекунди з 01.01.1970
console.log('Старт:', new Date(start).toLocaleTimeString('uk-UA'));
var shown = -1;                          // яку секунду вже виводили
var left;
do {
  var passed = Math.floor((Date.now() - start) / 1000);  // скільки повних секунд минуло
  left = SECONDS - passed;
  if (passed !== shown) {                // виводимо тільки коли змінилась секунда
    shown = passed;
    console.log('Залишилось: ' + left + ' с');
  }
} while (left > 0);
var end = Date.now();
console.log('Фініш:', new Date(end).toLocaleTimeString('uk-UA'),
            '| минуло', ((end - start) / 1000).toFixed(3), 'с');
