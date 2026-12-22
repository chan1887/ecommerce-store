import { Router } from "express";

const router = Router();

// Temporary sample data matching the recommended schema (prices in integer cents)
const SAMPLE_PRODUCTS = [
  {
    id: "prod_001",
    name: "Minimalist Desk Lamp",
    slug: "minimalist-desk-lamp",
    priceCents: 3500,
    currency: "USD",
    stock: 12,
    category: "Lighting",
    imageUrl: "/images/desk-lamp.jpg"
  }
];

router.get("/", (_req, res) => {
  res.json(SAMPLE_PRODUCTS);
});

router.get("/:id", (req, res) => {
  const product = SAMPLE_PRODUCTS.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

export default router;
