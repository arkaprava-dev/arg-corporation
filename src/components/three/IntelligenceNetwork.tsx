import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Line, OrbitControls, Sparkles } from '@react-three/drei';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { GLOBAL_HUBS } from '../../data/globalPresence';
import { DIVISIONS } from '../../data/divisions';
import { globeAtmosphereShader } from '../../three/shaders';
import { WebGLErrorBoundary, useAdaptive3D } from '../../three/WebGLGuard';
import { WebGLThemeConfig, useTheme } from '../../theme/ThemeProvider';
import { ArrowUpRight, Globe2 } from 'lucide-react';

const HUB_LABEL_OFFSET: Record<string, [number, number, number]> = {
  london: [-0.22, 0.24, 0],
  zurich: [-0.14, -0.06, 0.08],
  munich: [0.24, 0.14, 0]
};

const HUB_LAT_LON: Record<string, [number, number]> = {
  zurich: [47.37, 8.54],
  'san-francisco': [37.77, -122.41],
  london: [51.5, -0.12],
  bengaluru: [12.97, 77.59],
  tokyo: [35.67, 139.65],
  singapore: [1.35, 103.81],
  munich: [48.13, 11.58],
  toronto: [43.65, -79.38]
};

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

interface GlobeProps {
  selectedHubId: string;
  onSelectHub: (id: string) => void;
  selectedDivisionSlug: string;
  webglTheme: WebGLThemeConfig;
}

