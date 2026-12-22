# Production Deployment Guide

Recommended stack: **Render** (Express + SQLite with persistent disk) + **Vercel** (Vite React frontend).

## 1. Deploy Backend on Render

1. Push this repository to GitHub/GitLab.
2. In Render, create a new **Web Service** (or use **Blueprint** to auto-read `render.yaml`).
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
4. Attach a **Persistent Disk** mounted at `/var/data` (1 GB is plenty for SQLite) so orders and stock edits survive restarts.
5. Set environment variables:
   - `NODE_ENV=production`
   - `PORT=5000`
   - `DB_PATH=/var/data/store.db`
   - `FRONTEND_URL=https://<your-store>.vercel.app` (set/update after Step 2)
   - `ADMIN_API_KEY=<strong-random-secret>`
   - `STRIPE_SECRET_KEY=sk_test_...` (or `sk_live_...` when ready)
   - `STRIPE_WEBHOOK_SECRET=whsec_...` (set in Step 3)
6. Deploy and copy your Render URL: `https://<your-backend>.onrender.com`.

## 2. Deploy Frontend on Vercel

1. Import the same repository in Vercel.
2. Configure:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `frontend`
3. Add environment variable:
   - `VITE_API_URL=https://<your-backend>.onrender.com` (no trailing slash)
4. Deploy and copy your Vercel URL: `https://<your-store>.vercel.app`.
   - `frontend/vercel.json` is already included so client-side routes (`/admin`, `/product/:id`, `/success`, `/cancel`, `/cart`) work on refresh.
5. Return to Render and set `FRONTEND_URL` to your exact Vercel URL, then redeploy so CORS and Stripe redirect URLs match.

## 3. Wire Production Stripe Webhook

1. Open **Stripe Dashboard → Developers → Webhooks → Add endpoint**.
2. Set **Endpoint URL:** `https://<your-backend>.onrender.com/api/webhook`.
3. Select event: `checkout.session.completed`.
4. Copy the generated **Signing secret** (`whsec_...`).
5. Paste it into Render's `STRIPE_WEBHOOK_SECRET` environment variable and redeploy.

## 4. Live Smoke Test Checklist

- [ ] Open `https://<your-store>.vercel.app` and verify all 100 products, images, search/filter/sort, and the Holiday theme toggle work.
- [ ] Open `/admin`, sign in with your production `ADMIN_API_KEY`, and verify products and orders load.
- [ ] Complete one Stripe checkout (test mode first with `4242 4242 4242 4242`).
- [ ] Confirm redirect to `/success?order_id=...`, webhook returns `200 OK` in Stripe Dashboard, stock decrements, and the paid order persists in `/admin → Orders` after restarting the Render service.
