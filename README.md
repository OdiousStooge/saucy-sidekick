# Saucy Sidekick

Your playful companion for exploring and practicing dirty talk. Build confidence one swipe at a time.

A mobile-first PWA built with React 19, Vite, Tailwind CSS v4, and Zustand. Installable on your phone, runs fullscreen, works offline. **No accounts, no servers, no tracking** — everything stays in your browser.

## Quick Start

```bash
git clone https://github.com/<your-username>/saucy-sidekick.git
cd saucy-sidekick
npm install
npm run dev
```

Open [http://localhost:5173/saucy-sidekick/](http://localhost:5173/saucy-sidekick/) in your browser (mobile view recommended).

## PWA Icons

Before deploying, generate the PWA icons:

1. Open `generate-icons.html` in your browser
2. Right-click each canvas and **Save image as...**
3. Save to `public/pwa-192x192.png` and `public/pwa-512x512.png`

Or replace them with your own 192x192 and 512x512 PNG icons.

## How It Works

1. **Home** — Introduction with a privacy notice (all data stays on-device)
2. **Choose Your Level** — Pick an intensity: Mild, Spicy, or Dirty Slut
3. **Explore** — Swipe through randomized cards. Filter by category (multi-select) and tone (sub/dom). Tap the heart to save favorites
4. **Favorites** — Browse your saved cards with the same swipe and filter UX

Swipe a card in any direction to dismiss it. When you run out, hit **Shuffle Again** to reset.

## Adding / Editing Cards

All card data lives in `src/data/cards.json`. Each intensity level has a description and an array of lines:

```json
{
  "mild": {
    "description": "Mild (Level 1): Gentle, teasing...",
    "lines": [
      {
        "message": "Your line here.",
        "category": ["general"],
        "tone": "submissive"
      }
    ]
  }
}
```

**Categories:** `general`, `vaginal`, `oral`, `anal`, `butt stuff`, `cum` (a line can have multiple)

**Tones:** `submissive` or `dominant`

Edit the JSON, save, and the app picks up changes on next load. No build step needed during dev.

## Deploy to GitHub Pages

The repo includes a GitHub Actions workflow that auto-deploys on every push to `main`.

### First-time setup

1. Create the repo and push:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create saucy-sidekick --public --source=. --push
   ```
2. In your repo's **Settings > Pages**, set Source to **GitHub Actions**
3. Push to `main` — the workflow builds and deploys automatically

Your app will be live at `https://<your-username>.github.io/saucy-sidekick/`

### Deploying under a different repo name

If you rename the repo, update the `base` path in `vite.config.ts` to match:

```ts
base: '/your-new-repo-name/',
```

Also update `scope` and `start_url` in the PWA manifest within the same file.

## Installing as a PWA

Once deployed, visit the live URL on your phone:

- **Android (Chrome):** Tap the menu > **Add to Home screen** (or the install banner)
- **iOS (Safari):** Tap Share > **Add to Home Screen**

The app runs fullscreen with no browser chrome — feels like a native app.

## Privacy

Saucy Sidekick is designed to be private by default:

- **No backend** — zero network requests except loading the app itself (and the placeholder mascot image)
- **No analytics or telemetry** — nothing is tracked or sent anywhere
- **Browser-only storage** — favorites and filter preferences are saved to localStorage. Clearing your browser data wipes everything
- **Offline capable** — after first load, the service worker caches all assets so the app works without internet

## Tech Stack

| Dependency | Purpose |
|---|---|
| React 19 | UI framework |
| Zustand 5 | State management (~1.5KB gzipped) |
| Tailwind CSS 4 | Styling (build-time, zero runtime) |
| Vite 6 | Bundler + dev server |
| vite-plugin-pwa | Service worker + manifest generation |

**Total runtime JS beyond React: ~1.5KB.** No router, no animation library, no swipe library — just React, Zustand, and custom code.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Type-check and build for production (`dist/`) |
| `npm run preview` | Preview the production build locally |

## License

Private project. Do what you want with it but be responsible.
