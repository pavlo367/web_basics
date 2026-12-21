// ===== Лекція 7. Об'єкти. ДЗ =====

// Завдання 1: літеральна нотація - об'єкт car з властивістю speedometer = 0
console.log('--- Завдання 1 ---');
var car = {
  speedometer: 0
};
console.log('car =', car);

// Завдання 2: методами Object додаємо setSpeedometer, getSpeedometer, clearSpeedometr
console.log('--- Завдання 2 ---');
Object.defineProperties(car, {
  setSpeedometer: {
    value: function (speed) {                     // "сеттер": оновлює speedometer
      if (typeof speed !== 'number' || speed < 0) {
        throw new Error('Швидкість має бути невід\'ємним числом');
      }
      this.speedometer = speed;
    }
  },
  getSpeedometer: {
    value: function () {                          // "геттер": повертає speedometer
      return this.speedometer;
    }
  },
  clearSpeedometr: {
    value: function () {                          // очищує speedometer
      this.speedometer = 0;
    }
  }
});
car.setSpeedometer(120);
console.log('після setSpeedometer(120):', car.getSpeedometer());
car.clearSpeedometr();
console.log('після clearSpeedometr():', car.getSpeedometer());
try {
  car.setSpeedometer(-5);
} catch (e) {
  console.log('setSpeedometer(-5) -> помилка:', e.message);
}
// методи додані з enumerable: false (значення за замовчуванням), тому їх не видно при переборі
console.log('Object.keys(car):', Object.keys(car));
console.log('дескриптор setSpeedometer:', Object.getOwnPropertyDescriptor(car, 'setSpeedometer'));

// Справжні get / set через Object.defineProperty: властивість speed
Object.defineProperty(car, 'speed', {
  get: function () { return this.speedometer + ' км/год'; },
  set: function (v) { this.setSpeedometer(v); }
});
car.speed = 90;                                   // викликається set
console.log('car.speed = 90 ->', car.speed);      // викликається get

// Завдання 3: ланцюжковий виклик car.setSpeed(200).setSpeed(300).getSpeed().clearSpeed()
// Щоб ланцюжок працював, кожен метод повертає this - той самий об'єкт car
console.log('--- Завдання 3: ланцюжок ---');
Object.defineProperties(car, {
  setSpeed: {
    value: function (speed) {
      this.setSpeedometer(speed);
      console.log('setSpeed(' + speed + ')');
      return this;
    }
  },
  getSpeed: {
    value: function () {
      console.log('getSpeed() ->', this.speedometer);  // значення виводимо, а повертаємо this
      return this;
    }
  },
  clearSpeed: {
    value: function () {
      this.clearSpeedometr();
      console.log('clearSpeed()');
      return this;
    }
  }
});
var result = car.setSpeed(200).setSpeed(300).getSpeed().clearSpeed();
console.log('результат ланцюжка === car:', result === car, '| speedometer =', car.speedometer);
