# ARG CORPORATION — ODYSSEY 5.0: FLUID WEBGL RESEARCH

## 1. BENCHMARK STUDIOS & PRINCIPLES ANALYZED
Studied architectural patterns from Lusion, Active Theory, Resn, Immersive Garden, and Awwwards/FWA Site of the Day WebGL productions:

1. **Continuous World Architecture vs. Stacked Sections**:
   - Top WebGL experiences maintain a **persistent synchronized WebGL stage** driven continuously by inertial scroll (`Lenis` + `GSAP ScrollTrigger`) rather than isolated widgets separated by dead HTML gaps.
   - The DOM provides semantic, accessible, fluidly typed editorial content floating cleanly over an uninterrupted evolving 3D/shader universe.

2. **Ping-Pong FBO Fluid Simulation (Real-Time Cursor & Scroll Distortion)**:
   - Adapting Jos Stam's Stable Fluids / multi-pass FBO ping-pong render targets (`WebGLRenderTarget` A/B swap) produces authentic viscous fluid ripples, advection trails, and cursor wake maps at 60–120 FPS with near-zero CPU overhead.
   - The resulting FBO displacement texture drives **normal perturbation**, **glass refraction offsets**, and **liquid chrome surface waves**.

3. **GPU Morphing & Organic Particle Formations**:
   - Instead of jarring crossfades between unrelated components, **GPU attribute morphing** (`mix(posA, posB, uProgress)` in the vertex shader) transforms a single continuous mathematical substrate across states:
     - **State 01 (`0.00–0.20`)**: Liquid Chrome Sphere / Molten Sculptural Crest (`ARG Insignia`)
     - **State 02 (`0.20–0.42`)**: Flowing Liquid Metallic Ribbon & Parametric Architectural Canopy (`Corporate Campus`)
     - **State 03 (`0.42–0.65`)**: Organic Particle Cloud & Computational Neural Network (`ARG AI & Divisions`)
     - **State 04 (`0.65–0.85`)**: Planetary Geodesic Globe & Optical Corridors (`Global Network`)
     - **State 05 (`0.85–1.00`)**: Liquid Glass & Brushed Platinum Capital Toroid (`$1.2T Institution & Legacy`)

4. **Liquid Chrome & Liquid Glass Material Physics**:
   - **Liquid Chrome**: High-subdivision mesh displaced by 3D Simplex/fbm noise (`uTime` + pointer wake) with sharp Fresnel rim reflection (`pow(1.0 - max(dot(V, N), 0.0), 3.5)`) sampling a procedural studio/twilight reflection environment.
   - **Liquid Glass**: `MeshPhysicalMaterial` / translucent shader with `transmission`, `ior: 1.48`, `thickness`, chromatic dispersion tinting, and subtle edge iridescence (`#DBEAFE` -> `#3B82F6`).

5. **Fluid Typography & Non-Boxy Composition**:
   - `clamp()` viewport-continuous scales, organic clip-path & mask reveals, floating typography without rigid card enclosures, and crisp editorial hierarchy (`Plus Jakarta Sans` + `Instrument Serif` italic + `IBM Plex Mono`).

6. **Zero-GC Performance Discipline (RTX 5050 + Mobile)**:
   - Pre-allocated `Float32Array` buffers and reusable `THREE.Vector3` / `THREE.Vector2` instances inside `useFrame`.
   - Adaptive DPR (`[1, 1.75]` desktop, `[1, 1.25]` mobile), visibility/intersection pausing when offscreen, `prefers-reduced-motion` static fallback, and WebGL error boundaries.
