const adminForm = document.getElementById("adminForm");
const adminProductsList = document.getElementById("adminProductsList");

/* -----------------------------
   Load admin-added products
----------------------------- */
function loadAdminProducts() {
  const adminProducts = JSON.parse(localStorage.getItem("adminProducts")) || [];
  renderAdminProducts(adminProducts);
}

/* -----------------------------
   Render admin products
----------------------------- */
function renderAdminProducts(products) {
  adminProductsList.innerHTML = "";

  if (products.length === 0) {
    adminProductsList.innerHTML = `
      <p class="empty-message">No admin-added products yet.</p>
    `;
    return;
  }

  products.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.classList.add("admin-product-card");

    productCard.innerHTML = `
      <h3>${product.name}</h3>
      <p><strong>Price:</strong> ₹${product.price}</p>
      <p><strong>Category:</strong> ${product.category}</p>
      <p><strong>Image Path:</strong> ${product.image}</p>
      <p><strong>Description:</strong> ${product.description}</p>
    `;

    adminProductsList.appendChild(productCard);
  });
}

/* -----------------------------
   Add product from form
----------------------------- */
adminForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("productName").value.trim();
  const price = Number(document.getElementById("productPrice").value);
  const category = document.getElementById("productCategory").value.trim();
  const image = document.getElementById("productImage").value.trim();
  const description = document.getElementById("productDescription").value.trim();

  const adminProducts = JSON.parse(localStorage.getItem("adminProducts")) || [];

  const newProduct = {
    id: Date.now(),
    name,
    price,
    category,
    image,
    description
  };

  adminProducts.push(newProduct);
  localStorage.setItem("adminProducts", JSON.stringify(adminProducts));

  renderAdminProducts(adminProducts);
  adminForm.reset();

  alert("Product added to admin demo list");
});

/* -----------------------------
   Init
----------------------------- */
loadAdminProducts();