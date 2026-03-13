# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Dev Commands

```bash
npm run dev        # Start Vite dev server
npm run build      # TypeScript check + Vite production build (tsc -b && vite build)
npm run preview    # Serve production build locally
```

No test runner is configured. No linter is configured.

## Architecture

**React 19 + Vite PWA** — a mobile-first dirty talk practice app. No backend, no telemetry. All persistence is browser-only via localStorage.

### Routing
State-based routing via Zustand `currentPage` string in `src/App.tsx` (switch/case). No react-router. Four pages: `home`, `category`, `explore`, `favorites`.

### State Management
Single Zustand store at `src/store/useAppStore.ts` with `persist` middleware. Persisted to localStorage under key `saucy-sidekick-store`. Only `favorites`, `activeCategories`, `activeTone`, and `selectedIntensity` are persisted; `dismissedIds` and `currentPage` are session-only.

### Data Flow
Cards live in `src/data/cards.json` grouped by intensity level (mild/spicy/dirtySlut). `src/lib/loadCards.ts` hydrates them with IDs (`{intensity}-{index}`). `src/hooks/useFilteredCards.ts` provides two memoized hooks (`useFilteredCards` for explore, `useFilteredFavorites` for favorites) that filter by active categories/tone and shuffle via Fisher-Yates.

### Swipe Gestures
Custom `src/hooks/useSwipe.ts` uses PointerEvents API (supports touch + mouse). Tracks drag delta via refs to avoid stale closures. Threshold-based dismiss with fly-off animation; spring-back if under threshold.

### Styling
Tailwind CSS v4 via `@tailwindcss/vite` plugin. All design tokens defined in `src/app.css` using `@theme` directive — dark-only palette (void/abyss/plum/orchid/fuchsia/rose/blush/cream). Custom `@utility` classes: `glow-card`, `glow-accent`, `glow-intense`, `gradient-text`, `glass`.

### PWA
Configured in `vite.config.ts` via `vite-plugin-pwa`. Fullscreen display, portrait orientation, auto-updating service worker. Workbox caches all static assets + place.dog images. Base path is `/saucy-sidekick/` for GitHub Pages.

### Deployment
GitHub Actions workflow at `.github/workflows/deploy.yml` builds and deploys to GitHub Pages on push to `main`. The `base` in `vite.config.ts` must match the repo name.

## Key Constraints
- **No backend** — all data is local JSON + localStorage
- **No telemetry/analytics** — privacy-first, user must be informed data stays on-device
- **Mobile-first** — `max-w-lg` container, big touch targets, safe-area insets
- Card data updates are done by editing `src/data/cards.json` directly
