import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { FluidFBO } from '../../three/FluidFBO';
import {
  fluidGlassBackdropShader,
  gpuMorphParticleShader,
  liquidChromeShader
} from '../../three/shaders';
import { WebGLErrorBoundary, useAdaptive3D } from '../../three/WebGLGuard';
import { WebGLThemeConfig, useTheme } from '../../theme/ThemeProvider';

interface FluidStageProps {
  scrollProgress: number;
  isMobile: boolean;
  webglTheme: WebGLThemeConfig;
}

function buildMorphParticleGeometry(count: number): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const pos0 = new Float32Array(count * 3);
  const pos1 = new Float32Array(count * 3);
  const pos2 = new Float32Array(count * 3);
  const pos3 = new Float32Array(count * 3);
  const pos4 = new Float32Array(count * 3);
  const rnd = new Float32Array(count);

  let seed = 1337;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = i / count;
    const r = rand();
    rnd[i] = r;

    // State 0: Orbital Halo around Hero Liquid Crest
    const ang0 = t * Math.PI * 24;
    const rad0 = 2.4 + (r - 0.5) * 1.1;
    pos0[i3] = Math.cos(ang0) * rad0 + 1.4;
    pos0[i3 + 1] = Math.sin(ang0 * 0.5) * 1.1;
    pos0[i3 + 2] = Math.sin(ang0) * rad0 - 1.2;

    // State 1: Sweeping Liquid Architectural Ribbon
    const x1 = (t - 0.5) * 11.0;
    const waveAngle = x1 * 0.85 + r * 1.5;
    pos1[i3] = x1;
    pos1[i3 + 1] = Math.sin(waveAngle) * 1.35 + (r - 0.5) * 0.65;
    pos1[i3 + 2] = Math.cos(waveAngle * 0.7) * 1.2 - 1.0;

    // State 2: Living Neural Lattice Cluster
    const layer = i % 3;
    const rad2 = 1.6 + layer * 1.15 + (r - 0.5) * 0.4;
    const y2 = 1 - t * 2;
    const rSlice = Math.sqrt(Math.max(0, 1 - y2 * y2));
    const theta2 = goldenAngle * i;
    pos2[i3] = Math.cos(theta2) * rSlice * rad2;
    pos2[i3 + 1] = y2 * rad2 * 0.85;
    pos2[i3 + 2] = Math.sin(theta2) * rSlice * rad2 - 0.8;

    // State 3: Planetary Geodesic Globe Shell
    const y3 = 1 - t * 2;
    const rSlice3 = Math.sqrt(Math.max(0, 1 - y3 * y3));
    const theta3 = goldenAngle * i * 1.5;
    const rad3 = 3.1;
    pos3[i3] = Math.cos(theta3) * rSlice3 * rad3;
    pos3[i3 + 1] = y3 * rad3;
    pos3[i3 + 2] = Math.sin(theta3) * rSlice3 * rad3 - 1.0;

    // State 4: Equilibrium Capital Toroid
    const u4 = t * Math.PI * 2;
    const v4 = r * Math.PI * 2;
    const R4 = 2.85;
    const r4 = 0.62;
    pos4[i3] = (R4 + r4 * Math.cos(v4)) * Math.cos(u4);
    pos4[i3 + 1] = r4 * Math.sin(v4) * 1.2;
    pos4[i3 + 2] = (R4 + r4 * Math.cos(v4)) * Math.sin(u4) - 1.0;
  }

  geo.setAttribute('position', new THREE.BufferAttribute(pos0, 3));
  geo.setAttribute('aPos1', new THREE.BufferAttribute(pos1, 3));
  geo.setAttribute('aPos2', new THREE.BufferAttribute(pos2, 3));
  geo.setAttribute('aPos3', new THREE.BufferAttribute(pos3, 3));
  geo.setAttribute('aPos4', new THREE.BufferAttribute(pos4, 3));
  geo.setAttribute('aRandom', new THREE.BufferAttribute(rnd, 1));
  return geo;
}

