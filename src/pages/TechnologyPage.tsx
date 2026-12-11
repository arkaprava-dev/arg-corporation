import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { TECH_CAPABILITIES } from '../data/technology';
import { HairlineRule, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';
import { ArchitecturalVisual } from '../components/ui/ArchitecturalVisual';
import { TechnologyArchitectureExplorer } from '../components/corporate/TechnologyArchitectureExplorer';
import { useTheme } from '../theme/ThemeProvider';

export const TechnologyPage: React.FC = () => {
  const { resolvedTheme, webglTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const accentHex = webglTheme.accentHex;
  const [selectedId, setSelectedId] = useState(TECH_CAPABILITIES[0].id);
  const active = TECH_CAPABILITIES.find((t) => t.id === selectedId) || TECH_CAPABILITIES[0];

  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <ScenarioBadge label="2045 Architectural Stack" className="mb-6" />
            <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04]">
              Technology{' '}
              <span className="font-serif-editorial italic text-[#DBEAFE]">&amp; Innovation</span>
            </h1>
            <p className="mt-6 text-lg text-[#9CA3B4] leading-relaxed font-light">
              Nine integrated engineering disciplines uniting optical supercomputing, formally verified
              software, sovereign cloud fabrics, autonomous systems, and real-time physics simulation.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ArchitecturalVisual
              asset="ai-infrastructure"
              shape="curved"
              code="OPTICAL COMPUTE TOPOLOGY"
              caption="Meridian Compute Grid — 2045 Exascale Infrastructure Concept"
            />
          </div>
        </div>
      </section>

      <HairlineRule />

      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <SectionHeader
            index="01"
            eyebrow="Interactive Architecture Explorer"
            title="Nine core domains"
            serifAccent="of technical capability."
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              {TECH_CAPABILITIES.map((cap) => {
                const isSelected = cap.id === active.id;
                return (
                  <button
                    key={cap.id}
                    id={cap.id}
                    type="button"
                    onClick={() => setSelectedId(cap.id)}
                    className={`w-full text-left px-5 py-3.5 rounded-full border flex items-center justify-between gap-3 transition-colors ${
                      isSelected ? '' : 'surface-smoked-glass'
                    }`}
                    style={
                      isSelected
                        ? {
                            borderColor: accentHex,
                            backgroundColor: isLight
                              ? 'rgba(169, 216, 255, 0.36)'
                              : 'rgba(101, 185, 255, 0.16)',
                            color: 'var(--arg-text)'
                          }
                        : {
                            color: 'var(--arg-text-muted)'
                          }
                    }
                  >
                    <div className="flex items-center gap-3.5">
                      <span className={`font-mono-tech text-xs ${isSelected ? 'text-[#3B82F6]' : 'text-[#666E7E]'}`}>
                        {cap.index}
                      </span>
                      <span className="text-sm font-medium">{cap.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 surface-smoked-glass rounded-[2.25rem] p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#3B82F6]">
                    {active.index} · {active.domain}
                  </span>
                  <ScenarioBadge label="2045 Engineering Spec" />
                </div>

                <h3 className="mt-4 font-display text-3xl sm:text-4xl font-light text-[#F4F6FA]">
                  {active.name}
                </h3>
                <p className="mt-3 font-serif-editorial italic text-2xl text-[#DBEAFE]">
                  {active.headline}
                </p>
                <p className="mt-4 text-base text-[#C5CCD9] leading-relaxed font-light">
                  {active.description}
                </p>

                <div className="mt-8 p-6 rounded-[1.5rem] border border-white/[0.08] bg-[#050608]/75">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#666E7E]">
                    System Architecture Principle
                  </div>
                  <div className="mt-2 text-sm text-[#F4F6FA]">{active.architectureSummary}</div>
                </div>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {active.specs.map((s) => (
                    <div key={s.label}>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#666E7E]">
                        {s.label}
                      </div>
                      <div className="mt-1.5 font-display text-xl font-normal text-[#F4F6FA]">
                        {s.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-[#666E7E]">Stewarded by division: {active.relatedDivision.toUpperCase()}</span>
                <Link
                  to={`/businesses/${active.relatedDivision}`}
                  className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#3B82F6] hover:text-white"
                >
                  <span>Enter Division World</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HairlineRule />

      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <TechnologyArchitectureExplorer />
        </div>
      </section>
    </div>
  );
};
