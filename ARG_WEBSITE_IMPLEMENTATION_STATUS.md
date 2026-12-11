# ARG Website — Implementation Status

## Stack & Architecture
- **Frontend**: React 18, TypeScript, Vite 6, Tailwind CSS, React Router v6, Framer Motion, GSAP (`ScrollTrigger`), Lucide Icons.
- **3D & WebGL**: Three.js, `@react-three/fiber`, `@react-three/drei`, custom GLSL shaders (`src/three/shaders.ts`), FBO fluid simulation (`src/three/FluidFBO.ts`), adaptive performance guard (`src/three/WebGLGuard.tsx`).
- **Blender Assets**: `public/models/arg-insignia-v3.glb` and `public/models/arg-quantum-core.glb`.

## Implemented Pages & Interactive Modules
- **Homepage (`/`)**: Cinematic 3D opening (skippable, respects `prefers-reduced-motion`), Hero Environment, Corporate Universe division switcher + `CorporateEcosystemExplorer`, Global Intelligence Network 3D globe, `$1.2T` Financial Institution chart + Aether Labs milestones, Aether Labs Spotlight, Research/Newsroom/Careers briefing, and Legacy Atrium.
- **Aether Labs Portal (`/portfolio/aether-labs` + 3 product sub-routes)**: Full corporate profile, 8-dimension Pitch Deck Analyzer explorer, Watchlists & Monitoring explorer, filterable India-first Source Methodology, proposed commercial model (`₹499/mo` & B2B), and preserved historical planning scenario matrix.
- **Institution & Governance**: `/about` (with restrained 3D `InsigniaAccentStage`), `/founders-vision`, `/leadership`, `/governance`.
- **Businesses & Technology**: `/businesses`, `/businesses/:slug` (supports both `/businesses/arg-*` and short aliases like `/businesses/ai`), `/technology` (with `TechnologyArchitectureExplorer`), `/ventures`.
- **Footprint, Research, Sustainability, Talent, IR, Newsroom, Contact**: `/global-presence` (with theme-aware `GlobalMap`), `/research` & `/research/:slug`, `/sustainability`, `/careers` & `/careers/:roleId`, `/investors` (`/investor-relations` alias), `/newsroom` & `/newsroom/:slug`, `/contact`.
- **Global Controls**: `AppearancePanel` (Theme/Accent/Typography + Reset) and `SearchModal` (indexes pages, divisions, Aether Labs products, `THE MAGNATE`, tech, research, jobs, newsroom, and global hubs).

## Distinction Between Implemented, Demonstration & Scenario Features
- **Implemented Client-Side**: Routing, search, theme/accent/typography switching & `localStorage` persistence, interactive explorers, filters, and form validation UI.
- **Demonstration / Future-State Concepts**: `THE MAGNATE`, Aether Intelligence Terminal / Pitch Deck Analyzer / Portfolio Analyzer workflows, `$1.2T` 2045 valuation model, Aether historical planning scenarios, global hub network, and inquiry/application submission confirmations (no backend persistence or live market feeds).
