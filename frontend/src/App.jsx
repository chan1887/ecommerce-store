import { Route, Routes } from "react-router-dom";
import Header from "./components/Header.jsx";
import HolidayBanner from "./components/HolidayBanner.jsx";
import Snowfall from "./components/Snowfall.jsx";
import { useHoliday } from "./context/HolidayContext.jsx";
import Home from "./pages/Home.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";
import Success from "./pages/Success.jsx";
import Cancel from "./pages/Cancel.jsx";
import Admin from "./pages/Admin.jsx";

export default function App() {
  const { holidayEnabled } = useHoliday();

  return (
    <div
      className={`min-h-screen flex flex-col relative transition-colors ${
        holidayEnabled
          ? "bg-gradient-to-b from-emerald-50/40 via-white to-amber-50/20"
          : "bg-gray-50"
      }`}
    >
      <Snowfall />
      <HolidayBanner />
      <Header />
      <div className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/success" element={<Success />} />
          <Route path="/cancel" element={<Cancel />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </div>
  );
}
