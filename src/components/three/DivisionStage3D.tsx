import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, OrbitControls, Sparkles, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { neuralWaveMeshShader } from '../../three/shaders';
import { WebGLErrorBoundary, useAdaptive3D } from '../../three/WebGLGuard';
import { useTheme } from '../../theme/ThemeProvider';

export type DivisionWorldTheme =
  | 'technologies'
  | 'ai'
  | 'interactive'
  | 'ventures'
  | 'research'
  | 'aether';

interface WorldThemeProps {
  accentHex: string;
  softAccentHex: string;
  chromeBaseHex: string;
  chromeHighlightHex: string;
  isLight: boolean;
}

/**
 * ARG TECHNOLOGIES: Flowing parametric metallic spline conduits & brushed-chrome optical architecture
 */
const TechnologiesFluidWorld: React.FC<WorldThemeProps> = ({
  accentHex,
  chromeHighlightHex,
  isLight
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const tubes = useMemo(() => {
    const curves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-3.2, -1.0, 0.4),
        new THREE.Vector3(-1.4, 0.8, -0.5),
        new THREE.Vector3(0.4, -0.4, 0.6),
        new THREE.Vector3(2.8, 1.1, -0.3)
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.8, 1.1, -0.6),
        new THREE.Vector3(-0.8, -0.7, 0.5),
        new THREE.Vector3(1.2, 0.9, -0.4),
        new THREE.Vector3(3.1, -0.6, 0.4)
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.6, 0.0, 0.8),
        new THREE.Vector3(0.0, 0.4, -0.9),
        new THREE.Vector3(2.6, 0.1, 0.8)
      ])
    ];
    return curves.map((c) => new THREE.TubeGeometry(c, 72, 0.09, 20, false));
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.22) * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      {tubes.map((geo, i) => (
        <mesh key={i} geometry={geo}>
          <meshStandardMaterial
            color={i === 2 ? accentHex : chromeHighlightHex}
            metalness={i === 2 ? 0.35 : 0.96}
            roughness={i === 2 ? 0.18 : isLight ? 0.1 : 0.14}
            emissive={i === 2 ? accentHex : '#000000'}
            emissiveIntensity={i === 2 ? (isLight ? 0.45 : 0.8) : 0}
          />
        </mesh>
      ))}
    </group>
  );
};

/**
 * ARG AI: Living organic neural particle cloud surrounding cryogenic-photonic core
 */
const AIFluidWorld: React.FC<WorldThemeProps> = ({
  accentHex,
  softAccentHex,
  isLight
}) => {
  const { scene } = useGLTF('/models/arg-quantum-core.glb');
  const coreClone = useMemo(() => scene.clone(), [scene]);
  const ringsRef = useRef<THREE.Group>(null);
  const swarmRef = useRef<THREE.Points>(null);

  const neuralGeo = useMemo(() => {
    const count = 900;
    const pos = new Float32Array(count * 3);
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = phi * i;
      const rad = 2.0 + ((i % 7) * 0.12);
      pos[i * 3] = Math.cos(theta) * r * rad;
      pos[i * 3 + 1] = y * rad * 0.85;
      pos[i * 3 + 2] = Math.sin(theta) * r * rad;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ringsRef.current) {
      ringsRef.current.rotation.y = t * 0.2;
      ringsRef.current.rotation.z = Math.sin(t * 0.28) * 0.14;
    }
    if (swarmRef.current) {
      swarmRef.current.rotation.y = -t * 0.12;
      swarmRef.current.rotation.x = Math.sin(t * 0.18) * 0.1;
    }
  });

  return (
    <group>
      <Float speed={1.1} floatIntensity={0.22}>
        <primitive object={coreClone} scale={1.0} position={[0, -0.35, 0]} />
      </Float>
      <points ref={swarmRef} geometry={neuralGeo}>
        <pointsMaterial
          size={isLight ? 0.048 : 0.04}
          color={isLight ? accentHex : softAccentHex}
          transparent
          opacity={isLight ? 0.68 : 0.78}
        />
      </points>
      <group ref={ringsRef}>
        <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[2.35, 0.014, 16, 96]} />
          <meshBasicMaterial color={accentHex} transparent opacity={isLight ? 0.55 : 0.75} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * ARG INTERACTIVE: Real-time undulating GLSL fluid topographic simulation world
 */
