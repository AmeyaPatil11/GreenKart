// Cart functionality
const cartIcon = document.getElementById('cart-icon');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');

cartIcon.addEventListener('click', () => {
  cartModal.classList.add('active');
  overlay.classList.add('active');
});

closeCart.addEventListener('click', () => {
  cartModal.classList.remove('active');
  overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
  cartModal.classList.remove('active');
  overlay.classList.remove('active');
});

// Add to cart buttons
const addToCartButtons = document.querySelectorAll('.add-to-cart');
addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    const productCard = button.closest('.product-card');
    const productTitle = productCard.querySelector('.product-title').textContent;
    const productPrice = productCard.querySelector('.price').textContent;
    
    alert(`${productTitle} added to cart!`);
    
    const cartCount = document.querySelector('.cart-count');
    cartCount.textContent = parseInt(cartCount.textContent) + 1;
  });
});

// Quantity buttons in cart
const quantityBtns = document.querySelectorAll('.quantity-btn');
quantityBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const quantityElement = btn.parentElement.querySelector('.quantity');
    let quantity = parseInt(quantityElement.textContent);
    
    if (btn.querySelector('.fa-plus')) {
      quantity++;
    } else if (btn.querySelector('.fa-minus') && quantity > 1) {
      quantity--;
    }
    
    quantityElement.textContent = quantity;
    updateCartTotal();
  });
});

// Remove item from cart
const removeButtons = document.querySelectorAll('.remove-item');
removeButtons.forEach(button => {
  button.addEventListener('click', () => {
    const cartItem = button.closest('.cart-item');
    cartItem.remove();
    updateCartTotal();
    
    const cartCount = document.querySelector('.cart-count');
    cartCount.textContent = parseInt(cartCount.textContent) - 1;
  });
});

// Function to update total
function updateCartTotal() {
  let total = 0;
  document.querySelectorAll('.cart-item').forEach(item => {
    const priceText = item.querySelector('.cart-item-price').textContent.replace('$', '');
    const price = parseFloat(priceText);
    const quantity = parseInt(item.querySelector('.quantity').textContent);
    total += price * quantity;
  });
  document.querySelector('.cart-total').textContent = `Total: $${total.toFixed(2)}`;
}
