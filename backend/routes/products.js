import { Router } from "express";
import crypto from "node:crypto";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from "../data/store.js";
import { requireAdmin } from "../middleware/adminAuth.js";

const router = Router();

// GET /api/products (?category=Accessories)
router.get("/", (req, res) => {
  const { category } = req.query;
  res.json(getAllProducts(category));
});

// GET /api/products/:id
router.get("/:id", (req, res) => {
  const product = getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(product);
});

// POST /api/products (Admin)
router.post("/", requireAdmin, (req, res) => {
  const {
    name,
    description = "",
    priceCents,
    currency = "usd",
    stock = 0,
    category = "General",
    imageUrl = ""
  } = req.body;

  if (!name || !Number.isInteger(priceCents) || priceCents <= 0) {
    return res.status(400).json({
      error: "name and a positive integer priceCents are required"
    });
  }

  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const newProduct = {
    id: `prod_${crypto.randomBytes(4).toString("hex")}`,
    name: name.trim(),
    slug,
    description,
    priceCents,
    currency: currency.toLowerCase(),
    stock: Math.max(0, Number(stock) || 0),
    category,
    imageUrl
  };

  createProduct(newProduct);
  res.status(201).json(newProduct);
});

// PUT /api/products/:id (Admin)
router.put("/:id", requireAdmin, (req, res) => {
  const existing = getProductById(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: "Product not found" });
  }

  const allowedFields = [
    "name",
    "description",
    "priceCents",
    "currency",
    "stock",
    "category",
    "imageUrl"
  ];
  const updated = { ...existing };

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      if (
        field === "priceCents" &&
        (!Number.isInteger(req.body[field]) || req.body[field] <= 0)
      ) {
        return res
          .status(400)
          .json({ error: "priceCents must be a positive integer" });
      }
      updated[field] = req.body[field];
    }
  }

  const saved = updateProduct(req.params.id, updated);
  res.json(saved);
});

// DELETE /api/products/:id (Admin)
router.delete("/:id", requireAdmin, (req, res) => {
  const removed = deleteProduct(req.params.id);
  if (!removed) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json({ deleted: true, product: removed });
});

export default router;
