// home button warning
const homeButton = document.getElementById("home-button");
homeButton.addEventListener("click", (e) => {
  const confirmLeave = confirm(
    "Are you sure you want to leave the order page? Your cart will be cleared."
  );
  if (!confirmLeave) {
    e.preventDefault();
  }
});

// menu filtering functionality
const calorieDropdown = document.getElementById("calorieFilter");
const proteinDropdown = document.getElementById("proteinFilter");
const resetButton = document.getElementById("resetFilters");
const menuItems = document.querySelectorAll(".menu-item");

function filterMenu() {
  const calorieValue = calorieDropdown.value;
  const proteinValue = proteinDropdown.value;

  menuItems.forEach((item) => {
    const calorieCategory = item.getAttribute("calories-filter");
    const proteinCategory = item.getAttribute("protein-filter");

    const matchesCalorie =
      calorieValue === "all" || calorieCategory === calorieValue;
    const matchesProtein =
      proteinValue === "all" || proteinCategory === proteinValue;

    // ✅ Show item only if it matches BOTH filters
    if (matchesCalorie && matchesProtein) {
      item.classList.remove("hide");
    } else {
      item.classList.add("hide");
    }
  });
}

// Run filter whenever either dropdown changes
calorieDropdown.addEventListener("change", filterMenu);
proteinDropdown.addEventListener("change", filterMenu);

// Reset all filters
resetButton.addEventListener("click", () => {
  calorieDropdown.value = "all";
  proteinDropdown.value = "all";
  filterMenu(); // Show everything again
});

// cart functionality
const cartButton = document.getElementById("cart-button");
const cartPopup = document.getElementById("cart");
const closeCart = document.getElementById("close-cart");
const popup = document.getElementById("popup");

// Show cart popup

cartButton.addEventListener("click", () => {
  cartPopup.classList.remove("hidden");
  cartPopup.classList.add("flex");
});

closeCart.addEventListener("click", () => {
  cartPopup.classList.add("hidden");
  cartPopup.classList.remove("flex");
});

cartPopup.addEventListener("click", (e) => {
  if (e.target === cartPopup) {
    cartPopup.classList.add("hidden");
    cartPopup.classList.remove("flex");
  }
});
// Cart array to hold items
const cart = [];

// Selectors
const cartList = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Listen for Add to Cart clicks
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-btn")) {
    e.preventDefault();

    const name = e.target.dataset.name;
    const price = parseFloat(e.target.dataset.price);

    // Add item to cart
    cart.push({ name, price });

    // Update display
    updateCart();
    // Show popup
    popup.classList.add("show");

    // Hide after 2 seconds
    setTimeout(() => {
      popup.classList.remove("show");
    }, 2000);
  }
});

function updateCart() {
  // Clear current list
  cartList.innerHTML = "";

  // Re-render all items
  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
    cartList.appendChild(li);
  });

  // Update total
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = total.toFixed(2);
}

// checkout
const checkoutButton = document.getElementById("checkout-button");
checkoutButton.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  let orderSummary = "Order Summary:\n";
  cart.forEach((item, index) => {
    orderSummary += `${index + 1}. ${item.name} - $${item.price.toFixed(2)}\n`;
  });
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  orderSummary += `Total: $${total.toFixed(
    2
  )}\n\nPlease pay the balance at the cashier when you get here! \nThank you for your order!`;

  alert(orderSummary);
  // Clear cart after checkout
  cart.length = 0;
  updateCart();
});
