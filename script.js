let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  document.getElementById("cart-count").textContent = cart.length;
}

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${name} added to cart!`);
  updateCartCount();
}

function loadCart() {
  const cartItems = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");
  if (!cartItems) return;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    totalDisplay.textContent = "";
  } else {
    let total = 0;
    cartItems.innerHTML = cart.map((item, i) => {
      total += item.price;
      return `<p>${i+1}. ${item.name} — ${item.price} FCFA</p>`;
    }).join("");
    totalDisplay.textContent = `Total: ${total} FCFA`;
  }
}

function clearCart() {
  cart = [];
  localStorage.removeItem("cart");
  loadCart();
  updateCartCount();
}

window.onload = () => {
  updateCartCount();
  loadCart();
};
