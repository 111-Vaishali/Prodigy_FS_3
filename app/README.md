# LocalMart Grocery Store — Frontend Web Application

This directory contains the React frontend for the LocalMart E-Commerce application. It is a modern single-page application (SPA) built using React 19, TypeScript, and Vite.

## Features

- **Storefront**: Browse grocery categories (Fresh Fruits, Vegetables, Dairy & Eggs, Bakery, Beverages, Snacks, Rice & Grains, Spices).
- **Product Details**: Dedicated pages showing product description, price, unit size, badges, stock availability, nutritional facts, and customer reviews.
- **Search & Filtering**: Real-time product search, sorting, and category filters.
- **Shopping Cart & Wishlist**: Interactive drawer and pages for managing selected items.
- **User Dashboard**: Profiles for tracking orders, saved shipping addresses, and personal information.
- **Responsive Design**: Mobile-friendly layout using Tailwind CSS.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM (v7/v6 routing)
- **UI Components**: shadcn/ui (Radix UI primitives)
- **State Management**: React Context API (`AuthContext`, `CartContext`, `WishlistContext`, `ToastContext`, `ThemeContext`)

---

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
   The compiled static files will be placed in the `dist/` directory.

---

## Note on State Management & API Integration

Currently, the application runs entirely in a **mock/client-side storage** state:
- User logins, cart adjustments, and wishlists are persistent in `localStorage`.
- Product data is fetched from static lists inside `src/data/products.ts`.
- **To connect to the Node.js Backend**: Update the custom hooks or context files under `src/context/` to fetch data from the Express backend API (running locally at `http://localhost:5000/api` or hosted remotely).
