import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { HairlineRule, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';
import { ArchitecturalVisual } from '../components/ui/ArchitecturalVisual';
import { AETHER_LABS_MILESTONES } from '../data/investors';

interface CapitalSleeve {
  id: string;
  name: string;
  allocationPct: number;
  horizon: string;
  mandate: string;
  examples: string[];
}

const CAPITAL_SLEEVES: CapitalSleeve[] = [
  {
    id: 'core-infra',
    name: 'Sovereign Compute & Optical Infrastructure',
    allocationPct: 42,
    horizon: '20–30 Years',
    mandate:
      'Long-duration balance-sheet deployment into regional optical interconnects, clean baseload compute campuses, and grid-harmonized supercomputing pods.',
    examples: ['Alpine Sovereign Compute Region', 'Transcontinental Optical Mesh', 'Closed-Loop Immersion Pods']
  },
  {
    id: 'deep-tech',
    name: 'Frontier Deep-Tech & Ecosystem Holdings',
    allocationPct: 28,
    horizon: '12–20 Years',
    mandate:
      'Concentrated minority and majority stakes in foundational hardware, robotics perception, quantum control electronics, and computational materials.',
    examples: ['Aether Labs (80% Equity Ownership)', 'Cryogenic Interconnect Partners', 'Industrial Autonomy Systems']
  },
  {
    id: 'strategic-ma',
    name: 'Strategic Acquisitions & Vertical Integration',
    allocationPct: 18,
    horizon: 'Permanent Ownership',
    mandate:
      'Whole-company acquisitions integrated directly into ARG Technologies, ARG AI, or ARG Interactive when technical synergies compound across divisions.',
    examples: ['Formal Verification Toolchains', 'Physics Solver Studios', 'Enterprise Telemetry Platforms']
  },
  {
    id: 'forge-incubation',
    name: 'ARG Forge Internal Incubation',
    allocationPct: 12,
    horizon: '10–15 Years',
    mandate:
      'Spinning out breakthroughs from ARG Research into independent commercial platforms backed with initial compute, talent, and institutional distribution.',
    examples: ['Project Lumina Commercialization', 'Spatial Optics Spin-Outs', 'Carbon-Aware Schedulers']
  }
];

export const VenturesPage: React.FC = () => {
  const [selectedSleeve, setSelectedSleeve] = useState(CAPITAL_SLEEVES[0]);

  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <ScenarioBadge label="ARG Ventures · $148.0B Scenario AUM" className="mb-6" />
            <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04]">
              Ventures{' '}
              <span className="font-serif-editorial italic text-[#DBEAFE]">&amp; Strategic Capital</span>
            </h1>
            <p className="mt-6 text-lg text-[#9CA3B4] leading-relaxed font-light">
              Deploying $148.0B in illustrative 2045 assets under management with the patience of a
              permanent holding institution and the technical depth of a frontier research enterprise.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ArchitecturalVisual
              asset="div-ventures-rotunda"
              shape="curved"
              aspectClass="aspect-[16/10]"
              code="ARG VENTURES // $148.0B AUM"
              caption="Circular Swiss-Institutional Capital Rotunda — 2045 Scenario"
            />
          </div>
        </div>
      </section>

      <HairlineRule />

      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <SectionHeader
              index="01"
              eyebrow="Capital Allocation Model"
              title="Disciplined deployment across"
              serifAccent="four structural sleeves."
            />
            <ScenarioBadge label="Illustrative 2045 Capital Model" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 space-y-3">
              {CAPITAL_SLEEVES.map((sleeve) => {
                const active = sleeve.id === selectedSleeve.id;
                return (
                  <button
                    key={sleeve.id}
                    type="button"
                    onClick={() => setSelectedSleeve(sleeve)}
                    className={`w-full text-left p-6 rounded-[1.5rem] border transition-colors ${
                      active
                        ? 'border-[#3B82F6] bg-[#0B0E16]'
                        : 'border-white/[0.08] bg-[#07090D] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className={`font-medium ${active ? 'text-white' : 'text-[#9CA3B4]'}`}>
                        {sleeve.name}
                      </span>
                      <span className="font-mono-tech text-[#3B82F6]">{sleeve.allocationPct}%</span>
                    </div>
                    <div className="mt-3 w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#3B82F6] transition-all duration-500"
                        style={{ width: `${sleeve.allocationPct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6 surface-smoked-glass rounded-[2rem] p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                  Target Horizon · {selectedSleeve.horizon}
                </div>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-light text-[#F4F6FA]">
                  {selectedSleeve.name}
                </h3>
                <p className="mt-4 text-base text-[#C5CCD9] leading-relaxed font-light">
                  {selectedSleeve.mandate}
                </p>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#666E7E] mb-3">
                    Representative Scenario Initiatives
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#E2E8F0]">
                    {selectedSleeve.examples.map((ex) => (
                      <li key={ex} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HairlineRule />

      <section className="py-20 lg:py-28 bg-[#07090D]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="surface-smoked-glass rounded-[2.25rem] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#3B82F6]">
                Flagship Portfolio Holding · 80% Equity Ownership
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-light text-[#F4F6FA]">
                Aether Labs
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#9CA3B4] leading-relaxed">
                Incubated inside ARG Forge and scaled to a $116M later modeled valuation following
                earlier planning milestones of $2.0M ARR and an earlier $16–20M modeled valuation.
              </p>
              <div className="mt-6 flex flex-wrap gap-8">
                {AETHER_LABS_MILESTONES.map((m) => (
                  <div key={m.metricName}>
                    <div className="font-display text-2xl text-[#F4F6FA]">{m.formattedValue}</div>
                    <div className="text-[11px] text-[#9CA3B4]">{m.metricName}</div>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/businesses/aether-labs"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F4F6FA] text-[#050608] hover:bg-white text-xs font-mono-tech uppercase tracking-[0.16em] font-medium"
            >
              <span>Inspect Aether Labs</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
