// ===== Лекція "Масиви". ДЗ =====

// Завдання 1: неперервний підмасив з максимальною сумою (алгоритм Кадане)
function maxSubarray(arr) {
  var bestSum = arr[0], bestStart = 0, bestEnd = 0;
  var curSum = arr[0], curStart = 0;
  for (var i = 1; i < arr.length; i++) {
    if (curSum < 0) {        // попередня частина тільки зменшує суму - починаємо заново
      curSum = arr[i];
      curStart = i;
    } else {
      curSum += arr[i];
    }
    if (curSum > bestSum) {
      bestSum = curSum;
      bestStart = curStart;
      bestEnd = i;
    }
  }
  return { sum: bestSum, subarray: arr.slice(bestStart, bestEnd + 1) };
}

console.log('--- Завдання 1: максимальний підмасив ---');
var tests1 = [
  [-2, 1, -3, 4, -1, 2, 1, -5, 4],
  [1, 2, 3, 4],
  [-8, -3, -6, -2, -5, -4],
  [5, -9, 6, -2, 3]
];
tests1.forEach(function (t) {
  var r = maxSubarray(t);
  console.log(JSON.stringify(t), '->', JSON.stringify(r.subarray), 'сума =', r.sum);
});

// Завдання 2: сума двох дуже довгих чисел, записаних рядками
function sumBigStrings(a, b) {
  var result = [];
  var carry = 0;
  var i = a.length - 1, j = b.length - 1;
  while (i >= 0 || j >= 0 || carry) {
    var d1 = i >= 0 ? a.charCodeAt(i--) - 48 : 0;  // '0' має код 48
    var d2 = j >= 0 ? b.charCodeAt(j--) - 48 : 0;
    var s = d1 + d2 + carry;
    result.push(s % 10);
    carry = Math.floor(s / 10);
  }
  return result.reverse().join('').replace(/^0+(?=\d)/, '');
}

console.log('--- Завдання 2: сума довгих чисел ---');
var tests2 = [
  ['999', '1'],
  ['12345678901234567890', '98765432109876543210'],
  ['99999999999999999999999999999999', '1'],
  ['0', '0']
];
tests2.forEach(function (t) {
  var r = sumBigStrings(t[0], t[1]);
  var check = (BigInt(t[0]) + BigInt(t[1])).toString();  // перевірка через BigInt
  console.log(t[0], '+', t[1], '=', r, r === check ? '(вірно)' : '(ПОМИЛКА)');
});
console.log('Для порівняння Number:', 12345678901234567890 + 98765432109876543210);

// Завдання 3: різниця двох масивів з урахуванням кількості однакових елементів
function arrayDiff(a, b) {
  var count = new Map();                    // скільки разів кожен елемент є в b
  b.forEach(function (x) { count.set(x, (count.get(x) || 0) + 1); });
  var result = [];
  a.forEach(function (x) {
    if (count.get(x) > 0) {
      count.set(x, count.get(x) - 1);       // "викреслюємо" одну копію
    } else {
      result.push(x);
    }
  });
  return result;
}

console.log('--- Завдання 3: різниця масивів ---');
var tests3 = [
  [[1, 2, 2, 2, 3, 4], [2, 2, 4]],
  [[1, 1, 1], [1]],
  [['a', 'b', 'a', 'c'], ['a', 'c', 'd']],
  [[5, 6, 7], []]
];
tests3.forEach(function (t) {
  console.log(JSON.stringify(t[0]), '-', JSON.stringify(t[1]), '=', JSON.stringify(arrayDiff(t[0], t[1])));
});
// для порівняння: "наївний" варіант через filter + includes не враховує кількість
var naive = [1, 2, 2, 2, 3, 4].filter(function (x) { return [2, 2, 4].indexOf(x) === -1; });
console.log('Наївний filter:', JSON.stringify(naive), '(усі двійки зникли - неправильно)');
