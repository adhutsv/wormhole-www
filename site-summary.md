# Wormhole Site — TanStack Router + Vite + Tailwind

## Tech Stack
- **Framework**: TanStack Router (file-based routing, type-safe) on Vite + React
- **Styling**: Tailwind CSS v4 with Inter + JetBrains Mono fonts
- **Deploy**: Cloudflare Pages at `wormhole.menuvlog.com`

## Why TanStack Router instead of TanStack Start
TanStack Start (Vinxi-based) proved unreliable from scratch — the Vinxi + Nitro integration
didn't pick up route files despite correct TanStack Router plugin config. Vite + TanStack Router
provides the same file-based routing, type safety, and code splitting without the SSR complexity.
For a static marketing site, SSR is unnecessary overhead.

## Routes
- `/` — Landing page (hero, how it works, supported services, architecture)
- `/privacy` — Privacy policy
- `/terms` — Terms of service

## Design
- Dark theme (stone-950 background) inspired by weaviate.io
- Purple-to-blue gradient accent (violet-500 → blue-500)
- Custom SVG icons for all services
- Responsive layout

## Files Created
- `index.html` — entry point with fonts, favicon
- `app/main.tsx` — React + TanStack Router bootstrap
- `app/routes/__root.tsx` — root layout
- `app/routes/index.tsx` — landing page with all sections and icons
- `app/routes/privacy.tsx` — full privacy policy
- `app/routes/terms.tsx` — full terms of service
- `app/app.css` — Tailwind CSS v4 imports + prose overrides
- `vite.config.ts` — Vite with React + TanStack Router + Tailwind plugins
- `wrangler.jsonc` — Cloudflare Pages config
- `tsconfig.json` — TypeScript config
- `public/favicon.svg` — wormhole icon (concentric circles with gradient)

## Build Output
```
dist/index.html                    1.01 kB
dist/assets/index-D3_a3W0N.css    14.54 kB (3.60 kB gzip)
dist/assets/terms-Bai0pr3U.js      2.93 kB (1.21 kB gzip)
dist/assets/privacy-DrANaCVX.js    3.36 kB (1.37 kB gzip)
dist/assets/index-CBN8-Zhb.js     10.21 kB (3.49 kB gzip)
dist/assets/index-DBXAm7up.js    285.28 kB (90.57 kB gzip)
```

## What Still Needs Doing
1. OAuth scope justification document (separate task)
2. YouTube demo script (separate task)
3. Deploy to `wormhole.menuvlog.com` (needs domain config in Cloudflare)
4. Add OG image SVG
5. Per-page `<title>` tags (currently all pages share the home title — needs Helmet or similar for SPA)
