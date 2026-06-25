/* =========================================
   ShopSphere Homepage Logic
   - Loads products from JSON
   - Shows featured products on homepage
========================================= */

async function loadHomepageProducts() {
  const featuredGrid = document.querySelector(".featured-grid");

  // If this page doesn't have featured section, stop
  if (!featuredGrid) return;

  try {
    const response = await fetch("data/products.json");
    const products = await response.json();

    // Take first 4 products as featured
    const featuredProducts = products.slice(0, 4);

    featuredGrid.innerHTML = "";

    featuredProducts.forEach((product) => {
      const card = document.createElement("div");
      card.classList.add("featured-card");

      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" style="height: 200px; object-fit: cover; border-radius: 10px; margin-bottom: 14px;">
        <h3>${product.name}</h3>
        <p class="product-category">${product.category}</p>
        <p class="product-price">₹${product.price}</p>
        <a href="product.html?id=${product.id}" class="btn">View Details</a>
      `;

      featuredGrid.appendChild(card);
    });
  } catch (error) {
    console.error("Error loading homepage featured products:", error);
  }
}

loadHomepageProducts();
document.addEventListener("DOMContentLoaded", () => {
  const drawPath = document.querySelector(".draw-path");
  const cards = document.querySelectorAll(".floating-card");

  if (drawPath) {
    const pathLength = drawPath.getTotalLength();
    drawPath.style.strokeDasharray = pathLength;
    drawPath.style.strokeDashoffset = pathLength;
  }

  // Optional: restart animations cleanly if page becomes visible again
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      cards.forEach((card) => {
        card.style.animation = "none";
        void card.offsetWidth;
        card.style.animation = "";
      });

      if (drawPath) {
        drawPath.style.animation = "none";
        void drawPath.offsetWidth;
        drawPath.style.animation = "";
      }
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const shoppingLinePath = document.getElementById("shoppingLinePath");

  if (shoppingLinePath) {
    const length = shoppingLinePath.getTotalLength();
    shoppingLinePath.style.strokeDasharray = length;
    shoppingLinePath.style.strokeDashoffset = length;
  }

  // If tab becomes visible again, restart premium hero animations cleanly
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      const animatedCards = document.querySelectorAll(".hero-product-card");
      const linePath = document.getElementById("shoppingLinePath");

      animatedCards.forEach((card) => {
        card.style.animation = "none";
        void card.offsetWidth;
        card.style.animation = "";
      });

      if (linePath) {
        linePath.style.animation = "none";
        void linePath.offsetWidth;
        linePath.style.animation = "";
      }
    }
  });
});