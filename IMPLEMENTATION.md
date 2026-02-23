# SSR Funding Page with Fragment Endpoints

This project implements a "Funding you need to fulfill your mission" page in Next.js with Server-Side Rendering (SSR), and exposes individual card sections as HTML fragment endpoints that can be embedded in other apps.

## Architecture Overview

### Full Page (`/`)
The main page serves the complete funding section with three cards rendered server-side by Next.js:
- Grant Support Office
- State and Local Government Contracts
- Payment Solutions

### Fragment Endpoints
Each card is also available as an isolated HTML fragment at dedicated API endpoints:
- `GET /api/fragments/grant-support`
- `GET /api/fragments/government-contracts`
- `GET /api/fragments/payment-solutions`

## Fragment Modes

Each fragment endpoint supports two modes via query parameter:

### Mode 1: Full HTML Document (default)
```
GET /api/fragments/grant-support
```
Returns a complete HTML document with:
- DOCTYPE declaration
- HTML structure with head/body
- Tailwind CSS CDN included
- Absolute URLs for images and links

**Use case:** Embedding in an `<iframe>` from any domain

### Mode 2: Card-Only Markup
```
GET /api/fragments/grant-support?mode=card-only
```
Returns just the card markup without HTML wrapper:
- No DOCTYPE or html/body tags
- No Tailwind CDN (consumer must provide styles)
- Absolute URLs for images and links

**Use case:** Server-side fetch + `dangerouslySetInnerHTML` injection in another React app

## How to Consume Fragments

### Approach 1: iframe (Safest, Zero Style Conflicts)

```html
<iframe
  src="https://your-app.com/api/fragments/grant-support"
  style="border: none; width: 100%; height: 500px;"
  title="Grant Support Office"
  loading="lazy"
></iframe>
```

**Benefits:**
- Complete style isolation (no CSS conflicts)
- Works from any domain
- No CORS complexity required for iframes
- Browser handles sandboxing automatically

### Approach 2: Server-Side Fetch (Next.js to Next.js)

In your consuming Next.js app, create a Server Component:

```tsx
// app/components/EmbeddedFundingCard.tsx
export async function EmbeddedGrantCard() {
  const res = await fetch(
    "https://your-funding-app.com/api/fragments/grant-support?mode=card-only",
    { next: { revalidate: 60 } } // ISR: cache for 60 seconds
  );
  const html = await res.text();

  return (
    <div className="funding-card-wrapper">
      <style>{`
        /* Import Tailwind or provide custom styles for the fragment */
        @import url('https://cdn.tailwindcss.com');
      `}</style>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
```

**Benefits:**
- Fragment HTML rendered in initial page load (no client-side fetch)
- Can cache with ISR (Incremental Static Regeneration)
- Full control over styling and layout
- No CORS issues (server-to-server communication)

### Approach 3: Client-Side Fetch (React Component)

