# AGENT.md — StockPilot

## 1. Project Overview

StockPilot is a web-based inventory management system for small businesses that sell physical products.

Current product goals:

- register products
- register stock entries and exits
- know the real current stock
- detect low-stock products
- maintain traceability of stock changes
- evolve in the future into a multi-tenant SaaS

Current app status:

- create products
- deactivate products
- register stock movements
- prevent negative stock
- update stock automatically

The app currently uses mock data. There is no real backend yet.

---

## 2. Current Stack

Frontend:

- React
- TypeScript
- Vite
- SCSS

Development environment:

- WSL (Linux)
- VS Code
- Claude Code CLI
- integrated terminal

Future target stack:

- Supabase
- PostgreSQL
- React Hook Form
- Zod
- TanStack Query

---

## 3. Current Project Structure

```text
src
├ app
│ ├ App.tsx
│ └ styles
├ features
│ ├ products
│ │ ├ components
│ │ ├ hooks
│ │ ├ services
│ │ └ types
│ └ stock-movements
│   ├ components
│   ├ hooks
│   ├ services
│   └ types
├ mocks
│ └ data
└ assets

The project follows a feature-based architecture.

Each feature should own its:

components

hooks

services

types

4. Domain Source of Truth
Product

Defined in:

src/features/products/types/Product.ts

Current fields:

id: string

name: string

description?: string

sku?: string

category?: string

costPrice?: number

salePrice?: number

currentStock: number

minimumStock: number

isActive: boolean

createdAt: string

updatedAt: string

StockMovement

Defined in:

src/features/stock-movements/types/StockMovement.ts

Current fields:

id: string

productId: string

type: StockMovementType

quantity: number

date: string

note?: string

StockMovementType

Current values:

'entry'

'exit'

Rules:

these files are the single source of truth for the domain

do not duplicate or redefine domain types

do not invent future fields unless explicitly requested

5. Current Layer Responsibilities
Types

Domain definitions only.

Services

Business logic and pure data transformations.
They must not depend on React.

Hooks

React state and coordination between UI and services.

Components

UI only.

App.tsx

Thin orchestration layer.
Should stay as light as possible.

6. Current Refactor Status
Block 1 — Structure Refactor ✅

Completed.

Block 2 — Domain Types ✅

Already correct. No duplication found.

Block 3 — Services Extraction ✅

Implemented:

src/features/products/services/products.service.ts

src/features/stock-movements/services/stockMovements.service.ts

Block 4 — Hooks Extraction ✅

Implemented:

src/features/products/hooks/useProducts.ts

src/features/stock-movements/hooks/useStockMovements.ts

Current Block

Block 5 — Simplify App.tsx

Goal:
Make src/app/App.tsx a lighter orchestration layer without changing behavior.

7. Coding Conventions

Follow these rules:

prefer small, incremental changes

prefer explicit and readable code

keep files focused on one responsibility

keep naming clear and domain-oriented

avoid clever abstractions

avoid premature architecture

preserve current behavior unless the task explicitly allows changing it

prefer reusing existing domain types, hooks and services

do not move logic across layers without justification

8. Patterns to Follow

Use these patterns consistently:

feature-based organization

domain types as source of truth

services for business transformations

hooks for React state and coordination

components for presentation

App.tsx as composition/orchestration

When refactoring:

move one responsibility at a time

keep the app compiling after each block

avoid mixing structural refactor with behavior changes

9. Prohibitions

Do NOT:

break existing functionality

duplicate domain types

add global state libraries unless explicitly requested

add backend integration unless the block requires it

introduce routing, pages, or containers unless clearly needed

rewrite large parts of the app in a single step

mix React state logic into services

mix business logic into UI components

refactor outside the scope of the current approved block

10. Workflow Rules

Always work block by block.

Before implementing an important block:

analyze the real current code

propose a plan first

wait for approval

implement only the approved scope

Prefer Plan Mode for structural changes.

For each block:

keep changes minimal

keep behavior stable

avoid unnecessary file creation

favor safe refactors over idealized architecture

11. Verification / Testing

After important structural changes, verify:

npm run build

npm run dev if needed

For functional checks, preserve these flows:

create product

deactivate product

register entry movement

register exit movement

validate negative stock prevention

verify stock updates correctly

Do not consider a block complete if these flows break.

12. Commit Guidance

After each meaningful completed block:

make a clean, focused commit

avoid mixing unrelated changes in the same commit

Preferred commit style:

refactor: reorganize frontend structure

refactor: extract product and stock services

refactor: move state coordination into hooks

refactor: simplify app orchestration

Keep commits small and descriptive.

13. Current Instruction for Claude Code

You are currently working in Plan Mode unless explicitly told otherwise.

Current priority:
Block 5 — Simplify App.tsx

Your task is to:

inspect the real current state of src/app/App.tsx

identify what responsibilities still remain there

explain which ones should stay

explain which ones could be simplified or extracted

propose the minimum safe scope for Block 5

mention concrete files to modify or create only if truly necessary

list risks

provide a functional verification checklist

Important constraints:

do not implement changes yet unless explicitly asked

do not change behavior

do not introduce unnecessary architecture

keep the refactor incremental and safe

base all analysis on the real current repo state