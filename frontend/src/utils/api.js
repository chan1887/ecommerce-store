const rawApiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");
const API_BASE = rawApiUrl ? `${rawApiUrl}/api` : "/api";

export async function fetchProducts(category) {
  const query =
    category && category !== "All"
      ? `?category=${encodeURIComponent(category)}`
      : "";
  const res = await fetch(`${API_BASE}/products${query}`);
  if (!res.ok) {
    throw new Error(`Failed to load products (${res.status})`);
  }
  return res.json();
}

export async function fetchProductById(id) {
  const res = await fetch(`${API_BASE}/products/${encodeURIComponent(id)}`);
  if (!res.ok) {
    throw new Error(`Product not found (${res.status})`);
  }
  return res.json();
}

export async function createCheckout(items) {
  const res = await fetch(`${API_BASE}/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Checkout failed (${res.status})`);
  }
  return data;
}

export async function createProduct(product, adminKey) {
  const res = await fetch(`${API_BASE}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-admin-key": adminKey
    },
    body: JSON.stringify(product)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Failed to create product (${res.status})`);
  }
  return data;
}

export async function updateProduct(id, updates, adminKey) {
  const res = await fetch(`${API_BASE}/products/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "x-admin-key": adminKey
    },
    body: JSON.stringify(updates)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Failed to update product (${res.status})`);
  }
  return data;
}

export async function deleteProduct(id, adminKey) {
  const res = await fetch(`${API_BASE}/products/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { "x-admin-key": adminKey }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Failed to delete product (${res.status})`);
  }
  return data;
}

export async function fetchOrders(adminKey) {
  const res = await fetch(`${API_BASE}/orders`, {
    headers: { "x-admin-key": adminKey }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Failed to load orders (${res.status})`);
  }
  return data;
}
