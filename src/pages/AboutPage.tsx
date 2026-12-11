import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ArchitecturalVisual } from '../components/ui/ArchitecturalVisual';
import { InsigniaAccentStage } from '../components/three/InsigniaAccentStage';
import { HairlineRule, Reveal, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';
import {
  BRAND_PILLARS,
  CORPORATE_HISTORY,
  FOUNDER_PROFILE,
  GOVERNANCE_LEADERSHIP,
  INSTITUTIONAL_VALUES
} from '../data/about';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <ScenarioBadge label="2045 Institutional Scenario · $1.2T EV" className="mb-6" />
            <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04] max-w-4xl">
              An institution engineered for{' '}
              <span className="font-serif-editorial italic text-[#DBEAFE]">multi-decade</span> stewardship.
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#9CA3B4] max-w-3xl leading-relaxed font-light">
              ARG Corporation (ARG Co.) is a global technology and investment holding enterprise uniting
              fundamental scientific discovery, sovereign software and AI infrastructure, and patient
              institutional capital.
            </p>
          </div>
          <div className="lg:col-span-4">
            <InsigniaAccentStage />
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* Founder & Atrium */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <ArchitecturalVisual
              asset="institutional-atrium"
              shape="arch"
              aspectClass="aspect-[3/4]"
              code="CHAIRMAN'S OFFICE // 2045"
              caption="Executive Basalt Atrium — Conceptual Headquarters Setting"
            />
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#3B82F6]">
                Founder &amp; Chairman
              </span>
              <span className="h-[1px] w-6 bg-white/15" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#666E7E]">
                {FOUNDER_PROFILE.scenarioContext}
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-light tracking-tight text-[#F4F6FA]">
              {FOUNDER_PROFILE.name}
            </h2>
            <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#9CA3B4]">
              {FOUNDER_PROFILE.title}
            </p>

            <blockquote className="mt-8 pl-6 border-l-2 border-[#3B82F6] font-serif-editorial italic text-2xl sm:text-3xl text-[#DBEAFE] leading-snug">
              “{FOUNDER_PROFILE.quote}”
            </blockquote>

            <p className="mt-8 text-base text-[#C5CCD9] leading-[1.8] font-light">
              {FOUNDER_PROFILE.summary}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4">
              {FOUNDER_PROFILE.thesisPoints.map((pt) => (
                <div key={pt.label} className="surface-smoked-glass rounded-[1.5rem] p-6">
                  <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#3B82F6]">
                    {pt.label}
                  </div>
                  <p className="mt-2 text-sm text-[#C5CCD9] leading-relaxed font-light">{pt.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* Mission & Philosophy */}
      <section className="py-24 lg:py-32 bg-[#07090D]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              index="01"
              eyebrow="Mission & Purpose"
              title="Technology as the"
              serifAccent="foundation of progress."
              description="Our purpose is to construct durable technical infrastructure, advance scientific frontiers, and steward enduring enterprises that elevate global productivity."
            />
          </div>
          <div className="lg:col-span-7 divide-y divide-white/[0.08]">
            {BRAND_PILLARS.map((pillar, i) => (
              <div key={pillar} className="py-6 flex items-baseline gap-5">
                <span className="font-mono-tech text-xs text-[#3B82F6]">0{i + 1}</span>
                <span className="font-display text-xl sm:text-2xl font-light text-[#F4F6FA]">{pillar}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* History */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <SectionHeader
            index="02"
            eyebrow="Corporate History (2026–2045 Scenario)"
            title="Two decades of"
            serifAccent="architectural compounding."
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {CORPORATE_HISTORY.map((m) => (
              <Reveal
                key={m.year}
                className="surface-smoked-glass rounded-[1.5rem] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono-tech text-xs text-[#3B82F6]">{m.year}</div>
                  <div className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#666E7E]">
                    {m.phase}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-medium text-[#F4F6FA] leading-snug">
                    {m.title}
                  </h3>
                </div>
                <p className="mt-4 text-xs text-[#9CA3B4] leading-relaxed">{m.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* Leadership Preview + Values */}
      <section className="py-24 lg:py-32 bg-[#07090D]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <SectionHeader
              index="03"
              eyebrow="Institutional Values & Leadership"
              title="Operating standards for"
              serifAccent="a fifty-year horizon."
            />
            <Link
              to="/leadership"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full surface-smoked-glass text-xs font-mono-tech uppercase tracking-[0.16em] text-[#F4F6FA] hover:border-[#3B82F6]"
            >
              <span>Full Leadership Council ({GOVERNANCE_LEADERSHIP.length})</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#3B82F6]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INSTITUTIONAL_VALUES.map((val) => (
              <div key={val.index} className="surface-smoked-glass rounded-[1.75rem] p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs text-[#3B82F6]">{val.index}</span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#666E7E]">
                    Core Value
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-light text-[#F4F6FA]">{val.title}</h3>
                <div className="mt-1 font-serif-editorial italic text-lg text-[#DBEAFE]">{val.statement}</div>
                <p className="mt-4 text-sm text-[#9CA3B4] leading-relaxed">{val.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