const InteractiveFluidWorld: React.FC<WorldThemeProps> = ({
  accentHex,
  softAccentHex,
  isLight
}) => {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => THREE.UniformsUtils.clone(neuralWaveMeshShader.uniforms), []);

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      matRef.current.uniforms.uColor.value.set(isLight ? accentHex : softAccentHex);
      matRef.current.uniforms.uOpacity.value = isLight ? 0.28 : 0.24;
    }
  });

  return (
    <group position={[0, -0.5, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 12, 76, 76]} />
        <shaderMaterial
          ref={matRef}
          uniforms={uniforms}
          vertexShader={neuralWaveMeshShader.vertexShader}
          fragmentShader={neuralWaveMeshShader.fragmentShader}
          wireframe
          transparent
        />
      </mesh>
      <Float speed={1.4} floatIntensity={0.35}>
        <mesh position={[0, 1.15, 0]}>
          <octahedronGeometry args={[0.72, 2]} />
          <meshPhysicalMaterial
            color={softAccentHex}
            transmission={0.88}
            transparent
            opacity={isLight ? 0.82 : 0.75}
            ior={1.5}
            roughness={0.05}
            thickness={0.8}
            iridescence={0.85}
          />
        </mesh>
      </Float>
    </group>
  );
};

/**
 * ARG VENTURES: Sculptural liquid-glass & liquid-chrome interlocking capital equilibrium rings
 */
const VenturesFluidWorld: React.FC<WorldThemeProps> = ({
  softAccentHex,
  chromeHighlightHex
}) => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.16;
    }
  });

  return (
    <group ref={ref}>
      <mesh rotation={[Math.PI / 3.2, 0.2, 0]}>
        <torusGeometry args={[1.68, 0.11, 36, 110]} />
        <meshStandardMaterial color={chromeHighlightHex} metalness={0.98} roughness={0.1} />
      </mesh>
      <mesh rotation={[-Math.PI / 3.2, -0.35, 0.4]}>
        <torusGeometry args={[1.25, 0.095, 36, 110]} />
        <meshPhysicalMaterial
          color={softAccentHex}
          transmission={0.82}
          transparent
          opacity={0.72}
          roughness={0.08}
          ior={1.48}
          thickness={0.7}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.42, 48, 48]} />
        <meshStandardMaterial color={chromeHighlightHex} metalness={0.99} roughness={0.06} />
      </mesh>
    </group>
  );
};

/**
 * ARG RESEARCH: Organic molecular double-helix orbital lattice & cryogenic chamber
 */
const ResearchFluidWorld: React.FC<WorldThemeProps> = ({
  accentHex,
  chromeHighlightHex
}) => {
  const { scene } = useGLTF('/models/arg-quantum-core.glb');
  const coreClone = useMemo(() => scene.clone(), [scene]);
  const ref = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 24; i++) {
      const t = (i / 24) * Math.PI * 4;
      const y = (i / 24 - 0.5) * 3.0;
      pts.push([Math.cos(t) * 1.45, y, Math.sin(t) * 1.45]);
      pts.push([Math.cos(t + Math.PI) * 1.45, y, Math.sin(t + Math.PI) * 1.45]);
    }
    return pts;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.18;
    }
  });

  return (
    <group ref={ref} position={[0, -0.25, 0]}>
      <primitive object={coreClone} scale={1.05} />
      {nodes.map((p, idx) => (
        <mesh key={idx} position={p}>
          <sphereGeometry args={[0.055, 14, 14]} />
          <meshStandardMaterial
            color={idx % 4 === 0 ? accentHex : chromeHighlightHex}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
      ))}
    </group>
  );
};

/**
 * AETHER LABS: Curved sapphire optical aperture with live refractive laser calibration plane
 */
const AetherFluidWorld: React.FC<WorldThemeProps> = ({
  accentHex,
  softAccentHex,
  chromeBaseHex
}) => {
  const beamRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (beamRef.current) {
      beamRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.35) * 0.85;
    }
  });

  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.28, 1.28, 0.34, 64]} />
        <meshStandardMaterial color={chromeBaseHex} metalness={0.97} roughness={0.12} />
      </mesh>
      <mesh position={[0, 0, 0.2]}>
        <torusGeometry args={[0.78, 0.045, 24, 72]} />
        <meshPhysicalMaterial
          color={accentHex}
          transmission={0.75}
          transparent
          opacity={0.85}
          roughness={0.05}
          ior={1.52}
        />
      </mesh>
      <mesh ref={beamRef} position={[0, 0, 0.34]}>
        <boxGeometry args={[3.5, 0.022, 0.022]} />
        <meshBasicMaterial color={softAccentHex} />
      </mesh>
    </group>
  );
};

