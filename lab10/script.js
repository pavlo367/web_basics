// ===== 1. Меню на телефоні =====
var menuBtn = document.getElementById('menuBtn');
var nav = document.getElementById('nav');

// відкриваємо або закриваємо меню кнопкою
menuBtn.addEventListener('click', function () {
  nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', nav.classList.contains('open'));
});

// після вибору пункту меню закриваємо його
nav.addEventListener('click', function () {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
});

// ===== 2. Фільтр продукції =====
var filters = document.querySelectorAll('.filter');
var cards = document.querySelectorAll('.card');

for (var i = 0; i < filters.length; i++) {
  filters[i].addEventListener('click', showCategory);
}

function showCategory() {
  // this - кнопка, на яку натиснули
  var category = this.dataset.filter;

  for (var i = 0; i < filters.length; i++) {
    filters[i].classList.remove('active');
  }
  this.classList.add('active');

  for (var j = 0; j < cards.length; j++) {
    if (category === 'all' || cards[j].dataset.category === category) {
      cards[j].classList.remove('hidden');
    } else {
      cards[j].classList.add('hidden');
    }
  }
}

// ===== 3. Кнопка "Замовити" у картці =====
var orderButtons = document.querySelectorAll('.order-btn');
var productSelect = document.getElementById('product');

for (var k = 0; k < orderButtons.length; k++) {
  orderButtons[k].addEventListener('click', chooseProduct);
}

function chooseProduct() {
  productSelect.value = this.dataset.product;              // вибираємо десерт у формі
  document.getElementById('contacts').scrollIntoView();    // прокручуємо до форми
}

// ===== 4. Збільшення зображень у галереї =====
var galleryItems = document.querySelectorAll('.gallery__item');
var modal = document.getElementById('modal');
var modalImg = document.getElementById('modalImg');

for (var n = 0; n < galleryItems.length; n++) {
  galleryItems[n].addEventListener('click', openImage);
}

function openImage() {
  var img = this.querySelector('img');
  modalImg.src = img.src;
  modalImg.alt = img.alt;
  modal.classList.add('open');
}

// закриваємо вікно кліком у будь-якому місці або клавішею Escape
modal.addEventListener('click', function () {
  modal.classList.remove('open');
});
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    modal.classList.remove('open');
  }
});

// ===== 5. Перевірка форми замовлення =====
var form = document.getElementById('orderForm');
var message = document.getElementById('message');

form.addEventListener('submit', function (event) {
  event.preventDefault(); // сторінка не перезавантажується

  var name = document.getElementById('name').value.trim();
  var phone = document.getElementById('phone').value.replace(/\D/g, ''); // лишаємо тільки цифри
  var product = productSelect.value;

  if (name === '') {
    showMessage('Введіть ваше ім\'я', 'error');
  } else if (phone.length < 10 || phone.length > 12) {
    showMessage('Введіть правильний номер телефону', 'error');
  } else if (product === '') {
    showMessage('Оберіть десерт', 'error');
  } else {
    showMessage('Дякуємо, ' + name + '! Ваше замовлення: ' + product + '.', 'success');
    form.reset();
  }
});

function showMessage(text, type) {
  message.textContent = text;
  message.className = 'message ' + type;
}
