// ===== Завдання 2. ООП в JavaScript: класи та прототипне наслідування =====

// ---------- Функції-конструктори (до ES6) ----------

// 1) Shape - базова "фігура"
function Shape(name) {
  this.name = name;
}
// методи кладемо в прототип, щоб усі об'єкти мали одну спільну копію
Shape.prototype.area = function () { return 0; };
Shape.prototype.describe = function () {
  return this.name + ', площа = ' + this.area().toFixed(2);
};

// 2) Rectangle -> Shape
function Rectangle(width, height) {
  Shape.call(this, 'Прямокутник');                       // викликаємо "батьківський" конструктор
  this.width = width;
  this.height = height;
}
Rectangle.prototype = Object.create(Shape.prototype);    // зв'язуємо прототипи
Rectangle.prototype.constructor = Rectangle;             // відновлюємо constructor
Rectangle.prototype.area = function () { return this.width * this.height; };

// 3) Square -> Rectangle -> Shape
function Square(side) {
  Rectangle.call(this, side, side);
  this.name = 'Квадрат';
}
Square.prototype = Object.create(Rectangle.prototype);
Square.prototype.constructor = Square;

console.log('--- Функції-конструктори ---');
var shapes = [new Shape('Фігура'), new Rectangle(3, 4), new Square(5)];
shapes.forEach(function (s) { console.log(s.describe()); });
console.log('Square успадкував area() від Rectangle:', new Square(5).area === new Rectangle(1, 1).area);

// ---------- ES6-класи (синтаксичний цукор над прототипами) ----------
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return this.name + ' видає звук';
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);              // спочатку викликаємо конструктор Animal
    this.breed = breed;
  }
  speak() {                   // перевизначення методу
    return this.name + ' гавкає';
  }
  fetch() {
    return this.name + ' приносить м\'ячик';
  }
}

class Puppy extends Dog {
  constructor(name, breed, ageMonths) {
    super(name, breed);
    this.ageMonths = ageMonths;
  }
  speak() {                   // використовуємо метод батька через super
    return super.speak() + ' тоненьким голосом';
  }
}

console.log('--- ES6-класи ---');
var animal = new Animal('Звір');
var dog = new Dog('Рекс', 'вівчарка');
var puppy = new Puppy('Бім', 'бігль', 3);
console.log(animal.speak());
console.log(dog.speak(), '|', dog.fetch());
console.log(puppy.speak(), '|', puppy.fetch());   // fetch() успадкований від Dog

// ---------- Прототипне наслідування ----------
console.log('--- Ланцюжок прототипів puppy ---');
var chain = ['puppy'];
var obj = Object.getPrototypeOf(puppy);
while (obj) {
  chain.push(obj.constructor.name + '.prototype');
  obj = Object.getPrototypeOf(obj);
}
console.log(chain.join(' -> ') + ' -> null');

console.log('puppy instanceof Puppy :', puppy instanceof Puppy);
console.log('puppy instanceof Dog   :', puppy instanceof Dog);
console.log('puppy instanceof Animal:', puppy instanceof Animal);
console.log('puppy instanceof Object:', puppy instanceof Object);
console.log('Dog.prototype.isPrototypeOf(puppy):', Dog.prototype.isPrototypeOf(puppy));
console.log('typeof Puppy:', typeof Puppy, '(клас - це функція)');
console.log("puppy.hasOwnProperty('name') :", puppy.hasOwnProperty('name'), '(власна властивість)');
console.log("puppy.hasOwnProperty('fetch'):", puppy.hasOwnProperty('fetch'), '(метод знайдено в прототипі)');

// Метод, доданий у прототип, одразу "бачать" усі нащадки
Animal.prototype.sleep = function () { return this.name + ' спить'; };
console.log('Новий метод в Animal.prototype:', puppy.sleep());

// Наслідування без класів і конструкторів - через Object.create
var base = { greet: function () { return 'Привіт, я ' + this.name; } };
var student = Object.create(base);
student.name = 'Павло';
console.log('Object.create:', student.greet(), '| прототип student === base:', Object.getPrototypeOf(student) === base);