const FALLBACK_IMG: Record<DivisionWorldTheme, string> = {
  technologies: '/images/arg-technologies.jpg',
  ai: '/images/ai-infrastructure.jpg',
  interactive: '/images/interactive-sim.jpg',
  ventures: '/images/div-ventures-rotunda.jpg',
  research: '/images/research-lab.jpg',
  aether: '/images/aether-optics.jpg'
};

export const DivisionStage3D: React.FC<{ theme: DivisionWorldTheme; title: string }> = ({
  theme,
  title
}) => {
  const { webgl, dpr } = useAdaptive3D();
  const { webglTheme, resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';

  const worldProps: WorldThemeProps = {
    accentHex: webglTheme.accentHex,
    softAccentHex: webglTheme.softAccentHex,
    chromeBaseHex: webglTheme.chromeBaseHex,
    chromeHighlightHex: webglTheme.chromeHighlightHex,
    isLight
  };

  return (
    <div
      className="relative isolate w-full h-[380px] sm:h-[480px] rounded-[2.25rem] border overflow-hidden transition-colors duration-500"
      style={{
        borderColor: 'var(--arg-border-strong)',
        backgroundColor: isLight ? '#E7F1FC' : '#060B14'
      }}
    >
      <img
        src={FALLBACK_IMG[theme]}
        alt={title}
        className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-500 ${
          isLight ? 'opacity-20' : 'opacity-32'
        }`}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-500"
        style={{
          background: isLight
            ? 'linear-gradient(180deg, rgba(234,243,252,0.72) 0%, rgba(244,249,255,0.42) 50%, rgba(226,238,252,0.88) 100%)'
            : 'linear-gradient(180deg, rgba(7,13,23,0.65) 0%, rgba(7,13,23,0.35) 50%, rgba(7,13,23,0.94) 100%)'
        }}
      />

      {webgl && (
        <WebGLErrorBoundary fallback={null}>
          <Canvas
            dpr={dpr}
            camera={{ position: [0, 1.5, 5.8], fov: 42 }}
            gl={{ alpha: true, antialias: true }}
          >
            <Suspense fallback={null}>
              <ambientLight intensity={isLight ? 1.15 : 0.44} />
              <directionalLight
                position={[5, 6, 5]}
                intensity={isLight ? 2.6 : 2.4}
                color={isLight ? '#FFFFFF' : '#E2EEFF'}
              />
              <pointLight
                position={[-4, -2, 3]}
                intensity={isLight ? 9 : 12}
                color={webglTheme.accentHex}
              />
              <Environment
                preset={isLight ? 'city' : 'studio'}
                environmentIntensity={isLight ? 1.05 : 0.65}
              />

              {theme === 'technologies' && <TechnologiesFluidWorld {...worldProps} />}
              {theme === 'ai' && <AIFluidWorld {...worldProps} />}
              {theme === 'interactive' && <InteractiveFluidWorld {...worldProps} />}
              {theme === 'ventures' && <VenturesFluidWorld {...worldProps} />}
              {theme === 'research' && <ResearchFluidWorld {...worldProps} />}
              {theme === 'aether' && <AetherFluidWorld {...worldProps} />}

              <Sparkles
                count={42}
                scale={6}
                size={isLight ? 1.25 : 1.1}
                speed={0.22}
                opacity={isLight ? 0.55 : 0.34}
                color={isLight ? webglTheme.accentHex : webglTheme.softAccentHex}
              />
              <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.5} />
            </Suspense>
          </Canvas>
        </WebGLErrorBoundary>
      )}

      <div
        className="absolute bottom-4 left-6 right-6 flex items-center justify-between pointer-events-none text-[10px] font-mono-tech uppercase tracking-[0.18em]"
        style={{ color: 'var(--arg-text-muted)' }}
      >
        <span>Fluid 3D World · Drag to Inspect</span>
        <span style={{ color: 'var(--arg-accent)' }}>{theme.toUpperCase()} REALITY</span>
      </div>
    </div>
  );
};

useGLTF.preload('/models/arg-quantum-core.glb');
