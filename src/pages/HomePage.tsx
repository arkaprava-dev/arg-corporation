import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, ChevronDown, Play } from 'lucide-react';
import { CinematicOpening } from '../components/three/CinematicOpening';
import { HeroEnvironment } from '../components/three/HeroEnvironment';
import { LiquidTransitionEngine } from '../components/three/LiquidTransitionEngine';
import { IntelligenceNetwork } from '../components/three/IntelligenceNetwork';
import {
  ARG_EASE,
  AnimatedMetric,
  CurvedHorizon,
  FluidMaskText,
  HairlineRule,
  Magnetic,
  Reveal,
  ScenarioBadge,
  SectionHeader
} from '../components/ui/MotionPrimitives';
import { DIVISIONS } from '../data/divisions';
import { AETHER_IDENTITY, AETHER_PRODUCTS } from '../data/aetherLabs';
import { RESEARCH_ARTICLES } from '../data/research';
import { NEWS_ITEMS } from '../data/newsroom';
import { CorporateEcosystemExplorer } from '../components/corporate/CorporateEcosystemExplorer';
import { BRAND_PILLARS, FOUNDER_PROFILE } from '../data/about';
import {
  AETHER_LABS_MILESTONES,
  FINANCIAL_SERIES,
  SCENARIO_DISCLAIMER
} from '../data/investors';
import { useTheme } from '../theme/ThemeProvider';

gsap.registerPlugin(ScrollTrigger);

const DIVISION_BACKDROP: Record<string, string> = {
  'arg-technologies': '/images/arg-technologies.jpg',
  'arg-ai': '/images/ai-infrastructure.jpg',
  'arg-interactive': '/images/interactive-sim.jpg',
  'arg-ventures': '/images/div-ventures-rotunda.jpg',
  'arg-research': '/images/research-lab.jpg',
  'aether-labs': '/images/aether-optics.jpg'
};

const WORLD_ACTS = [
  { id: 'scene-hero', label: '02 · Hero Environment' },
  { id: 'corporate-universe', label: '03 · Corporate Universe' },
  { id: 'global-network', label: '04 · Global Network' },
  { id: 'financial-institution', label: '05 · $1.2T Institution' },
  { id: 'legacy-atrium', label: '06 · The Legacy' }
];

