import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../utils/formatPrice.js";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <article className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:shadow-sm transition">
      <Link
        to={`/product/${product.id}`}
        className="aspect-square sm:aspect-[4/3] bg-gray-100 flex items-center justify-center text-gray-400 text-xs sm:text-sm overflow-hidden"
      >
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          product.category
        )}
      </Link>

      <div className="p-2.5 sm:p-4 flex flex-col flex-1">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-0.5 sm:gap-2 mb-1">
          <Link
            to={`/product/${product.id}`}
            className="text-xs sm:text-base font-semibold text-gray-900 hover:underline leading-snug line-clamp-2"
          >
            {product.name}
          </Link>
          <span className="text-xs sm:text-base font-semibold text-gray-900 shrink-0">
            {formatPrice(product.priceCents, product.currency)}
          </span>
        </div>

        <p className="hidden sm:block text-sm text-gray-500 mb-4 line-clamp-2 flex-1">
          {product.description}
        </p>

        <button
          type="button"
          onClick={() => addItem(product.id, 1)}
          disabled={product.stock === 0}
          className="mt-auto w-full bg-gray-900 text-white text-xs sm:text-sm font-medium py-1.5 sm:py-2 rounded-lg hover:bg-gray-800 active:scale-95 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
        >
          {product.stock === 0 ? "Out of stock" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
