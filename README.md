# POS Frontend (Angular)

This is the frontend for the Restaurant POS system built with Angular 18 and Angular Material.

## Phase 1 – Project Setup & UI Design

- Angular workspace scaffolded with routing and SCSS
- Angular Material installed with custom light theme and typography
- Core responsive layout: toolbar + sidenav + content area
- Pages scaffolded: Billing (default), Products, Sales, Reports

## Folder Structure (frontend)

```
src/
├─ app/
│  ├─ layout/
│  │  ├─ header/
│  │  ├─ sidenav/
│  │  └─ shell/
│  ├─ pages/
│  │  ├─ billing/
│  │  ├─ products/
│  │  ├─ sales/
│  │  └─ reports/
│  ├─ app.config.ts
│  └─ app.routes.ts
├─ styles.scss (Material theme + globals)
└─ index.html
```

## Run Locally

```bash
npm install
npm start
```

App runs at `http://localhost:4200`.

## Next Phases (Overview)

- Phase 2: Core POS features
  - Product listing (Material table), cart and billing flow, sales entry
  - API contracts to be defined (Products, Cart, Sales, Payments)
- Phase 3: Reporting
  - Sales reports with charts (e.g., Ngx-Charts or Material charts), summaries

## Coding Standards

- Standalone components, OnPush change detection
- Angular Material for consistent UX, responsive layout
- Modular and reusable components
