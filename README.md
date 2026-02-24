# Multi-Brand Product Portal (Next.js 16 Monorepo) 

A scalable, multi-brand product portal built with Next.js 16 (App Router), React 19, and Turborepo.

The project demonstrates:
- Multi-brand architecture in a monorepo
- Config-driven UI customization
- Market-based routing
- Incremental Static Regeneration (ISR)
- Partial Pre-Rendering (PPR)
- Feature flags & mocked API switching
- Server-side authentication
- Strong TypeScript typing


## 🛠 Setup Instructions

### 1️⃣ Prerequisites
- Node.js ≥ 18
- pnpm ≥ 8

### 2️⃣ Install dependencies
From the repository root:
```bash
pnpm install
```
### 3️⃣ Run Locally (Development Mode)
Run a specific brand:
```bash
pnpm dev --filter=project-a
pnpm dev --filter=project-b
```
Or Run all apps:
```bash
pnpm dev
```

### 4️⃣ Build for Production
Build a specific brand:
```bash
pnpm build --filter=project-a
pnpm build --filter=project-b
```
Or build the entire monorepo:
```bash
pnpm build
```
### 5️⃣ Run Tests
```bash
pnpm run test
```

## 🏗 Architecture Decisions & Trade-Offs

### Monorepo Structure
```
apps/
  project-a/
  project-b/

packages/
  brand-config/
  constants/
  types/
  ui/
  utils/
```

### Why Monorepo?
- Avoid code duplication
- are UI and business logic safely
- Allow brand-specific customization
- Independent brand builds

## Brand Customization Strategy
Each brand injects its configuration once at the root layout:
```tsx
<BrandProvider config={projectAConfig}>
```
From there, all ared components consume configuration via useBrand().

## What is configurable?
- Theme (primary color)
- Layout (vertical vs horizontal)
- Visibility (category, stock)
- Feature flags (experimental API)

This ensures:
- No conditional branching scattered across components
- DRY architecture
- Centralized brand logic

## Market Routing
Each brand supports:
- /en
- /ca

## Data Fetching Strategy
The project uses server-first data fetching via the Next.js App Router.

### Products Page
- Product uffle on top 10 items
- SEO-friendly server-rendered output
  
### Partial Pre-Rendering (Next.js 16)
Products page splits static ell and streamed grid:
```tsx
<Suspense fallback={<GridSkeleton />}>
  <ProductGrid />
</Suspense>
```
Benefits:
- Faster initial HTML response
- Better perceived performance
- Modern Next 16 streaming pattern

## Cache Strategy

This project uses a layered caching approach combining React memoization, Next.js fetch caching, and Incremental Static Regeneration (ISR).

The goal is to:

- Avoid redundant fetches
- Improve performance
- Preserve SEO
- Keep build times controlled
- Demonstrate modern Next.js 16 data patterns

### 1️⃣ Request-Level Memoization (React `cache()`)

In the Product Detail page, data fetching is wrapped with React’s cache():
```js
const getProduct = cache(async (id: string) => {
  const res = await fetch(...);
  return res.json();
});
```
What this does
- Deduplicates calls to `getProduct()` within the same request
- Prevents double-fetching between:
  - `generateMetadata()`
  - The page component itself

This ensures that product data is fetched only once per render cycle.

⚠️ Important:
`cache()` is not persistent caching.
It memoizes per request only.

### 2️⃣ Next.js Fetch Cache + ISR

All product fetches use:
```js
fetch(url, {
  next: { revalidate: 300 },
});
```
And pages define:
```js
export const revalidate = 300;
```

What this provides
- API responses are cached across requests
- Pages are regenerated every 5 minutes
- Search engines always receive server-rendered HTML
- Product updates automatically propagate

This satisfies the requirement:
- Provide updated versions of the page every 5 minutes.

### 3️⃣ Hybrid Static + On-Demand Generation

In the Product Detail page:
```js
export async function generateStaticParams()
```
Only the first 10 products per market are pre-rendered.

Remaining product pages:
- Are generated on-demand
- Are cached via ISR
- Avoid long build times
- Keep static output size controlled

This is a balanced trade-off between:
- SEO coverage
- Performance
- Build scalability

## Authentication Strategy
- Server Actions
- HTTP-only cookies
- JSON-based credential validation
- Server-side conditional rendering

SEO is preserved because:
- Core product content is always server-rendered
- Only extended information is gated

Trade-off:
- Simple cookie-based auth (intentionally lightweight for assessment).

## Feature Flags & Mocked API
ProjectB includes:
```js
/api/experimental-products
```
Feature flag controls API switching:
```json
enableExperimentalAPI: true
```
This simulates:
- Controlled rollout
- Unreleased backend endpoint
- Brand-specific behavior


## Shared Component Architecture Approach
Shared components live in:
```
packages/ui
```

They are:
- Framework-agnostic
- Independent from Next.js
- Brand-config driven
- Strongly typed

### Example: ProductCard

Instead of duplicating ProductCard for each brand, layout and logic are controlled via config:
```tsx
productCard: {
  layout: "vertical" | "horizontal",
  showCategory: boolean
}
```
Behavior changes without modifying the component itself.

### Example: Button

Button styling adapts dynamically using:
```js
theme.primaryColor
```
No brand-specific button component exists.

###  Key Design Principle
- shared components are generic.
- Brand differences are configuration-driven.

This ensures:
- Scalability to more brands
- Clean separation of concerns
- Minimal duplication
- Easy future expansion

## 🧪 Testing Strategy

- Unit tests for ared UI components
- Integration test for authentication logic
- Brand layout behavior verification

Tests focus on:
- Config-driven rendering
- Business logic validation
- Component isolation

## 🏁 Summary

This implementation focuses on:
- DRY architecture
- Strong typing
- Clean separation of concerns
- Modern Next.js 16 features
- Config-driven brand scalability
- Production-oriented thinking
