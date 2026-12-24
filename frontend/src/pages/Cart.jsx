import { useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductsContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../utils/formatPrice.js";
import { createCheckout } from "../utils/api.js";

export default function Cart() {
  const { products } = useProducts();
  const { items, updateQuantity, removeItem, clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState(null);

  const detailedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter(Boolean);

  const subtotalCents = detailedItems.reduce(
    (sum, item) => sum + item.product.priceCents * item.quantity,
    0
  );

  const handleCheckout = async () => {
    setSubmitting(true);
    setCheckoutError(null);
    try {
      const result = await createCheckout(items);
      if (result.url) {
        clearCart();
        window.location.href = result.url;
      }
    } catch (err) {
      setCheckoutError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (detailedItems.length === 0) {
    return (
      <main className="text-center py-16">
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-gray-600 mb-6">
          Add something from the shop to get started.
        </p>
        <Link
          to="/"
          className="inline-block bg-gray-900 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-gray-800"
        >
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

      {checkoutError && (
        <div
          role="alert"
          className="mb-4 p-3.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg"
        >
          {checkoutError}
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-200 mb-6">
        {detailedItems.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
          >
            <div className="min-w-0 flex-1">
              <Link
                to={`/product/${product.id}`}
                className="font-semibold text-gray-900 hover:underline block truncate"
              >
                {product.name}
              </Link>
              <span className="text-sm text-gray-500">
                {formatPrice(product.priceCents, product.currency)} each
              </span>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                  className="w-8 h-8 rounded-lg border border-gray-200 hover:bg-gray-100"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-medium">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                  disabled={quantity >= product.stock}
                  className="w-8 h-8 rounded-lg border border-gray-200 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <div className="w-20 sm:w-24 text-right font-semibold">
                {formatPrice(product.priceCents * quantity, product.currency)}
              </div>

              <button
                type="button"
                onClick={() => removeItem(product.id)}
                className="text-sm text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">Subtotal</p>
          <p className="text-2xl font-bold">{formatPrice(subtotalCents)}</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={clearCart}
            className="px-4 py-2.5 text-sm font-medium border border-gray-200 rounded-lg hover:bg-gray-100"
          >
            Clear Cart
          </button>
          <button
            type="button"
            onClick={handleCheckout}
            disabled={submitting}
            className="px-6 py-2.5 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:bg-gray-400"
          >
            {submitting ? "Processing..." : "Proceed to Checkout"}
          </button>
        </div>
      </div>
    </main>
  );
}
