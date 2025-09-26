// ================= CART FUNCTIONALITY =================

// Load existing cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Update cart icon
function updateCartIcon() {
  const cartIcon = document.getElementById("cart-icon");
  if (!cartIcon) return;

  let badge = cartIcon.querySelector(".cart-count");
  if (!badge) {
    badge = document.createElement("span");
    badge.classList.add("cart-count");
    badge.style.background = "red";
    badge.style.color = "white";
    badge.style.borderRadius = "50%";
    badge.style.padding = "2px 6px";
    badge.style.fontSize = "12px";
    badge.style.marginLeft = "5px";
    cartIcon.appendChild(badge);
  }
  badge.textContent = cart.length;
}

// Add item to cart
function addToCart(name, price, image) {
  cart.push({ name, price, image });
  saveCart();
  updateCartIcon();
  renderCart();
  alert(`${name} added to cart!`);
}

// Render cart in modal
function renderCart() {
  const cartItemsContainer = document.querySelector(".cart-items");
  const cartCountText = document.getElementById("cart-count-text");
  const cartTotal = document.getElementById("cart-total");

  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");
    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}" width="50" height="50">
      <div>
        <h4>${item.name}</h4>
        <p>${item.price}</p>
      </div>
      <button class="remove-btn" data-index="${index}">&times;</button>
    `;
    cartItemsContainer.appendChild(itemDiv);

    const priceNum = parseFloat(item.price.replace(/[^0-9.]/g, ""));
    total += priceNum;
  });

  if (cartCountText) cartCountText.textContent = cart.length;
  if (cartTotal) cartTotal.textContent = total.toFixed(2);

  // Remove buttons
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = e.target.dataset.index;
      cart.splice(index, 1);
      saveCart();
      updateCartIcon();
      renderCart();
    });
  });
}

// ================= EVENT HANDLERS =================
document.addEventListener("DOMContentLoaded", () => {
  // Attach click to Add to Cart
  document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");
      const name = card.querySelector("h3").innerText;
      const price = card.querySelector(".price").innerText;
      const bg = card.style.backgroundImage;
      const image = bg.slice(5, -2); // extract url("...")

      addToCart(name, price, image);
    });
      // Checkout button -> Show order popup instantly
  const checkoutBtn = document.getElementById("checkout-btn");
  const orderPopup = document.getElementById("order-popup");
  const closeOrderPopup = document.getElementById("close-order-popup");

  if (checkoutBtn && orderPopup) {
    checkoutBtn.addEventListener("click", () => {
      orderPopup.style.display = "flex";   // show popup instantly
    });
  }

  if (closeOrderPopup) {
    closeOrderPopup.addEventListener("click", () => {
      orderPopup.style.display = "none";   // hide popup
      // Reset cart
      cart = [];
      saveCart();
      updateCartIcon();
      renderCart();
    });
  }

  });

  // Modal toggle
  const cartIcon = document.getElementById("cart-icon");
  const overlay = document.getElementById("overlay");
  const cartModal = document.getElementById("cart-modal");
  const closeCart = document.getElementById("close-cart");

  if (cartIcon && overlay && cartModal && closeCart) {
    cartIcon.addEventListener("click", () => {
      overlay.style.display = "block";
      cartModal.style.display = "block";
      renderCart();
    });
    closeCart.addEventListener("click", () => {
      overlay.style.display = "none";
      cartModal.style.display = "none";
    });
    overlay.addEventListener("click", () => {
      overlay.style.display = "none";
      cartModal.style.display = "none";
    });
  }

  updateCartIcon();
  renderCart();
  // ================= ORDER POPUP =================
const checkoutBtn = document.getElementById("checkout-btn");
const orderPopup = document.getElementById("order-popup");
const closeOrderPopup = document.getElementById("close-order-popup");

if (checkoutBtn && orderPopup) {
  checkoutBtn.addEventListener("click", () => {
    console.log("Proceed to Checkout clicked"); // debug log
    orderPopup.style.display = "flex";  // show popup instantly
  });
}

if (closeOrderPopup) {
  closeOrderPopup.addEventListener("click", () => {
    orderPopup.style.display = "none";  // hide popup

    // Reset cart
    cart = [];
    saveCart();
    updateCartIcon();
    renderCart();
  });
}

});
