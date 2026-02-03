# GEMINI.md - Project Constitution

## Project Overview
**Bespoke Clothing** - A high-performance, agentic-first e-commerce website for a luxury bespoke clothing brand.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 14 (App Router) |
| **Styling** | Tailwind CSS |
| **Icons** | Lucide React |
| **Payments** | Stripe (Payment Elements) |
| **Deployment** | Cloudflare Pages (via `@cloudflare/next-on-pages`) |
| **Language** | TypeScript (Strict Mode) |

---

## Vibe Profile

### Aesthetic Pillars
- **Editorial** - Large imagery, magazine-style layouts
- **Minimalist** - Clean whitespace, focused content
- **Fast** - Zero layout shifts, smooth transitions

### Typography Hierarchy
- Headlines: Bold, large, impactful
- Body: Clean, readable, generous line-height
- Accents: Subtle, understated elegance

### Visual Rules
1. No layout shifts (CLS = 0)
2. Smooth CSS transitions (200-300ms ease-out)
3. Large, high-quality imagery as hero elements
4. Generous whitespace
5. Monochromatic base with subtle accent colors

---

## Architecture Principles

### Component Organization (Atomic Design)
```
src/
├── components/
│   ├── atoms/          # Button, Input, Badge, Icon
│   ├── molecules/      # ProductCard, FilterChip, CartItem
│   ├── organisms/      # Header, Footer, ProductGrid, Cart
│   └── templates/      # PageLayout, CheckoutLayout
├── app/                # Next.js App Router pages
├── lib/                # Utilities, API clients, helpers
├── types/              # TypeScript type definitions
├── hooks/              # Custom React hooks
└── context/            # React context providers
```

### TypeScript Rules
- **Strict mode enabled** - No `any` types
- **Explicit return types** - All functions must declare returns
- **Interface over type** - Use interfaces for object shapes
- **Zod validation** - Runtime validation for API responses

---

## Data Model

### Product Schema
```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in cents
  currency: string;
  category: 'tops' | 'bottoms' | 'outerwear' | 'accessories';
  sizes: Size[];
  images: ProductImage[];
  inStock: boolean;
  createdAt: string;
}

interface Size {
  name: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  available: boolean;
}

interface ProductImage {
  url: string;
  alt: string;
  width: number;
  height: number;
  isPrimary: boolean;
}
```

---

## Routing Strategy

| Route | Purpose |
|-------|---------|
| `/` | Home - Hero section with latest collection |
| `/shop` | Gallery - Grid view with filtering |
| `/shop/[category]` | Category filtered view |
| `/product/[id]` | Product detail page |
| `/cart` | Shopping cart |
| `/checkout` | Stripe checkout |
| `/checkout/success` | Order confirmation |

---

## Performance Targets

| Metric | Target |
|--------|--------|
| LCP | < 2.5s |
| FID | < 100ms |
| CLS | 0 |
| TTI | < 3.5s |

---

## Development Commands

```bash
# Development
npm run dev

# Build for Cloudflare
npm run pages:build

# Preview Cloudflare build
npm run preview

# Deploy to Cloudflare
npm run deploy
```
