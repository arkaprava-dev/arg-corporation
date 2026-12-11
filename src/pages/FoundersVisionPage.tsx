import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ArchitecturalVisual } from '../components/ui/ArchitecturalVisual';
import { HairlineRule, Reveal, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';
import { BRAND_PILLARS, FOUNDER_PROFILE } from '../data/about';

export const FoundersVisionPage: React.FC = () => {
  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <ScenarioBadge label={FOUNDER_PROFILE.scenarioContext} className="mb-6" />
            <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04]">
              Founder’s{' '}
              <span className="font-serif-editorial italic text-[#DBEAFE]">Vision</span>
            </h1>
            <p className="mt-4 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
              {FOUNDER_PROFILE.name} · {FOUNDER_PROFILE.title}
            </p>
            <blockquote className="mt-8 pl-6 border-l-2 border-[#3B82F6] font-serif-editorial italic text-2xl sm:text-4xl text-[#DBEAFE] leading-snug">
              “{FOUNDER_PROFILE.quote}”
            </blockquote>
          </div>
          <div className="lg:col-span-5">
            <ArchitecturalVisual
              asset="institutional-atrium"
              shape="arch"
              aspectClass="aspect-[3/4]"
              code="CHAIRMAN'S ATRIUM // 2045"
              caption="Conceptual Global Headquarters Executive Gallery"
            />
          </div>
        </div>
      </section>

      <HairlineRule />

      <section className="py-20 lg:py-28">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-10 space-y-10">
          <SectionHeader
            index="01"
            eyebrow="Institutional Thesis"
            title="Why ARG Corporation exists"
            serifAccent="in the 2045 horizon."
          />

          <div className="space-y-6 text-base sm:text-lg text-[#C5CCD9] leading-[1.85] font-light">
            <p>{FOUNDER_PROFILE.summary}</p>
            <p>
              When an enterprise treats software, silicon, machine intelligence, and capital allocation
              as disconnected domains, architectural fragility follows. ARG was conceived on the opposite
              conviction: the defining breakthroughs of the mid-twenty-first century require an
              institution capable of holding fundamental physics research, sovereign cloud infrastructure,
              interactive simulation, and permanent balance-sheet venture capital inside one coherent frame.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            {FOUNDER_PROFILE.thesisPoints.map((pt, i) => (
              <Reveal key={pt.label} delay={i * 0.08} className="surface-smoked-glass rounded-[1.75rem] p-7">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#3B82F6]">
                  0{i + 1} · {pt.label}
                </div>
                <p className="mt-3 text-sm text-[#C5CCD9] leading-relaxed font-light">{pt.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HairlineRule />

      <section className="py-20 lg:py-28 bg-[#07090D]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <SectionHeader
            index="02"
            eyebrow="Five Foundational Convictions"
            title="Operating philosophy"
            serifAccent="across the holding enterprise."
            className="mb-10"
          />
          <div className="divide-y divide-white/[0.08] mb-12">
            {BRAND_PILLARS.map((p, i) => (
              <div key={p} className="py-5 flex items-baseline gap-5">
                <span className="font-mono-tech text-xs text-[#3B82F6]">0{i + 1}</span>
                <span className="font-display text-xl sm:text-2xl font-light text-[#F4F6FA]">{p}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/leadership"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F4F6FA] text-[#050608] hover:bg-white text-xs font-mono-tech uppercase tracking-[0.16em] font-medium"
            >
              <span>Executive Leadership</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/governance"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full surface-smoked-glass text-xs font-mono-tech uppercase tracking-[0.16em] text-white hover:border-[#3B82F6]"
            >
              <span>Corporate Governance</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
