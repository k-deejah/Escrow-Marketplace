# Mart360 – Escrow Marketplace

A production-ready escrow marketplace built with React, TypeScript, and Tailwind CSS.

## 🚀 Live Demo
[mart360.netlify.app](https://mart360.netlify.app) *(deploy to update)*

## ✨ Features
- 🛡️ Escrow-protected transaction flow (buyer → escrow → seller)
- 🛍️ Marketplace with search, filters, categories
- 📦 Product detail pages with image gallery
- 👤 User authentication (sign in / register)
- 📊 Seller & buyer dashboard
- 💳 Multi-step checkout with card/bank/mobile payment
- 🔔 Notification center
- ❤️ Wishlist
- 📋 Transaction history with status tracking
- 📝 Multi-step listing creation
- 🌍 Fully responsive (mobile → 4K)
- ⚡ Loading skeletons, empty states, error states
- ♿ Accessible UI (ARIA labels, keyboard nav, focus rings)

## 🛠️ Tech Stack
| Tool | Purpose |
|---|---|
| React 18 | UI library |
| TypeScript | Type safety |
| Tailwind CSS 3 | Utility-first styling |
| React Router 6 | Client-side routing |
| Vite 5 | Build tool |
| Lucide React | Icons |
| clsx + tailwind-merge | Dynamic class names |

## 📁 Folder Structure
```
src/
├── components/
│   ├── layout/      # Navbar, Footer, Layout
│   ├── product/     # ProductCard
│   └── ui/          # Button, Input, Modal, Badge, Avatar, etc.
├── context/         # AppContext (auth, cart, notifications)
├── data/            # mockData.ts
├── pages/           # All route pages
├── types/           # TypeScript interfaces
└── utils/           # cn(), formatCurrency(), etc.
```

## ⚙️ Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deploy to Netlify

1. Push to GitHub
2. Connect repo on [netlify.com](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add `_redirects` or use `netlify.toml` (already included)

## 🔑 Demo Login
Email: `alex@example.com` — any password works (mock auth)

## 📄 License
MIT