```tsx
// components/FundingCardEmbed.tsx
import { useEffect, useState } from "react";

export function FundingCardEmbed({ cardId }: { cardId: string }) {
  const [html, setHtml] = useState("");

  useEffect(() => {
    fetch(`https://your-funding-app.com/api/fragments/${cardId}?mode=card-only`)
      .then((r) => r.text())
      .then(setHtml);
  }, [cardId]);

  return (
    <div>
      <style>{`@import url('https://cdn.tailwindcss.com');`}</style>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
```

**Benefits:**
- Flexible, works in any JavaScript framework
- Can be loaded on-demand

**Drawbacks:**
- Requires client-side JavaScript
- Extra network request after page load
- CORS must be configured on server

## CORS Configuration

Fragment endpoints include CORS headers. Configure in `.env.local`:

```env
# Allow all origins (development only)
ALLOWED_ORIGIN=*

# Or restrict to specific origins (production)
ALLOWED_ORIGIN=https://app1.example.com,https://app2.example.com
```

In the code, the environment variable is read from `process.env.ALLOWED_ORIGIN`.

## File Structure

```
src/
├── app/
│   ├── layout.tsx                          # Root layout
│   ├── page.tsx                            # Full funding page (/), renders FundingSection
│   └── api/fragments/
│       ├── grant-support/route.ts          # GET /api/fragments/grant-support
│       ├── government-contracts/route.ts   # GET /api/fragments/government-contracts
│       └── payment-solutions/route.ts      # GET /api/fragments/payment-solutions
│
├── components/
│   └── funding/
│       ├── cards.config.ts                 # Card data configuration (single source of truth)
│       ├── FundingCard.tsx                 # Card component (used in full page)
│       └── FundingSection.tsx              # 3-card grid section
│
├── lib/
│   └── html-builder.ts                     # HTML generation functions (no React import)
│
└── public/images/                          # SVG placeholder images
    ├── grant-support.svg
    ├── government-building.svg
    └── payment-solutions.svg
```

## Key Implementation Details

### 1. Single Source of Truth
[cards.config.ts](src/components/funding/cards.config.ts) defines all card data. Both the full page and all fragment endpoints read from this single file, ensuring consistency.

### 2. HTML Generation (Not React Rendering)
[html-builder.ts](src/lib/html-builder.ts) generates plain HTML strings without using React's `renderToStaticMarkup`. This:
- Avoids Turbopack bundler issues with react-dom/server
- Makes fragments lightweight (no React bundle needed)
- Easier to inspect and modify HTML output
- Faster rendering

### 3. Fragment Routes
Each route handler ([grant-support/route.ts](src/app/api/fragments/grant-support/route.ts), etc.):
- Uses `export const runtime = "nodejs"` for Node.js environment
- Imports only data from cards.config, not React components
- Calls `generateCardHtml()` or `generateFragmentHtml()` from html-builder
- Returns raw HTML with appropriate CORS headers

### 4. Absolute URL Rewriting
The html-builder rewrites relative paths to absolute URLs:
- Image src: `/images/card.svg` → `http://localhost:3000/images/card.svg`
- Link href: `/funding/grant-support` → `http://localhost:3000/funding/grant-support`

This ensures fragments work correctly when embedded in external domains.

### 5. Tailwind CSS Handling
- Full fragments include `<script src="https://cdn.tailwindcss.com"></script>`
- Card-only fragments don't include Tailwind; consuming app must provide styles
- This keeps card-only responses lightweight for server-side injection

## Development

### Start Dev Server
```bash
npm run dev
```
Runs on `http://localhost:3000`

### Build for Production
```bash
npm run build
```
Creates optimized production build with pre-rendered pages and dynamic API routes.

### Test Fragment Endpoints

Full HTML:
```bash
curl http://localhost:3000/api/fragments/grant-support
```

Card-only markup:
```bash
curl "http://localhost:3000/api/fragments/grant-support?mode=card-only"
```

## Extending This Pattern

To add a new card:

1. Add entry to `FUNDING_CARDS` array in [cards.config.ts](src/components/funding/cards.config.ts)
2. Add image file to `public/images/`
3. Create new route file at `src/app/api/fragments/[new-card-id]/route.ts`
4. Update `getCardById("grant-support")` call with the new card ID

The rest works automatically!

## Environment Variables

- `NEXT_PUBLIC_BASE_URL` - Base URL for absolute URL rewriting in fragments (default: request origin)
- `ALLOWED_ORIGIN` - CORS Access-Control-Allow-Origin header value (default: "*")

## Performance Notes

- Fragment endpoints have `Cache-Control: public, max-age=60, stale-while-revalidate=300`
  - 60 second hard cache
  - 5 minute stale window for cache revalidation
  - Can be served by CDN edge nodes

- Full page uses `dynamic = "force-dynamic"` (rendered on each request)
  - Can be changed to ISR or static generation if needed

## Security Considerations

- CORS is configured to allow all origins by default (`*`)
  - For production, restrict to specific domains via `ALLOWED_ORIGIN` env var
- HTML content is escaped to prevent XSS when building strings
- Fragments are read-only (GET only, no mutation)

## Next Steps

1. **Replace placeholder SVGs** with real images of students, government buildings, and business people
2. **Configure CORS** to restrict access to known domains
3. **Set up CDN** for fragment endpoints for better global performance
4. **Create public documentation** for consuming apps to integrate fragments
5. **Add monitoring** to track fragment usage across consuming apps
