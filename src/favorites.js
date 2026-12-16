const storageKey = "bestbhao-favorites";
const storedIds = JSON.parse(localStorage.getItem(storageKey) || "[]");
const favoriteIds = new Set(Array.isArray(storedIds) ? storedIds.filter(id => typeof id === "string") : []);

export function isFavorite(productId) {
  return favoriteIds.has(productId);
}

export function toggleFavorite(productId) {
  if (favoriteIds.has(productId)) favoriteIds.delete(productId);
  else favoriteIds.add(productId);
  localStorage.setItem(storageKey, JSON.stringify([...favoriteIds]));
  return favoriteIds.has(productId);
}
