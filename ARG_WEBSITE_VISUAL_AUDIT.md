# ARG Website — Visual Audit

## 1. Visual Hierarchy & Odyssey 7.0 Refinements
- **Fluid Effects Restrained**: In `src/components/three/LiquidTransitionEngine.tsx`, background particle counts were reduced (`480` mobile / `1200` desktop), chrome morph amplitude and rotation speeds were lowered, and mid-page scale recedes cleanly (`0.28`) so editorial content and Blender models remain the focal point.
- **Blender Assets Preserved**: `public/models/arg-insignia-v3.glb` (`CinematicOpening`, `InsigniaAccentStage` on `/about`) and `public/models/arg-quantum-core.glb` (`DivisionStage3D`) render with theme-reactive lighting (`city` preset in Light mode, `studio` in Dark mode).

## 2. Theme & Contrast Verification
- **Light Theme ("Bright Technology")**: `#F4F9FF` Arctic canvas, `#10243B` navy ink, frosted crystalline glass surfaces, and soft blue WebGL lighting.
- **Dark Theme ("Midnight Obsidian")**: `#070D17` obsidian-midnight background, `#F2F7FF` platinum ink, smoked glass, and electric-blue directional lighting.
- **Resolved Visual Defects**:
  - `ScenarioBadge` updated from dark `#0B0D12/80` pill to theme-reactive `.surface-smoked-glass`.
  - `/investors` Light Theme summary strip (`2045E`, `$214.0B`, `$73.9B`, `$1.2T`) and active year pill updated for crisp dark-navy contrast.
  - `AppearancePanel` backdrop frost strengthened (`94–96%` alpha + `28px` blur) to eliminate mobile hero text bleed-through.

## 3. Browser Evidence & Captured Screenshots
All screenshots were captured from the live production preview (`http://localhost:4173/`) with `0` console errors and `0` failed network requests:
- **Latest Host-Verified Screenshot (`/contact` Demonstration Confirmation, Light Theme)**:
  `C:/Users/Arkaprava Chattaraj/.gemini/antigravity/brain/11e69d58-f818-412c-8cf5-311ed404f9e0/browser_evidence/f090253b-50ab-40ad-88cf-7231105e03d7/final_step_89.png`
- **Homepage Corporate Ecosystem Explorer (Light Theme)**:
  `C:\Users\Arkaprava Chattaraj\.gemini\antigravity\brain\f090253b-50ab-40ad-88cf-7231105e03d7\browser_sandbox\screenshots\step_69_shot_1.png`
- **Aether Labs Portal (Light & Dark Themes)**:
  `C:\Users\Arkaprava Chattaraj\.gemini\antigravity\brain\f090253b-50ab-40ad-88cf-7231105e03d7\browser_sandbox\screenshots\step_72_shot_1.png`, `step_72_shot_2.png`
- **ARG Interactive — THE MAGNATE Concept (Light Theme)**:
  `C:\Users\Arkaprava Chattaraj\.gemini\antigravity\brain\f090253b-50ab-40ad-88cf-7231105e03d7\browser_sandbox\screenshots\step_77_shot_1.png`
- **Technology Stack Explorer (Light Theme)**:
  `C:\Users\Arkaprava Chattaraj\.gemini\antigravity\brain\f090253b-50ab-40ad-88cf-7231105e03d7\browser_sandbox\screenshots\step_80_shot_1.png`
- **Mobile `390x844` Light Theme Appearance Studio**:
  `C:/Users/Arkaprava Chattaraj/.gemini/antigravity/brain/11e69d58-f818-412c-8cf5-311ed404f9e0/browser_evidence/f090253b-50ab-40ad-88cf-7231105e03d7/final_step_59.png`

## 4. Recommended Next Improvements
- Code-split `three` chunking via `manualChunks` in `vite.config.ts` if smaller initial 3D bundle sizes are desired.
- Expand individual interactive case-study simulations inside `/portfolio/aether-labs/portfolio-analyzer` if connecting a live data source later.
