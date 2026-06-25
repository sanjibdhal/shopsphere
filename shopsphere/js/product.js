const productDetailsContainer = document.getElementById("productDetails");

/* -----------------------------
   Load one product from URL id
----------------------------- */
async function loadProductDetails() {
  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get("id"));

  try {
    const response = await fetch("data/products.json");
    const products = await response.json();

    const selectedProduct = products.find(
      (product) => product.id === productId
    );

    if (!selectedProduct) {
      productDetailsContainer.innerHTML = `
        <p class="empty-message">Product not found.</p>
      `;
      return;
    }

    displayProductDetails(selectedProduct);
  } catch (error) {
    console.error("Error loading product details:", error);
    productDetailsContainer.innerHTML = `
      <p class="empty-message">Failed to load product details.</p>
    `;
  }
}

/* -----------------------------
   Render selected product
----------------------------- */
function displayProductDetails(product) {
  productDetailsContainer.innerHTML = `
    <div class="product-details-image">
      <img src="${product.image}" alt="${product.name}">
    </div>

    <div class="product-details-info">
      <h1>${product.name}</h1>
      <p class="product-category">${product.category}</p>
      <p class="product-price">₹${product.price}</p>
      <p class="product-description">${product.description}</p>

      <button class="btn" id="addToCartBtn">Add to Cart</button>
    </div>
  `;

  const addToCartBtn = document.getElementById("addToCartBtn");

  addToCartBtn.addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart`);
  });
}

/* -----------------------------
   Init
----------------------------- */
loadProductDetails();