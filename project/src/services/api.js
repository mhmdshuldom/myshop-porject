const BASE = "https://fakestoreapi.com";

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  return res.json();
}

export async function getCategories() {
  return fetchJson(`${BASE}/products/categories`);
}

export async function getProducts() {
  return fetchJson(`${BASE}/products`);
}

export async function getProductsByCategory(category) {
  return fetchJson(`${BASE}/products/category/${encodeURIComponent(category)}`);
}

export async function getProduct(id) {
  return fetchJson(`${BASE}/products/${id}`);
}
