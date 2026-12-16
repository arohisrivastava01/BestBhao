import { getLowestOffer, getSavings, formatPrice } from "./pricing.js";
import { isFavorite } from "./favorites.js";

export function productCard(product) {
  const [store, price] = getLowestOffer(product);
  const savings = getSavings(product);
  return `
    <article class="product-card">
      <button class="product-visual ${product.tone}" type="button" data-compare="${product.id}" aria-label="Compare ${product.name}">
        <span class="product-category">${product.category}</span><span class="product-emoji" aria-hidden="true">${product.icon}</span>
        <span class="deal-label">SAVE ${formatPrice(savings)}</span>
      </button>
      <div class="product-info">
        <div class="card-meta"><div class="rating"><span aria-hidden="true">★</span> ${product.rating} <span class="review-count">(${product.reviews.toLocaleString("en-IN")})</span></div><button class="favorite-button ${isFavorite(product.id) ? "is-favorite" : ""}" type="button" data-favorite="${product.id}" aria-label="${isFavorite(product.id) ? "Remove from" : "Add to"} saved finds" aria-pressed="${isFavorite(product.id)}">♥</button></div>
        <h3>${product.name}</h3><p class="product-detail">${product.detail}</p>
        <div class="best-offer"><div><span class="best-label">BEST PRICE ON ${store.toUpperCase()}</span><strong>${formatPrice(price)}</strong></div><del>${formatPrice(product.mrp)}</del></div>
        <button class="compare-button" type="button" data-compare="${product.id}">Compare ${product.offers.length} stores <span aria-hidden="true">→</span></button>
      </div>
    </article>
  `;
}
