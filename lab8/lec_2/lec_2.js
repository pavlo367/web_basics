// ===== Лекція 2. ДЗ 2 =====

// Завдання 1-2: код зі слайду (alert замінено на console.log,
// бо в Node.js функції alert немає)
console.log('--- Завдання 1-2 ---');
var foo = 1;
function bar() {
  if (!foo) {
    var foo = 10;
  }
  console.log('foo =', foo); // в оригіналі alert(foo)
}
bar();

// Як інтерпретатор "бачить" функцію bar після підняття (hoisting):
function barHoisted() {
  var foo;            // оголошення піднялось нагору, foo = undefined
  if (!foo) {         // !undefined === true
    foo = 10;
  }
  console.log('foo (після hoisting) =', foo);
}
barHoisted();

// Завдання 3: код зі слайду
console.log('--- Завдання 3 ---');
var a = 1;
function b() {
  a = 10;
  return;
  function a() {}
}
b();
console.log('a =', a);

// Завдання 4: виправлення - видалено оголошення function a() {}
console.log('--- Завдання 4 (виправлено) ---');
var a2 = 1;
function b2() {
  a2 = 10;
  return;
}
b2();
console.log('a2 =', a2);
