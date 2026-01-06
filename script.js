// ===== متغیرها =====
var cart = [];
var total = 0;

// ===== بارگذاری سبد خرید از LocalStorage =====
function loadCart() {
  var saved = localStorage.getItem('cart');
  if (saved) {
    cart = JSON.parse(saved);
    total = cart.reduce(function(acc, item) {
      return acc + item.price;
    }, 0);
  }
}

// ===== ذخیره سبد در LocalStorage =====
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// ===== افزودن محصول =====
function addToCart(name, price) {
  cart.push({name: name, price: price});
  total += price;
  saveCart();
  renderCart();
}

// ===== حذف محصول =====
function removeFromCart(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

// ===== پاک کردن کل سبد =====
function clearCart() {
  cart = [];
  total = 0;
  saveCart();
  renderCart();
}

// ===== رندر سبد خرید =====
function renderCart() {
  var cartList = document.getElementById('cart');
  cartList.innerHTML = '';

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var li = document.createElement('li');
    li.textContent = item.name + ' - ' + item.price + ' € ';

    var removeBtn = document.createElement('button');
    removeBtn.textContent = '✖️';
    removeBtn.style.marginLeft = '10px';

    // closure امن
    (function(index){
      removeBtn.addEventListener('click', function(){
        removeFromCart(index);
      });
    })(i);

    li.appendChild(removeBtn);
    cartList.appendChild(li);
  }

  document.getElementById('total').textContent = total;
}

// ===== ثبت EventListener دکمه‌ها =====
function setupEventListeners() {
  var addButtons = document.getElementsByClassName('add-to-cart');
  for (var i = 0; i < addButtons.length; i++) {
    addButtons[i].addEventListener('click', function(e){
      var productDiv = e.target.closest('.product');
      var name = productDiv.getAttribute('data-name');
      var price = parseFloat(productDiv.getAttribute('data-price'));
      addToCart(name, price);
    });
  }

  document.getElementById('clear-cart').addEventListener('click', clearCart);
}

// ===== بارگذاری صفحه =====
window.onload = function() {
  loadCart();
  renderCart();
  setupEventListeners();
};