export function getLowestOffer(product) {
  return product.offers.reduce((lowest, offer) => offer[1] < lowest[1] ? offer : lowest);
}

export function getSavings(product) {
  return product.mrp - getLowestOffer(product)[1];
}

export function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function storeSearchUrl(store, product) {
  const query = encodeURIComponent(product.name);
  const urls = {
    Amazon: `https://www.amazon.in/s?k=${query}`,
    Nykaa: `https://www.nykaa.com/search/result/?q=${query}`,
    Myntra: `https://www.myntra.com/${query}`,
    Flipkart: `https://www.flipkart.com/search?q=${query}`,
    Tira: `https://www.tirabeauty.com/search?q=${query}`
  };
  return urls[store];
}
