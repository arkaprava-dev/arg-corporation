import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_PILLARS } from '../../data/about';

export const Footer: React.FC = () => {
  return (
    <footer
      className="border-t transition-colors duration-500"
      style={{
        backgroundColor: 'var(--arg-bg)',
        color: 'var(--arg-text-muted)',
        borderColor: 'color-mix(in srgb, var(--arg-text) 10%, transparent)'
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        {/* Top Row: Brand Statement & Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/[0.08]">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <svg width="26" height="26" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <rect width="64" height="64" fill="#0B0D12" />
                <rect x="2" y="2" width="60" height="60" stroke="white" strokeOpacity="0.16" strokeWidth="1.5" />
                <path d="M18 46L32 16L46 46H40.5L32 27.5L23.5 46H18Z" fill="#F2F4F8" />
                <rect x="26" y="38" width="12" height="2.2" fill="#3B82F6" />
              </svg>
              <span className="font-display text-sm font-semibold tracking-[0.2em] text-[#F2F4F8] uppercase">
                ARG Corporation
              </span>
            </div>
            <p className="mt-5 font-display text-2xl text-[#F2F4F8] tracking-tight">
              Engineering the Next Era of Civilization.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#666E7E] max-w-md">
              A global technology and investment holding institution operating across artificial intelligence,
              advanced computing, software, digital infrastructure, interactive worlds, and strategic ventures.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#3B82F6] mb-4">
              Institutional Philosophy
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {BRAND_PILLARS.map((pillar, i) => (
                <div key={pillar} className="flex items-baseline gap-3 text-sm text-[#E2E6EE]">
                  <span className="font-mono-tech text-[10px] text-[#666E7E]">0{i + 1}</span>
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-8 py-14 border-b border-white/[0.08] text-xs">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F2F4F8] mb-4">
              Institution
            </div>
            <ul className="space-y-2.5">
              <li><Link to="/about" className="hover:text-white transition-colors">About ARG</Link></li>
              <li><Link to="/founders-vision" className="hover:text-white transition-colors">Founder’s Vision</Link></li>
              <li><Link to="/leadership" className="hover:text-white transition-colors">Leadership</Link></li>
              <li><Link to="/governance" className="hover:text-white transition-colors">Corporate Governance</Link></li>
              <li><Link to="/global-presence" className="hover:text-white transition-colors">Global Presence</Link></li>
              <li><Link to="/sustainability" className="hover:text-white transition-colors">Sustainability & Impact</Link></li>
              <li><Link to="/investors" className="hover:text-white transition-colors">Investor Relations</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F2F4F8] mb-4">
              Businesses
            </div>
            <ul className="space-y-2.5">
              <li><Link to="/businesses" className="hover:text-white transition-colors">Portfolio Overview</Link></li>
              <li><Link to="/businesses/arg-technologies" className="hover:text-white transition-colors">ARG Technologies</Link></li>
              <li><Link to="/businesses/arg-ai" className="hover:text-white transition-colors">ARG AI</Link></li>
              <li><Link to="/businesses/arg-interactive" className="hover:text-white transition-colors">ARG Interactive</Link></li>
              <li><Link to="/portfolio/aether-labs" className="hover:text-white transition-colors">Aether Labs</Link></li>
              <li><Link to="/portfolio/aether-labs/intelligence" className="hover:text-white transition-colors">Aether Terminal</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F2F4F8] mb-4">
              Science & Capital
            </div>
            <ul className="space-y-2.5">
              <li><Link to="/technology" className="hover:text-white transition-colors">Technology & Innovation</Link></li>
              <li><Link to="/businesses/arg-research" className="hover:text-white transition-colors">ARG Research Division</Link></li>
              <li><Link to="/research" className="hover:text-white transition-colors">Research Monographs</Link></li>
              <li><Link to="/ventures" className="hover:text-white transition-colors">Ventures & Investments</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F2F4F8] mb-4">
              Engage
            </div>
            <ul className="space-y-2.5">
              <li><Link to="/newsroom" className="hover:text-white transition-colors">Newsroom</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Desk</Link></li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6] mb-4">
              Scenario Notice
            </div>
            <p className="text-[11px] leading-relaxed text-[#666E7E]">
              2045 future-state digital headquarters concept for ARG Corporation (ARG Co.). The $1.2T
              illustrative enterprise valuation, Aether Labs historical milestones, financial models,
              and global hub locations represent a fictional scenario and are not present-day
              operational disclosures.
            </p>
          </div>
        </div>

        {/* Bottom Copyright / Legal Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono-tech text-[#666E7E]">
          <span>© 2045 SCENARIO CONCEPT · ARG CORPORATION (ARG CO.) · FOUNDER & CHAIRMAN: ARKAPRAVA CHATTARAJ</span>
          <span>FICTIONAL FUTURE-STATE CORPORATE ARCHITECTURE</span>
        </div>
      </div>
    </footer>
  );
};
