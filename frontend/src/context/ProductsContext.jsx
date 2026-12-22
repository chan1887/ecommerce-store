import { createContext, useContext, useEffect, useState } from "react";
import { fetchProducts } from "../utils/api.js";
import fallbackProducts from "../data/products.json";

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProducts();
      setProducts(data);
      setUsingFallback(false);
    } catch (err) {
      // Fall back gracefully to local JSON if the backend isn't running
      setProducts(fallbackProducts);
      setUsingFallback(true);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <ProductsContext.Provider
      value={{ products, loading, error, usingFallback, reload: load }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProducts must be used within ProductsProvider");
  return ctx;
}
