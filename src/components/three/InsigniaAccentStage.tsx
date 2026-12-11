import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { WebGLErrorBoundary, useAdaptive3D } from '../../three/WebGLGuard';
import { useTheme } from '../../theme/ThemeProvider';

const RestrainedChromeEmblem: React.FC = () => {
  const { scene } = useGLTF('/models/arg-insignia-v3.glb');
  const { webglTheme, resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const groupRef = useRef<THREE.Group>(null);

  const emblem = useMemo(() => {
    const clone = scene.clone();
    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        m.material = new THREE.MeshStandardMaterial({
          color: webglTheme.chromeHighlightHex,
          metalness: 0.99,
          roughness: isLight ? 0.08 : 0.12,
          envMapIntensity: isLight ? 1.85 : 1.4
        });
      }
    });
    return clone;
  }, [scene, webglTheme.chromeHighlightHex, isLight]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.24;
    }
  });

  return (
    <group>
      <ambientLight intensity={isLight ? 1.25 : 0.48} />
      <directionalLight position={[4, 6, 4]} intensity={isLight ? 2.6 : 2.3} color="#FFFFFF" />
      <pointLight position={[-4, -2, 3]} intensity={isLight ? 7 : 11} color={webglTheme.accentHex} />
      <Environment preset={isLight ? 'city' : 'studio'} environmentIntensity={isLight ? 1.05 : 0.7} />

      <Float speed={1.1} floatIntensity={0.2}>
        <group ref={groupRef}>
          <primitive object={emblem} scale={0.78} />
        </group>
      </Float>

      <Sparkles
        count={24}
        scale={4.5}
        size={1.0}
        speed={0.18}
        opacity={isLight ? 0.45 : 0.28}
        color={isLight ? webglTheme.accentHex : webglTheme.softAccentHex}
      />
    </group>
  );
};

/**
 * Restrained Liquid Chrome corporate emblem moment for About ARG.
 */
export const InsigniaAccentStage: React.FC = () => {
  const { webgl, dpr } = useAdaptive3D();
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';

  return (
    <div
      className="relative w-full h-56 sm:h-64 rounded-[1.75rem] border overflow-hidden surface-smoked-glass"
      aria-label="Restrained 3D metallic ARG corporate insignia"
    >
      {webgl ? (
        <WebGLErrorBoundary fallback={null}>
          <Canvas dpr={dpr} camera={{ position: [0, 0.2, 5.2], fov: 36 }} gl={{ alpha: true, antialias: true }}>
            <Suspense fallback={null}>
              <RestrainedChromeEmblem />
            </Suspense>
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <div
          className="w-full h-full flex items-center justify-center font-display text-2xl tracking-[0.22em]"
          style={{ color: isLight ? '#10243B' : '#E2E8F0' }}
        >
          ARG · INSIGNIA
        </div>
      )}
      <div
        className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.18em] pointer-events-none"
        style={{ color: 'var(--arg-text-muted)' }}
      >
        <span>Corporate Seal · Effect 01</span>
        <span style={{ color: 'var(--arg-accent)' }}>Liquid Chrome</span>
      </div>
    </div>
  );
};
