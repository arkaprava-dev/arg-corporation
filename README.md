# ARG Corporation — Digital Headquarters (2045 Scenario)

> **Engineering the Next Era of Civilization.**

An interactive, multi-route corporate digital headquarters for **ARG Corporation (`ARG Co.`)**, built as a future-state 2045 technology and investment holding institution. Developed across **Odyssey 1.0 – 7.0**, the platform combines real-time WebGL/Three.js scenes, custom GLSL shaders, Blender 3D assets, an adaptive Light/Dark Appearance Studio, and interactive corporate & product explorers.

---

## Scenario & Financial Disclaimer

All corporate scale metrics, regional hub concepts, organizational milestones, and product workflows on this site represent a **fictional 2045 future-state scenario** and illustrative planning models — **not** present-day audited financial statements, live market feeds, or operational offices:

- **Illustrative 2045 Enterprise Valuation**: `USD 1.2 Trillion` (`$1.2T`)
- **Aether Labs Historical Planning Scenarios** *(kept distinct, not combined)*:
  - Initial ARR milestone discussed: `$2.0M`
  - Earlier valuation scenario: `$16–20M`
  - Later valuation scenario: `$116M`
  - Modeled ARG equity ownership assumption: `80%`

---

## Key Capabilities & Architecture

### 1. Adaptive Visual System & Appearance Studio
- **Three Environment Modes**: `Light` (**Bright Technology** — Arctic `#F4F9FF` canvas & daylight studio WebGL lighting), `Dark` (**Midnight Obsidian** — `#070D17` canvas & directional electric-blue WebGL), and `System` (`prefers-color-scheme`).
- **6 Accent Presets**: `Arctic Blue`, `Electric Cyan`, `Titanium Silver`, `Violet Quantum`, `Emerald Signal`, `Midnight Blue`.
- **5 Typography Presets**: `Inter`, `Manrope`, `Space Grotesk`, `Sora`, `IBM Plex Sans` (paired with `Instrument Serif` & `IBM Plex Mono`).
- **Persistence**: Saved automatically in `localStorage` (`arg_appearance_v6`).

### 2. Intentional 3D & Visual Effects
- **Liquid Chrome & Signature 3D**: Custom Blender assets (`public/models/arg-insignia-v3.glb`, `public/models/arg-quantum-core.glb`) paired with theme-reactive GLSL shaders (`src/three/shaders.ts`).
- **Liquid Glass**: Frosted crystalline (Light) and smoked (Dark) surfaces for navigation, search, badges, and floating controls.
- **Morphing Division Worlds**: Six distinct 3D environments (`DivisionStage3D.tsx`) for ARG Technologies, ARG AI, ARG Interactive, ARG Ventures, ARG Research, and Aether Labs.
- **Global Intelligence Network**: Interactive 3D Fresnel globe & 2D SVG footprint projection (`IntelligenceNetwork.tsx`, `GlobalMap.tsx`).

### 3. Corporate Universe & Interactive Explorers
- **Corporate Ecosystem Explorer** (`src/components/corporate/CorporateEcosystemExplorer.tsx`): Interactive holding map linking **ARG Corporation** to its 5 operating divisions and **Aether Labs**.
- **Technology Architecture Explorer** (`src/components/corporate/TechnologyArchitectureExplorer.tsx`): Layered `L0–L3` stack connecting ARG Research, ARG Technologies, ARG AI, ARG Interactive, and Aether Labs.
- **Aether Labs Product Portal** (`/portfolio/aether-labs`):
  - **Aether Intelligence Terminal** (`/portfolio/aether-labs/intelligence`)
  - **Pitch Deck Analyzer** (`/portfolio/aether-labs/pitch-deck-analyzer`) — 8-dimension diligence workflow
  - **Portfolio Analyzer & Watchlists** (`/portfolio/aether-labs/portfolio-analyzer`)
  - Grounded in **"Always Cited. Always Verifiable."** with an India-first public-source methodology (`SEBI`, `MCA`, `Y Combinator`, `TechCrunch`, `arXiv`).
- **ARG Interactive — THE MAGNATE**: Featured as a planned/illustrative finance and economic-life simulation concept.

---

## Tech Stack

- **Core**: React 18, TypeScript, Vite 6, React Router v6, Tailwind CSS
- **3D & Motion**: Three.js, `@react-three/fiber`, `@react-three/drei`, custom GLSL shaders, GSAP (`ScrollTrigger`), Framer Motion, Lenis
- **Icons**: Lucide React

---

## Local Development

```bash
npm install
npm run dev
```

Production build & local preview:

```bash
npm run build
npm run preview
```

---

## Project Documentation

- [`ARG_CORPORATE_MASTER_CONTEXT.md`](./ARG_CORPORATE_MASTER_CONTEXT.md) — Corporate identity, divisions, Aether Labs strategy, and design tokens
- [`ARG_WEBSITE_IMPLEMENTATION_STATUS.md`](./ARG_WEBSITE_IMPLEMENTATION_STATUS.md) — Implemented pages, modules, and scenario vs. live boundaries
- [`ARG_WEBSITE_ROUTE_AND_LINK_AUDIT.md`](./ARG_WEBSITE_ROUTE_AND_LINK_AUDIT.md) — Complete route inventory, search index, and link verification
- [`ARG_WEBSITE_VISUAL_AUDIT.md`](./ARG_WEBSITE_VISUAL_AUDIT.md) — Browser QA, theme contrast audit, and visual refinements
- [`ARG_BRAND_BIBLE.md`](./ARG_BRAND_BIBLE.md) & [`ARG_DESIGN_SYSTEM.md`](./ARG_DESIGN_SYSTEM.md) — Brand & design specifications
