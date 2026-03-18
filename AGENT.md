# AGENT.md — StockPilot

## Project Overview

StockPilot is a web-based inventory management system for small businesses that sell physical products.

Current stack:

- React
- TypeScript
- Vite
- SCSS

The application allows:

- creating products
- deactivating products
- registering stock movements
- preventing negative stock
- tracking inventory changes

At this stage, the app uses mock data (no backend yet).

---

## Architecture

The project follows a **feature-based architecture**.


src
├ app
│ ├ App.tsx
│ └ styles
├ features
│ ├ products
│ │ ├ components
│ │ └ types
│ └ stock-movements
│ ├ components
│ └ types
├ mocks
│ └ data
└ assets


Each feature is responsible for its own:

- components
- types
- (later) services
- (later) hooks

---

## Domain Model

### Product

Defined in:

`src/features/products/types/Product.ts`

### StockMovement

Defined in:

`src/features/stock-movements/types/StockMovement.ts`

These are the **single source of truth** for the domain.

Do NOT duplicate or redefine these types.

---

## Development Rules

These rules MUST be followed at all times:

1. Do not break existing functionality
2. Work in small incremental steps
3. Always run `npm run build` after changes
4. Do not introduce new architecture without justification
5. Do not move logic unless explicitly required by the current block
6. Keep App.tsx as light as possible
7. Prefer clarity over cleverness

---

## Refactor Strategy

The project is being refactored in controlled blocks.

Each block must:

- keep the app working
- not introduce regressions
- end with a successful build

---

## Block Status

### Block 1 — Structure Refactor ✅ DONE

- Moved App to `src/app`
- Moved styles to `app/styles`
- Moved mock data to `mocks/data`
- Organized features into `features/`
- Updated imports

Result:
- Build passes
- No functional changes

---

### Block 2 — Domain Types ✅ DONE (Already correct)

Diagnosis:

- Types already exist and are centralized
- No duplication found
- No need to create new type files

Optional improvement:

- Add barrel files (`index.ts`) in types folders

But NOT required.

---

### Block 3 — Services Extraction ⏳ NEXT

Goal:

Move business logic out of `App.tsx` into service layers.

Expected new structure:


features/products/services/products.service.ts
features/stock-movements/services/stockMovements.service.ts


Responsibilities:

products.service:
- create product
- deactivate product
- update product

stockMovements.service:
- create movement
- validate stock
- calculate resulting stock

Important:

DO NOT implement yet.

First:
- analyze current logic in App.tsx
- propose extraction plan

---

### Block 4 — Hooks Extraction

Goal:

Move state management out of components into hooks.

Example:


features/products/hooks/useProducts.ts
features/stock-movements/hooks/useStockMovements.ts


---

### Block 5 — Simplify App.tsx

Goal:

Turn App.tsx into a thin orchestration layer.

---

### Block 6 — UI Structure Improvements

Optional future improvements:

- shared components
- layout system
- reusable UI patterns

---

## Current Instruction

You are currently in **Plan Mode**.

DO NOT implement changes yet.

Your task is:

1. Analyze the current App.tsx
2. Identify business logic that should be moved to services
3. Propose a minimal and safe extraction plan for Block 3

The plan must include:

- files to create
- files to modify
- responsibilities of each service
- risks
- verification checklist

Do not write code yet.