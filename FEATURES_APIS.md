# Features & API Requirements

## Implemented Features (Frontend)
- Products: searchable Material table (mock data)
- Billing: quick-add catalog, cart management (increment/decrement/remove), live totals
- Sales: summary (orders count, grand total) + table of entries (mock)
- Reports: daily/weekly totals, best day, weekly goal progress, top items (mock)

## Roles & Access
- Roles: `cashier`, `manager`
- Access matrix:
  - Cashier: Billing only
  - Manager: Products, Sales, Reports, Billing
- Implementation:
  - `AuthService` holds current user + `role` (signal) and `setRole()`
  - `roleGuard('manager')` protects manager routes (Products, Sales, Reports)
  - Sidenav shows manager-only items conditionally

## State
- Cart is managed via `CartService` using Angular signals.

## Required Backend APIs (Draft)
- Products
  - GET `/api/products` → list of products
  - POST `/api/products` → create product
  - PUT `/api/products/:id` → update product
  - DELETE `/api/products/:id` → delete product
- Billing / Cart
  - POST `/api/cart/checkout` → confirm order and payment
- Sales
  - GET `/api/sales?from=YYYY-MM-DD&to=YYYY-MM-DD` → sales list/range
- Reports
  - GET `/api/reports/summary?range=day|week|custom` → totals and best day
  - GET `/api/reports/top-items?range=day|week|custom` → top sellers

## Data Models (Example)
- Product: `{ id: string, name: string, category: string, price: number, stock: number }`
- CartItem: `{ id: string, name: string, price: number, quantity: number }`
- Sale: `{ id: string, date: string|Date, items: number, total: number }`
