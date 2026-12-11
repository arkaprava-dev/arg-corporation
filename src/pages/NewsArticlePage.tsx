import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getNewsBySlug } from '../data/newsroom';
import { ScenarioBadge } from '../components/ui/MotionPrimitives';

export const NewsArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const item = slug ? getNewsBySlug(slug) : undefined;

  if (!item) {
    return (
      <div className="pt-[120px] pb-24 max-w-4xl mx-auto px-5">
        <h1 className="font-display text-3xl text-[#F2F4F8]">Release Not Found</h1>
        <Link to="/newsroom" className="mt-6 inline-flex items-center gap-2 text-sm text-[#3B82F6]">
          <ArrowLeft className="w-4 h-4" /> Back to Newsroom
        </Link>
      </div>
    );
  }

  return (
    <article className="pt-[72px] bg-[#060709] text-[#F2F4F8]">
      <header className="py-16 lg:py-24 border-b border-white/[0.08] bg-[#090B0F]">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <Link
            to="/newsroom"
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#9DA5B4] hover:text-white mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Corporate Newsroom</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#3B82F6]">
              {item.category}
            </span>
            <ScenarioBadge label={item.date} />
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.025em] leading-[1.08]">
            {item.title}
          </h1>
          <p className="mt-5 text-lg text-[#B4BAC5] leading-relaxed">{item.summary}</p>
        </div>
      </header>

      <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-16 lg:py-24 space-y-6">
        <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#666E7E] pb-4 border-b border-white/[0.08]">
          {item.dateline}
        </div>
        {item.body.map((paragraph, idx) => (
          <p key={idx} className="text-base sm:text-lg text-[#B4BAC5] leading-[1.8]">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
};
