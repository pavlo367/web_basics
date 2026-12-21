// ===== Лекція 3. ДЗ =====

// Завдання 1: унарні, бінарні та тернарні оператори
console.log('--- Унарні оператори ---');
var x = 5;
var str = '42';
var obj = { a: 1, b: 2 };
console.log('-x        =', -x);              // унарний мінус
console.log('+str      =', +str);            // унарний плюс: рядок -> число
console.log('!true     =', !true);           // логічне НЕ
console.log('!!"text"  =', !!'text');        // приведення до boolean
console.log('~5        =', ~5);              // побітове НЕ: -(5+1)
console.log('x++       =', x++, '-> x =', x);  // постфіксний інкремент
console.log('++x       =', ++x);             // префіксний інкремент
console.log('x--       =', x--, '-> x =', x);  // постфіксний декремент
console.log('--x       =', --x);             // префіксний декремент
console.log('typeof x  =', typeof x);
console.log('void 0    =', void 0);
console.log('delete obj.b =', delete obj.b, '-> obj =', obj);

console.log('--- Бінарні оператори ---');
var p = 17, q = 5;
console.log('Арифметичні:', p + q, p - q, p * q, p / q, p % q, p ** 2);
console.log('Порівняння:', p > q, p < q, p >= 17, p <= 16, p == '17', p === '17', p != q, p !== 17);
console.log('Логічні:', p > 10 && q > 10, p > 10 || q > 10, null || 'за замовчуванням', 0 ?? 'не null');
console.log('Побітові:', p & q, p | q, p ^ q, p << 2, p >> 1, -p >>> 28);
console.log('Рядкові:', 'Java' + 'Script', 'Число: ' + p);
var arr = [10, 20, 30];
console.log("'a' in obj:", 'a' in obj, "| 1 in arr:", 1 in arr, '| arr instanceof Array:', arr instanceof Array);
var y = 10;
y += 5; y -= 3; y *= 2; y /= 4; y %= 4; y **= 3; y <<= 1; y |= 1;
console.log('Присвоєння (+=, -=, *=, /=, %=, **=, <<=, |=): y =', y);
var c = (1, 2, 3);
console.log('Кома: (1, 2, 3) =', c);

console.log('--- Тернарний оператор ---');
var age = 19;
console.log(age >= 18 ? 'Повнолітній' : 'Неповнолітній');
var n = 7;
console.log(n + ' - ' + (n % 2 === 0 ? 'парне' : 'непарне'));
var t = 25;
console.log('Погода:', t > 30 ? 'спекотно' : t > 15 ? 'тепло' : 'холодно');

// Завдання 2: вірш за допомогою concat()
console.log('--- Вірш через concat() ---');
var start = 'Нехай завжди ';
var be = 'буде ';
var words = ['сонце,', 'небо,', 'мама,'];
var poem = '';
for (var i = 0; i < words.length; i++) {
  poem = poem.concat(start, be, words[i], '\n');
}
poem = poem.concat(start, 'буду ', 'я.');
console.log(poem);

// той самий вірш через Array.prototype.concat()
var lines = [].concat(
  [start.concat(be, 'сонце,')],
  [start.concat(be, 'небо,')],
  start.concat(be, 'мама,'),
  start.concat('буду я.')
);
console.log('Рядків у масиві:', lines.length);
console.log(lines.join('\n'));
