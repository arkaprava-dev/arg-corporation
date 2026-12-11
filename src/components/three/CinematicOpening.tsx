import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles, useGLTF } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import { liquidChromeShader } from '../../three/shaders';
import { WebGLErrorBoundary, useAdaptive3D } from '../../three/WebGLGuard';
import { WebGLThemeConfig, useTheme } from '../../theme/ThemeProvider';
import { ArrowRight } from 'lucide-react';

interface LiquidCrestProps {
  phase: 'molten' | 'reveal' | 'zoom';
  webglTheme: WebGLThemeConfig;
}

const LiquidInsigniaReveal: React.FC<LiquidCrestProps> = ({ phase, webglTheme }) => {
  const { scene } = useGLTF('/models/arg-insignia-v3.glb');
  const crestRef = useRef<THREE.Group>(null);
  const liquidShellRef = useRef<THREE.Mesh>(null);
  const liquidMatRef = useRef<THREE.ShaderMaterial>(null);
  const spotRef = useRef<THREE.SpotLight>(null);

  const cloned = useMemo(() => scene.clone(), [scene]);
  const liquidUniforms = useMemo(() => THREE.UniformsUtils.clone(liquidChromeShader.uniforms), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Molten liquid chrome core gradually parts & calms to reveal the sculpted ARG insignia
    if (liquidMatRef.current && liquidShellRef.current) {
      liquidMatRef.current.uniforms.uTime.value = t;
      const targetAmp = phase === 'molten' ? 0.38 : phase === 'reveal' ? 0.16 : 0.45;
      liquidMatRef.current.uniforms.uNoiseAmp.value = THREE.MathUtils.lerp(
        liquidMatRef.current.uniforms.uNoiseAmp.value,
        targetAmp,
        delta * 2.0
      );
      const targetMorph = phase === 'molten' ? 0.15 : phase === 'reveal' ? 1.15 : 1.85;
      liquidMatRef.current.uniforms.uMorph.value = THREE.MathUtils.lerp(
        liquidMatRef.current.uniforms.uMorph.value,
        targetMorph,
        delta * 1.8
      );

      liquidMatRef.current.uniforms.uIsLight.value = webglTheme.isLight ? 1.0 : 0.0;
      liquidMatRef.current.uniforms.uAccentColor.value.set(webglTheme.accentHex);
      liquidMatRef.current.uniforms.uSoftColor.value.set(webglTheme.softAccentHex);

      const shellScale = phase === 'molten' ? 1.12 : phase === 'reveal' ? 0.42 : 0.01;
      liquidShellRef.current.scale.lerp(
        new THREE.Vector3(shellScale, shellScale, shellScale),
        delta * 2.2
      );
      liquidShellRef.current.rotation.y = t * 0.35;
    }

    if (crestRef.current) {
      crestRef.current.rotation.y = Math.sin(t * 0.28) * 0.36 + t * 0.12;
      crestRef.current.rotation.x = Math.cos(t * 0.2) * 0.06;
      const targetScale = phase === 'molten' ? 0.45 : phase === 'reveal' ? 0.86 : 1.85;
      crestRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        delta * 2.2
      );
      crestRef.current.position.y = 0.25;
    }

    if (spotRef.current) {
      spotRef.current.position.x = Math.sin(t * 0.6) * 5.8;
      spotRef.current.position.y = 2.6 + Math.cos(t * 0.4) * 1.4;
      spotRef.current.intensity = phase === 'molten' ? Math.min(t * 48, 70) : 95;
    }

    if (phase === 'zoom') {
      state.camera.position.lerp(new THREE.Vector3(0, 0.25, 1.8), delta * 2.4);
    } else if (phase === 'reveal') {
      state.camera.position.lerp(
        new THREE.Vector3(Math.sin(t * 0.22) * 1.0, 0.25, 6.6),
        delta * 1.4
      );
    } else {
      state.camera.position.lerp(new THREE.Vector3(-1.0 + t * 0.25, 0.32, 7.6), delta * 1.1);
    }
    state.camera.lookAt(0, 0.15, 0);
  });

  return (
    <>
      <color attach="background" args={['#030405']} />
      <fog attach="fog" args={['#030405', 5.5, 16]} />

      <ambientLight intensity={0.14} />
      <spotLight
        ref={spotRef}
        position={[4.5, 3, 5]}
        angle={0.42}
        penumbra={0.9}
        intensity={60}
        color="#E5EFFF"
      />
      <pointLight position={[-4.5, -2.5, 3.5]} intensity={12} color={webglTheme.accentHex} />
      <directionalLight position={[0, 5, -4]} intensity={2.2} color={webglTheme.softAccentHex} />

      <Environment preset="studio" environmentIntensity={0.7} />

      <Float speed={1.0} rotationIntensity={0.12} floatIntensity={0.2}>
        <group ref={crestRef} scale={0.45}>
          <primitive object={cloned} />
        </group>

        {/* Molten Liquid Chrome Envelope morphing away as Insignia emerges */}
        <mesh ref={liquidShellRef} position={[0, 0.25, 0]}>
          <icosahedronGeometry args={[1.25, 42]} />
          <shaderMaterial
            ref={liquidMatRef}
            uniforms={liquidUniforms}
            vertexShader={liquidChromeShader.vertexShader}
            fragmentShader={liquidChromeShader.fragmentShader}
          />
        </mesh>
      </Float>

      <Sparkles count={54} scale={7} size={1.15} speed={0.22} opacity={0.32} color="#DBEAFE" />
    </>
  );
};

