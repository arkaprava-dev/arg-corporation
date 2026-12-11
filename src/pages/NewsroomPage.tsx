import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { NEWS_ITEMS } from '../data/newsroom';
import { NewsCategory } from '../types';
import { HairlineRule, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';

const CATEGORIES: ('All' | NewsCategory)[] = [
  'All',
  'Press Releases',
  'Corporate Announcements',
  'Technology Developments',
  'Acquisitions',
  'Research Publications',
  'Leadership Announcements'
];

export const NewsroomPage: React.FC = () => {
  const [selected, setSelected] = useState<'All' | NewsCategory>('All');

  const items = useMemo(
    () => NEWS_ITEMS.filter((item) => (selected === 'All' ? true : item.category === selected)),
    [selected]
  );

  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <ScenarioBadge label="2045 Scenario Communications" className="mb-6" />
          <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04] max-w-4xl">
            Corporate{' '}
            <span className="font-serif-editorial italic text-[#DBEAFE]">Newsroom</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#9CA3B4] max-w-3xl leading-relaxed font-light">
            Official scenario releases, technology commissioning milestones, research publications,
            strategic holdings updates, and leadership announcements across ARG Corporation.
          </p>
        </div>
      </section>

      <HairlineRule />

      <section className="py-10 bg-[#07090D]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono-tech border transition-colors ${
                selected === cat
                  ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                  : 'border-white/10 bg-[#050608] text-[#9CA3B4] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <HairlineRule />

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <SectionHeader
            index="01"
            eyebrow="Archive"
            title="Institutional announcements"
            serifAccent="&amp; releases."
            className="mb-12"
          />

          <div className="divide-y divide-white/[0.08]">
            {items.map((item) => (
              <Link
                key={item.slug}
                to={`/newsroom/${item.slug}`}
                className="group py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-white/[0.02] px-6 -mx-6 rounded-3xl transition-colors"
              >
                <div className="max-w-4xl">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono-tech uppercase tracking-[0.16em]">
                    <span className="text-[#3B82F6]">{item.category}</span>
                    <span className="text-[#666E7E]">·</span>
                    <span className="text-[#9CA3B4]">{item.date}</span>
                    {item.relatedDivision && (
                      <>
                        <span className="text-[#666E7E]">·</span>
                        <span className="text-[#666E7E]">{item.relatedDivision}</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-light text-[#F4F6FA] group-hover:text-[#3B82F6] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#9CA3B4] leading-relaxed font-light">
                    {item.summary}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-full border border-white/[0.1] group-hover:border-[#3B82F6] flex items-center justify-center text-[#9CA3B4] group-hover:text-white shrink-0 self-start lg:self-center">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
