# Restaurant POS – Frontend Plan

## Phases & Deliverables

- Phase 1: Setup & UI
  - Angular project, Material theme, responsive layout
  - Pages scaffolded: Billing, Products, Sales, Reports
- Phase 2: Core Features
  - Products list/table, cart and billing flow, sales entry
  - API endpoints to integrate (to be provided by backend)
- Phase 3: Reporting
  - Sales reports, daily/weekly summaries with charts

## Folder Structure Rationale

- `app/layout`: Shared layout primitives (`shell`, `header`, `sidenav`)
- `app/pages`: Route-level feature pages (billing, products, sales, reports)
- Standalone components with OnPush for performance
- Angular Material for consistent UI/UX and accessibility

## UI/UX Principles

- Clear primary navigation (sidenav), persistent page title in toolbar
- Keyboard-friendly and accessible components
- Responsive breakpoints and sensible spacing

## APIs Needed (draft)

- GET /api/products, POST /api/products, PUT /api/products/:id, DELETE /api/products/:id
- POST /api/cart (add/remove items), POST /api/checkout
- GET /api/sales?range=day|week|custom
- GET /api/reports/summary?range=day|week|custom

## Next Steps

- Implement products table (mock data → API)
- Implement billing cart state and checkout UI
- Implement sales entry and reporting views
