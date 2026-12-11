import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, FileSearch, Layers, ShieldCheck, Terminal, TrendingUp } from 'lucide-react';
import {
  AETHER_COMMERCIAL_MODEL,
  AETHER_HISTORICAL_PLANNING,
  AETHER_IDENTITY,
  AETHER_PRODUCTS,
  AETHER_SOURCE_METHODOLOGY,
  AETHER_WATCHLIST_CONCEPTS
} from '../data/aetherLabs';
import { HairlineRule, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';
import { useTheme } from '../theme/ThemeProvider';

export type AetherSectionTab = 'overview' | 'intelligence' | 'pitch-deck-analyzer' | 'portfolio-analyzer';

const SAMPLE_PITCH_DIMENSIONS = [
  { key: 'Business Model', score: 'Structured', detail: 'Evaluates recurring vs. transactional revenue, gross-margin drivers, and switching costs.' },
  { key: 'Market Opportunity', score: 'Bottom-Up Check', detail: 'Cross-checks claimed TAM/SAM against public MCA/industry filings and pricing assumptions.' },
  { key: 'Competitive Landscape', score: 'Mapped', detail: 'Identifies direct startups, legacy software incumbents, and open-source substitutes.' },
  { key: 'Financial Assumptions', score: 'Stress-Tested', detail: 'Flags burn-rate sensitivity, payback period gaps, and working-capital requirements.' },
  { key: 'Revenue Model', score: 'Verified Logic', detail: 'Examines cohort retention, ACV expansion, and B2B/B2C channel economics.' },
  { key: 'Team & Execution', score: 'Context Check', detail: 'Attributes public founder background and domain execution milestones with citations.' },
  { key: 'Investment Risks', score: 'Surfaced', detail: 'Highlights regulatory dependency (SEBI/statutory), customer concentration, and tech debt.' },
  { key: 'Strategic Positioning', score: 'Synthesized', detail: 'Summarizes moat durability and strategic fit within enterprise or ARG ecosystems.' }
];

export const AetherLabsPage: React.FC<{ initialTab?: AetherSectionTab }> = ({
  initialTab = 'overview'
}) => {
  const { resolvedTheme, webglTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const accentHex = webglTheme.accentHex;

  const [activeWatchlistId, setActiveWatchlistId] = useState(AETHER_WATCHLIST_CONCEPTS[0].id);
  const [selectedDimIdx, setSelectedDimIdx] = useState(0);
  const [selectedSourceCat, setSelectedSourceCat] = useState<string>('All');

  const activeWatchlist =
    AETHER_WATCHLIST_CONCEPTS.find((w) => w.id === activeWatchlistId) || AETHER_WATCHLIST_CONCEPTS[0];
  const activeProduct =
    AETHER_PRODUCTS.find((p) => p.slug === initialTab) || AETHER_PRODUCTS[0];
  const filteredSources =
    selectedSourceCat === 'All'
      ? AETHER_SOURCE_METHODOLOGY
      : AETHER_SOURCE_METHODOLOGY.filter((s) => s.category === selectedSourceCat);

  const navItems: { key: AetherSectionTab; label: string; to: string }[] = [
    { key: 'overview', label: 'Aether Overview', to: '/portfolio/aether-labs' },
    { key: 'intelligence', label: 'Intelligence Terminal', to: '/portfolio/aether-labs/intelligence' },
    { key: 'pitch-deck-analyzer', label: 'Pitch Deck Analyzer', to: '/portfolio/aether-labs/pitch-deck-analyzer' },
    { key: 'portfolio-analyzer', label: 'Portfolio Analyzer', to: '/portfolio/aether-labs/portfolio-analyzer' }
  ];

  return (
    <div className="pt-[72px] transition-colors duration-500" style={{ backgroundColor: 'var(--arg-bg)', color: 'var(--arg-text)' }}>
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <ScenarioBadge label={AETHER_IDENTITY.parentRelationship} />
            <ScenarioBadge label="Always Cited · Always Verifiable" />
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04] max-w-5xl">
            {AETHER_IDENTITY.name}:{' '}
            <span className="font-serif-editorial italic" style={{ color: isLight ? 'var(--arg-accent-deep)' : '#DBEAFE' }}>
              {initialTab === 'overview' ? 'Verifiable Intelligence Terminal.' : activeProduct.name}
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl max-w-3xl leading-relaxed font-light" style={{ color: 'var(--arg-text-muted)' }}>
            {initialTab === 'overview' ? AETHER_IDENTITY.positioning : activeProduct.summary}
          </p>

          {/* Sub-route Product Navigation */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {navItems.map((item) => {
              const active = item.key === initialTab;
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  className="px-4 py-2.5 rounded-full text-xs font-mono-tech uppercase tracking-[0.14em] border transition-colors"
                  style={
                    active
                      ? {
                          borderColor: accentHex,
                          backgroundColor: isLight ? 'rgba(169,216,255,0.4)' : 'rgba(101,185,255,0.18)',
                          color: 'var(--arg-text)'
                        }
                      : {
                          borderColor: 'var(--arg-border)',
                          color: 'var(--arg-text-muted)'
                        }
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* Product / Overview Workspace */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 space-y-16">
          {initialTab === 'overview' ? (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-6 space-y-6">
                  <SectionHeader
                    index="01"
                    eyebrow="Information Philosophy"
                    title="Always Cited."
                    serifAccent="Always Verifiable."
                    description={AETHER_IDENTITY.summary}
                  />
                  <div className="flex flex-wrap gap-2 pt-2">
                    {AETHER_IDENTITY.domains.map((dom) => (
                      <span
                        key={dom}
                        className="px-3.5 py-1.5 rounded-full border text-xs"
                        style={{ borderColor: 'var(--arg-border)', color: 'var(--arg-text-muted)' }}
                      >
                        {dom}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 gap-4">
                  {AETHER_PRODUCTS.map((prod) => (
                    <Link
                      key={prod.slug}
                      to={prod.route}
                      className="surface-smoked-glass rounded-[1.5rem] p-6 border transition-colors hover:border-[var(--arg-accent)] block"
                      style={{ borderColor: 'var(--arg-border)' }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: accentHex }}>
                          {prod.code} · {prod.statusLabel}
                        </span>
                        <ArrowUpRight className="w-4 h-4" style={{ color: accentHex }} />
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-light" style={{ color: 'var(--arg-text)' }}>
                        {prod.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
                        {prod.tagline}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Dedicated Product Detail + Interactive Workflow */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 space-y-6">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em]" style={{ color: accentHex }}>
                  {activeProduct.code} · {activeProduct.statusLabel}
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-light" style={{ color: 'var(--arg-text)' }}>
                  {activeProduct.name}
                </h2>
                <p className="text-base leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
                  {activeProduct.summary}
                </p>

                <div className="space-y-3 pt-2">
                  {activeProduct.capabilities.map((cap) => (
                    <div key={cap} className="flex items-start gap-3 text-sm" style={{ color: 'var(--arg-text)' }}>
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accentHex }} />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 surface-smoked-glass rounded-[1.75rem] p-7 border" style={{ borderColor: 'var(--arg-border-strong)' }}>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] mb-4" style={{ color: accentHex }}>
                  Analytical Workflow Architecture
                </div>
                <div className="space-y-4">
                  {activeProduct.workflowSteps.map((ws) => (
                    <div key={ws.step} className="p-4 rounded-[1.15rem] border" style={{ borderColor: 'var(--arg-border)' }}>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: accentHex }}>
                        Step {ws.step} · {ws.title}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
                        {ws.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeProduct.sampleDimensions.map((dim) => (
                    <div key={dim.label} className="p-3.5 rounded-[1rem] border" style={{ borderColor: 'var(--arg-border)' }}>
                      <div className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--arg-text-subtle)' }}>
                        {dim.label}
                      </div>
                      <div className="mt-1 font-display text-base font-medium" style={{ color: 'var(--arg-text)' }}>
                        {dim.value}
                      </div>
                      <div className="mt-0.5 text-[11px]" style={{ color: 'var(--arg-text-muted)' }}>
                        {dim.note}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Interactive Pitch Deck Analyzer & Watchlist Explorer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 surface-smoked-glass rounded-[1.75rem] p-7 border" style={{ borderColor: 'var(--arg-border)' }}>
              <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: accentHex }}>
                <FileSearch className="w-4 h-4" />
                <span>Interactive Explorer · Pitch Deck Analyzer (8 Dimensions)</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {SAMPLE_PITCH_DIMENSIONS.map((dim, idx) => (
                  <button
                    key={dim.key}
                    type="button"
                    onClick={() => setSelectedDimIdx(idx)}
                    className="px-3 py-1.5 rounded-full text-xs border transition-colors"
                    style={
                      idx === selectedDimIdx
                        ? {
                            borderColor: accentHex,
                            backgroundColor: isLight ? 'rgba(169,216,255,0.4)' : 'rgba(101,185,255,0.16)',
                            color: 'var(--arg-text)'
                          }
                        : {
                            borderColor: 'var(--arg-border)',
                            color: 'var(--arg-text-muted)'
                          }
                    }
                  >
                    {dim.key}
                  </button>
                ))}
              </div>
              <div className="mt-5 p-5 rounded-[1.25rem] border" style={{ borderColor: 'var(--arg-border)' }}>
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-medium" style={{ color: 'var(--arg-text)' }}>
                    {SAMPLE_PITCH_DIMENSIONS[selectedDimIdx].key}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: accentHex }}>
                    {SAMPLE_PITCH_DIMENSIONS[selectedDimIdx].score}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
                  {SAMPLE_PITCH_DIMENSIONS[selectedDimIdx].detail}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 surface-smoked-glass rounded-[1.75rem] p-7 border" style={{ borderColor: 'var(--arg-border)' }}>
              <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: accentHex }}>
                <Terminal className="w-4 h-4" />
                <span>Interactive Explorer · Watchlists &amp; Monitoring Concepts</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {AETHER_WATCHLIST_CONCEPTS.map((wl) => (
                  <button
                    key={wl.id}
                    type="button"
                    onClick={() => setActiveWatchlistId(wl.id)}
                    className="px-3 py-1.5 rounded-full text-xs border transition-colors"
                    style={
                      wl.id === activeWatchlistId
                        ? {
                            borderColor: accentHex,
                            backgroundColor: isLight ? 'rgba(169,216,255,0.4)' : 'rgba(101,185,255,0.16)',
                            color: 'var(--arg-text)'
                          }
                        : {
                            borderColor: 'var(--arg-border)',
                            color: 'var(--arg-text-muted)'
                          }
                    }
                  >
                    {wl.name}
                  </button>
                ))}
              </div>
              <div className="mt-5 p-5 rounded-[1.25rem] border" style={{ borderColor: 'var(--arg-border)' }}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-medium" style={{ color: 'var(--arg-text)' }}>
                    {activeWatchlist.name}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase" style={{ color: accentHex }}>
                    {activeWatchlist.updateCadence}
                  </span>
                </div>
                <p className="mt-1.5 text-xs" style={{ color: 'var(--arg-text-muted)' }}>
                  Focus: {activeWatchlist.focus}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeWatchlist.trackedSignals.map((sig) => (
                    <span
                      key={sig}
                      className="px-2.5 py-1 rounded-full border text-[11px] font-mono-tech"
                      style={{ borderColor: 'var(--arg-border)', color: 'var(--arg-text)' }}
                    >
                      {sig}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* Source Methodology */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              index="02"
              eyebrow="Source Methodology · India-First & Global"
              title="Publicly grounded,"
              serifAccent="transparently attributed."
              description="Aether distinguishes published public filings from AI-assisted analytical summaries and makes no claim of privileged regulatory access or unlicensed real-time market feeds."
            />
            <div className="flex flex-wrap gap-2">
              {['All', 'Regulatory', 'Startup & Venture', 'Research & Technical', 'Corporate & News'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedSourceCat(cat)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono-tech border transition-colors"
                  style={
                    selectedSourceCat === cat
                      ? {
                          borderColor: accentHex,
                          backgroundColor: isLight ? 'rgba(169,216,255,0.4)' : 'rgba(101,185,255,0.16)',
                          color: 'var(--arg-text)'
                        }
                      : {
                          borderColor: 'var(--arg-border)',
                          color: 'var(--arg-text-muted)'
                        }
                  }
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSources.map((src) => (
              <div key={src.name} className="surface-smoked-glass rounded-[1.5rem] p-6 border" style={{ borderColor: 'var(--arg-border)' }}>
                <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: accentHex }}>
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{src.category}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-medium" style={{ color: 'var(--arg-text)' }}>
                  {src.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
                  {src.scope}
                </p>
                <p className="mt-3 pt-3 border-t text-[11px]" style={{ borderColor: 'var(--arg-border)', color: 'var(--arg-text-subtle)' }}>
                  {src.verificationRule}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* Commercial Model & Historical Planning Scenarios */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 space-y-12">
          <div>
            <SectionHeader
              index="03"
              eyebrow="Proposed Commercial Assumptions"
              title="Individual & institutional"
              serifAccent="access architecture."
              description="Presented strictly as proposed business-model assumptions rather than confirmed present-day pricing or active commercial operations."
            />
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {AETHER_COMMERCIAL_MODEL.map((tier) => (
                <div key={tier.tier} className="surface-smoked-glass rounded-[1.5rem] p-6 border" style={{ borderColor: 'var(--arg-border)' }}>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: accentHex }}>
                    {tier.tier}
                  </div>
                  <div className="mt-2 font-display text-2xl font-light" style={{ color: 'var(--arg-text)' }}>
                    {tier.priceAssumption}
                  </div>
                  <div className="mt-1 text-xs" style={{ color: 'var(--arg-text-subtle)' }}>
                    {tier.audience}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
                    {tier.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-smoked-glass rounded-[2rem] p-7 sm:p-10 border" style={{ borderColor: 'var(--arg-border-strong)' }}>
            <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: accentHex }}>
              <TrendingUp className="w-4 h-4" />
              <span>Illustrative Historical Planning Scenarios</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed max-w-4xl" style={{ color: 'var(--arg-text-muted)' }}>
              {AETHER_HISTORICAL_PLANNING.disclaimer}
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {AETHER_HISTORICAL_PLANNING.scenarios.map((sc) => (
                <div key={sc.label} className="p-5 rounded-[1.25rem] border" style={{ borderColor: 'var(--arg-border)' }}>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--arg-text-subtle)' }}>
                    {sc.context}
                  </div>
                  <div className="mt-2 font-display text-3xl font-light" style={{ color: 'var(--arg-text)' }}>
                    {sc.value}
                  </div>
                  <div className="mt-1 text-xs font-medium" style={{ color: accentHex }}>
                    {sc.label}
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
                    {sc.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t flex flex-wrap gap-4" style={{ borderColor: 'var(--arg-border)' }}>
              <Link
                to="/businesses/arg-ventures"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-mono-tech uppercase tracking-[0.16em]"
                style={{ borderColor: 'var(--arg-border-strong)', color: 'var(--arg-text)' }}
              >
                <Layers className="w-3.5 h-3.5" style={{ color: accentHex }} />
                <span>ARG Ventures Parent Relationship</span>
              </Link>
              <Link
                to="/investors"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-mono-tech uppercase tracking-[0.16em]"
                style={{ borderColor: 'var(--arg-border-strong)', color: 'var(--arg-text)' }}
              >
                <span>Investor Relations Framework</span>
                <ArrowRight className="w-3.5 h-3.5" style={{ color: accentHex }} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
