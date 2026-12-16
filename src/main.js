import { filters, renderCatalog } from "./catalog-view.js";
import { products } from "./products.js";
import { comparisonContent } from "./comparison.js";
import { toggleFavorite } from "./favorites.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <header class="site-header">
    <a class="brand" href="#" aria-label="BestBhao home">
      <img class="brand-mark" src="assets/brand/bestbhao-mark.png" alt="" aria-hidden="true" width="44" height="44" />
      <span class="brand-name">BestBhao</span><span class="brand-dot" aria-hidden="true">.</span>
    </a>
    <span class="header-note">India's smarter price finder</span>
  </header>
  <main>
    <section class="hero">
      <p class="eyebrow">LESS SCROLLING. MORE SAVING.</p>
      <h1>Your next great find,<br /><span>at the right price.</span></h1>
      <p class="hero-copy">Compare prices across your favourite stores and find the best deal in a blink.</p>
      <form class="search-form" role="search">
        <span aria-hidden="true">⌕</span>
        <input id="product-search" type="search" placeholder="Search skincare, sneakers, and more..." autocomplete="off" aria-label="Search products by name or category" />
        <button type="submit">Find best price <span aria-hidden="true">↗</span></button>
      </form>
      <p class="search-hint">Try <button class="hint-query" type="button">sunscreen</button>, <button class="hint-query" type="button">serum</button>, or <button class="hint-query" type="button">sneakers</button></p>
    </section>
    <section class="results-section" aria-labelledby="results-title">
      <div class="section-heading">
        <div><p class="eyebrow">HANDPICKED FOR YOU</p><h2 id="results-title">Popular right now</h2></div>
        <span class="result-count" id="result-count"></span>
      </div>
      <div class="toolbar">
        <div class="category-list" id="category-list" aria-label="Filter by category"></div>
        <div class="toolbar-actions">
          <button class="saved-filter" id="saved-filter" type="button" aria-pressed="false">♥ Saved</button>
          <label class="sort-control">Store <select id="store-select" aria-label="Filter by store"><option value="all">All stores</option><option>Amazon</option><option>Nykaa</option><option>Myntra</option><option>Flipkart</option><option>Tira</option></select></label>
          <label class="sort-control">Sort by <select id="sort-select" aria-label="Sort products"><option value="popular">Popular</option><option value="price-low">Price: low to high</option><option value="savings">Biggest savings</option></select></label>
        </div>
      </div>
      <div class="product-grid" id="product-grid" aria-live="polite"></div>
    </section>
  </main>
  <dialog class="compare-dialog" id="compare-dialog" aria-labelledby="dialog-title">
    <div id="compare-content"></div>
  </dialog>
  <footer class="site-footer">
    <span class="footer-brand"><img src="assets/brand/bestbhao-mark.png" alt="" aria-hidden="true" width="28" height="28" /><strong>BestBhao</strong></span>
    <span>Good finds. Better prices.</span>
    <span>Prices shown are illustrative and may vary by store.</span>
  </footer>
`;

renderCatalog();

document.querySelector("#category-list").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  filters.category = button.dataset.category;
  renderCatalog();
});

document.querySelector("#sort-select").addEventListener("change", event => {
  filters.sort = event.target.value;
  renderCatalog();
});

document.querySelector("#store-select").addEventListener("change", event => {
  filters.store = event.target.value;
  renderCatalog();
});

document.querySelector("#saved-filter").addEventListener("click", event => {
  filters.savedOnly = !filters.savedOnly;
  renderCatalog();
});

document.querySelector(".search-form").addEventListener("submit", event => {
  event.preventDefault();
  filters.query = document.querySelector("#product-search").value.trim();
  renderCatalog();
  document.querySelector("#results-title").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector(".search-hint").addEventListener("click", event => {
  const button = event.target.closest(".hint-query");
  if (!button) return;
  document.querySelector("#product-search").value = button.textContent;
  filters.query = button.textContent;
  renderCatalog();
});

document.querySelector("#product-grid").addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favorite);
    renderCatalog();
    return;
  }
  const compareButton = event.target.closest("[data-compare]");
  if (compareButton) {
    const product = products.find(item => item.id === compareButton.dataset.compare);
    if (!product) return;
    document.querySelector("#compare-content").innerHTML = comparisonContent(product);
    document.querySelector("#compare-dialog").showModal();
    return;
  }
  if (event.target.closest(".clear-filters")) {
    filters.query = "";
    filters.category = "All";
    filters.store = "all";
    document.querySelector("#product-search").value = "";
    document.querySelector("#store-select").value = "all";
    renderCatalog();
  }
});

document.querySelector("#compare-dialog").addEventListener("click", event => {
  if (event.target.closest(".dialog-close") || event.target === event.currentTarget) event.currentTarget.close();
});
