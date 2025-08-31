document.addEventListener("DOMContentLoaded", () => {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const clearCartBtn = document.getElementById("clear-cart");
  const checkoutBtn = document.getElementById("checkout");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function renderCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>السلة فارغة 🛒</p>";
    } else {
      cart.forEach((item, index) => {
        total += item.price;

        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-details">
            <h4>${item.name}</h4>
            <p>${item.price} جنيه</p>
          </div>
          <button class="remove-btn" data-index="${index}">حذف</button>
        `;

        cartItemsContainer.appendChild(cartItem);
      });
    }

    cartTotal.textContent = total;

    // حذف منتج واحد
    document.querySelectorAll(".remove-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const index = e.target.dataset.index;
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });
    });
  }

  // مسح السلة
  clearCartBtn.addEventListener("click", () => {
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  });

  // إتمام الشراء (دلوقتي Placeholder)
  checkoutBtn.addEventListener("click", () => {
    alert("🚀 شكراً لتسوقك! ميزة الدفع هتتضاف قريباً.");
  });

  renderCart();
});






// STart Products
document.addEventListener("DOMContentLoaded", () => {
  const searchBox = document.getElementById("searchBox");
  const products = document.querySelectorAll(".product");

  searchBox.addEventListener("keyup", () => {
    const searchValue = searchBox.value.toLowerCase();

    products.forEach(product => {
      const productName = product.querySelector("h3").textContent.toLowerCase();
      if (productName.includes(searchValue)) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  });
});

// End Products
