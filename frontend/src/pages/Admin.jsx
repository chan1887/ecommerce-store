import { useEffect, useState } from "react";
import { useProducts } from "../context/ProductsContext.jsx";
import { formatPrice } from "../utils/formatPrice.js";
import {
  createProduct,
  deleteProduct,
  fetchOrders,
  updateProduct
} from "../utils/api.js";

const ADMIN_KEY_STORAGE = "admin_api_key";

export default function Admin() {
  const { products, loading, usingFallback, reload } = useProducts();
  const [adminKey, setAdminKey] = useState(
    () => sessionStorage.getItem(ADMIN_KEY_STORAGE) || ""
  );
  const [keyInput, setKeyInput] = useState("");
  const [tab, setTab] = useState("inventory");
  const [orders, setOrders] = useState([]);
  const [ordersError, setOrdersError] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "Workspace",
    priceDollars: "25.00",
    stock: "10",
    description: "",
    imageUrl: "/images/desk-lamp.png"
  });

  const showMessage = (text, type = "ok") => {
    setFeedback({ text, type });
    setTimeout(() => setFeedback(null), 3000);
  };

  useEffect(() => {
    if (!adminKey || tab !== "orders") return;
    setOrdersError(null);
    fetchOrders(adminKey)
      .then(setOrders)
      .catch((err) => setOrdersError(err.message));
  }, [adminKey, tab]);

  const handleLogin = (e) => {
    e.preventDefault();
    const trimmed = keyInput.trim();
    if (!trimmed) return;
    sessionStorage.setItem(ADMIN_KEY_STORAGE, trimmed);
    setAdminKey(trimmed);
    setKeyInput("");
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_KEY_STORAGE);
    setAdminKey("");
    setOrders([]);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const priceCents = Math.round(Number(newProduct.priceDollars) * 100);
    if (!newProduct.name.trim() || !Number.isInteger(priceCents) || priceCents <= 0) {
      showMessage("Enter a valid product name and positive price.", "error");
      return;
    }
    try {
      await createProduct(
        {
          name: newProduct.name.trim(),
          category: newProduct.category.trim() || "General",
          priceCents,
          stock: Math.max(0, Number(newProduct.stock) || 0),
          description: newProduct.description.trim(),
          imageUrl: newProduct.imageUrl.trim()
        },
        adminKey
      );
      setNewProduct({ ...newProduct, name: "", description: "" });
      await reload();
      showMessage("Product added.");
    } catch (err) {
      showMessage(err.message, "error");
    }
  };

  const handleAdjustStock = async (product, delta) => {
    const nextStock = Math.max(0, product.stock + delta);
    try {
      await updateProduct(product.id, { stock: nextStock }, adminKey);
      await reload();
    } catch (err) {
      showMessage(err.message, "error");
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    try {
      await deleteProduct(product.id, adminKey);
      await reload();
      showMessage(`Deleted ${product.name}.`);
    } catch (err) {
      showMessage(err.message, "error");
    }
  };

  if (!adminKey) {
    return (
      <main className="max-w-sm mx-auto py-12">
        <form
          onSubmit={handleLogin}
          className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4"
        >
          <div>
            <h1 className="text-xl font-bold mb-1">Admin Sign In</h1>
            <p className="text-sm text-gray-600">
              Enter your backend <code>ADMIN_API_KEY</code> (default:{" "}
              <code>dev-admin-secret</code>).
            </p>
          </div>
          <input
            type="password"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="Admin API key"
            required
            className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
          <button
            type="submit"
            className="w-full bg-gray-900 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-gray-800"
          >
            Unlock Dashboard
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-sm text-gray-600">
            {loading
              ? "Loading inventory..."
              : `${products.length} products${usingFallback ? " (offline sample data)" : " (live from backend API)"}`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab("inventory")}
            className={`px-4 py-1.5 text-sm font-medium rounded-lg border ${
              tab === "inventory"
                ? "bg-gray-900 text-white border-gray-900"
                : "bg-white text-gray-700 border-gray-200"
            }`}
          >
            Inventory
          </button>
          <button
            type="button"
            onClick={() => setTab("orders")}
            className={`px-4 py-1.5 text-sm font-medium rounded-lg border ${
              tab === "orders"
                ? "bg-gray-900 text-white border-gray-900"
                : "bg-white text-gray-700 border-gray-200"
            }`}
          >
            Orders
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900"
          >
            Sign Out
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3 text-sm rounded-lg border ${
            feedback.type === "error"
              ? "bg-red-50 text-red-700 border-red-200"
              : "bg-green-50 text-green-700 border-green-200"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {tab === "orders" ? (
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          {ordersError ? (
            <p className="text-sm text-red-600">{ordersError}</p>
          ) : orders.length === 0 ? (
            <p className="text-sm text-gray-600">
              No orders yet. Try checking out from the cart.
            </p>
          ) : (
            <div className="divide-y divide-gray-200">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="font-mono text-xs text-gray-500">{o.id}</p>
                    <p className="font-medium">
                      {o.items.length} item(s) • {o.status}
                    </p>
                  </div>
                  <span className="font-semibold">
                    {formatPrice(o.totalCents, o.currency?.toUpperCase())}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          <form
            onSubmit={handleAddProduct}
            className="bg-white border border-gray-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3"
          >
            <input
              type="text"
              placeholder="New product name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              required
              className="lg:col-span-2 px-3 py-2 text-sm border border-gray-200 rounded-lg"
            />
            <input
              type="text"
              placeholder="Category"
              value={newProduct.category}
              onChange={(e) =>
                setNewProduct({ ...newProduct, category: e.target.value })
              }
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg"
            />
            <input
              type="number"
              step="0.01"
              min="0.01"
              placeholder="Price ($)"
              value={newProduct.priceDollars}
              onChange={(e) =>
                setNewProduct({ ...newProduct, priceDollars: e.target.value })
              }
              required
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg"
            />
            <input
              type="number"
              min="0"
              placeholder="Stock"
              value={newProduct.stock}
              onChange={(e) =>
                setNewProduct({ ...newProduct, stock: e.target.value })
              }
              required
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg"
            />
            <button
              type="submit"
              className="bg-gray-900 text-white text-sm font-medium py-2 rounded-lg hover:bg-gray-800"
            >
              Add Product
            </button>
          </form>

          <div className="bg-white border border-gray-200 rounded-xl overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-600">
                <tr>
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Stock</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-mono text-xs text-gray-500">
                      {p.id}
                    </td>
                    <td className="px-4 py-3 font-medium">{p.name}</td>
                    <td className="px-4 py-3 text-gray-600">{p.category}</td>
                    <td className="px-4 py-3">
                      {formatPrice(p.priceCents, p.currency)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-2 ${
                          p.stock === 0
                            ? "text-red-600 font-semibold"
                            : p.stock <= 5
                              ? "text-amber-600 font-medium"
                              : ""
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleAdjustStock(p, -1)}
                          className="w-6 h-6 rounded border border-gray-200 hover:bg-gray-100"
                          aria-label={`Decrease stock for ${p.name}`}
                        >
                          −
                        </button>
                        <span className="w-6 text-center">{p.stock}</span>
                        <button
                          type="button"
                          onClick={() => handleAdjustStock(p, 1)}
                          className="w-6 h-6 rounded border border-gray-200 hover:bg-gray-100"
                          aria-label={`Increase stock for ${p.name}`}
                        >
                          +
                        </button>
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(p)}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </main>
  );
}
