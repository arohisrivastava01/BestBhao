import { getLowestOffer, formatPrice, storeSearchUrl } from "./pricing.js";

export function comparisonContent(product) {
  const [bestStore, bestPrice] = getLowestOffer(product);
  const offers = [...product.offers].sort((a, b) => a[1] - b[1]);
  return `
    <div class="dialog-top">
      <div><p class="eyebrow">PRICE CHECK</p><h2 id="dialog-title">${product.name}</h2><p class="dialog-subtitle">${product.detail}</p></div>
      <button class="dialog-close" type="button" aria-label="Close comparison">×</button>
    </div>
    <div class="winner-banner"><span class="winner-icon" aria-hidden="true">✓</span><div><span>LOWEST PRICE · ${bestStore.toUpperCase()}</span><strong>${formatPrice(bestPrice)}</strong></div><b>Save ${formatPrice(product.mrp - bestPrice)}</b></div>
    <div class="offer-heading"><strong>Compare stores</strong><span>${offers.length} offers · sorted by price</span></div>
    <div class="offer-list">
      ${offers.map(([store, price], index) => `
        <div class="offer-row ${index === 0 ? "offer-winner" : ""}">
          <div class="store-name"><span class="store-monogram ${store.toLowerCase()}">${store[0]}</span><div><strong>${store}</strong><small>${index === 0 ? "Best price" : "Retailer listing"}</small></div></div>
          <strong class="offer-price">${formatPrice(price)}</strong>
          <a class="store-link" href="${storeSearchUrl(store, product)}" target="_blank" rel="noopener noreferrer">Visit store ↗</a>
        </div>
      `).join("")}
    </div>
    <p class="price-disclaimer">Prices are sample listings for comparison and may change. Check the retailer for the latest price and availability.</p>
  `;
}