export const HomePage: React.FC = () => {
  const { resolvedTheme, webglTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const accentHex = webglTheme.accentHex;

  const [showOpening, setShowOpening] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return false;
    return sessionStorage.getItem('arg_odyssey_v5_intro') !== '1';
  });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeDivisionIdx, setActiveDivisionIdx] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const selectedDivision = DIVISIONS[activeDivisionIdx];

  const handleCloseOpening = () => {
    setShowOpening(false);
    try {
      sessionStorage.setItem('arg_odyssey_v5_intro', '1');
    } catch {
      // Ignore storage error
    }
  };

  // Continuous Scroll-Controlled World Progress (0.0 -> 1.0)
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => setScrollProgress(self.progress)
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const chartPoints = FINANCIAL_SERIES.map((d, idx) => {
    const x = 60 + idx * 145;
    const yRev = 190 - (d.revenueUsdB / 240) * 145;
    const yOp = 190 - (d.operatingIncomeUsdB / 240) * 145;
    return { ...d, x, yRev, yOp };
  });

  const revPath = chartPoints
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.yRev}` : `L ${p.x} ${p.yRev}`))
    .join(' ');
  const revArea = `${revPath} L ${chartPoints[chartPoints.length - 1].x} 195 L ${chartPoints[0].x} 195 Z`;
  const opPath = chartPoints
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.yOp}` : `L ${p.x} ${p.yOp}`))
    .join(' ');

  const activeStageIndex =
    scrollProgress < 0.2
      ? 0
      : scrollProgress < 0.44
        ? 1
        : scrollProgress < 0.66
          ? 2
          : scrollProgress < 0.85
            ? 3
            : 4;

  return (
    <div ref={rootRef} className="relative" style={{ color: 'var(--arg-text)' }}>
      {/* =================================================================== */}
      {/* PERSISTENT FLUID WEBGL UNIVERSE (FBO + LIQUID CHROME + MORPH CLOUD) */}
      {/* =================================================================== */}
      <LiquidTransitionEngine scrollProgress={scrollProgress} />

      {/* =================================================================== */}
      {/* SCENE 01 — MOLTEN LIQUID CHROME -> ARG INSIGNIA OPENING             */}
      {/* =================================================================== */}
      <CinematicOpening visible={showOpening} onComplete={handleCloseOpening} />

      {/* Right-Edge Fluid World Telemetry Rail (dot-only by default, smoked-glass label on hover) */}
      <aside
        aria-label="World Navigation Progress"
        className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 pointer-events-auto"
      >
        {WORLD_ACTS.map((act, idx) => {
          const isCurrent = idx === activeStageIndex;
          return (
            <a
              key={act.id}
              href={`#${act.id}`}
              aria-label={act.label}
              className="group flex items-center gap-2.5 text-[10px] font-mono-tech uppercase tracking-[0.16em]"
            >
              <span
                className="opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity px-2.5 py-1 rounded-full surface-smoked-glass whitespace-nowrap"
                style={{ color: 'var(--arg-text)' }}
              >
                {act.label}
              </span>
              <span
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: isCurrent ? '20px' : '6px',
                  backgroundColor: isCurrent
                    ? 'var(--arg-accent)'
                    : isLight
                      ? 'rgba(16, 36, 59, 0.25)'
                      : 'rgba(255, 255, 255, 0.25)'
                }}
              />
            </a>
          );
        })}
      </aside>

      {/* =================================================================== */}
      {/* SCENE 02 — THE HERO ENVIRONMENT                                     */}
      {/* =================================================================== */}
      <section id="scene-hero" className="relative min-h-screen flex flex-col justify-between overflow-hidden">
        <HeroEnvironment />

        <div className="h-[72px] relative z-10" />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: ARG_EASE }}
            className="flex flex-wrap items-center gap-4 mb-9"
          >
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.32em] text-[#3B82F6]">
              ARG CORPORATION
            </span>
            <span
              className="h-[1px] w-10"
              style={{ backgroundColor: 'var(--arg-border-strong)' }}
            />
            <ScenarioBadge label="Odyssey 6.0 · Bright Technology · $1.2T 2045 Scenario" />
          </motion.div>

          <h1 className="font-display text-fluid-hero font-light max-w-5xl text-[#F4F6FA]">
            <FluidMaskText lines={['Engineering the Next Era']} immediate />
            <span
              className="font-serif-editorial italic font-normal tracking-normal block mt-1"
              style={{ color: isLight ? 'var(--arg-accent-strong)' : '#DBEAFE' }}
            >
              <FluidMaskText lines={['of Civilization.']} delay={0.14} immediate />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease: ARG_EASE }}
            className="mt-8 text-lg sm:text-xl lg:text-[1.35rem] text-[#C5CCD9] max-w-3xl leading-[1.65] font-light"
          >
            We build, operate and invest in the technologies, infrastructure and enterprises shaping
            the next era of the global economy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.32, ease: ARG_EASE }}
            className="mt-12 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#corporate-universe"
                className={`inline-flex items-center gap-3 px-8 py-4 rounded-full text-xs font-mono-tech uppercase tracking-[0.18em] font-medium transition-colors shadow-lg ${
                  isLight
                    ? 'bg-[#10243B] text-[#F4F9FF] hover:bg-[#174C83]'
                    : 'bg-[#F4F6FA] text-[#070D17] hover:bg-white'
                }`}
              >
                <span>Enter Fluid Universe</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <Link
                to="/investors"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full surface-smoked-glass text-xs font-mono-tech uppercase tracking-[0.18em] text-[#F4F6FA] hover:border-[#3B82F6]/60 transition-colors"
              >
                <span>$1.2T Financial Architecture</span>
                <ArrowUpRight className="w-4 h-4 text-[#3B82F6]" />
              </Link>
            </Magnetic>
            <button
              type="button"
              onClick={() => setShowOpening(true)}
              className="inline-flex items-center gap-2 px-5 py-4 rounded-full surface-smoked-glass text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#9CA3B4] hover:text-white transition-colors"
            >
              <Play className="w-3.5 h-3.5 text-[#3B82F6]" />
              <span>Replay Liquid Insignia</span>
            </button>
          </motion.div>
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 pb-10">
          <HairlineRule className="mb-7" />
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-wrap gap-x-12 gap-y-4 text-xs">
              <div>
                <div className="font-mono-tech text-[10px] text-[#666E7E] uppercase tracking-[0.2em]">
                  2045 Enterprise Value
                </div>
                <div className="mt-1 text-base font-display font-medium text-[#F4F6FA]">
                  $1.2T <span className="text-[11px] text-[#9CA3B4] font-normal">Illustrative</span>
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#666E7E] uppercase tracking-[0.2em]">
                  Operating Subsidiaries
                </div>
                <div className="mt-1 text-base font-display font-medium text-[#F4F6FA]">
                  5 Divisions + Aether Labs (80%)
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#666E7E] uppercase tracking-[0.2em]">
                  Founder &amp; Chairman
                </div>
                <div className="mt-1 text-base font-display font-medium text-[#F4F6FA]">
                  Arkaprava Chattaraj
                </div>
              </div>
            </div>

            <a
              href="#corporate-universe"
              className="inline-flex items-center gap-2.5 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#9CA3B4] hover:text-white transition-colors"
            >
              <span>Move Cursor · Scroll to Morph</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ChevronDown className="w-3.5 h-3.5 text-[#3B82F6]" />
              </motion.span>
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SCENE 03 — THE CORPORATE UNIVERSE (MORPHING DIVISION PORTAL)        */}
      {/* =================================================================== */}
      <section
        id="corporate-universe"
        className="relative min-h-[95vh] py-24 lg:py-32 overflow-hidden flex flex-col justify-between"
      >
        {/* Architectural Atmosphere Mask (blended softly over continuous WebGL layer) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedDivision.slug}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: ARG_EASE }}
            className="absolute inset-0 pointer-events-none"
          >
            <img
              src={DIVISION_BACKDROP[selectedDivision.slug]}
              alt={selectedDivision.name}
              className={`w-full h-full object-cover object-center transition-opacity duration-700 ${
                isLight ? 'opacity-12 mix-blend-multiply' : 'opacity-28 mix-blend-screen'
              }`}
            />
            <div
              className="absolute inset-0"
              style={{
                background: isLight
                  ? 'linear-gradient(180deg, rgba(244,249,255,0.96) 0%, rgba(234,243,252,0.72) 50%, rgba(244,249,255,0.98) 100%)'
                  : 'linear-gradient(180deg, rgba(7,13,23,0.96) 0%, rgba(7,13,23,0.42) 50%, rgba(7,13,23,0.98) 100%)'
              }}
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14">
          <SectionHeader
            index="SCENE 03"
            eyebrow="The Corporate Universe"
            title="Six distinct fluid worlds."
            serifAccent="One living architecture."
            description="Select any subsidiary or portfolio entity to transition across six bespoke interpretations of fluidity, intelligence, simulation, capital, research, and spatial optics."
          />

          <div className="mt-10 flex flex-wrap gap-2.5">
            {DIVISIONS.map((div, idx) => {
              const active = idx === activeDivisionIdx;
              return (
                <button
                  key={div.slug}
                  type="button"
                  onClick={() => setActiveDivisionIdx(idx)}
                  className={`px-5 py-2.5 rounded-full text-xs font-mono-tech uppercase tracking-[0.14em] transition-all border backdrop-blur-md ${
                    active
                      ? isLight
                        ? 'text-[#10243B] font-medium'
                        : 'text-white'
                      : 'surface-smoked-glass text-[#9CA3B4] hover:text-white'
                  }`}
                  style={
                    active
                      ? {
                          borderColor: accentHex,
                          backgroundColor: isLight
                            ? `rgba(169, 216, 255, 0.38)`
                            : `rgba(101, 185, 255, 0.18)`,
                          boxShadow: isLight
                            ? '0 10px 26px rgba(23, 76, 131, 0.12)'
                            : '0 0 30px rgba(101, 185, 255, 0.24)'
                        }
                      : undefined
                  }
                >
                  {div.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              key={`lens-${selectedDivision.slug}`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: ARG_EASE }}
              className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full overflow-hidden border"
              style={{
                borderColor: 'var(--arg-border-strong)',
                boxShadow: isLight
                  ? '0 28px 70px rgba(16, 36, 59, 0.22)'
                  : '0 30px 90px rgba(0, 0, 0, 0.85)'
              }}
            >
              <img
                src={DIVISION_BACKDROP[selectedDivision.slug]}
                alt={selectedDivision.name}
                className="w-full h-full object-cover scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040507]/88 via-transparent to-transparent" />
              <div className="on-dark-media absolute bottom-7 inset-x-0 text-center px-6">
                <div
                  className="font-mono-tech text-[10px] uppercase tracking-[0.22em]"
                  style={{ color: webglTheme.softAccentHex }}
                >
                  {selectedDivision.id}
                </div>
                <div className="mt-1 font-display text-lg font-medium text-white">
                  {selectedDivision.shortName}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#3B82F6]">
              {selectedDivision.parentRelationship}
            </div>
            <h3 className="font-display text-fluid-display font-light text-[#F4F6FA]">
              {selectedDivision.name}
            </h3>
            <p className="text-lg text-[#C5CCD9] leading-[1.75] font-light max-w-2xl">
              {selectedDivision.summary}
            </p>

            <div className="flex flex-wrap gap-x-10 gap-y-4 pt-4">
              {selectedDivision.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-2xl sm:text-3xl font-normal text-[#F4F6FA]">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-xs text-[#9CA3B4]">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Magnetic>
                <Link
                  to={selectedDivision.slug === 'aether-labs' ? '/portfolio/aether-labs' : `/businesses/${selectedDivision.slug}`}
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full surface-smoked-glass text-xs font-mono-tech uppercase tracking-[0.18em] text-[#F4F6FA] hover:border-[#3B82F6] transition-colors"
                >
                  <span>Enter {selectedDivision.name} World</span>
                  <ArrowUpRight className="w-4 h-4 text-[#3B82F6]" />
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 mt-16">
          <CorporateEcosystemExplorer />
        </div>
      </section>

      {/* =================================================================== */}
      {/* SCENE 04 — THE GLOBAL NETWORK (FRESNEL GLOBE OBSERVATORY)           */}
      {/* =================================================================== */}
      <section id="global-network" className="relative py-24 lg:py-36">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <SectionHeader
              index="SCENE 04"
              eyebrow="The Global Network"
              title="A planetary nervous system"
              serifAccent="of optical compute."
              description="Particles organize into a geodesic global topology linking ARG’s eight conceptual 2045 hubs across Europe, the Americas, and Asia-Pacific."
            />
            <Link
              to="/global-presence"
              className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3 rounded-full surface-smoked-glass text-xs font-mono-tech uppercase tracking-[0.16em] text-[#F4F6FA] hover:border-[#3B82F6]"
            >
              <span>Explore Full Footprint</span>
              <ArrowUpRight className="w-4 h-4 text-[#3B82F6]" />
            </Link>
          </div>

          <IntelligenceNetwork />
        </div>
      </section>

      {/* =================================================================== */}
      {/* SCENE 05 — THE FINANCIAL INSTITUTION ($1.2T + AETHER MILESTONES)    */}
      {/* =================================================================== */}
      <section id="financial-institution" className="relative py-28 lg:py-36 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/images/div-ventures-rotunda.jpg"
            alt="Circular Swiss-institutional boardroom overlooking twilight horizon"
            className={`w-full h-full object-cover ${isLight ? 'opacity-14' : 'opacity-22'}`}
          />
          <div
            className="absolute inset-0"
            style={{
              background: isLight
                ? 'linear-gradient(180deg, rgba(244,249,255,0.96) 0%, rgba(234,243,252,0.8) 50%, rgba(244,249,255,0.98) 100%)'
                : 'linear-gradient(180deg, rgba(7,13,23,0.96) 0%, rgba(7,13,23,0.68) 50%, rgba(7,13,23,0.98) 100%)'
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 space-y-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <SectionHeader
              index="SCENE 05"
              eyebrow="The Financial Institution"
              title="Multi-decade balance-sheet scale."
              serifAccent="Disciplined compounding."
              description="Illustrative 2045 scenario financial architecture distinguishing consolidated enterprise valuation, annual operating revenue, venture AUM, and historical Aether Labs milestones."
            />
            <ScenarioBadge label="Illustrative 2045 Scenario Model" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 surface-smoked-glass rounded-[2.25rem] p-9 sm:p-12 flex flex-col justify-between">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#3B82F6]">
                  2045 Enterprise Valuation (Scenario)
                </div>
                <div className="mt-5 font-display text-6xl sm:text-7xl lg:text-8xl font-light tracking-[-0.04em] text-[#F4F6FA]">
                  <AnimatedMetric target={1.2} prefix="$" suffix="T" decimals={1} />
                </div>
                <p className="mt-4 text-sm text-[#9CA3B4] leading-relaxed">
                  USD 1.2 Trillion illustrative 2045 holding enterprise valuation across software,
                  sovereign compute, machine intelligence, interactive simulation, and permanent capital.
                </p>
              </div>

              <div className="mt-10 pt-7 border-t border-white/10 grid grid-cols-3 gap-4">
                <div>
                  <div className="font-display text-xl sm:text-2xl text-[#F4F6FA]">
                    <AnimatedMetric target={214.0} prefix="$" suffix="B" decimals={1} />
                  </div>
                  <div className="text-[10px] font-mono-tech uppercase text-[#9CA3B4] mt-1">
                    FY45E Revenue
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl text-[#3B82F6]">
                    <AnimatedMetric target={73.9} prefix="$" suffix="B" decimals={1} />
                  </div>
                  <div className="text-[10px] font-mono-tech uppercase text-[#9CA3B4] mt-1">
                    Operating Income
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl text-[#F4F6FA]">
                    <AnimatedMetric target={148.0} prefix="$" suffix="B" decimals={1} />
                  </div>
                  <div className="text-[10px] font-mono-tech uppercase text-[#9CA3B4] mt-1">
                    Ventures AUM
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 surface-smoked-glass rounded-[2.25rem] p-8 sm:p-10 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                    Five-Year Scenario Trajectory (USD Billions)
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-light text-[#F4F6FA]">
                    Annual Revenue &amp; Operating Income
                  </h3>
                </div>
                <div className="flex items-center gap-5 text-[11px] font-mono-tech text-[#9CA3B4]">
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-0.5 bg-[#9CA3B4]" /> Revenue
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-0.5 bg-[#3B82F6]" /> Operating Income
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 700 230"
                className="w-full h-56 overflow-visible"
                role="img"
                aria-label="Illustrative 2041E to 2045E revenue and operating income trajectory"
              >
                <defs>
                  <linearGradient id="revFillGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={accentHex} stopOpacity="0.28" />
                    <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[60, 105, 150, 195].map((y) => (
                  <line
                    key={y}
                    x1="40"
                    y1={y}
                    x2="660"
                    y2={y}
                    stroke={isLight ? 'rgba(16,36,59,0.10)' : 'rgba(255,255,255,0.06)'}
                    strokeWidth="1"
                  />
                ))}
                <path d={revArea} fill="url(#revFillGrad)" />
                <path d={revPath} fill="none" stroke={isLight ? '#174C83' : '#CBD5E1'} strokeWidth="2" />
                <path d={opPath} fill="none" stroke={accentHex} strokeWidth="2.5" />

                {chartPoints.map((pt) => (
                  <g key={pt.year}>
                    <circle cx={pt.x} cy={pt.yRev} r="4" fill={isLight ? '#10243B' : '#F4F6FA'} />
                    <circle cx={pt.x} cy={pt.yOp} r="4" fill={accentHex} />
                    <text
                      x={pt.x}
                      y={pt.yRev - 11}
                      textAnchor="middle"
                      fill={isLight ? '#10243B' : '#E2E8F0'}
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      ${pt.revenueUsdB}B
                    </text>
                    <text
                      x={pt.x}
                      y="218"
                      textAnchor="middle"
                      fill={isLight ? '#526B85' : '#9AADC2'}
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {pt.year}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="pt-6 border-t border-white/10">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9CA3B4] mb-4">
                  Historical Aether Labs Portfolio Milestones (Preserved Scenario Data)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {AETHER_LABS_MILESTONES.map((m) => (
                    <div key={m.metricName}>
                      <div className="font-display text-2xl font-medium text-[#F4F6FA]">
                        {m.formattedValue}
                      </div>
                      <div className="text-[11px] text-[#9CA3B4] mt-0.5">{m.metricName}</div>
                      <div className="text-[10px] font-mono-tech text-[#666E7E] mt-0.5">
                        {m.phase}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-[#666E7E] max-w-4xl leading-relaxed">{SCENARIO_DISCLAIMER}</p>
        </div>
      </section>

      {/* =================================================================== */}
      {/* AETHER LABS SPOTLIGHT & INSTITUTIONAL BRIEFING                      */}
      {/* =================================================================== */}
      <section id="aether-spotlight" className="relative py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 space-y-12">
          <div className="surface-smoked-glass rounded-[2rem] p-8 sm:p-12 border" style={{ borderColor: 'var(--arg-border-strong)' }}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em]" style={{ color: accentHex }}>
                  Portfolio Spotlight · {AETHER_IDENTITY.philosophy}
                </div>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-light" style={{ color: 'var(--arg-text)' }}>
                  Aether Labs Intelligence Platform
                </h2>
                <p className="mt-4 text-base max-w-3xl leading-relaxed font-light" style={{ color: 'var(--arg-text-muted)' }}>
                  {AETHER_IDENTITY.positioning} Modeled at 80% ARG ownership with an India-first regulatory and global research strategy.
                </p>
              </div>
              <Link
                to="/portfolio/aether-labs"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-mono-tech uppercase tracking-[0.16em]"
                style={{
                  backgroundColor: isLight ? '#10243B' : '#F4F6FA',
                  color: isLight ? '#F4F9FF' : '#070D17'
                }}
              >
                <span>Explore Aether Labs</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {AETHER_PRODUCTS.map((prod) => (
                <Link
                  key={prod.slug}
                  to={prod.route}
                  className="p-6 rounded-[1.5rem] border transition-colors hover:border-[var(--arg-accent)]"
                  style={{ borderColor: 'var(--arg-border)' }}
                >
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: accentHex }}>
                    {prod.code}
                  </div>
                  <div className="mt-2 font-display text-xl font-medium" style={{ color: 'var(--arg-text)' }}>
                    {prod.name}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
                    {prod.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Latest Publications, Newsroom & Careers Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="surface-smoked-glass rounded-[1.75rem] p-7 border" style={{ borderColor: 'var(--arg-border)' }}>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: accentHex }}>
                Research Library
              </div>
              <h3 className="mt-2 font-display text-2xl font-light" style={{ color: 'var(--arg-text)' }}>
                {RESEARCH_ARTICLES[0]?.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
                {RESEARCH_ARTICLES[0]?.abstract}
              </p>
              <Link
                to="/research"
                className="mt-5 inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em]"
                style={{ color: accentHex }}
              >
                <span>Browse All Publications</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="surface-smoked-glass rounded-[1.75rem] p-7 border" style={{ borderColor: 'var(--arg-border)' }}>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: accentHex }}>
                Corporate Newsroom
              </div>
              <h3 className="mt-2 font-display text-2xl font-light" style={{ color: 'var(--arg-text)' }}>
                {NEWS_ITEMS[0]?.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
                {NEWS_ITEMS[0]?.summary}
              </p>
              <Link
                to="/newsroom"
                className="mt-5 inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em]"
                style={{ color: accentHex }}
              >
                <span>Read Newsroom Updates</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="surface-smoked-glass rounded-[1.75rem] p-7 border" style={{ borderColor: 'var(--arg-border)' }}>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: accentHex }}>
                Careers &amp; Contact
              </div>
              <h3 className="mt-2 font-display text-2xl font-light" style={{ color: 'var(--arg-text)' }}>
                Build Multi-Decade Systems
              </h3>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
                Explore illustrative career tracks across AI, distributed systems, research, simulation, and corporate strategy, or route institutional inquiries.
              </p>
              <div className="mt-5 flex flex-wrap gap-4">
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-[0.16em]"
                  style={{ color: accentHex }}
                >
                  <span>Careers</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-[0.16em]"
                  style={{ color: 'var(--arg-text)' }}
                >
                  <span>Contact Desk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SCENE 06 — THE LEGACY (BASALT ROTUNDA & MOBIUS SCULPTURE)           */}
      {/* =================================================================== */}
      <section id="legacy-atrium" className="relative py-28 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/images/odyssey-sculpture-atrium.jpg"
            alt="Circular basalt rotunda with suspended liquid-titanium Mobius sculpture"
            className={`w-full h-full object-cover ${isLight ? 'opacity-16' : 'opacity-35'}`}
          />
          <div
            className="absolute inset-0"
            style={{
              background: isLight
                ? 'linear-gradient(180deg, rgba(244,249,255,0.96) 0%, rgba(234,243,252,0.72) 50%, rgba(244,249,255,0.98) 100%)'
                : 'linear-gradient(180deg, rgba(7,13,23,0.96) 0%, rgba(7,13,23,0.52) 50%, rgba(7,13,23,0.98) 100%)'
            }}
          />
        </div>

        <CurvedHorizon flip fill={isLight ? '#F4F9FF' : '#070D17'} />

        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 text-center">
          <Reveal>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-[#3B82F6] mb-6">
              SCENE 06 · THE LEGACY
            </div>
            <blockquote className="font-display text-3xl sm:text-5xl lg:text-[3.75rem] font-light tracking-[-0.03em] leading-[1.1] text-[#F4F6FA]">
              “{FOUNDER_PROFILE.quote.replace(/\s*discipline\.$/, '')}{' '}
              <span
                className="font-serif-editorial italic"
                style={{ color: isLight ? 'var(--arg-accent-strong)' : '#DBEAFE' }}
              >
                discipline.”
              </span>
            </blockquote>
            <div className="mt-7 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#9CA3B4]">
              {FOUNDER_PROFILE.name} — {FOUNDER_PROFILE.title}
            </div>
          </Reveal>

          <Reveal delay={0.14} className="mt-16 flex flex-wrap justify-center gap-x-10 gap-y-4">
            {BRAND_PILLARS.map((p, i) => (
              <span key={p} className="text-xs sm:text-sm text-[#C5CCD9] font-light">
                <span className="font-mono-tech text-[10px] text-[#3B82F6] mr-2">0{i + 1}</span>
                {p}
              </span>
            ))}
          </Reveal>

          <Reveal delay={0.22} className="mt-14 flex flex-wrap justify-center gap-4">
            <Magnetic>
              <Link
                to="/founders-vision"
                className={`px-7 py-3.5 rounded-full text-xs font-mono-tech uppercase tracking-[0.18em] font-medium transition-colors shadow-lg ${
                  isLight
                    ? 'bg-[#10243B] text-[#F4F9FF] hover:bg-[#174C83]'
                    : 'bg-[#F4F6FA] text-[#070D17] hover:bg-white'
                }`}
              >
                Founder’s Vision
              </Link>
            </Magnetic>
            <Link
              to="/about"
              className="px-7 py-3.5 rounded-full surface-smoked-glass text-xs font-mono-tech uppercase tracking-[0.18em] text-[#F4F6FA] hover:border-[#3B82F6] transition-colors"
            >
              About ARG
            </Link>
            <Link
              to="/careers"
              className="px-7 py-3.5 rounded-full surface-smoked-glass text-xs font-mono-tech uppercase tracking-[0.18em] text-[#F4F6FA] hover:border-[#3B82F6] transition-colors"
            >
              Careers
            </Link>
            <Link
              to="/contact"
              className="px-7 py-3.5 rounded-full text-xs font-mono-tech uppercase tracking-[0.18em] transition-colors border"
              style={{
                borderColor: 'var(--arg-accent)',
                backgroundColor: isLight
                  ? 'rgba(169, 216, 255, 0.28)'
                  : 'rgba(101, 185, 255, 0.14)',
                color: 'var(--arg-text)'
              }}
            >
              Institutional Contact
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
