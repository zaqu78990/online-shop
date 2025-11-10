function viewProduct(name, price) {
  const productDetails = `
    <div class="product-details">
      <h2>${name}</h2>
      <p>Цена: ${price}</p>
      <button onclick="addToCart('${name}', '${price}')">Добавить в корзину</button>
    </div>
  `;
  document.body.innerHTML += productDetails;
}

let cart = [];

function openModal(title, price, image) {
  const modal = document.getElementById('modal');
  document.getElementById('modal-title').innerText = title;
  document.getElementById('modal-price').innerText = `Цена: ${price}`;
  document.getElementById('modal-image').src = image;
  modal.dataset.title = title;
  modal.dataset.price = price;
  modal.dataset.image = image;
  modal.style.display = 'flex';
}

function closeModal() {
  const modal = document.getElementById('modal');
  modal.style.display = 'none';
}

function addToCart() {
  const modal = document.getElementById('modal');
  const title = modal.dataset.title;
  const price = modal.dataset.price;
  const image = modal.dataset.image;

  const product = { title, price, image };

  cart.push(product);

  localStorage.setItem('cart', JSON.stringify(cart));

  alert(`${title} добавлен в корзину!`);
  closeModal();
}

document.addEventListener('DOMContentLoaded', () => {
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
});

document.addEventListener('DOMContentLoaded', function () {
  if (document.getElementById('cart-list')) {
    loadCart();
  }
});
