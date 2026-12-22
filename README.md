# E-Commerce Store

Starter project structure based on Gemini's plan:

```text
ecommerce-store/
├── frontend/                  # React (Vite) + Tailwind CSS
│   ├── public/
│   │   └── images/            # Local product photos for testing
│   ├── src/
│   │   ├── components/        # Reusable UI (Header, ProductCard, CartDrawer)
│   │   ├── context/           # CartContext (localStorage: store_cart)
│   │   ├── data/              # Sample products JSON (Phase 1)
│   │   └── pages/             # Home, ProductDetail, Cart, Success, Cancel, Admin
│   └── package.json
└── backend/                   # Node.js + Express API
    ├── src/
    │   ├── routes/            # products.js, checkout.js, webhook.js
    │   ├── models/            # Product & Order schema docs
    │   └── server.js
    ├── .env.example
    └── package.json
```

## Quick Start

1. **Backend:** Copy `backend/.env.example` to `backend/.env`, install dependencies, and run `npm run dev`.
2. **Frontend:** Install dependencies in `frontend/` and run `npm run dev`.