interface CinematicOpeningProps {
  visible: boolean;
  onComplete: () => void;
}

export const CinematicOpening: React.FC<CinematicOpeningProps> = ({ visible, onComplete }) => {
  const { webgl, reducedMotion, dpr } = useAdaptive3D();
  const { webglTheme } = useTheme();
  const [phase, setPhase] = useState<'molten' | 'reveal' | 'zoom'>('molten');

  useEffect(() => {
    if (!visible) return;
    if (reducedMotion) {
      setPhase('reveal');
      return;
    }

    setPhase('molten');
    const t1 = window.setTimeout(() => setPhase('reveal'), 1450);
    const t2 = window.setTimeout(() => setPhase('zoom'), 4700);
    const t3 = window.setTimeout(() => onComplete(), 5550);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener('keydown', onKey);
    };
  }, [visible, reducedMotion, onComplete]);

  const content = (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[200] bg-[#030405] flex flex-col justify-between overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="ARG Corporation Liquid Identity Introduction"
        >
          <div className="absolute inset-0">
            {webgl ? (
              <WebGLErrorBoundary
                fallback={
                  <div className="w-full h-full bg-[#030405] flex items-center justify-center">
                    <div className="w-28 h-28 rounded-full border border-white/15" />
                  </div>
                }
              >
                <Canvas
                  dpr={dpr}
                  camera={{ position: [-1.0, 0.32, 7.6], fov: 38 }}
                  gl={{ antialias: true, powerPreference: 'high-performance' }}
                >
                  <Suspense fallback={null}>
                    <LiquidInsigniaReveal phase={phase} webglTheme={webglTheme} />
                  </Suspense>
                </Canvas>
              </WebGLErrorBoundary>
            ) : (
              <div className="w-full h-full bg-[#030405]" />
            )}
            <div className="absolute inset-0 bg-radial from-transparent via-transparent to-[#030405]/90 pointer-events-none" />
          </div>

          <div className="relative z-10 px-6 sm:px-12 pt-8 flex items-center justify-between">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#666E7E]">
              ARG CORPORATION · ODYSSEY 6.0 · 2045
            </div>
            <button
              type="button"
              onClick={onComplete}
              className="px-5 py-2.5 rounded-full border border-white/15 bg-[#050608]/75 backdrop-blur-md hover:border-[#3B82F6] text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#E2E6EE] hover:text-white transition-colors flex items-center gap-2"
            >
              <span>Skip Introduction</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#3B82F6]" />
            </button>
          </div>

          <div className="relative z-10 px-6 sm:px-12 pb-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: phase === 'molten' ? 0.4 : 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.44em] text-[#3B82F6] mb-3">
                ARG CORPORATION
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-light tracking-[-0.02em] text-[#F4F6FA]">
                Engineering the Next Era{' '}
                <span className="font-serif-editorial italic text-[#DBEAFE]">of Civilization.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: phase === 'zoom' ? 1 : 0.4 }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 h-[1px] w-48 mx-auto bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return content;
  return createPortal(content, document.body);
};

useGLTF.preload('/models/arg-insignia-v3.glb');
