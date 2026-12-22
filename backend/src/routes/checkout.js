import { Router } from "express";

const router = Router();

// POST /api/create-checkout-session
// Expects: { items: [{ productId, quantity }] }
// Always look up real prices & stock from the database on the server.
router.post("/", async (req, res) => {
  const { items } = req.body || {};
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Cart items are required" });
  }

  // TODO: Validate items against DB and create a Stripe Checkout Session
  res.status(501).json({
    message: "Stripe Checkout Session not wired up yet",
    receivedItems: items
  });
});

export default router;
