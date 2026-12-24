import { Link, useParams } from "react-router-dom";
import { useProducts } from "../context/ProductsContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../utils/formatPrice.js";

export default function ProductDetail() {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const { addItem } = useCart();
  const product = products.find((p) => p.id === id);

  if (loading) {
    return (
      <main className="py-16 text-center text-gray-500">Loading product...</main>
    );
  }

  if (!product) {
    return (
      <main className="text-center py-16">
        <h1 className="text-2xl font-bold mb-2">Product not found</h1>
        <Link to="/" className="text-blue-600 hover:underline">
          Back to shop
        </Link>
      </main>
    );
  }

  return (
    <main>
      <Link
        to="/"
        className="inline-block text-sm text-gray-600 hover:text-gray-900 mb-6"
      >
        ← Back to shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 bg-white border border-gray-200 rounded-2xl p-4 sm:p-6">
        <div className="aspect-[4/3] sm:aspect-square max-h-72 sm:max-h-none bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            product.category
          )}
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wide text-blue-600 mb-1.5 sm:mb-2">
            {product.category}
          </span>
          <h1 className="text-xl sm:text-3xl font-bold mb-1.5 sm:mb-2">{product.name}</h1>
          <p className="text-lg sm:text-2xl font-semibold mb-3 sm:mb-4">
            {formatPrice(product.priceCents, product.currency)}
          </p>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">{product.description}</p>
          <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
            {product.stock > 0
              ? `${product.stock} in stock`
              : "Currently out of stock"}
          </p>

          <button
            type="button"
            onClick={() => addItem(product.id, 1)}
            disabled={product.stock === 0}
            className="w-full sm:w-auto bg-gray-900 text-white text-sm sm:text-base font-medium px-6 py-2.5 sm:py-3 rounded-lg hover:bg-gray-800 disabled:bg-gray-300 transition"
          >
            {product.stock === 0 ? "Out of stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </main>
  );
}
