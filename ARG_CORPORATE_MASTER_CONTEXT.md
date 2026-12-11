# ARG Corporation — Corporate Master Context

## 1. Corporate Identity (2045 Future-State Scenario)
- **Official Name**: ARG Corporation (`ARG Co.`)
- **Primary Statement**: *Engineering the Next Era of Civilization.*
- **Founder & Chairman (2045 Scenario)**: Arkaprava Chattaraj
- **Positioning**: Global technology and investment holding institution operating across software/cloud infrastructure, machine intelligence, interactive worlds & simulation, venture capital, and fundamental research.
- **Illustrative Future-State Scenario Valuation**: `USD 1.2 Trillion` (`$1.2T`), explicitly labeled across the platform as a fictional 2045 scenario model rather than audited present-day disclosures.

## 2. Organizational Structure & Business Divisions
All division data is centralized in `src/data/divisions.ts`:
1. **ARG Technologies (`/businesses/arg-technologies`, alias `/businesses/technologies`)**: Enterprise software, deterministic operating systems (`ARG CoreOS Enterprise`), sovereign cloud (`ARG Strata Cloud`), and `Helios Compiler Suite`.
2. **ARG AI (`/businesses/arg-ai`, alias `/businesses/ai`)**: AI infrastructure (`Meridian Compute Grid`), neural-symbolic reasoning (`Axiom Reasoning Engine`), and interpretability/governance (`Sentinel Governance Layer`).
3. **ARG Interactive (`/businesses/arg-interactive`, alias `/businesses/interactive`)**: `Aethelgard Engine`, `Continuum Worlds`, `Chronos Twin Suite`, and **THE MAGNATE** (planned/illustrative finance & economic-life simulation featuring a living economy, banking, credit, loans & repayments, taxation, gig economy, and dynamic NPCs).
4. **ARG Ventures (`/businesses/arg-ventures`, alias `/businesses/ventures`)**: Permanent/patient capital, strategic acquisitions, `Frontier Core Fund`, and `ARG Forge Incubator` (`$148.0B` scenario AUM).
5. **ARG Research (`/businesses/arg-research`, alias `/businesses/research`)**: Long-horizon scientific and systems research (`Quantum Photonic Interconnect`, `Post-Silicon Neuromorphic Compute`), linked to `/research`.

## 3. Aether Labs Strategy & Product Ecosystem
Centralized in `src/data/aetherLabs.ts` and exposed across `/portfolio/aether-labs` and sub-routes:
- **Positioning**: *An intelligence terminal for understanding the world of technology, markets, startups and emerging industries.*
- **Information Philosophy**: **Always Cited. Always Verifiable.** Separates published primary public sources from AI-assisted analytical summaries.
- **India-First & Global Public Sources**: SEBI public disclosures, MCA public registry information, Y Combinator resources, TechCrunch reporting, arXiv preprints, and official announcements (no privileged access or unlicensed live market feeds claimed).
- **Core Products**:
  - **Aether Intelligence Terminal** (`/portfolio/aether-labs/intelligence`)
  - **Pitch Deck Analyzer** (`/portfolio/aether-labs/pitch-deck-analyzer`) — 8-dimension diligence workflow (Business Model, Market Opportunity, Competitive Landscape, Financial Assumptions, Revenue Model, Team & Execution, Investment Risks, Strategic Positioning)
  - **Portfolio Analyzer & Watchlists** (`/portfolio/aether-labs/portfolio-analyzer`)
- **Proposed Commercial Assumptions**: `₹499 / month` individual tier assumption, B2B Intelligence API, Bulk Reports, Enterprise Access / white-label concepts.
- **Preserved Historical Planning Scenarios** (kept distinct from one another and not combined into audited financials):
  - Initial ARR milestone discussed: `$2.0M`
  - Earlier valuation scenario: `$16–20M`
  - Later valuation scenario: `$116M`
  - Modeled ARG ownership assumption: `80%`

## 4. Design System & Theme Architecture
Managed via `src/theme/ThemeProvider.tsx` and `src/index.css`:
- **Themes**: `Light` (`#F4F9FF` Arctic background, `#10243B` navy ink), `Dark` (`#070D17` Midnight Obsidian, `#F2F7FF` platinum ink), and `System` (`prefers-color-scheme`).
- **6 Accent Presets**: `Arctic Blue`, `Electric Cyan`, `Titanium Silver`, `Violet Quantum`, `Emerald Signal`, `Midnight Blue`.
- **5 Typography Presets**: `Inter`, `Manrope`, `Space Grotesk`, `Sora`, `IBM Plex Sans` (paired with `Instrument Serif` & `IBM Plex Mono`).
- **Persistence**: Saved to `localStorage` (`arg_appearance_v6`).
