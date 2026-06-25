const cartContainer = document.getElementById("cartContainer");
const cartTotal = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCartBtn");

/* -----------------------------
   Load cart from localStorage
----------------------------- */
function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  renderCart(cart);
}

/* -----------------------------
   Render cart items
----------------------------- */
function renderCart(cart) {
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <p class="empty-message">Your cart is empty.</p>
    `;
    cartTotal.textContent = "Total: ₹0";
    return;
  }

  let total = 0;

  cart.forEach((item) => {
    const itemSubtotal = item.price * item.quantity;
    total += itemSubtotal;

    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");

    cartItem.innerHTML = `
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>

      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p>Category: ${item.category}</p>
        <p>Price: ₹${item.price}</p>
        <p>Quantity: ${item.quantity}</p>
        <p><strong>Subtotal:</strong> ₹${itemSubtotal}</p>
      </div>

      <div class="cart-item-actions">
        <button class="btn remove-item-btn" data-id="${item.id}">
          Remove
        </button>
      </div>
    `;

    cartContainer.appendChild(cartItem);
  });

  cartTotal.textContent = `Total: ₹${total}`;
  attachRemoveEvents();
}

/* -----------------------------
   Remove one item from cart
----------------------------- */
function attachRemoveEvents() {
  const removeButtons = document.querySelectorAll(".remove-item-btn");

  removeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.id);

      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart = cart.filter((item) => item.id !== productId);

      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart(cart);
    });
  });
}

/* -----------------------------
   Clear entire cart
----------------------------- */
clearCartBtn.addEventListener("click", () => {
  localStorage.removeItem("cart");
  renderCart([]);
});

/* -----------------------------
   Init
----------------------------- */
loadCart();