<div align="center">

# Storefront — Minimalist E-Commerce

**A full-stack e-commerce web app with 100 unique AI-generated product photos, persistent SQLite backend, protected Admin CRUD dashboard, Stripe Checkout + idempotent webhooks, and a toggleable Christmas holiday theme.**

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![SQLite](https://img.shields.io/badge/SQLite-better--sqlite3-003B57?logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![Stripe](https://img.shields.io/badge/Stripe-Checkout_&_Webhooks-635BFF?logo=stripe&logoColor=white)](https://stripe.com/)

[Features](#-features) • [Product Preview](#-product-preview) • [Architecture](#-architecture) • [Quick Start](#-quick-start) • [API Reference](#-api-reference) • [Deployment](#-deployment)

</div>

---

## ✨ Features

- **100-Product Catalog** across 6 categories (`Lighting`, `Kitchen`, `Accessories`, `Workspace`, `Home`, `Tech`) — each with its own unique, locally stored studio PNG image.
- **Fast Storefront Browsing** with instant search, category filter pills, sort dropdown (`Featured`, `Price: Low → High`, `Price: High → Low`, `Name: A–Z`), loading skeletons, and **Load More** pagination.
- **Mobile-First Responsive UI** featuring a 2-column mobile grid, scaled typography/images, tactile button animations, and a floating hamburger menu with smooth open/close transitions.
- **Persistent Cart & Secure Checkout** storing only `{ productId, quantity }` in `localStorage` (`store_cart`). All totals are validated server-side from integer `priceCents` in SQLite—tampered client prices are ignored.
- **Stripe Checkout + Idempotent Webhooks** using `express.raw()` for signature verification and an atomic SQLite transaction (`fulfillOrderOnce`) so retried `checkout.session.completed` webhooks never double-decrement stock.
- **Protected `/admin` Dashboard** gated by `x-admin-key` (`sessionStorage`), with an **Add Product** form, inline **stock `+/-` controls**, low/out-of-stock highlights, delete actions, and an **Orders** tab.
- **Toggleable Christmas Holiday Theme** with a pine-green & warm-gold announcement banner, pure-CSS snowfall (`prefers-reduced-motion` aware), and persistent on/off toggles.

---

## 🖼️ Product Preview

<p align="center">
  <img src="frontend/public/images/desk-lamp.png" width="180" alt="Minimalist Desk Lamp" />
  <img src="frontend/public/images/ceramic-mug.png" width="180" alt="Ceramic Pour-Over Mug" />
  <img src="frontend/public/images/canvas-tote.png" width="180" alt="Canvas Everyday Tote" />
  <img src="frontend/public/images/mechanical-keycaps.png" width="180" alt="Mechanical Keycap Set" />
</p>

---

## 🏗️ Architecture

```mermaid
flowchart LR
  User["Browser (React + Vite + Tailwind)"] -->|"/api/* (Vite Proxy / VITE_API_URL)"| API["Express API (Node.js)"]
  API --> DB[("SQLite (store.db)")]
  API -->|"Create Session"| Stripe["Stripe Checkout"]
  Stripe -->|"POST /api/webhook (raw body)"| API
```

### Folder Structure

```text
ecommerce-store/
├── frontend/                  # React (Vite) + Tailwind CSS
│   ├── public/images/         # 100 unique product PNGs
│   ├── src/
│   │   ├── components/        # Header, HolidayBanner, ProductCard, Snowfall
│   │   ├── context/           # CartContext, HolidayContext, ProductsContext
│   │   ├── data/              # products.json (100-product offline fallback)
│   │   ├── pages/             # Home, ProductDetail, Cart, Success, Cancel, Admin
│   │   └── utils/             # api.js, formatPrice.js
│   ├── vercel.json            # SPA rewrite config
│   └── package.json
├── backend/                   # Node.js + Express + better-sqlite3
│   ├── data/store.js          # Auto-seeding + SQLite CRUD/order adapters
│   ├── db.js                  # SQLite schema & WAL setup
│   ├── middleware/            # adminAuth.js (x-admin-key guard)
│   ├── routes/                # products.js, checkout.js, webhook.js
│   ├── Dockerfile             # Optional container config
│   └── server.js
├── render.yaml                # Render Blueprint (backend + persistent disk)
└── DEPLOYMENT.md              # Step-by-step Render + Vercel guide
```

---

## 🚀 Quick Start

### 1. Start the Backend (`:5000`)

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

> On first boot, `backend/data/store.db` is created automatically and seeded with all **100 products**.

### 2. Start the Frontend (`:5173`)

```bash
cd frontend
npm install
npm run dev
```

- **Storefront:** `http://localhost:5173/`
- **Admin Dashboard:** `http://localhost:5173/admin` (default key: `dev-admin-secret`)
- **API Health Check:** `http://localhost:5000/api/health`

---

## 📡 API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/health` | Public | Server health check |
| `GET` | `/api/products` | Public | List products (supports `?category=`) |
| `GET` | `/api/products/:id` | Public | Get a single product by ID |
| `POST` | `/api/products` | `x-admin-key` | Create a new product |
| `PUT` | `/api/products/:id` | `x-admin-key` | Update product details or stock |
| `DELETE` | `/api/products/:id` | `x-admin-key` | Delete a product |
| `POST` | `/api/checkout` | Public | Validate cart & create Stripe/mock order |
| `GET` | `/api/orders` | `x-admin-key` | List all orders |
| `POST` | `/api/webhook` | Stripe Sig | Idempotent `checkout.session.completed` handler |

---

## ☁️ Deployment

Ready to deploy on **Render (backend + persistent disk)** and **Vercel (frontend)**:

- See [DEPLOYMENT.md](DEPLOYMENT.md) for the full step-by-step checklist.
- Blueprint: [render.yaml](render.yaml)
- Frontend SPA config: [frontend/vercel.json](frontend/vercel.json)
- Optional Docker build: [backend/Dockerfile](backend/Dockerfile)
