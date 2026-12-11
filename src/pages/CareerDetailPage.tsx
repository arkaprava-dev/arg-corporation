import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { getJobById } from '../data/careers';
import { ScenarioBadge } from '../components/ui/MotionPrimitives';

export const CareerDetailPage: React.FC = () => {
  const { roleId } = useParams<{ roleId: string }>();
  const role = roleId ? getJobById(roleId) : undefined;

  const [fullName, setFullName] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [statement, setStatement] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!role) {
    return (
      <div className="pt-[120px] pb-24 max-w-4xl mx-auto px-5">
        <h1 className="font-display text-3xl text-[#F2F4F8]">Position Not Found</h1>
        <Link to="/careers" className="mt-6 inline-flex items-center gap-2 text-sm text-[#3B82F6]">
          <ArrowLeft className="w-4 h-4" /> Back to Careers
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError('Please enter your full name (minimum 2 characters).');
      return;
    }
    if (statement.trim().length < 20) {
      setError('Please provide a concise technical or institutional background note (minimum 20 characters).');
      return;
    }
    setError(null);
    setSubmittedRef(`ARG-DEMO-${role.id.toUpperCase()}-2045`);
  };

  return (
    <div className="pt-[72px] bg-[#060709] text-[#F2F4F8]">
      <section className="py-16 lg:py-24 border-b border-white/[0.08] bg-[#090B0F]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#9DA5B4] hover:text-white mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Open Positions</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono-tech text-xs text-[#3B82F6] uppercase tracking-[0.18em]">
              {role.department}
            </span>
            <span className="text-[#666E7E]">·</span>
            <span className="font-mono-tech text-xs text-[#9DA5B4]">{role.division}</span>
            <ScenarioBadge label="Demonstration Role · 2045 Scenario" />
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.025em] leading-[1.08]">
            {role.title}
          </h1>

          <div className="mt-6 flex flex-wrap gap-6 text-xs font-mono-tech text-[#9DA5B4]">
            <span>LOCATION: {role.location}</span>
            <span>LEVEL: {role.level}</span>
            <span>FORMAT: {role.workModel}</span>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Role Description */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#3B82F6] mb-3">
                Role Mandate
              </h2>
              <p className="text-base text-[#E2E6EE] leading-relaxed">{role.summary}</p>
              <p className="mt-4 text-sm text-[#9DA5B4] leading-relaxed">{role.impactStatement}</p>
            </div>

            <div>
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#3B82F6] mb-4">
                Core Responsibilities
              </h2>
              <ul className="space-y-3 border-t border-white/[0.08] pt-4">
                {role.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#B4BAC5] leading-relaxed">
                    <span className="w-1.5 h-1.5 bg-[#3B82F6] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#3B82F6] mb-4">
                Qualifications & Standards
              </h2>
              <ul className="space-y-3 border-t border-white/[0.08] pt-4">
                {role.qualifications.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#B4BAC5] leading-relaxed">
                    <span className="w-1.5 h-1.5 bg-white/40 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Application Interface (Demonstration) */}
          <div className="lg:col-span-5">
            <div className="p-7 border border-white/[0.1] bg-[#090B0F] sticky top-24">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6] mb-2">
                Candidate Submission Interface
              </div>
              <h2 className="font-display text-2xl font-medium text-[#F2F4F8]">
                Express Interest
              </h2>
              <p className="mt-2 text-xs text-[#666E7E] leading-relaxed">
                Demonstration portal only. Submissions validate locally and do not transmit personal
                data to an external recruiting server.
              </p>

              {submittedRef ? (
                <div className="mt-6 p-6 border border-[#3B82F6]/40 bg-[#060709] space-y-3">
                  <div className="flex items-center gap-2 text-[#3B82F6] text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Demonstration Application Recorded</span>
                  </div>
                  <p className="text-xs text-[#9DA5B4] leading-relaxed">
                    Thank you, {fullName}. Your scenario dossier for <strong>{role.title}</strong> has been
                    logged locally under reference:
                  </p>
                  <div className="font-mono-tech text-xs px-3 py-2 bg-[#0B0D12] border border-white/10 text-[#F2F4F8]">
                    {submittedRef}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setFullName('');
                      setPortfolioUrl('');
                      setStatement('');
                    }}
                    className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#3B82F6] hover:text-white pt-2"
                  >
                    Reset Demonstration Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div>
                    <label htmlFor="cand-name" className="block text-xs font-mono-tech uppercase tracking-[0.14em] text-[#9DA5B4] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="cand-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 bg-[#060709] border border-white/[0.12] text-sm text-[#F2F4F8] focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="cand-url" className="block text-xs font-mono-tech uppercase tracking-[0.14em] text-[#9DA5B4] mb-1.5">
                      Research / Portfolio Link (Optional)
                    </label>
                    <input
                      id="cand-url"
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 bg-[#060709] border border-white/[0.12] text-sm text-[#F2F4F8] focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="cand-note" className="block text-xs font-mono-tech uppercase tracking-[0.14em] text-[#9DA5B4] mb-1.5">
                      Architectural / Career Statement *
                    </label>
                    <textarea
                      id="cand-note"
                      rows={4}
                      value={statement}
                      onChange={(e) => setStatement(e.target.value)}
                      placeholder="Outline systems built, publications, or strategic leadership..."
                      className="w-full px-3.5 py-2.5 bg-[#060709] border border-white/[0.12] text-sm text-[#F2F4F8] focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="p-3 border border-red-500/40 bg-red-500/10 text-xs text-red-200">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#F2F4F8] text-[#060709] hover:bg-white text-xs font-mono-tech uppercase tracking-[0.18em] font-medium transition-colors"
                  >
                    Submit Scenario Dossier
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
