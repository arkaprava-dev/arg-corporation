import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { GOVERNANCE_LEADERSHIP } from '../data/about';
import { HairlineRule, Reveal, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';

export const LeadershipPage: React.FC = () => {
  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <ScenarioBadge label="2045 Executive Council · Fictional Scenario" className="mb-6" />
          <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04] max-w-4xl">
            Executive{' '}
            <span className="font-serif-editorial italic text-[#DBEAFE]">Leadership</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#9CA3B4] max-w-3xl leading-relaxed font-light">
            ARG Corporation is stewarded by an executive leadership council uniting systems
            architects, research scientists, capital allocators, and global infrastructure operators.
          </p>
        </div>
      </section>

      <HairlineRule />

      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <SectionHeader
            index="01"
            eyebrow="Office of the Chairman & Division Heads"
            title="Leadership across"
            serifAccent="five operating divisions."
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GOVERNANCE_LEADERSHIP.map((leader, idx) => (
              <Reveal
                key={leader.name}
                delay={idx * 0.05}
                className="surface-smoked-glass rounded-[1.75rem] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.18em]">
                    <span className="text-[#3B82F6]">EXEC-0{idx + 1}</span>
                    <span className="text-[#666E7E]">{leader.tenure}</span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-light text-[#F4F6FA]">
                    {leader.name}
                  </h2>
                  <div className="mt-1 font-serif-editorial italic text-lg text-[#DBEAFE]">
                    {leader.role}
                  </div>
                  <p className="mt-4 text-sm text-[#9CA3B4] leading-relaxed font-light">{leader.bio}</p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/[0.08] font-mono-tech text-[11px] text-[#666E7E]">
                  {leader.committee}
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-white/[0.08]">
            <Link
              to="/founders-vision"
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#3B82F6] hover:text-white"
            >
              <span>Read Founder’s Vision</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/governance"
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#F4F6FA] hover:text-[#3B82F6]"
            >
              <span>Inspect Corporate Governance Charter</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
