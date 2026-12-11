import React, { useState } from 'react';
import { CheckCircle2, Building2, Shield } from 'lucide-react';
import { HairlineRule, ScenarioBadge } from '../components/ui/MotionPrimitives';

type DeskType =
  | 'Media Enquiries'
  | 'Investor Enquiries'
  | 'Business Partnerships'
  | 'Careers Enquiries'
  | 'Institutional Office';

const DESKS: { name: DeskType; code: string; scope: string }[] = [
  {
    name: 'Media Enquiries',
    code: 'DESK-MED',
    scope: 'Press briefings, executive commentary, and ARG Research monograph requests.'
  },
  {
    name: 'Investor Enquiries',
    code: 'DESK-INV',
    scope: 'Institutional briefings, governance charter queries, and $1.2T scenario capital model discussions.'
  },
  {
    name: 'Business Partnerships',
    code: 'DESK-BIZ',
    scope: 'Enterprise Strata Cloud architecture, Meridian compute access, and ARG Ventures co-investment.'
  },
  {
    name: 'Careers Enquiries',
    code: 'DESK-TAL',
    scope: 'Research fellowships, principal engineering appointments, and campus programs.'
  },
  {
    name: 'Institutional Office',
    code: 'DESK-HQ',
    scope: 'General corporate correspondence routed to ARG Corporation headquarters administration.'
  }
];

export const ContactPage: React.FC = () => {
  const [selectedDesk, setSelectedDesk] = useState<DeskType>('Business Partnerships');
  const [senderName, setSenderName] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (senderName.trim().length < 2) {
      setError('Please enter your name (minimum 2 characters).');
      return;
    }
    if (message.trim().length < 15) {
      setError('Please enter a concise inquiry message (minimum 15 characters).');
      return;
    }
    setError(null);
    const deskCode = DESKS.find((d) => d.name === selectedDesk)?.code || 'DESK-GEN';
    setReceipt(`${deskCode}-2045-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <ScenarioBadge label="2045 Scenario Routing Desk · Demonstration" className="mb-6" />
          <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04] max-w-4xl">
            Corporate Contact{' '}
            <span className="font-serif-editorial italic text-[#DBEAFE]">&amp; Routing</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#9CA3B4] max-w-3xl leading-relaxed font-light">
            Connect with ARG Corporation’s institutional desks. Because this website presents a
            fictional 2045 future-state scenario, no external telephone numbers, active email
            addresses, or physical street addresses are published.
          </p>
        </div>
      </section>

      <HairlineRule />

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="surface-smoked-glass rounded-[2rem] p-8">
              <div className="flex items-center gap-2.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6] mb-3">
                <Building2 className="w-4 h-4" />
                <span>Headquarters Designation</span>
              </div>
              <h2 className="font-display text-2xl font-light text-[#F4F6FA]">
                ARG Corporation — Global Headquarters
              </h2>
              <p className="mt-3 text-sm text-[#9CA3B4] leading-relaxed font-light">
                Zurich Institutional Campus (Conceptual 2045 Scenario Designation). Regional coordination
                desks across San Francisco, London, Bengaluru, Tokyo, Singapore, Munich, and Toronto.
              </p>
              <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center gap-2 text-xs text-[#666E7E]">
                <Shield className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <span>Fictional scenario interface — no physical offices or phone lines claimed.</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#666E7E] px-2">
                Select Department Desk
              </div>
              {DESKS.map((desk) => {
                const active = selectedDesk === desk.name;
                return (
                  <button
                    key={desk.code}
                    type="button"
                    onClick={() => setSelectedDesk(desk.name)}
                    className={`w-full text-left px-6 py-4 rounded-[1.5rem] border transition-colors ${
                      active
                        ? 'border-[#3B82F6] bg-[#0B0E16]'
                        : 'border-white/[0.08] bg-[#07090D] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-medium ${active ? 'text-white' : 'text-[#9CA3B4]'}`}>
                        {desk.name}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#3B82F6]">{desk.code}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#666E7E]">{desk.scope}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="surface-smoked-glass rounded-[2.25rem] p-8 sm:p-12">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                Routed To · {selectedDesk}
              </div>
              <h2 className="mt-2 font-display text-3xl font-light text-[#F4F6FA]">
                Submit Institutional Enquiry
              </h2>
              <p className="mt-2 text-xs text-[#666E7E]">
                Interactive demonstration form with local validation. No external network submission occurs.
              </p>

              {receipt ? (
                <div className="mt-8 p-7 rounded-[1.75rem] border border-[#3B82F6]/40 bg-[#050608]/80 space-y-4">
                  <div className="flex items-center gap-2.5 text-[#3B82F6] text-base font-medium">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Demonstration Enquiry Logged</span>
                  </div>
                  <p className="text-sm text-[#C5CCD9] leading-relaxed">
                    Thank you, {senderName}. Your enquiry for <strong>{selectedDesk}</strong> has been
                    validated and recorded locally in demonstration mode.
                  </p>
                  <div className="font-mono-tech text-xs px-4 py-3 rounded-xl bg-[#0B0D12] border border-white/10 text-[#F4F6FA]">
                    ROUTING REFERENCE: {receipt}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setSenderName('');
                      setOrganization('');
                      setMessage('');
                    }}
                    className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#3B82F6] hover:text-white"
                  >
                    Send Another Demonstration Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono-tech uppercase tracking-[0.14em] text-[#9CA3B4] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-4 py-3 rounded-2xl bg-[#050608]/80 border border-white/[0.12] text-sm text-[#F4F6FA] focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-org" className="block text-xs font-mono-tech uppercase tracking-[0.14em] text-[#9CA3B4] mb-1.5">
                        Institution / Organization
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Optional affiliation"
                        className="w-full px-4 py-3 rounded-2xl bg-[#050608]/80 border border-white/[0.12] text-sm text-[#F4F6FA] focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-desk" className="block text-xs font-mono-tech uppercase tracking-[0.14em] text-[#9CA3B4] mb-1.5">
                      Department Desk
                    </label>
                    <select
                      id="contact-desk"
                      value={selectedDesk}
                      onChange={(e) => setSelectedDesk(e.target.value as DeskType)}
                      className="w-full px-4 py-3 rounded-2xl bg-[#050608]/80 border border-white/[0.12] text-sm text-[#F4F6FA] focus:border-[#3B82F6] focus:outline-none"
                    >
                      {DESKS.map((d) => (
                        <option key={d.code} value={d.name}>
                          {d.name} ({d.code})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="block text-xs font-mono-tech uppercase tracking-[0.14em] text-[#9CA3B4] mb-1.5">
                      Enquiry Brief *
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Outline your media, investor, partnership, or institutional enquiry..."
                      className="w-full px-4 py-3 rounded-2xl bg-[#050608]/80 border border-white/[0.12] text-sm text-[#F4F6FA] focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="p-3.5 rounded-2xl border border-red-500/40 bg-red-500/10 text-xs text-red-200">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#F4F6FA] text-[#050608] hover:bg-white text-xs font-mono-tech uppercase tracking-[0.18em] font-medium transition-colors"
                  >
                    Submit Demonstration Enquiry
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
