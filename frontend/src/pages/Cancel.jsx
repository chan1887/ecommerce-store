import { Link } from "react-router-dom";

export default function Cancel() {
  return (
    <main className="text-center py-16 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-2">Checkout Cancelled</h1>
      <p className="text-gray-600 mb-6">
        No payment was made. Your cart items are still saved.
      </p>
      <Link
        to="/cart"
        className="inline-block bg-gray-900 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-gray-800"
      >
        Return to Cart
      </Link>
    </main>
  );
}
