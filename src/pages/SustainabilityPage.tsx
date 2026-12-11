import React from 'react';
import { HairlineRule, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';
import { ArchitecturalVisual } from '../components/ui/ArchitecturalVisual';

const SUSTAINABILITY_PILLARS = [
  {
    index: '01',
    title: 'Responsible Computing',
    metric: '6.8x Efficiency Gain (Scenario)',
    description:
      'Every model family trained within ARG AI undergoes compute-budget optimization, formal safety verification, and architectural pruning to eliminate redundant inference energy.'
  },
  {
    index: '02',
    title: 'Energy-Efficient Infrastructure',
    metric: '1.04 Scenario PUE Target',
    description:
      'Closed-loop liquid immersion cooling, silicon-nitride optical interconnects, and municipal waste-heat recovery redefine thermal economics across Meridian Compute Grid campuses.'
  },
  {
    index: '03',
    title: 'Environmental Commitments',
    metric: 'Zero-Evaporation Water Standard',
    description:
      'ARG infrastructure prioritizes hydro, nuclear, and geothermal baseload corridors while eliminating evaporative freshwater draw in water-stressed regions.'
  },
  {
    index: '04',
    title: 'Education & Research Initiatives',
    metric: '340+ Open Monographs',
    description:
      'ARG Open Monographs, university fellowship endowments, and open simulation toolkits expand global scientific capacity in formal verification and clean materials.'
  },
  {
    index: '05',
    title: 'Social Impact & Access',
    metric: 'Public-Good Compute Grants',
    description:
      'Dedicated capacity allocations on ARG Strata Cloud support climate modeling, epidemiological preparedness, and public infrastructure resilience.'
  },
  {
    index: '06',
    title: 'Long-Term Sustainability Strategy',
    metric: '2045–2060 Horizon',
    description:
      'Integrating grid-interactive elastic workload shifting so large-scale compute facilities stabilize regional renewable power transmission rather than straining it.'
  }
];

export const SustainabilityPage: React.FC = () => {
  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <ScenarioBadge label="2045 Ecological & Compute Charter" className="mb-6" />
            <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04]">
              Sustainability{' '}
              <span className="font-serif-editorial italic text-[#DBEAFE]">&amp; Global Impact</span>
            </h1>
            <p className="mt-6 text-lg text-[#9CA3B4] leading-relaxed font-light">
              Civilizational computing cannot scale at the expense of planetary thermodynamics. ARG
              Corporation treats energy efficiency, water stewardship, and open scientific access as core
              engineering requirements.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ArchitecturalVisual
              asset="odyssey-hero-campus"
              shape="curved"
              code="SUSTAINABLE ARCHITECTURE // 2045"
              caption="Closed-loop thermal and zero-carbon baseload campus design"
            />
          </div>
        </div>
      </section>

      <HairlineRule />

      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <SectionHeader
            index="01"
            eyebrow="Institutional Commitments"
            title="Six pillars of"
            serifAccent="responsible technological scale."
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUSTAINABILITY_PILLARS.map((item) => (
              <div
                key={item.index}
                className="surface-smoked-glass rounded-[1.75rem] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono-tech">
                    <span className="text-[#3B82F6]">{item.index}</span>
                    <span className="text-[#666E7E]">{item.metric}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-light text-[#F4F6FA]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#9CA3B4] leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
