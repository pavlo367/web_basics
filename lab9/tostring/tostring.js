// ===== Завдання 3. toString і "[object Object]" =====

// 1. Що означає "[object Object]"
console.log('--- 1. [object Object] ---');
console.log('({}).toString() =', ({}).toString());
// Object.prototype.toString повертає рядок "[object " + тег + "]":
//   перше слово "object" - завжди однакове, воно каже, що значення є об'єктом;
//   друге слово - внутрішній тег типу (раніше [[Class]], тепер Symbol.toStringTag).
console.log('Теги різних значень:');
[{}, [], null, undefined, 42, 'рядок', true, function () {}, new Date(), /re/, new Map()].forEach(function (v) {
  console.log('  ', Object.prototype.toString.call(v));
});
// Власний тег через Symbol.toStringTag
class Cat {
  get [Symbol.toStringTag]() { return 'Cat'; }
}
console.log('Symbol.toStringTag:', Object.prototype.toString.call(new Cat()));
// toString викликається неявно, коли об'єкт перетворюється на рядок
console.log('Неявно: "" + {} =', '' + {}, '| `${{}}` =', `${{}}`);

// 2. Чому [].toString() не дає "[object Array]"
console.log('--- 2. [].toString() ---');
console.log('[].toString()      =', JSON.stringify([].toString()), '(порожній рядок)');
console.log('[1,2,3].toString() =', [1, 2, 3].toString());
// У масиву є власний toString в Array.prototype, він перекриває Object.prototype.toString
console.log('Array.prototype має власний toString:', Array.prototype.hasOwnProperty('toString'));
console.log('Array.prototype.toString === Object.prototype.toString:',
            Array.prototype.toString === Object.prototype.toString);
// Array.prototype.toString просто викликає join(',')
console.log('[1,2,3].join() === [1,2,3].toString():', [1, 2, 3].join() === [1, 2, 3].toString());
// Пошук методу йде по ланцюжку: arr -> Array.prototype (тут знайшли!) -> Object.prototype
// Якщо видалити toString з Array.prototype, спрацює версія з Object.prototype
var saved = Array.prototype.toString;
delete Array.prototype.toString;
console.log('Після delete Array.prototype.toString:', [1, 2, 3].toString());
Array.prototype.toString = saved;              // повертаємо назад
console.log('Відновили:', [1, 2, 3].toString());

// 3. Вивести "[object Array]" для масиву
console.log('--- 3. "[object Array]" ---');
var arr = [1, 2, 3];
console.log('Спосіб 1, call:          ', Object.prototype.toString.call(arr));
console.log('Спосіб 2, apply:         ', Object.prototype.toString.apply(arr));
var arr2 = [4, 5];
arr2.toString = Object.prototype.toString;     // власний метод перекриває Array.prototype.toString
console.log('Спосіб 3, власний метод: ', arr2.toString());
class MyArray extends Array {
  toString() { return Object.prototype.toString.call(this); }
}
console.log('Спосіб 4, клас-нащадок:  ', MyArray.from([7, 8]).toString());
console.log('Спосіб 5, "[object " + ...:', '[object ' + arr.constructor.name + ']');
