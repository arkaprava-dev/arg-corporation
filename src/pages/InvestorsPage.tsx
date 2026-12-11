import React, { useState } from 'react';
import {
  AETHER_LABS_MILESTONES,
  ENTERPRISE_HEADLINE_METRICS,
  FINANCIAL_SERIES,
  INVESTOR_DOCUMENTS,
  SCENARIO_DISCLAIMER,
  SEGMENT_ALLOCATION
} from '../data/investors';
import { AnimatedMetric, HairlineRule, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';
import { FileText, ShieldAlert } from 'lucide-react';
import { useTheme } from '../theme/ThemeProvider';

export const InvestorsPage: React.FC = () => {
  const { resolvedTheme, webglTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const accentHex = webglTheme.accentHex;
  const [selectedDocType, setSelectedDocType] = useState<string>('All');
  const [previewDocId, setPreviewDocId] = useState<string>('ar-2045');
  const [activeYearIdx, setActiveYearIdx] = useState<number>(FINANCIAL_SERIES.length - 1);

  const selectedYear = FINANCIAL_SERIES[activeYearIdx];
  const docs = INVESTOR_DOCUMENTS.filter((d) =>
    selectedDocType === 'All' ? true : d.type === selectedDocType
  );
  const previewDoc = INVESTOR_DOCUMENTS.find((d) => d.id === previewDocId);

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

  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      {/* Hero with Boardroom Backdrop */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/div-ventures-rotunda.jpg"
            alt="Circular Swiss-institutional boardroom"
            className={`w-full h-full object-cover ${isLight ? 'opacity-14' : 'opacity-28'}`}
          />
          <div
            className="absolute inset-0"
            style={{
              background: isLight
                ? 'linear-gradient(180deg, rgba(244,249,255,0.92) 0%, rgba(234,243,252,0.82) 55%, #F4F9FF 100%)'
                : 'linear-gradient(180deg, rgba(7,13,23,0.88) 0%, rgba(7,13,23,0.68) 55%, #070D17 100%)'
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <ScenarioBadge label="Illustrative 2045 Scenario Model · $1.2T EV" className="mb-6" />
          <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04] max-w-4xl">
            Investor Relations{' '}
            <span className="font-serif-editorial italic text-[#DBEAFE]">&amp; Capital Portal</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#C5CCD9] max-w-3xl leading-relaxed font-light">
            Institutional financial framework distinguishing consolidated enterprise valuation, annual
            revenue, operating income, venture assets under management, and historical Aether Labs
            portfolio milestones.
          </p>

          <div className="mt-8 surface-smoked-glass rounded-[1.5rem] p-5 flex items-start gap-3.5 max-w-4xl border-[#3B82F6]/30">
            <ShieldAlert className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#C5CCD9] leading-relaxed">{SCENARIO_DISCLAIMER}</p>
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* Primary Financial Distinctions */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ENTERPRISE_HEADLINE_METRICS.map((item) => (
            <div key={item.label} className="surface-smoked-glass rounded-[1.75rem] p-7 flex flex-col justify-between">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#3B82F6]">
                  {item.classification}
                </div>
                <div className="mt-4 font-display text-4xl sm:text-5xl font-light text-[#F4F6FA]">
                  {item.value === '$1.2T' && <AnimatedMetric target={1.2} prefix="$" suffix="T" decimals={1} />}
                  {item.value === '$214.0B' && <AnimatedMetric target={214.0} prefix="$" suffix="B" decimals={1} />}
                  {item.value === '$73.9B' && <AnimatedMetric target={73.9} prefix="$" suffix="B" decimals={1} />}
                  {item.value === '$148.0B' && <AnimatedMetric target={148.0} prefix="$" suffix="B" decimals={1} />}
                </div>
                <div className="mt-2 text-sm font-medium text-[#E2E8F0]">{item.label}</div>
              </div>
              <p className="mt-4 text-xs text-[#9CA3B4] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 5-Year Trajectory & Segment Mix */}
      <section className="py-12 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 surface-smoked-glass rounded-[2rem] p-8 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                  Interactive Multi-Year Scenario Model
                </div>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-light text-[#F4F6FA]">
                  Revenue, Operating Income &amp; Enterprise Value
                </h2>
              </div>
              <div className="flex gap-1.5">
                {FINANCIAL_SERIES.map((yr, idx) => (
                  <button
                    key={yr.year}
                    type="button"
                    onClick={() => setActiveYearIdx(idx)}
                    className="px-3 py-1 rounded-full text-[11px] font-mono-tech border transition-colors"
                    style={
                      idx === activeYearIdx
                        ? {
                            borderColor: accentHex,
                            backgroundColor: isLight
                              ? 'rgba(169, 216, 255, 0.42)'
                              : 'rgba(101, 185, 255, 0.2)',
                            color: 'var(--arg-text)'
                          }
                        : {
                            borderColor: 'var(--arg-border)',
                            color: 'var(--arg-text-muted)'
                          }
                    }
                  >
                    {yr.year}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Year Telemetry Strip */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 p-5 rounded-[1.25rem] border"
              style={{
                backgroundColor: isLight ? 'rgba(234, 243, 252, 0.72)' : 'rgba(5, 6, 8, 0.7)',
                borderColor: 'var(--arg-border)'
              }}
            >
              <div>
                <div className="font-mono-tech text-[10px] text-[#666E7E]">FISCAL YEAR</div>
                <div className="mt-1 font-display text-xl" style={{ color: 'var(--arg-text)' }}>
                  {selectedYear.year}
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#666E7E]">ANNUAL REVENUE</div>
                <div className="mt-1 font-display text-xl" style={{ color: 'var(--arg-text)' }}>
                  ${selectedYear.revenueUsdB.toFixed(1)}B
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#666E7E]">OPERATING INCOME</div>
                <div className="mt-1 font-display text-xl" style={{ color: accentHex }}>
                  ${selectedYear.operatingIncomeUsdB.toFixed(1)}B
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#666E7E]">SCENARIO EV</div>
                <div className="mt-1 font-display text-xl" style={{ color: 'var(--arg-text)' }}>
                  {selectedYear.enterpriseValUsdB >= 1000
                    ? `$${(selectedYear.enterpriseValUsdB / 1000).toFixed(2).replace(/\.?0+$/, '')}T`
                    : `$${selectedYear.enterpriseValUsdB}B`}
                </div>
              </div>
            </div>

            <svg viewBox="0 0 700 230" className="w-full h-56 overflow-visible">
              <defs>
                <linearGradient id="invRevArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={accentHex} stopOpacity="0.26" />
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
              <path d={revArea} fill="url(#invRevArea)" />
              <path d={revPath} fill="none" stroke={isLight ? '#174C83' : '#CBD5E1'} strokeWidth="2" />
              <path d={opPath} fill="none" stroke={accentHex} strokeWidth="2.5" />
              {chartPoints.map((pt, idx) => (
                <g key={pt.year} className="cursor-pointer" onClick={() => setActiveYearIdx(idx)}>
                  <circle cx={pt.x} cy={pt.yRev} r={idx === activeYearIdx ? 6 : 4} fill={isLight ? '#10243B' : '#F4F6FA'} />
                  <circle cx={pt.x} cy={pt.yOp} r={idx === activeYearIdx ? 6 : 4} fill={accentHex} />
                  <text
                    x={pt.x}
                    y={pt.yRev - 12}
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
                    fill={idx === activeYearIdx ? accentHex : isLight ? '#526B85' : '#9AADC2'}
                    fontSize="11"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {pt.year}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="lg:col-span-5 surface-smoked-glass rounded-[2rem] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                FY45E Segment Mix ($214.0B Revenue)
              </div>
              <h2 className="mt-1 font-display text-2xl font-light text-[#F4F6FA] mb-6">
                Operating Segment Breakdown
              </h2>

              <div className="space-y-5">
                {SEGMENT_ALLOCATION.map((seg) => (
                  <div key={seg.segment} className="pb-4 border-b border-white/[0.08] last:border-b-0">
                    <div className="flex items-center justify-between text-sm text-[#F4F6FA]">
                      <span className="font-medium">{seg.segment}</span>
                      <span className="font-mono-tech text-[#3B82F6]">{seg.revenueSharePct}%</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-xs text-[#9CA3B4] font-mono-tech">
                      <span>${seg.annualRevenueUsdB.toFixed(1)}B Revenue</span>
                      <span>{seg.operatingMarginPct}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#666E7E]">{seg.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Aether Labs Milestones */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <SectionHeader
            index="01"
            eyebrow="Portfolio History · Aether Labs"
            title="Preserved portfolio milestones"
            serifAccent="within the ARG ecosystem."
            description="Earlier planning-stage benchmarks ($2.0M ARR and $16–20M earlier valuation) are strictly distinguished from the later scaled modeled valuation ($116M) and ARG Corporation’s 80% ownership stake."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AETHER_LABS_MILESTONES.map((m) => (
              <div key={m.metricName} className="surface-smoked-glass rounded-[1.75rem] p-7">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#3B82F6]">
                  {m.phase}
                </div>
                <div className="mt-4 font-display text-4xl font-light text-[#F4F6FA]">
                  {m.formattedValue}
                </div>
                <div className="mt-2 text-sm font-medium text-[#E2E8F0]">{m.metricName}</div>
                <p className="mt-3 text-xs text-[#9CA3B4] leading-relaxed">{m.clarification}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* Reports & Governance Briefings */}
      <section className="py-20 lg:py-28 bg-[#07090D]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <SectionHeader
              index="02"
              eyebrow="Reports & Disclosures"
              title="Annual letters, quarterly briefings"
              serifAccent="&amp; governance charters."
            />
            <div className="flex flex-wrap gap-2">
              {['All', 'Annual Report', 'Quarterly Results', 'Investor Presentation', 'Governance Filing'].map(
                (t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedDocType(t)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono-tech border transition-colors ${
                      selectedDocType === t
                        ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                        : 'border-white/10 text-[#9CA3B4] hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              {docs.map((doc) => {
                const selected = previewDocId === doc.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setPreviewDocId(doc.id)}
                    className={`w-full text-left p-6 rounded-[1.5rem] border transition-colors flex items-start justify-between gap-4 ${
                      selected
                        ? 'border-[#3B82F6] bg-[#0B0E16]'
                        : 'border-white/[0.08] bg-[#050608]/70 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3 text-[10px] font-mono-tech uppercase tracking-[0.16em]">
                        <span className="text-[#3B82F6]">{doc.type}</span>
                        <span className="text-[#666E7E]">· {doc.period}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-medium text-[#F4F6FA]">
                        {doc.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#9CA3B4] leading-relaxed">{doc.summary}</p>
                    </div>
                    <FileText className="w-5 h-5 text-[#666E7E] shrink-0" />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5">
              {previewDoc && (
                <div className="surface-smoked-glass rounded-[2rem] p-8 sticky top-24">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                    Executive Briefing Preview
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-light text-[#F4F6FA]">
                    {previewDoc.title}
                  </h3>
                  <div className="mt-2 font-mono-tech text-xs text-[#666E7E]">
                    {previewDoc.period} · {previewDoc.pages}
                  </div>
                  <p className="mt-5 text-sm text-[#C5CCD9] leading-relaxed">
                    {previewDoc.summary}
                  </p>
                  <div className="mt-6 p-4 rounded-2xl border border-white/[0.08] bg-[#050608]/80 text-xs text-[#9CA3B4] leading-relaxed">
                    Notice: Document summaries reflect ARG Corporation’s fictional 2045 scenario and
                    preserved historical planning benchmarks.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
