import express, { Router } from "express";
import Stripe from "stripe";
import { fulfillOrderOnce } from "../data/store.js";

const router = Router();

// POST /api/webhook
// Must receive the raw body so Stripe signature verification succeeds
router.post("/", express.raw({ type: "application/json" }), (req, res) => {
  const sig = req.headers["stripe-signature"];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const stripeKey = process.env.STRIPE_SECRET_KEY;

  if (
    !webhookSecret ||
    webhookSecret.includes("replace_me") ||
    !stripeKey ||
    stripeKey.includes("replace_me")
  ) {
    return res.json({ received: true, mode: "stub" });
  }

  if (!sig) {
    return res.status(400).send("Webhook Error: Missing stripe-signature header");
  }

  let event;
  try {
    const stripe = new Stripe(stripeKey);
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const outcome = fulfillOrderOnce({
      orderId: session.metadata?.orderId,
      stripeSessionId: session.id,
      paidAt: new Date().toISOString()
    });

    if (outcome.fulfilled) {
      console.log(`Order ${outcome.orderId} marked paid and inventory updated.`);
    } else if (outcome.reason === "already_paid") {
      console.log(`Duplicate webhook ignored for order ${outcome.orderId}.`);
    } else {
      console.warn(
        `No matching order found for webhook session ${session.id}`
      );
    }
  }

  res.json({ received: true });
});

export default router;
