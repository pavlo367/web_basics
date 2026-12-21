// ===== Лекція 1. Д/З =====

// 1. Всі види змінних з їх типами
console.log('--- Завдання 1: змінні та їх типи ---');
var varString = 'Привіт';
var varNumber = 42;
var varBoolean = true;
var varUndefined;
var varNull = null;
var varObject = { name: 'Павло', course: 1 };
var varArray = [1, 'два', 3];
var varFunction = function sum(a, b) { return a + b; };
var varSymbol = Symbol('id');
var varBigInt = 12345678901234567890n;
var varDate = new Date(2026, 11, 21);

console.log('varString    =', varString, '| typeof:', typeof varString);
console.log('varNumber    =', varNumber, '| typeof:', typeof varNumber);
console.log('varBoolean   =', varBoolean, '| typeof:', typeof varBoolean);
console.log('varUndefined =', varUndefined, '| typeof:', typeof varUndefined);
console.log('varNull      =', varNull, '| typeof:', typeof varNull);
console.log('varObject    =', varObject, '| typeof:', typeof varObject);
console.log('varArray     =', varArray, '| typeof:', typeof varArray,
            '| Array.isArray:', Array.isArray(varArray));
console.log('varFunction  =', varFunction, '| typeof:', typeof varFunction);
console.log('varSymbol    =', varSymbol, '| typeof:', typeof varSymbol);
console.log('varBigInt    =', varBigInt, '| typeof:', typeof varBigInt);
console.log('varDate      =', varDate.toDateString(), '| typeof:', typeof varDate,
            '| instanceof Date:', varDate instanceof Date);

// 2. Для рядка і числа поміняти значення так, щоб їх типи помінялися
console.log('--- Завдання 2: зміна типів ---');
var str = '123';
var num = 456;
console.log('До:    str =', str, '(' + typeof str + '), num =', num, '(' + typeof num + ')');
var temp = str;
str = num;   // тепер у str лежить число
num = temp;  // а в num - рядок
console.log('Обмін: str =', str, '(' + typeof str + '), num =', num, '(' + typeof num + ')');
// те саме через явне приведення типів
var a = '777';
var b = 888;
a = Number(a);   // або +a, parseInt(a)
b = String(b);   // або b + '', b.toString()
console.log('Приведення: a =', a, '(' + typeof a + '), b =', b, '(' + typeof b + ')');

// 3. Порівняти рядок і число з "однаковими" значеннями
console.log('--- Завдання 3: порівняння рядка і числа ---');
var s = '10';
var n = 10;
console.log("'10' == 10  ->", s == n);    // true: рядок перетворюється в число
console.log("'10' === 10 ->", s === n);   // false: різні типи
console.log("'10' != 10  ->", s != n);
console.log("'10' !== 10 ->", s !== n);
console.log("'10' > 9    ->", s > 9);      // true: порівнюються як числа
console.log("'10' > '9'  ->", s > '9');    // false: порівнюються як рядки посимвольно
console.log("'10' + 10   ->", s + n);      // '1010': конкатенація
console.log("'10' - 10   ->", s - n);      // 0: віднімання тільки для чисел
console.log("Number('10') === 10 ->", Number(s) === n);

// 4. Простими способами зашифрувати / дешифрувати числову інформацію
console.log('--- Завдання 4: шифрування чисел ---');

// Спосіб 1: XOR з ключем (повторний XOR з тим самим ключем повертає число)
var KEY = 0x5A3C;
function xorEncrypt(x) { return x ^ KEY; }
function xorDecrypt(x) { return x ^ KEY; }
var pin = 4821;
var enc1 = xorEncrypt(pin);
console.log('XOR:    ', pin, '->', enc1, '->', xorDecrypt(enc1));

// Спосіб 2: зсув кожної цифри на k по модулю 10 + розворот рядка
function shiftEncrypt(x, k) {
  return String(x).split('').map(function (d) {
    return (Number(d) + k) % 10;
  }).reverse().join('');
}
function shiftDecrypt(code, k) {
  return Number(code.split('').reverse().map(function (d) {
    return (Number(d) + 10 - k) % 10;
  }).join(''));
}
var card = 380671234;
var enc2 = shiftEncrypt(card, 7);
console.log('Зсув:   ', card, '->', enc2, '->', shiftDecrypt(enc2, 7));

// Спосіб 3: переведення в іншу систему числення (36-кова) з "сіллю"
function baseEncrypt(x) { return (x * 3 + 17).toString(36); }
function baseDecrypt(code) { return (parseInt(code, 36) - 17) / 3; }
var year = 2026;
var enc3 = baseEncrypt(year);
console.log('Base36: ', year, '->', enc3, '->', baseDecrypt(enc3));
