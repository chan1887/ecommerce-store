import "dotenv/config";
import express from "express";
import cors from "cors";
import productsRouter from "./routes/products.js";
import checkoutRouter from "./routes/checkout.js";
import webhookRouter from "./routes/webhook.js";

const app = express();
const PORT = process.env.PORT || 4000;

// Webhook must be registered before express.json() for signature verification
app.use("/api/webhook", webhookRouter);

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/products", productsRouter);
app.use("/api/create-checkout-session", checkoutRouter);

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
