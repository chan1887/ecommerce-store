import { Router } from "express";
import crypto from "node:crypto";
import Stripe from "stripe";
import {
  getProductById,
  getAllOrders,
  createOrder,
  updateOrderStripeSession
} from "../data/store.js";
import { requireAdmin } from "../middleware/adminAuth.js";

const router = Router();

// GET /api/orders (Admin view of orders)
router.get("/orders", requireAdmin, (_req, res) => {
  res.json(getAllOrders());
});

// POST /api/checkout
router.post("/checkout", async (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Cart items array is required" });
    }

    const validatedItems = [];
    let totalCents = 0;

    for (const item of items) {
      const { productId, quantity } = item;
      if (!productId || !Number.isInteger(quantity) || quantity <= 0) {
        return res.status(400).json({
          error:
            "Each item needs a valid productId and positive integer quantity"
        });
      }

      const product = getProductById(productId);
      if (!product) {
        return res.status(404).json({
          error: `Product not found: ${productId}`
        });
      }

      if (product.stock < quantity) {
        return res.status(409).json({
          error: `Insufficient stock for ${product.name}. Available: ${product.stock}`
        });
      }

      // Always calculate using the server's priceCents, never the client's
      const lineTotalCents = product.priceCents * quantity;
      totalCents += lineTotalCents;

      validatedItems.push({
        productId: product.id,
        name: product.name,
        unitPriceCents: product.priceCents,
        currency: product.currency,
        quantity,
        imageUrl: product.imageUrl
      });
    }

    const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
    const orderId = `ord_${crypto.randomBytes(5).toString("hex")}`;

    const newOrder = {
      id: orderId,
      items: validatedItems,
      totalCents,
      currency: "usd",
      status: "pending",
      stripeSessionId: null,
      createdAt: new Date().toISOString()
    };

    createOrder(newOrder);

    // Real Stripe Checkout when a valid test key is configured
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    const hasRealStripeKey = stripeKey && !stripeKey.includes("replace_me");

    if (hasRealStripeKey) {
      const stripe = new Stripe(stripeKey);
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        line_items: validatedItems.map((item) => ({
          price_data: {
            currency: item.currency,
            product_data: {
              name: item.name,
              ...(item.imageUrl ? { images: [item.imageUrl] } : {})
            },
            unit_amount: item.unitPriceCents
          },
          quantity: item.quantity
        })),
        metadata: { orderId },
        success_url: `${frontendUrl}/success?order_id=${orderId}&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${frontendUrl}/cancel?order_id=${orderId}`
      });

      updateOrderStripeSession(orderId, session.id);
      return res.json({
        orderId,
        url: session.url,
        totalCents,
        mode: "stripe"
      });
    }

    // Local mock mode when no Stripe key is set yet
    return res.json({
      orderId,
      totalCents,
      mode: "mock",
      url: `${frontendUrl}/success?order_id=${orderId}&mock=true`
    });
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ error: "Failed to create checkout session" });
  }
});

export default router;
