import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { RESEARCH_ARTICLES } from '../data/research';
import { HairlineRule, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';
import { ArchitecturalVisual } from '../components/ui/ArchitecturalVisual';

const CATEGORIES = [
  'All',
  'Research Publications',
  'Technology Papers',
  'Industry Insights',
  'Innovation Reports',
  'Future Outlook',
  'Engineering Perspectives'
] as const;

export const ResearchPage: React.FC = () => {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESEARCH_ARTICLES.filter((a) => {
      const catMatch = category === 'All' || a.category === category;
      const qMatch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.abstract.toLowerCase().includes(q) ||
        a.division.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [category, query]);

  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <ScenarioBadge label="ARG Open Monographs · 2045 Archive" className="mb-6" />
            <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04]">
              ARG Research{' '}
              <span className="font-serif-editorial italic text-[#DBEAFE]">Publications</span>
            </h1>
            <p className="mt-6 text-lg text-[#9CA3B4] max-w-2xl leading-relaxed font-light">
              Peer-reviewed monographs, engineering architecture papers, innovation reports, and
              multi-decade technical outlooks authored across ARG Research, ARG AI, and operating divisions.
            </p>
          </div>
          <div className="lg:col-span-5">
            <ArchitecturalVisual
              asset="research-lab"
              shape="curved"
              aspectClass="aspect-[16/10]"
              code="PROJECT LUMINA // LAB"
              caption="Post-silicon optical & cryogenic compute research campus"
            />
          </div>
        </div>
      </section>

      <HairlineRule />

      <section className="py-10 bg-[#07090D]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 text-[#666E7E] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search monographs, topics, or divisions..."
                aria-label="Search research publications"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-[#050608] border border-white/[0.12] text-sm text-[#F4F6FA] placeholder-[#666E7E] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>
            <span className="font-mono-tech text-xs text-[#666E7E]">
              SHOWING {filtered.length} OF {RESEARCH_ARTICLES.length} MONOGRAPHS
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono-tech border transition-colors ${
                  category === cat
                    ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                    : 'border-white/10 bg-[#050608] text-[#9CA3B4] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <HairlineRule />

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <SectionHeader
            index="01"
            eyebrow="Published Index"
            title="Technical monographs"
            serifAccent="&amp; institutional outlooks."
            className="mb-12"
          />

          {filtered.length === 0 ? (
            <div className="surface-smoked-glass rounded-[2rem] p-12 text-center text-[#9CA3B4]">
              No research monographs matched your filter criteria.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((article) => (
                <Link
                  key={article.slug}
                  to={`/research/${article.slug}`}
                  className="group surface-smoked-glass rounded-[2rem] p-8 hover:border-[#3B82F6]/60 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.18em]">
                      <span className="text-[#3B82F6]">{article.code}</span>
                      <span className="text-[#666E7E]">{article.category}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-light text-[#F4F6FA] group-hover:text-[#3B82F6] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#C5CCD9] leading-relaxed font-light">{article.subtitle}</p>
                    <p className="mt-4 text-xs text-[#666E7E] line-clamp-3 leading-relaxed">
                      {article.abstract}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#9CA3B4]">
                    <span>
                      {article.division} · {article.readTime}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#666E7E] group-hover:text-[#3B82F6]" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
