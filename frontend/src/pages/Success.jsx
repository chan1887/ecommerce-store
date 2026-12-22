import { Link, useSearchParams } from "react-router-dom";

export default function Success() {
  const [params] = useSearchParams();
  const orderId = params.get("order_id");
  const isMock = params.get("mock") === "true";

  return (
    <main className="text-center py-16 max-w-md mx-auto">
      <div className="bg-white border border-gray-200 rounded-2xl p-8">
        <div className="w-12 h-12 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
          ✓
        </div>
        <h1 className="text-2xl font-bold mb-2">Order Confirmed</h1>
        {orderId && (
          <p className="text-sm font-mono bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 mb-4 text-gray-700">
            Order ID: {orderId}
          </p>
        )}
        <p className="text-gray-600 text-sm mb-6">
          {isMock
            ? "Processed in local mock mode (no real payment was charged)."
            : "Thank you for your purchase! Payment confirmation is verified via Stripe webhook."}
        </p>
        <Link
          to="/"
          className="inline-block bg-gray-900 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-gray-800"
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}
