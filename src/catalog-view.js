import { products } from "./products.js";
import { productCard } from "./product-card.js";

export const filters = { query: "", category: "All", sort: "popular" };
const categories = ["All", "Skincare", "Makeup", "Fashion", "Tech"];

export function renderCatalog() {
  const categoryList = document.querySelector("#category-list");
  categoryList.innerHTML = categories.map(category => `
    <button class="category-chip ${filters.category === category ? "active" : ""}" type="button" data-category="${category}" aria-pressed="${filters.category === category}">
      ${category === "Skincare" ? "✦ " : ""}${category}
    </button>
  `).join("");

  const query = filters.query.trim().toLocaleLowerCase();
  let matches = products.filter(product => {
    const matchesText = !query || `${product.name} ${product.detail} ${product.category}`.toLocaleLowerCase().includes(query);
    return matchesText && (filters.category === "All" || product.category === filters.category);
  });
  if (filters.sort === "price-low") matches.sort((a, b) => a.offers.reduce((m, o) => Math.min(m, o[1]), Infinity) - b.offers.reduce((m, o) => Math.min(m, o[1]), Infinity));
  if (filters.sort === "savings") matches.sort((a, b) => (b.mrp - Math.min(...b.offers.map(offer => offer[1]))) - (a.mrp - Math.min(...a.offers.map(offer => offer[1]))));

  document.querySelector("#result-count").textContent = `${matches.length} ${matches.length === 1 ? "find" : "finds"}`;
  document.querySelector("#results-title").textContent = filters.query ? `Results for “${filters.query}”` : "Popular right now";
  document.querySelector("#product-grid").innerHTML = matches.length
    ? matches.map(productCard).join("")
    : `<div class="empty-state"><span aria-hidden="true">⌕</span><h3>No matches just yet</h3><p>Try a different search or browse all categories.</p><button class="clear-filters" type="button">Show all finds</button></div>`;
}
