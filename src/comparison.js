import { getLowestOffer, formatPrice, storeSearchUrl } from "./pricing.js";

function priceHistory(product) {
  const values = product.history;
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const spread = maximum - minimum || 1;
  const points = values.map((value, index) => {
    const x = index * 240 / (values.length - 1);
    const y = 52 - (value - minimum) / spread * 42;
    return `${x},${y}`;
  }).join(" ");
  return `
    <section class="history-section" aria-label="Illustrative six-month price history">
      <div class="history-heading"><strong>Price trend</strong><span>Sample · past 6 months</span></div>
      <svg class="history-chart" viewBox="0 0 240 60" role="img" aria-label="Sample prices trending from ${formatPrice(values[0])} to ${formatPrice(values[values.length - 1])}">
        <polyline points="${points}" fill="none" stroke="#92b51d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <div class="history-labels"><span>6 months ago · ${formatPrice(values[0])}</span><span>Now · ${formatPrice(values[values.length - 1])}</span></div>
    </section>
  `;
}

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
    ${priceHistory(product)}
    <p class="price-disclaimer">Prices are sample listings for comparison and may change. Check the retailer for the latest price and availability.</p>
  `;
}
