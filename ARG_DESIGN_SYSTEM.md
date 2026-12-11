# ARG CORPORATION — ODYSSEY 5.0: LIQUID DESIGN LANGUAGE

## 1. MATERIAL TAXONOMY
- **Liquid Chrome**: Mirror-grade obsidian-silver metallic shader (`#0A0D14` base shadows -> `#E2E8F0` specular crests -> `#3B82F6` grazing Fresnel edge), animated by 3D Simplex curl displacement + FBO cursor wake.
- **Liquid Glass**: Translucent smoked glass (`backdrop-filter: blur(28px)`, organic `border-radius` curves, subtle iridescent top edge specular rim, zero boxy sharp SaaS cards).
- **Organic Geometry**: Metaball-like soft deformations, continuous NURBS/Mobius ribbons, parametric arcs, and GPU particle clouds morphing seamlessly across scroll states.

## 2. MOTION & SCROLL CHOREOGRAPHY
- **Inertial Scroll Engine**: `Lenis` smooth scrolling synchronized with `gsap.registerPlugin(ScrollTrigger)`.
- **Persistent WebGL Canvas**: Full-viewport fixed/sticky `FluidUniverseCanvas` underneath the Homepage scenes, continuously transforming geometry, camera position, lighting color temperature, and particle organization as the visitor scrolls (`progress 0.0 -> 1.0`).
- **Cursor-Responsive Fluidity**: Live FBO ripple buffer (`FluidFBO.ts`) injects pointer velocity into both shader backgrounds and metallic mesh normal perturbation.

## 3. FLUID TYPOGRAPHY SYSTEM
- Headline Display: `Plus Jakarta Sans` (`font-light`, `-0.04em` tracking, `clamp(2.5rem, 6.2vw, 6.25rem)`).
- Editorial Serif Accent: `Instrument Serif` italic for lyrical contrast and legacy statements.
- Telemetry & Financial Numerals: `IBM Plex Mono` (`tabular-nums`), strictly formatted (`$1.2T`, `$116M`, `$2.0M`, `80%`).
- Kinetic Mask Reveals: Line-by-line smooth vertical mask clips (`overflow-hidden` -> `y: 100% -> 0%`) + subtle scroll-linked tracking/opacity cadence.

## 4. COLOR DISCIPLINE
- Primary Canvas: `#040507` Deep Void Obsidian
- Smoked Glass & Carbon: `#0A0C12` / `rgba(14, 17, 24, 0.58)`
- Liquid Chrome Highlights: `#F4F6FA`, `#CBD5E1`, `#9CA3B4`
- Controlled Accent: `#3B82F6` Electric Blue & `#DBEAFE` Cool Ice
- Zero cyberpunk neon purple, zero boxy 3-column card grids.
