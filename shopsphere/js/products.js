const productsContainer = document.getElementById("productsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");

let allProducts = [];

/* -----------------------------
   Get all products:
   JSON products + admin products
----------------------------- */
async function getAllProducts() {
  const response = await fetch("data/products.json");
  const jsonProducts = await response.json();

  const adminProducts = JSON.parse(localStorage.getItem("adminProducts")) || [];

  return [...jsonProducts, ...adminProducts];
}

/* -----------------------------
   Fetch products
----------------------------- */
async function loadProducts() {
  try {
    const products = await getAllProducts();
    allProducts = products;

    // Check URL for category filter
    applyCategoryFromURL();

    displayProducts(allProducts);
  } catch (error) {
    console.error("Error loading products:", error);
    productsContainer.innerHTML = `
      <p class="empty-message">Failed to load products.</p>
    `;
  }
}

/* -----------------------------
   Render product cards
----------------------------- */
function displayProducts(products) {
  productsContainer.innerHTML = "";

  if (products.length === 0) {
    productsContainer.innerHTML = `
      <p class="empty-message">No products found.</p>
    `;
    return;
  }

  products.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");

    productCard.innerHTML = `
      <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/600x400?text=No+Image'">

      <div class="product-card-content">
        <h3>${product.name}</h3>
        <p class="product-category">${product.category}</p>
        <p class="product-price">₹${product.price}</p>

        <div class="product-card-actions">
          <a href="product.html?id=${product.id}" class="btn">View Details</a>
          <button class="btn add-to-cart-btn" data-id="${product.id}">
            Add to Cart
          </button>
        </div>
      </div>
    `;

    productsContainer.appendChild(productCard);
  });

  attachCartEvents();
}

/* -----------------------------
   Apply category from URL
   Example: products.html?category=Electronics
----------------------------- */
function applyCategoryFromURL() {
  const params = new URLSearchParams(window.location.search);
  const categoryFromURL = params.get("category");

  if (categoryFromURL && categoryFilter) {
    categoryFilter.value = categoryFromURL;
    filterAndSortProducts();
  }
}

/* -----------------------------
   Search + Filter + Sort
----------------------------- */
function filterAndSortProducts() {
  let filteredProducts = [...allProducts];

  const searchValue = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const selectedSort = sortPrice.value;

  if (searchValue) {
    filteredProducts = filteredProducts.filter((product) =>
      product.name.toLowerCase().includes(searchValue)
    );
  }

  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === selectedCategory
    );
  }

  if (selectedSort === "lowToHigh") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (selectedSort === "highToLow") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  displayProducts(filteredProducts);
}

/* -----------------------------
   Add to cart
----------------------------- */
function attachCartEvents() {
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.id);
      const selectedProduct = allProducts.find(
        (product) => product.id === productId
      );

      if (!selectedProduct) return;

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existingProduct = cart.find((item) => item.id === productId);

      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        cart.push({
          ...selectedProduct,
          quantity: 1
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${selectedProduct.name} added to cart`);
    });
  });
}

/* -----------------------------
   Event listeners
----------------------------- */
if (searchInput) searchInput.addEventListener("input", filterAndSortProducts);
if (categoryFilter) categoryFilter.addEventListener("change", filterAndSortProducts);
if (sortPrice) sortPrice.addEventListener("change", filterAndSortProducts);

/* -----------------------------
   Init
----------------------------- */
loadProducts();