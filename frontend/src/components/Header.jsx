import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useHoliday } from "../context/HolidayContext.jsx";

export default function Header() {
  const { totalCount } = useCart();
  const { holidayEnabled, toggleHoliday } = useHoliday();

  return (
    <header
      className={`bg-white/95 backdrop-blur border-b sticky top-0 z-20 transition-colors ${
        holidayEnabled ? "border-emerald-900/15" : "border-gray-200"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-gray-900"
        >
          <span>Storefront</span>
          {holidayEnabled && (
            <span
              className="text-[11px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200/80"
              title="Holiday theme active"
            >
              Holiday
            </span>
          )}
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6 text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-gray-900">
            Shop
          </Link>
          <Link to="/admin" className="text-gray-600 hover:text-gray-900">
            Admin
          </Link>
          <button
            type="button"
            onClick={toggleHoliday}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition ${
              holidayEnabled
                ? "border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
            }`}
            aria-pressed={holidayEnabled}
            title="Toggle holiday theme"
          >
            <span aria-hidden="true">🎄</span>
            <span className="hidden sm:inline">
              {holidayEnabled ? "Holiday On" : "Holiday Off"}
            </span>
          </button>
          <Link
            to="/cart"
            className={`inline-flex items-center gap-2 text-white px-3.5 py-2 rounded-lg transition ${
              holidayEnabled
                ? "bg-emerald-900 hover:bg-emerald-800"
                : "bg-gray-900 hover:bg-gray-800"
            }`}
          >
            <span>Cart</span>
            <span
              className={`text-xs font-semibold px-1.5 py-0.5 rounded-full min-w-[1.25rem] text-center ${
                holidayEnabled
                  ? "bg-amber-200 text-emerald-950"
                  : "bg-white text-gray-900"
              }`}
            >
              {totalCount}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
