import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Layers, Network } from 'lucide-react';
import { DIVISIONS } from '../../data/divisions';
import { useTheme } from '../../theme/ThemeProvider';

export const CorporateEcosystemExplorer: React.FC = () => {
  const { resolvedTheme, webglTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const accentHex = webglTheme.accentHex;
  const [selectedSlug, setSelectedSlug] = useState<string>(DIVISIONS[0].slug);

  const selected = DIVISIONS.find((d) => d.slug === selectedSlug) || DIVISIONS[0];
  const isAether = selected.slug === 'aether-labs';

  return (
    <div className="surface-smoked-glass rounded-[2rem] p-6 sm:p-10 border" style={{ borderColor: 'var(--arg-border-strong)' }}>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b" style={{ borderColor: 'var(--arg-border)' }}>
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em]" style={{ color: accentHex }}>
            Interactive Holding Structure · 2045 Scenario
          </div>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-light" style={{ color: 'var(--arg-text)' }}>
            ARG Corporation &amp; Operating Ecosystem
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono-tech" style={{ color: 'var(--arg-text-muted)' }}>
          <Network className="w-4 h-4" style={{ color: accentHex }} />
          <span>Parent Holding → 5 Divisions + Portfolio</span>
        </div>
      </div>

      {/* Parent Node */}
      <div className="mt-6 p-5 rounded-[1.5rem] border flex flex-col sm:flex-row sm:items-center justify-between gap-4" style={{ borderColor: 'var(--arg-border)', backgroundColor: isLight ? 'rgba(234,243,252,0.65)' : 'rgba(13,23,37,0.65)' }}>
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: accentHex }}>
            Parent Institution
          </div>
          <div className="font-display text-xl font-medium mt-0.5" style={{ color: 'var(--arg-text)' }}>
            ARG Corporation (ARG Co.)
          </div>
          <p className="text-xs mt-1 max-w-2xl" style={{ color: 'var(--arg-text-muted)' }}>
            Oversees corporate strategy, long-term capital allocation, fiduciary governance, IP stewardship, and cross-division R&amp;D direction.
          </p>
        </div>
        <Link
          to="/about"
          className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[11px] font-mono-tech uppercase tracking-[0.16em] transition-colors"
          style={{ borderColor: 'var(--arg-border-strong)', color: 'var(--arg-text)' }}
        >
          <span>Institution Profile</span>
          <ArrowUpRight className="w-3.5 h-3.5" style={{ color: accentHex }} />
        </Link>
      </div>

      {/* Interactive Division & Portfolio Selector Grid */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-2">
          {DIVISIONS.map((div) => {
            const active = div.slug === selected.slug;
            return (
              <button
                key={div.slug}
                type="button"
                onClick={() => setSelectedSlug(div.slug)}
                className="w-full text-left px-4 py-3.5 rounded-[1.15rem] border transition-all flex items-center justify-between gap-3"
                style={
                  active
                    ? {
                        borderColor: accentHex,
                        backgroundColor: isLight ? 'rgba(169,216,255,0.34)' : 'rgba(101,185,255,0.14)',
                        color: 'var(--arg-text)'
                      }
                    : {
                        borderColor: 'var(--arg-border)',
                        backgroundColor: 'transparent',
                        color: 'var(--arg-text-muted)'
                      }
                }
              >
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: active ? accentHex : 'var(--arg-text-subtle)' }}>
                    {div.id} · {div.category === 'portfolio' ? 'Portfolio (80%)' : 'Operating Division'}
                  </div>
                  <div className="font-display text-base font-medium mt-0.5" style={{ color: active ? 'var(--arg-text)' : 'var(--arg-text-muted)' }}>
                    {div.name}
                  </div>
                </div>
                <Layers className="w-4 h-4 shrink-0" style={{ color: active ? accentHex : 'var(--arg-text-subtle)' }} />
              </button>
            );
          })}
        </div>

        {/* Selected Entity Detail Inspector */}
        <div
          className="lg:col-span-7 rounded-[1.5rem] p-6 sm:p-8 border"
          style={{
            borderColor: 'var(--arg-border)',
            backgroundColor: isLight ? 'rgba(255,255,255,0.72)' : 'rgba(7,13,23,0.65)'
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: accentHex }}>
              {selected.parentRelationship}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--arg-text-subtle)' }}>
              {selected.establishedScenario}
            </span>
          </div>

          <h4 className="mt-3 font-display text-2xl sm:text-3xl font-light" style={{ color: 'var(--arg-text)' }}>
            {selected.name}
          </h4>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
            {selected.summary}
          </p>

          <div className="mt-5 pt-5 border-t" style={{ borderColor: 'var(--arg-border)' }}>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] mb-2.5" style={{ color: 'var(--arg-text-subtle)' }}>
              Strategic Mandate &amp; Core Platforms
            </div>
            <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--arg-text-muted)' }}>
              {selected.mandate}
            </p>
            <div className="flex flex-wrap gap-2">
              {selected.products.map((p) => (
                <span
                  key={p.code}
                  className="px-3 py-1 rounded-full border text-[11px] font-mono-tech"
                  style={{ borderColor: 'var(--arg-border)', color: 'var(--arg-text)' }}
                >
                  {p.name}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-5 border-t" style={{ borderColor: 'var(--arg-border)' }}>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] mb-2.5" style={{ color: 'var(--arg-text-subtle)' }}>
              Cross-Ecosystem Synergies
            </div>
            <div className="space-y-2">
              {selected.interconnections.map((conn) => (
                <div key={conn.targetSlug} className="text-xs flex items-start gap-2">
                  <Link
                    to={conn.targetSlug === 'aether-labs' ? '/portfolio/aether-labs' : `/businesses/${conn.targetSlug}`}
                    className="font-mono-tech shrink-0 hover:underline"
                    style={{ color: accentHex }}
                  >
                    → {conn.targetName}:
                  </Link>
                  <span style={{ color: 'var(--arg-text-muted)' }}>{conn.synergy}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={isAether ? '/portfolio/aether-labs' : `/businesses/${selected.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono-tech uppercase tracking-[0.16em] transition-colors"
              style={{
                backgroundColor: isLight ? '#10243B' : '#F4F6FA',
                color: isLight ? '#F4F9FF' : '#070D17'
              }}
            >
              <span>Explore {selected.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            {isAether && (
              <Link
                to="/portfolio/aether-labs/intelligence"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-mono-tech uppercase tracking-[0.16em]"
                style={{ borderColor: 'var(--arg-border-strong)', color: 'var(--arg-text)' }}
              >
                <span>Intelligence Terminal</span>
                <ArrowUpRight className="w-3.5 h-3.5" style={{ color: accentHex }} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