const FluidUniverseScene: React.FC<FluidStageProps> = ({ scrollProgress, isMobile, webglTheme }) => {
  const { gl, size } = useThree();
  const fbo = useMemo(() => new FluidFBO(isMobile ? 64 : 128), [isMobile]);

  const backdropRef = useRef<THREE.ShaderMaterial>(null);
  const chromeRef = useRef<THREE.Mesh>(null);
  const chromeMatRef = useRef<THREE.ShaderMaterial>(null);
  const glassShellRef = useRef<THREE.Mesh>(null);
  const particlesMatRef = useRef<THREE.ShaderMaterial>(null);

  const prevPointer = useRef(new THREE.Vector2(0.5, 0.5));
  const curPointer = useRef(new THREE.Vector2(0.5, 0.5));
  const targetPointer3D = useRef(new THREE.Vector3());

  const targetBg = useMemo(() => new THREE.Color(), []);
  const targetBg2 = useMemo(() => new THREE.Color(), []);
  const targetAccent = useMemo(() => new THREE.Color(), []);
  const targetSoft = useMemo(() => new THREE.Color(), []);
  const targetPartA = useMemo(() => new THREE.Color(), []);
  const targetPartB = useMemo(() => new THREE.Color(), []);

  const backdropUniforms = useMemo(
    () => THREE.UniformsUtils.clone(fluidGlassBackdropShader.uniforms),
    []
  );
  const chromeUniforms = useMemo(() => THREE.UniformsUtils.clone(liquidChromeShader.uniforms), []);
  const particleUniforms = useMemo(
    () => THREE.UniformsUtils.clone(gpuMorphParticleShader.uniforms),
    []
  );

  const particleGeo = useMemo(
    () => buildMorphParticleGeometry(isMobile ? 480 : 1200),
    [isMobile]
  );

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      curPointer.current.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      fbo.dispose();
      particleGeo.dispose();
    };
  }, [fbo, particleGeo]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const vel = curPointer.current.distanceTo(prevPointer.current) * 28.0;
    prevPointer.current.copy(curPointer.current);

    fbo.step(gl, curPointer.current.x, curPointer.current.y, Math.min(vel, 1.0), t);

    targetBg.set(webglTheme.bgHex);
    targetBg2.set(webglTheme.secondaryBgHex);
    targetAccent.set(webglTheme.accentHex);
    targetSoft.set(webglTheme.softAccentHex);
    targetPartA.set(webglTheme.particlePrimaryHex);
    targetPartB.set(webglTheme.particleSecondaryHex);
    const lightFlag = webglTheme.isLight ? 1.0 : 0.0;

    // Update Backdrop Glass Refraction Plane
    if (backdropRef.current) {
      backdropRef.current.uniforms.uTime.value = t;
      backdropRef.current.uniforms.uFluidMap.value = fbo.texture;
      backdropRef.current.uniforms.uScroll.value = scrollProgress;
      backdropRef.current.uniforms.uIsLight.value = lightFlag;
      backdropRef.current.uniforms.uBgColor.value.lerp(targetBg, delta * 5);
      backdropRef.current.uniforms.uBgSecondary.value.lerp(targetBg2, delta * 5);
      backdropRef.current.uniforms.uAccentColor.value.lerp(targetAccent, delta * 5);
    }

    // Effect 01 Placement: Prominent in Hero & subtle punctuation in downstream sections
    const s = THREE.MathUtils.clamp(scrollProgress, 0, 1);
    const morphParam = s < 0.5 ? s * 1.15 : 0.575 + (s - 0.5) * 0.9;

    if (chromeMatRef.current) {
      chromeMatRef.current.uniforms.uTime.value = t * 0.65;
      chromeMatRef.current.uniforms.uMorph.value = THREE.MathUtils.lerp(
        chromeMatRef.current.uniforms.uMorph.value,
        morphParam,
        delta * 3.0
      );
      chromeMatRef.current.uniforms.uPointer.value.set(
        (curPointer.current.x - 0.5) * 1.4,
        (curPointer.current.y - 0.5) * 1.4
      );
      chromeMatRef.current.uniforms.uIsLight.value = lightFlag;
      chromeMatRef.current.uniforms.uAccentColor.value.lerp(targetAccent, delta * 5);
      chromeMatRef.current.uniforms.uSoftColor.value.lerp(targetSoft, delta * 5);
    }

    if (chromeRef.current && glassShellRef.current) {
      const targetX = s < 0.22 ? 2.15 : s < 0.52 ? 0.0 : s < 0.78 ? -2.6 : 2.1;
      const targetY = Math.sin(s * Math.PI * 1.5) * 0.25;
      const targetScale = s < 0.24 ? 0.94 : s < 0.78 ? 0.28 : 0.52;

      chromeRef.current.position.lerp(new THREE.Vector3(targetX, targetY, -1.35), delta * 2.2);
      chromeRef.current.rotation.y = t * 0.08 + s * Math.PI * 0.9;
      chromeRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        delta * 2.5
      );

      glassShellRef.current.position.copy(chromeRef.current.position);
      glassShellRef.current.rotation.y = -t * 0.06;
      glassShellRef.current.scale.setScalar(targetScale * 1.15);
    }

    // Update GPU Particle Morph Field
    if (particlesMatRef.current) {
      particlesMatRef.current.uniforms.uTime.value = t;
      particlesMatRef.current.uniforms.uMorphStage.value = THREE.MathUtils.lerp(
        particlesMatRef.current.uniforms.uMorphStage.value,
        s * 4.0,
        delta * 3.2
      );
      particlesMatRef.current.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
      particlesMatRef.current.uniforms.uIsLight.value = lightFlag;
      particlesMatRef.current.uniforms.uColorA.value.lerp(targetPartA, delta * 5);
      particlesMatRef.current.uniforms.uColorB.value.lerp(targetPartB, delta * 5);

      targetPointer3D.current.set(
        (curPointer.current.x - 0.5) * (size.width / size.height) * 6.0,
        (curPointer.current.y - 0.5) * 5.0,
        0
      );
      particlesMatRef.current.uniforms.uPointer3D.value.lerp(targetPointer3D.current, delta * 6.0);
    }
  });

  return (
    <>
      <ambientLight intensity={webglTheme.ambientIntensity} />
      <directionalLight position={[6, 8, 6]} intensity={2.2} color={webglTheme.chromeHighlightHex} />
      <pointLight position={[-5, -3, 4]} intensity={10} color={webglTheme.accentHex} />

      <mesh renderOrder={-10} frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          ref={backdropRef}
          uniforms={backdropUniforms}
          vertexShader={fluidGlassBackdropShader.vertexShader}
          fragmentShader={fluidGlassBackdropShader.fragmentShader}
          depthTest={false}
          depthWrite={false}
          transparent
        />
      </mesh>

      <mesh ref={chromeRef} position={[2.15, 0, -1.2]}>
        <icosahedronGeometry args={[1.38, isMobile ? 28 : 48]} />
        <shaderMaterial
          ref={chromeMatRef}
          uniforms={chromeUniforms}
          vertexShader={liquidChromeShader.vertexShader}
          fragmentShader={liquidChromeShader.fragmentShader}
        />
      </mesh>

      <mesh ref={glassShellRef} position={[2.15, 0, -1.2]}>
        <icosahedronGeometry args={[1.56, 16]} />
        <meshBasicMaterial
          color={webglTheme.accentHex}
          wireframe
          transparent
          opacity={webglTheme.isLight ? 0.08 : 0.055}
          depthWrite={false}
        />
      </mesh>

      <points geometry={particleGeo}>
        <shaderMaterial
          ref={particlesMatRef}
          uniforms={particleUniforms}
          vertexShader={gpuMorphParticleShader.vertexShader}
          fragmentShader={gpuMorphParticleShader.fragmentShader}
          transparent
          depthWrite={false}
          blending={webglTheme.isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </points>
    </>
  );
};

export const LiquidTransitionEngine: React.FC<{ scrollProgress: number }> = ({ scrollProgress }) => {
  const { webgl, isMobile, reducedMotion, dpr } = useAdaptive3D();
  const { webglTheme } = useTheme();

  if (!webgl || reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 transition-colors duration-500"
        style={{
          background: `radial-gradient(circle at 65% 30%, ${webglTheme.secondaryBgHex}, ${webglTheme.bgHex})`
        }}
      />
    );
  }

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <WebGLErrorBoundary fallback={null}>
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 0, 6.8], fov: 44, near: 0.1, far: 100 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <FluidUniverseScene
              scrollProgress={scrollProgress}
              isMobile={isMobile}
              webglTheme={webglTheme}
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};
