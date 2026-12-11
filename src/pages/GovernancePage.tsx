import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { HairlineRule, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';

const COMMITTEES = [
  {
    code: 'GOV-01',
    name: 'Executive Architecture & Capital Allocation Committee',
    chair: 'Arkaprava Chattaraj (Chairman)',
    cadence: 'Continuous / Quarterly Review',
    mandate:
      'Governs multi-decade balance-sheet allocation across compute infrastructure, R&D reinvestment ratios, strategic M&A, and Venture Forge spin-outs.'
  },
  {
    code: 'GOV-02',
    name: 'AI Safety, Interpretability & Formal Audit Council',
    chair: 'Dr. Kenji Takahashi & Independent Fellows',
    cadence: 'Pre-Deployment Gate + Monthly Audit',
    mandate:
      'Enforces Sentinel Governance Layer verification standards across every Axiom Reasoning Engine deployment in energy, finance, and industrial systems.'
  },
  {
    code: 'GOV-03',
    name: 'Audit, Risk & Balance Sheet Stewardship Committee',
    chair: 'Marcus Vance (CFO)',
    cadence: 'Quarterly Institutional Review',
    mandate:
      'Maintains sovereign liquidity buffers, post-quantum cryptographic resilience across financial systems, and transparent scenario disclosures.'
  },
  {
    code: 'GOV-04',
    name: 'Infrastructure & Ecological Compliance Board',
    chair: 'Dr. Elena Lindqvist (CEO, ARG Technologies)',
    cadence: 'Semi-Annual Campus Inspection',
    mandate:
      'Audits PUE targets, zero-evaporation water commitments, and clean baseload contracts across all 38 illustrative Strata Cloud zones.'
  }
];

export const GovernancePage: React.FC = () => {
  const [activeCode, setActiveCode] = useState(COMMITTEES[0].code);
  const current = COMMITTEES.find((c) => c.code === activeCode) || COMMITTEES[0];

  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <ScenarioBadge label="Institutional Charter · 2045 Scenario" className="mb-6" />
          <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04] max-w-4xl">
            Corporate{' '}
            <span className="font-serif-editorial italic text-[#DBEAFE]">Governance</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#9CA3B4] max-w-3xl leading-relaxed font-light">
            Long-horizon technology institutions require governance mechanisms engineered to protect
            scientific rigor, fiduciary accountability, and verifiable AI safety across decades.
          </p>
        </div>
      </section>

      <HairlineRule />

      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <SectionHeader
            index="01"
            eyebrow="Board Committees"
            title="Four standing"
            serifAccent="governance bodies."
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              {COMMITTEES.map((com) => {
                const active = com.code === activeCode;
                return (
                  <button
                    key={com.code}
                    type="button"
                    onClick={() => setActiveCode(com.code)}
                    className={`w-full text-left p-6 rounded-[1.5rem] border transition-colors ${
                      active
                        ? 'border-[#3B82F6] bg-[#0B0E16]'
                        : 'border-white/[0.08] bg-[#07090D] hover:border-white/20'
                    }`}
                  >
                    <div className="font-mono-tech text-[10px] text-[#3B82F6]">{com.code}</div>
                    <div className={`mt-1.5 font-display text-lg font-medium ${active ? 'text-white' : 'text-[#9CA3B4]'}`}>
                      {com.name}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 surface-smoked-glass rounded-[2rem] p-8 sm:p-11 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{current.code} Charter Mandate</span>
                </div>
                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-light text-[#F4F6FA]">
                  {current.name}
                </h3>
                <p className="mt-4 text-base text-[#C5CCD9] leading-relaxed font-light">{current.mandate}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase text-[#666E7E]">Presiding Chair</div>
                  <div className="mt-1 text-[#F4F6FA]">{current.chair}</div>
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] uppercase text-[#666E7E]">Review Cadence</div>
                  <div className="mt-1 text-[#F4F6FA]">{current.cadence}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/investors"
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#3B82F6] hover:text-white"
            >
              <span>View $1.2T Investor Portal &amp; Disclosures</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/leadership"
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#F4F6FA] hover:text-[#3B82F6]"
            >
              <span>Executive Leadership Council</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
