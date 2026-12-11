import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getArticleBySlug } from '../data/research';
import { ScenarioBadge } from '../components/ui/MotionPrimitives';

export const ResearchArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <div className="pt-[120px] pb-24 max-w-4xl mx-auto px-5">
        <h1 className="font-display text-3xl text-[#F2F4F8]">Monograph Not Found</h1>
        <Link to="/research" className="mt-6 inline-flex items-center gap-2 text-sm text-[#3B82F6]">
          <ArrowLeft className="w-4 h-4" /> Back to Research Platform
        </Link>
      </div>
    );
  }

  return (
    <article className="pt-[72px] bg-[#060709] text-[#F2F4F8]">
      {/* Editorial Article Header */}
      <header className="py-16 lg:py-24 border-b border-white/[0.08] bg-[#090B0F]">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <Link
            to="/research"
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#9DA5B4] hover:text-white mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to ARG Research</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="font-mono-tech text-xs text-[#3B82F6]">{article.code}</span>
            <span className="h-[1px] w-5 bg-white/20" />
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#9DA5B4]">
              {article.category}
            </span>
            <ScenarioBadge label={article.date} />
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F8]">
            {article.title}
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-[#B4BAC5] leading-relaxed">
            {article.subtitle}
          </p>

          <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-6 text-xs">
            <div className="flex flex-wrap gap-6">
              {article.authors.map((author) => (
                <div key={author.name}>
                  <div className="text-[#F2F4F8] font-medium">{author.name}</div>
                  <div className="text-[#666E7E]">{author.role}</div>
                </div>
              ))}
            </div>
            <div className="font-mono-tech text-[#9DA5B4]">
              {article.division} · {article.readTime}
            </div>
          </div>
        </div>
      </header>

      {/* Article Body + Sidebar TOC */}
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-4 space-y-8">
          <div className="p-6 border border-white/[0.08] bg-[#090B0F] sticky top-24">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6] mb-4">
              Key Technical Findings
            </div>
            <ul className="space-y-3 text-xs text-[#B4BAC5] leading-relaxed">
              {article.keyFindings.map((finding) => (
                <li key={finding} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 bg-[#3B82F6] mt-1.5 shrink-0" />
                  <span>{finding}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-white/[0.08]">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#666E7E] mb-3">
                Sections
              </div>
              <nav className="space-y-2 text-xs">
                {article.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block text-[#9DA5B4] hover:text-white transition-colors"
                  >
                    {sec.heading}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8 space-y-10">
          <div className="p-7 border border-white/[0.08] bg-[#0B0D12]">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#666E7E] mb-2">
              Abstract
            </div>
            <p className="text-base text-[#E2E6EE] leading-relaxed">{article.abstract}</p>
          </div>

          {article.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F2F4F8]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base text-[#B4BAC5] leading-[1.8]">
                  {p}
                </p>
              ))}
              {sec.callout && (
                <blockquote className="my-6 p-6 border-l-2 border-[#3B82F6] bg-[#090B0F] font-display text-lg text-[#F2F4F8]">
                  {sec.callout}
                </blockquote>
              )}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
};
