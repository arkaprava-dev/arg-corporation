# ARG Website — Route & Link Audit

## 1. Implemented Routes (`src/App.tsx`)
| Route | Page / Module | Verification Status |
|---|---|---|
| `/` | `HomePage` (Hero, Corporate Ecosystem Explorer, Global Network, `$1.2T` Institution, Aether Spotlight, Research/News/Careers, Legacy) | Browser tested (Light & Dark, Desktop & Mobile) |
| `/about` | `AboutPage` + `InsigniaAccentStage` | Browser tested (Dark Theme) |
| `/founders-vision` | `FoundersVisionPage` | Built & routed |
| `/leadership` | `LeadershipPage` | Built & routed |
| `/governance` | `GovernancePage` | Built & routed |
| `/businesses` | `BusinessesPage` | Built & routed |
| `/businesses/:slug` | `DivisionDetailPage` (`arg-technologies`, `arg-ai`, `arg-interactive`, `arg-ventures`, `arg-research`, `aether-labs` + short aliases `technologies`, `ai`, `interactive`, `ventures`, `research`, `aether`) | Browser tested (`/businesses/arg-ai`, `/businesses/arg-research`, `/businesses/arg-interactive`) |
| `/portfolio/aether-labs` | `AetherLabsPage` (`overview`) | Browser tested (Light & Dark) |
| `/portfolio/aether-labs/intelligence` | `AetherLabsPage` (`intelligence`) | Browser tested (Light Theme) |
| `/portfolio/aether-labs/pitch-deck-analyzer` | `AetherLabsPage` (`pitch-deck-analyzer`) | Browser tested (Light Theme) |
| `/portfolio/aether-labs/portfolio-analyzer` | `AetherLabsPage` (`portfolio-analyzer`) | Built & routed |
| `/technology` | `TechnologyPage` + `TechnologyArchitectureExplorer` | Browser tested (Light Theme) |
| `/ventures` | `VenturesPage` | Built & routed |
| `/global-presence` | `GlobalPresencePage` + `GlobalMap` | Built & routed |
| `/research`, `/research/publications` | `ResearchPage` | Browser tested (Light Theme category filtering) |
| `/research/:slug` | `ResearchArticlePage` | Built & routed |
| `/sustainability` | `SustainabilityPage` | Built & routed |
| `/careers`, `/careers/:roleId` | `CareersPage`, `CareerDetailPage` | Built & routed |
| `/investors`, `/investor-relations` | `InvestorsPage` | Browser tested (Light & Dark) |
| `/newsroom`, `/newsroom/:slug` | `NewsroomPage`, `NewsArticlePage` | Built & routed |
| `/contact` | `ContactPage` | Browser tested (Light Theme validation + demo submit) |

## 2. Navigation, Links & Interactive Controls
- **Dead Link Scan**: `0` occurrences of `href="#"`, empty `href=""`, or empty `onClick` handlers across `src/`.
- **Header Mega-Menu (`Navbar.tsx`) & Footer (`Footer.tsx`)**: All links resolve to active React Router routes, including `/portfolio/aether-labs` and its product sub-routes.
- **Search (`SearchModal.tsx`)**: Indexes static pages, 6 ecosystem divisions, Aether Labs products, `THE MAGNATE` concept, 9 technology domains, research monographs, careers, newsroom entries, and global hubs.
- **Forms**: Contact inquiry form validates required fields locally and logs a demonstration routing reference (`DESK-INV-2045-4147`) without fabricating live backend transmission.
