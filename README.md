# THE WEEKND — INTO THE NIGHT
### An Immersive Interactive Web Experience

---

## Tech Stack

- **React 18** + Vite
- **Three.js** (r160) — WebGL 3D scenes
- **GSAP 3** + ScrollTrigger — scroll animations & transitions
- **CSS Modules** — scoped, era-specific theming
- Google Fonts: Bebas Neue, Space Mono, Cormorant Garamond

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
weeknd-react/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              # App entry point
    ├── App.jsx               # Root component — state, era detection, layout
    ├── App.module.css
    ├── data/
    │   └── eras.js           # All 8 era configs (colors, geometry, tracklists, quotes)
    ├── styles/
    │   └── globals.css       # Reset & global CSS variables
    └── components/
        ├── ThreeScene.jsx    # Three.js canvas — 8 unique geometries, particles, lighting
        ├── Hero.jsx          # Full-screen cinematic intro with GSAP parallax
        ├── EraSection.jsx    # Per-era layout: text + AlbumCover with GSAP reveals
        ├── AlbumCover.jsx    # Real cover art + CSS fallback art per era
        ├── NavBar.jsx        # Fixed nav with era dot navigation
        ├── ViewToggle.jsx    # 2D ↔ 3D mode toggle button
        ├── ScrollProgress.jsx # Left-edge scroll indicator (color-synced to era)
        ├── CursorGlow.jsx    # Radial cursor glow (color-synced to era)
        ├── Grain.jsx         # Animated film grain overlay
        └── Footer.jsx
```

---

## Era System

Each era in `src/data/eras.js` carries:

| Property | Purpose |
|----------|---------|
| `primary` | Main era color (CSS var, mesh color, glow) |
| `accent` | Secondary/muted tone |
| `bg` | Scene background color |
| `glow` / `borderColor` / `shadowColor` | Cover frame & cursor styling |
| `geometry` | Three.js shape key (`sphere_wire`, `torusKnot`, `icosahedron`…) |
| `wireframe` | Render mesh as wireframe |
| `coverUrl` | Wikipedia album art URL (falls back to CSS art if image fails) |
| `tracks` | Tracklist array |
| `quote` | Signature lyric |

---

## Eras Covered

| # | Era | Primary Color |
|---|-----|--------------|
| I | Trilogy (2011–2012) | `#e0e0e0` — monochrome |
| II | Kiss Land (2013) | `#00ff7f` — emerald neon |
| III | Beauty Behind the Madness (2015) | `#ffe600` — yellow spotlight |
| IV | Starboy (2016) | `#e10430` — spanish red |
| V | My Dear Melancholy, (2018) | `#d4500a` — burnt orange |
| VI | After Hours (2020) | `#ff1744` — neon red |
| VII | Dawn FM (2022) | `#7b2fbe` — deep purple |
| VIII | Hurry Up Tomorrow (2025) | `#dc143c` — crimson |

---

## Key Interactions

- **Scroll** — Drives era transitions, GSAP reveals, hero parallax
- **◈ ENTER 3D** button — Hides 2D content, fills viewport with Three.js scene
- **Nav dots** — Click to jump to any era
- **Mouse** — Subtle camera tracking on 3D scene, cursor glow follows pointer
- **Album cover** — Hover to lift + tilt; loads real art, falls back to per-era CSS art

---

## Customization

To add/change era colors, open `src/data/eras.js` and edit any era object.  
To swap geometries, add to the `GEOMETRIES` map in `ThreeScene.jsx`.  
To add your own cover images, replace `coverUrl` with a local path in `/public/`.

---

*XO — Abel Tesfaye — 2011–2025*
