import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useHoliday } from "../context/HolidayContext.jsx";

export default function Header() {
  const { totalCount } = useCart();
  const { holidayEnabled, toggleHoliday } = useHoliday();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`bg-white/95 backdrop-blur border-b sticky top-0 z-50 transition-colors ${
        holidayEnabled ? "border-emerald-900/15" : "border-gray-200"
      }`}
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
        <Link
          to="/"
          onClick={closeMenu}
          className="inline-flex items-center gap-2 text-base sm:text-lg font-bold tracking-tight text-gray-900 shrink-0"
        >
          <span>Storefront</span>
          {holidayEnabled && (
            <span
              className="hidden sm:inline text-[11px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200/80"
              title="Holiday theme active"
            >
              Holiday
            </span>
          )}
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden sm:flex items-center gap-5 text-sm font-medium">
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
            <span>{holidayEnabled ? "Holiday On" : "Holiday Off"}</span>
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

        {/* Mobile actions (Cart + Hamburger) */}
        <div className="flex sm:hidden items-center gap-2">
          <Link
            to="/cart"
            onClick={closeMenu}
            className={`inline-flex items-center gap-1.5 text-sm font-medium text-white px-2.5 py-1.5 rounded-lg transition ${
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

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-100 active:scale-95 transition-transform duration-150"
          >
            {menuOpen ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu (always mounted so both open & close animate smoothly) */}
      <nav
        aria-hidden={!menuOpen}
        className={`sm:hidden absolute top-full left-0 right-0 z-50 border-t border-b border-gray-200 bg-white shadow-lg px-4 py-3 flex flex-col gap-2 text-sm font-medium origin-top transition-all duration-200 ease-out ${
          menuOpen
            ? "opacity-100 translate-y-0 scale-y-100 pointer-events-auto"
            : "opacity-0 -translate-y-2 scale-y-95 pointer-events-none"
        }`}
      >
        <Link
          to="/"
          onClick={closeMenu}
          tabIndex={menuOpen ? 0 : -1}
          className="py-2 px-2 rounded-lg text-gray-700 hover:bg-gray-100"
        >
          Shop
        </Link>
        <Link
          to="/admin"
          onClick={closeMenu}
          tabIndex={menuOpen ? 0 : -1}
          className="py-2 px-2 rounded-lg text-gray-700 hover:bg-gray-100"
        >
          Admin
        </Link>
        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => {
            toggleHoliday();
            closeMenu();
          }}
          className={`mt-1 inline-flex items-center justify-between px-3 py-2 rounded-lg border text-xs font-medium transition ${
            holidayEnabled
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-gray-200 bg-white text-gray-600"
          }`}
          aria-pressed={holidayEnabled}
        >
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true">🎄</span>
            Holiday Theme
          </span>
          <span>{holidayEnabled ? "On" : "Off"}</span>
        </button>
      </nav>
    </header>
  );
}