const NetworkGlobeScene: React.FC<GlobeProps> = ({
  selectedHubId,
  onSelectHub,
  selectedDivisionSlug,
  webglTheme
}) => {
  const globeRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const packetRefs = useRef<(THREE.Mesh | null)[]>([]);
  const radius = 2.42;

  const atmosphereUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(webglTheme.accentHex) }
    }),
    [webglTheme.accentHex]
  );

  const hubPositions = useMemo(() => {
    return GLOBAL_HUBS.map((hub) => {
      const [lat, lon] = HUB_LAT_LON[hub.id] || [0, 0];
      return { hub, pos: latLonToVec3(lat, lon, radius) };
    });
  }, []);

  const zurichPos = useMemo(() => {
    const [lat, lon] = HUB_LAT_LON.zurich;
    return latLonToVec3(lat, lon, radius);
  }, []);

  const arcs = useMemo(() => {
    return hubPositions
      .filter((h) => h.hub.id !== 'zurich')
      .map((target) => {
        const mid = zurichPos.clone().add(target.pos).multiplyScalar(0.5);
        const dist = zurichPos.distanceTo(target.pos);
        mid.normalize().multiplyScalar(radius + dist * 0.3);
        const curve = new THREE.QuadraticBezierCurve3(zurichPos, mid, target.pos);
        return {
          id: target.hub.id,
          curve,
          points: curve.getPoints(44)
        };
      });
  }, [hubPositions, zurichPos]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (globeRef.current) globeRef.current.rotation.y += delta * 0.065;
    if (ringARef.current) ringARef.current.rotation.z = t * 0.14;
    if (ringBRef.current) ringBRef.current.rotation.z = -t * 0.1;

    arcs.forEach((arc, i) => {
      const mesh = packetRefs.current[i];
      if (mesh) {
        const u = (t * 0.22 + i * 0.16) % 1;
        mesh.position.copy(arc.curve.getPoint(u));
      }
    });
  });

  return (
    <>
      <ambientLight intensity={webglTheme.ambientIntensity} />
      <directionalLight position={[6, 8, 6]} intensity={1.9} color={webglTheme.chromeHighlightHex} />
      <pointLight position={[-6, -4, 4]} intensity={9} color={webglTheme.accentHex} />

      <group ref={globeRef}>
        {/* Theme-Adaptive Core Sphere */}
        <mesh>
          <sphereGeometry args={[radius * 0.99, 48, 48]} />
          <meshStandardMaterial
            color={webglTheme.isLight ? '#DCEAF8' : '#0A1322'}
            metalness={webglTheme.isLight ? 0.55 : 0.85}
            roughness={webglTheme.isLight ? 0.28 : 0.32}
          />
        </mesh>

        {/* Meridian Wireframe */}
        <mesh>
          <sphereGeometry args={[radius, 36, 22]} />
          <meshBasicMaterial
            color={webglTheme.isLight ? '#87A6C7' : '#1E3552'}
            wireframe
            transparent
            opacity={webglTheme.isLight ? 0.42 : 0.35}
          />
        </mesh>

        {/* GLSL Fresnel Atmospheric Rim */}
        <mesh scale={[1.09, 1.09, 1.09]}>
          <sphereGeometry args={[radius, 48, 48]} />
          <shaderMaterial
            uniforms={atmosphereUniforms}
            vertexShader={globeAtmosphereShader.vertexShader}
            fragmentShader={globeAtmosphereShader.fragmentShader}
            transparent
            blending={webglTheme.isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>

        {/* Optical Great-Circle Corridors */}
        {arcs.map((arc, idx) => {
          const active = arc.id === selectedHubId || selectedHubId === 'zurich';
          return (
            <group key={arc.id}>
              <Line
                points={arc.points}
                color={active ? webglTheme.accentHex : webglTheme.softAccentHex}
                lineWidth={active ? 1.7 : 0.9}
                transparent
                opacity={active ? 0.88 : 0.36}
              />
              <mesh
                ref={(el) => {
                  packetRefs.current[idx] = el;
                }}
              >
                <sphereGeometry args={[0.036, 8, 8]} />
                <meshBasicMaterial color={webglTheme.isLight ? webglTheme.accentHex : '#DBEAFE'} />
              </mesh>
            </group>
          );
        })}

        {/* Conceptual 2045 Hub Beacons */}
        {hubPositions.map(({ hub, pos }) => {
          const isSelected = hub.id === selectedHubId;
          return (
            <group key={hub.id} position={pos}>
              <mesh onClick={() => onSelectHub(hub.id)}>
                <sphereGeometry args={[isSelected ? 0.08 : 0.048, 12, 12]} />
                <meshBasicMaterial
                  color={
                    isSelected
                      ? webglTheme.accentHex
                      : webglTheme.isLight
                        ? '#174C83'
                        : '#E2E8F0'
                  }
                />
              </mesh>
              <Html position={HUB_LABEL_OFFSET[hub.id] || [0, 0.14, 0]} center zIndexRange={[5, 0]}>
                <button
                  type="button"
                  onClick={() => onSelectHub(hub.id)}
                  className="px-2 py-0.5 rounded-full text-[9px] font-mono-tech uppercase tracking-[0.12em] border transition-colors whitespace-nowrap backdrop-blur-md"
                  style={{
                    borderColor: isSelected
                      ? webglTheme.accentHex
                      : webglTheme.isLight
                        ? 'rgba(23,76,131,0.22)'
                        : 'rgba(255,255,255,0.18)',
                    backgroundColor: webglTheme.isLight
                      ? isSelected
                        ? '#10243B'
                        : 'rgba(255,255,255,0.88)'
                      : 'rgba(7,13,23,0.86)',
                    color: webglTheme.isLight
                      ? isSelected
                        ? '#FFFFFF'
                        : '#10243B'
                      : '#F2F7FF'
                  }}
                >
                  {hub.city}
                </button>
              </Html>
            </group>
          );
        })}
      </group>

      {/* Orbital Rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.55, 0.24, 0]}>
        <torusGeometry args={[3.22, 0.011, 12, 120]} />
        <meshBasicMaterial
          color={selectedDivisionSlug === 'arg-ai' ? webglTheme.accentHex : webglTheme.softAccentHex}
          transparent
          opacity={0.65}
        />
      </mesh>
      <mesh ref={ringBRef} rotation={[-Math.PI / 3.05, -0.32, 0]}>
        <torusGeometry args={[3.62, 0.009, 12, 120]} />
        <meshBasicMaterial color={webglTheme.accentHex} transparent opacity={0.35} />
      </mesh>

      <Sparkles
        count={75}
        scale={9.5}
        size={1.1}
        speed={0.2}
        opacity={webglTheme.isLight ? 0.35 : 0.28}
        color={webglTheme.particlePrimaryHex}
      />
      <OrbitControls enablePan={false} enableZoom={true} minDistance={5.5} maxDistance={12.0} />
    </>
  );
};

export const IntelligenceNetwork: React.FC = () => {
  const { webgl, dpr } = useAdaptive3D();
  const { webglTheme } = useTheme();
  const [selectedHubId, setSelectedHubId] = useState<string>('zurich');
  const [selectedDivisionSlug, setSelectedDivisionSlug] = useState<string>('arg-ai');

  const activeHub = GLOBAL_HUBS.find((h) => h.id === selectedHubId) || GLOBAL_HUBS[0];
  const activeDivision = DIVISIONS.find((d) => d.slug === selectedDivisionSlug) || DIVISIONS[1];

  return (
    <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Circular Globe Observatory */}
      <div
        className="lg:col-span-7 relative isolate aspect-square max-h-[600px] w-full mx-auto rounded-full overflow-hidden border transition-all duration-500"
        style={{
          borderColor: webglTheme.isLight ? 'rgba(23,76,131,0.14)' : 'rgba(155,207,255,0.12)',
          background: webglTheme.isLight
            ? 'radial-gradient(circle, #FFFFFF 0%, #E7F2FD 55%, #D9EBFC 100%)'
            : 'radial-gradient(circle, #102036 0%, #070D17 70%)',
          boxShadow: webglTheme.isLight
            ? '0 30px 90px -20px rgba(23,76,131,0.18)'
            : '0 0 120px rgba(37,99,235,0.14)'
        }}
      >
        {webgl ? (
          <WebGLErrorBoundary
            fallback={
              <img
                src="/images/global-city.jpg"
                alt="ARG Global Intelligence Network"
                className="w-full h-full object-cover opacity-65"
              />
            }
          >
            <Canvas
              dpr={dpr}
              camera={{ position: [0, 1.45, 9.2], fov: 38 }}
              gl={{ alpha: true, antialias: true }}
            >
              <Suspense fallback={null}>
                <NetworkGlobeScene
                  selectedHubId={selectedHubId}
                  onSelectHub={setSelectedHubId}
                  selectedDivisionSlug={selectedDivisionSlug}
                  webglTheme={webglTheme}
                />
              </Suspense>
            </Canvas>
          </WebGLErrorBoundary>
        ) : (
          <img
            src="/images/global-city.jpg"
            alt="ARG Global Intelligence Network"
            className="w-full h-full object-cover opacity-65"
          />
        )}

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none">
          <span className="px-4 py-1.5 rounded-full border border-white/12 bg-[#050608]/80 backdrop-blur-md text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#9CA3B4] flex items-center gap-2 whitespace-nowrap">
            <Globe2 className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Drag to Orbit · Click Any Beacon</span>
          </span>
        </div>
      </div>

      {/* Smoked-Glass Curved Hub & Division Telemetry Panel */}
      <div className="lg:col-span-5 surface-smoked-glass rounded-[2rem] p-8 sm:p-10 flex flex-col justify-between gap-8">
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#3B82F6]">
            Active Corridor Node · 2045 Scenario
          </div>
          <h3 className="mt-3 font-display text-3xl sm:text-4xl font-light text-[#F4F6FA]">
            {activeHub.city},{' '}
            <span className="font-serif-editorial italic text-[#9CA3B4]">{activeHub.country}</span>
          </h3>
          <div className="mt-2 font-mono-tech text-[11px] text-[#9CA3B4]">
            {activeHub.role} · {activeHub.latLonLabel}
          </div>
          <p className="mt-4 text-sm text-[#9CA3B4] leading-[1.75]">{activeHub.focus}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {GLOBAL_HUBS.map((hub) => (
              <button
                key={hub.id}
                type="button"
                onClick={() => setSelectedHubId(hub.id)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono-tech uppercase transition-colors border ${
                  hub.id === selectedHubId
                    ? 'border-[#3B82F6] bg-[#3B82F6]/20 text-white'
                    : 'border-white/10 text-[#9CA3B4] hover:text-white hover:border-white/25'
                }`}
              >
                {hub.city}
              </button>
            ))}
          </div>
        </div>

        <div className="hairline-fade" />

        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#666E7E] mb-3">
            Division Layer Inspection
          </div>
          <div className="flex flex-wrap gap-2 mb-5">
            {DIVISIONS.map((div) => (
              <button
                key={div.slug}
                type="button"
                onClick={() => setSelectedDivisionSlug(div.slug)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-mono-tech border transition-colors ${
                  div.slug === selectedDivisionSlug
                    ? 'border-[#3B82F6]/80 bg-white/10 text-white'
                    : 'border-white/10 text-[#9CA3B4] hover:text-white'
                }`}
              >
                {div.shortName}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="font-display text-lg font-medium text-[#F4F6FA]">
                {activeDivision.name}
              </div>
              <p className="mt-1 text-xs text-[#9CA3B4] line-clamp-2">{activeDivision.tagline}</p>
            </div>
            <Link
              to={`/businesses/${activeDivision.slug}`}
              className="shrink-0 w-10 h-10 rounded-full border border-white/15 hover:border-[#3B82F6] flex items-center justify-center text-[#F4F6FA] hover:text-[#3B82F6] transition-colors"
              aria-label={`Explore ${activeDivision.name}`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
