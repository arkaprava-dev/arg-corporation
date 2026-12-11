import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, ChevronUp, GitBranch } from 'lucide-react';
import { DIVISIONS } from '../data/divisions';
import { HairlineRule, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';
import { ArchitecturalVisual, VisualAssetKey } from '../components/ui/ArchitecturalVisual';

const DIVISION_VISUAL: Record<string, VisualAssetKey> = {
  'arg-technologies': 'arg-technologies',
  'arg-ai': 'ai-infrastructure',
  'arg-interactive': 'interactive-sim',
  'arg-ventures': 'div-ventures-rotunda',
  'arg-research': 'research-lab',
  'aether-labs': 'aether-optics'
};

export const BusinessesPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'operating' | 'portfolio'>('all');
  const [expandedSlug, setExpandedSlug] = useState<string | null>('arg-technologies');

  const visibleDivisions = DIVISIONS.filter((d) =>
    filter === 'all' ? true : d.category === filter
  );

  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <ScenarioBadge label="Holding Architecture · $1.2T 2045 Scenario" className="mb-6" />
          <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04] max-w-4xl">
            Our Businesses{' '}
            <span className="font-serif-editorial italic text-[#DBEAFE]">&amp; Ecosystem</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#9CA3B4] max-w-3xl leading-relaxed font-light">
            ARG Corporation acts as the strategic holding institution above five wholly owned operating
            divisions and a curated ecosystem of deep-technology holdings, anchored by an 80% equity
            stake in Aether Labs.
          </p>
        </div>
      </section>

      <HairlineRule />

      {/* Curved Parent-Subsidiary Architectural Hierarchy */}
      <section className="py-16 lg:py-24 bg-[#07090D]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-3 mb-8 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#3B82F6]">
            <GitBranch className="w-4 h-4" />
            <span>Corporate Structure & Ecosystem Relationship</span>
          </div>

          <div className="surface-smoked-glass rounded-[2.25rem] p-8 max-w-2xl mx-auto text-center border-[#3B82F6]/35">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#3B82F6]">
              Parent Holding Institution ($1.2T Scenario EV)
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-light text-[#F4F6FA]">
              ARG Corporation <span className="font-serif-editorial italic text-[#9CA3B4]">(ARG Co.)</span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#9CA3B4]">
              Capital Allocation · Governance · Shared Sovereign Compute & Optical Backbone
            </p>
          </div>

          <div className="h-8 w-[1px] bg-gradient-to-b from-[#3B82F6]/50 to-white/15 mx-auto" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-2">
            {DIVISIONS.filter((d) => d.category === 'operating').map((div) => (
              <Link
                key={div.slug}
                to={`/businesses/${div.slug}`}
                className="group surface-smoked-glass rounded-[1.5rem] p-6 hover:border-[#3B82F6]/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#666E7E]">
                    <span>{div.id}</span>
                    <span className="text-[#3B82F6]">100% Owned</span>
                  </div>
                  <div className="mt-3 font-display text-lg font-medium text-[#F4F6FA] group-hover:text-[#3B82F6] transition-colors">
                    {div.name}
                  </div>
                  <p className="mt-2 text-xs text-[#9CA3B4] line-clamp-2">{div.tagline}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.14em] text-[#666E7E] group-hover:text-white">
                  <span>Enter World</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#666E7E] mb-3">
              Strategic Portfolio Company · 80% ARG Ownership ($116M Later Modeled Valuation)
            </div>
            <Link
              to="/businesses/aether-labs"
              className="group w-full max-w-xl surface-smoked-glass rounded-full px-8 py-5 hover:border-[#3B82F6]/60 transition-colors flex items-center justify-between gap-6"
            >
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#3B82F6]">
                  ECO-01 · Portfolio Company
                </div>
                <div className="mt-1 font-display text-xl font-medium text-[#F4F6FA] group-hover:text-[#3B82F6] transition-colors">
                  Aether Labs
                </div>
                <p className="mt-0.5 text-xs text-[#9CA3B4]">
                  Earlier ARR: $2.0M · Earlier Val: $16–20M · Later Val: $116M · Ownership: 80%
                </p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#9CA3B4] group-hover:text-[#3B82F6] shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* Filterable Portfolio Showcase */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <SectionHeader
              index="01"
              eyebrow="Division Directory"
              title="Detailed mandates"
              serifAccent="&amp; flagship platforms."
            />

            <div className="flex items-center gap-2">
              {(['all', 'operating', 'portfolio'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-mono-tech uppercase tracking-[0.14em] border transition-colors ${
                    filter === tab
                      ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                      : 'border-white/10 text-[#9CA3B4] hover:text-white'
                  }`}
                >
                  {tab === 'all' ? 'All Entities' : tab === 'operating' ? 'Operating Divisions' : 'Portfolio Co.'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            {visibleDivisions.map((div) => {
              const isExpanded = expandedSlug === div.slug;
              return (
                <article
                  key={div.slug}
                  className="surface-smoked-glass rounded-[2.25rem] overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <ArchitecturalVisual
                        asset={DIVISION_VISUAL[div.slug] || 'odyssey-hero-campus'}
                        shape="full"
                        aspectClass="aspect-[16/10] lg:h-full"
                        code={div.id}
                        className="h-full"
                      />
                    </div>
                    <div className="lg:col-span-7 p-8 sm:p-11 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                            {div.parentRelationship}
                          </span>
                          <span className="font-mono-tech text-[10px] text-[#666E7E]">
                            {div.headquartersRegion}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-3xl font-light text-[#F4F6FA]">
                          {div.name}
                        </h3>
                        <p className="mt-3 text-base text-[#C5CCD9] leading-relaxed font-light">
                          {div.summary}
                        </p>

                        <div className="mt-7 flex flex-wrap gap-8">
                          {div.metrics.map((m) => (
                            <div key={m.label}>
                              <div className="font-display text-2xl font-normal text-[#F4F6FA]">
                                {m.value}
                              </div>
                              <div className="text-[11px] text-[#9CA3B4] mt-0.5">{m.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setExpandedSlug(isExpanded ? null : div.slug)}
                          className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#9CA3B4] hover:text-white"
                        >
                          <span>{isExpanded ? 'Hide Capabilities' : 'Inspect Capabilities'}</span>
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>

                        <Link
                          to={`/businesses/${div.slug}`}
                          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F4F6FA] text-[#050608] hover:bg-white text-xs font-mono-tech uppercase tracking-[0.16em] font-medium transition-colors"
                        >
                          <span>Enter 3D World</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="p-8 sm:p-11 border-t border-white/[0.08] bg-[#050608]/60 grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-5">
                        <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6] mb-3">
                          Core Capabilities
                        </div>
                        <ul className="space-y-2.5 text-sm text-[#C5CCD9] font-light">
                          {div.capabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-2 shrink-0" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="lg:col-span-7">
                        <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6] mb-3">
                          Key Platforms & Products
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {div.products.map((prod) => (
                            <div key={prod.code} className="p-5 rounded-[1.25rem] border border-white/[0.08] bg-[#0B0D12]/80">
                              <div className="flex items-center justify-between text-xs font-medium text-[#F4F6FA]">
                                <span>{prod.name}</span>
                                <span className="font-mono-tech text-[10px] text-[#3B82F6]">{prod.code}</span>
                              </div>
                              <div className="mt-1 font-mono-tech text-[10px] text-[#666E7E] uppercase">
                                {prod.domain}
                              </div>
                              <p className="mt-2 text-xs text-[#9CA3B4] leading-relaxed">{prod.summary}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
