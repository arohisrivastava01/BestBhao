import { products } from "./products.js";
import { productCard } from "./product-card.js";
import { getLowestOffer, getSavings } from "./pricing.js";
import { isFavorite } from "./favorites.js";

export const filters = { query: "", category: "All", store: "all", sort: "popular", savedOnly: false };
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
    const matchesCategory = filters.category === "All" || product.category === filters.category;
    const matchesStore = filters.store === "all" || product.offers.some(([store]) => store === filters.store);
    return matchesText && matchesCategory && matchesStore && (!filters.savedOnly || isFavorite(product.id));
  });
  if (filters.sort === "price-low") matches.sort((a, b) => getLowestOffer(a)[1] - getLowestOffer(b)[1]);
  if (filters.sort === "savings") matches.sort((a, b) => getSavings(b) - getSavings(a));

  document.querySelector("#result-count").textContent = `${matches.length} ${matches.length === 1 ? "find" : "finds"}`;
  const savedFilter = document.querySelector("#saved-filter");
  savedFilter.classList.toggle("active", filters.savedOnly);
  savedFilter.setAttribute("aria-pressed", String(filters.savedOnly));
  document.querySelector("#results-title").textContent = filters.query ? `Results for “${filters.query}”` : "Popular right now";
  document.querySelector("#product-grid").innerHTML = matches.length
    ? matches.map(productCard).join("")
    : `<div class="empty-state"><span aria-hidden="true">⌕</span><h3>No matches just yet</h3><p>Try a different search or browse all categories.</p><button class="clear-filters" type="button">Show all finds</button></div>`;
}
