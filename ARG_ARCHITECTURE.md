# ARG CORPORATION — SYSTEM ARCHITECTURE (ODYSSEY 5.0: FLUID REALITY)

## 1. TECH STACK
- **Framework**: React 18 + TypeScript 5.7 (strict) + Vite 6
- **Inertial Scroll & Choreography**: `Lenis` smooth scrolling synced with `GSAP ScrollTrigger` (`Layout.tsx` & `HomePage.tsx`)
- **WebGL / Fluid Engine**: Three.js + React Three Fiber + Drei + GPU Ping-Pong FBO Fluid Ripple Solver (`src/three/FluidFBO.ts`) + Custom GLSL Shaders (`src/three/shaders.ts`)
- **Fluid Typography & Styling**: Tailwind CSS v4 + CSS `clamp()` fluid scales + `FluidMaskText` + `Plus Jakarta Sans`, `Instrument Serif`, `Inter`, `IBM Plex Mono`

## 2. FLUID REALITY ENGINE (`LiquidTransitionEngine.tsx`)
- **Ping-Pong `FluidFBO`**: HalfFloat RGBA render-target ping-pong solver calculating damped fluid height, velocity, and surface gradient slopes from cursor movement.
- **Fullscreen Refraction Layer (`fluidGlassBackdropShader`)**: Samples `FluidFBO` texture to refract ambient light caustics across the obsidian canvas.
- **Morphing Liquid Chrome + Liquid Glass Core**: High-subdivision `IcosahedronGeometry` displaced by 3D Simplex noise + analytical tangent normal reconstruction, morphing continuously across Sphere → Flowing Metallic Ribbon → Architectural Wave Canopy → Capital Toroid, enveloped in `MeshPhysicalMaterial` translucent glass (`transmission`, `ior: 1.46`, `iridescence: 0.65`).
- **3,200-Particle GPU Morph Cloud (`1,200` on mobile)**: Zero-GC `Float32Array` 5-state vertex attribute interpolation (`aPos0`..`aPos4`) driven by scroll progress (`0.0 -> 4.0`) + cursor repulsion field.

## 3. FIVE DISTINCT FLUID CORPORATE WORLDS (`DivisionStage3D.tsx`)
- **ARG Technologies**: Flowing `CatmullRomCurve3` metallic `TubeGeometry` optical conduits.
- **ARG AI**: 900-particle living neural swarm orbiting `arg-quantum-core.glb`.
- **ARG Interactive**: Real-time GLSL `neuralWaveMeshShader` terrain + translucent physical glass octahedron.
- **ARG Ventures**: Interlocking liquid-chrome and translucent liquid-glass capital toroids.
- **ARG Research**: Double-helix organic molecular orbital lattice around `arg-quantum-core.glb`.
- **Aether Labs**: Curved brushed-titanium & sapphire optical aperture with live calibration scan plane.
