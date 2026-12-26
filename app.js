import { fetchProducts, fetchCategories } from "./api.js";

const productsEl = document.getElementById("products");
const categoriesEl = document.getElementById("categories");
const searchEl = document.getElementById("search");
const sortEl = document.getElementById("sort");
const errorEl = document.getElementById("error");
const cartCountEl = document.getElementById("cartCount");

let allProducts = [];
let activeCategory = "all";
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart() {
  cartCountEl.textContent = cart.length;
  localStorage.setItem("cart", JSON.stringify(cart));
}

function showSkeleton() {
  productsEl.innerHTML = Array(8).fill(`<div class="skeleton"></div>`).join("");
}

function renderProducts(list) {
  if (!list.length) {
    productsEl.innerHTML = `<p class="empty">No products found</p>`;
    return;
  }
  productsEl.innerHTML = list.map(p => `
    <article class="card">
      <img src="${p.image}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p class="category">${p.category}</p>
      <p>⭐ ${p.rating.rate} | $${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </article>
  `).join("");
}

window.addToCart = (id) => {
  cart.push(id);
  updateCart();
  alert("Added to cart");
};

function applyFilters() {
  let list = [...allProducts];
  const search = searchEl.value.toLowerCase();

  if (activeCategory !== "all")
    list = list.filter(p => p.category === activeCategory);

  if (search)
    list = list.filter(p => p.title.toLowerCase().includes(search));

  if (sortEl.value === "low") list.sort((a,b)=>a.price-b.price);
  if (sortEl.value === "high") list.sort((a,b)=>b.price-a.price);
  if (sortEl.value === "rating") list.sort((a,b)=>b.rating.rate-a.rating.rate);

  renderProducts(list);
}

function renderCategories(categories) {
  const all = ["all", ...categories];
  categoriesEl.innerHTML = all.map(c =>
    `<button class="${c===activeCategory?'active':''}" data-cat="${c}">${c}</button>`
  ).join("");

  categoriesEl.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => {
      activeCategory = btn.dataset.cat;
      renderCategories(categories);
      applyFilters();
    };
  });
}

async function init() {
  showSkeleton();
  updateCart();
  try {
    const [products, categories] = await Promise.all([
      fetchProducts(),
      fetchCategories()
    ]);
    allProducts = products;
    renderCategories(categories);
    renderProducts(allProducts);
  } catch (err) {
    errorEl.textContent = "⚠️ Something went wrong. Please check your internet and refresh.";
    errorEl.classList.remove("hidden");
    productsEl.innerHTML = "";
  }
}

searchEl.addEventListener("input", applyFilters);
sortEl.addEventListener("change", applyFilters);

init();
