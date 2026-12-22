import express, { Router } from "express";

const router = Router();

// POST /api/webhook
// Use express.raw() so Stripe webhook signature verification works.
router.post("/", express.raw({ type: "application/json" }), (req, res) => {
  // TODO: Verify Stripe-Signature header and handle checkout.session.completed
  res.json({ received: true });
});

export default router;
