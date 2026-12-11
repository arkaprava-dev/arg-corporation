import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { DIVISIONS, getDivisionBySlug } from '../data/divisions';
import { HairlineRule, ScenarioBadge } from '../components/ui/MotionPrimitives';
import { ArchitecturalVisual, VisualAssetKey } from '../components/ui/ArchitecturalVisual';
import { DivisionStage3D } from '../components/three/DivisionStage3D';

const DIVISION_VISUAL: Record<string, VisualAssetKey> = {
  'arg-technologies': 'arg-technologies',
  'arg-ai': 'ai-infrastructure',
  'arg-interactive': 'interactive-sim',
  'arg-ventures': 'div-ventures-rotunda',
  'arg-research': 'research-lab',
  'aether-labs': 'aether-optics'
};

export const DivisionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const division = slug ? getDivisionBySlug(slug) : undefined;

  if (!division) {
    return (
      <div className="pt-[120px] pb-24 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <h1 className="font-display text-3xl text-[#F4F6FA]">Division Not Found</h1>
        <Link to="/businesses" className="mt-6 inline-flex items-center gap-2 text-sm text-[#3B82F6]">
          <ArrowLeft className="w-4 h-4" /> Back to Our Businesses
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      {/* Header */}
      <section className="py-16 lg:py-24 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <Link
            to="/businesses"
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#9CA3B4] hover:text-white mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Business Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="font-mono-tech text-xs text-[#3B82F6]">{division.id}</span>
            <span className="h-[1px] w-6 bg-white/15" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#9CA3B4]">
              {division.parentRelationship}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04]">
            {division.name}
          </h1>
          <p className="mt-5 text-xl text-[#C5CCD9] max-w-3xl leading-relaxed font-light">
            {division.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ScenarioBadge label={division.establishedScenario} />
            <span className="font-mono-tech text-xs text-[#666E7E]">{division.headquartersRegion}</span>
            {division.slug === 'aether-labs' && (
              <Link
                to="/portfolio/aether-labs"
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#3B82F6]/60 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#3B82F6]"
              >
                <span>Open Full Aether Labs Product Portal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* Dedicated Real-Time 3D Division Environment */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <DivisionStage3D theme={division.visualTheme} title={division.name} />
        </div>
      </section>

      {/* Architectural Visual + Mandate */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <ArchitecturalVisual
              asset={DIVISION_VISUAL[division.slug] || 'odyssey-hero-campus'}
              shape="curved"
              code={`${division.id} // ${division.shortName.toUpperCase()}`}
              caption={`${division.name} — 2045 Conceptual Architectural Environment`}
            />
          </div>
          <div className="lg:col-span-5 space-y-7">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6] mb-2">
                Business Overview
              </div>
              <p className="text-base text-[#C5CCD9] leading-[1.8] font-light">{division.summary}</p>
            </div>
            <div className="surface-smoked-glass rounded-[1.75rem] p-7">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9CA3B4] mb-2">
                Institutional Mandate
              </div>
              <p className="font-serif-editorial italic text-xl text-[#F4F6FA] leading-snug">
                “{division.mandate}”
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-2">
              {division.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-2xl font-normal text-[#F4F6FA]">{m.value}</div>
                  <div className="text-[11px] text-[#9CA3B4] mt-1">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* Products & Capabilities */}
      <section className="py-16 lg:py-24 bg-[#07090D]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#3B82F6] mb-5">
              Core Capabilities
            </div>
            <ul className="space-y-3.5">
              {division.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-3 text-sm text-[#C5CCD9] font-light">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-2 shrink-0" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#3B82F6] mb-5">
              Platforms, Products & Initiatives
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {division.products.map((prod) => (
                <div key={prod.code} className="surface-smoked-glass rounded-[1.75rem] p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-[#3B82F6]">{prod.code}</span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#666E7E]">
                      {prod.domain}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-medium text-[#F4F6FA]">
                    {prod.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#9CA3B4] leading-relaxed">{prod.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* Inter-Division Synergies */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#3B82F6] mb-6">
            Ecosystem Interconnections
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {division.interconnections.map((link) => (
              <Link
                key={link.targetSlug}
                to={`/businesses/${link.targetSlug}`}
                className="group surface-smoked-glass rounded-[1.75rem] p-7 hover:border-[#3B82F6]/60 transition-colors flex items-start justify-between gap-4"
              >
                <div>
                  <div className="font-display text-xl font-medium text-[#F4F6FA] group-hover:text-[#3B82F6]">
                    {link.targetName}
                  </div>
                  <p className="mt-2 text-sm text-[#9CA3B4] leading-relaxed">{link.synergy}</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#666E7E] group-hover:text-[#3B82F6] shrink-0" />
              </Link>
            ))}
          </div>

          <div className="pt-8 flex flex-wrap gap-2.5">
            {DIVISIONS.map((d) => (
              <Link
                key={d.slug}
                to={`/businesses/${d.slug}`}
                className={`px-4 py-2 rounded-full text-xs font-mono-tech border transition-colors ${
                  d.slug === division.slug
                    ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                    : 'border-white/10 text-[#9CA3B4] hover:text-white'
                }`}
              >
                {d.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
