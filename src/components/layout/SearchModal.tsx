import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { DIVISIONS } from '../../data/divisions';
import { RESEARCH_ARTICLES } from '../../data/research';
import { JOB_ROLES } from '../../data/careers';
import { NEWS_ITEMS } from '../../data/newsroom';
import { GLOBAL_HUBS } from '../../data/globalPresence';
import { TECH_CAPABILITIES } from '../../data/technology';

interface SearchEntry {
  title: string;
  subtitle: string;
  category: string;
  to: string;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const STATIC_PAGES: SearchEntry[] = [
  { title: 'Homepage', subtitle: 'Cinematic 3D Opening, Interactive Metropolis & Intelligence Network', category: 'Page', to: '/' },
  { title: 'About ARG Corporation', subtitle: 'Institutional history, mandate & corporate architecture', category: 'Page', to: '/about' },
  { title: "Founder's Vision", subtitle: 'Arkaprava Chattaraj — multi-decade architectural thesis', category: 'Page', to: '/founders-vision' },
  { title: 'Executive Leadership', subtitle: 'Office of the Chairman & division heads', category: 'Page', to: '/leadership' },
  { title: 'Corporate Governance', subtitle: 'Standing board committees & AI safety audit council', category: 'Page', to: '/governance' },
  { title: 'Our Businesses', subtitle: 'Five operating divisions & Aether Labs ecosystem', category: 'Page', to: '/businesses' },
  { title: 'Technology & Innovation', subtitle: 'Nine foundational architectural domains', category: 'Page', to: '/technology' },
  { title: 'Ventures & Investments', subtitle: 'Institutional capital allocation & M&A', category: 'Page', to: '/ventures' },
  { title: 'Global Presence', subtitle: 'Interactive 2045 scenario global hubs', category: 'Page', to: '/global-presence' },
  { title: 'ARG Research', subtitle: 'Monographs, technical papers & future outlook', category: 'Page', to: '/research' },
  { title: 'Sustainability & Impact', subtitle: 'Responsible computing & clean baseload infrastructure', category: 'Page', to: '/sustainability' },
  { title: 'Careers', subtitle: 'Engineering, AI, Research, Strategy, Finance & Ops', category: 'Page', to: '/careers' },
  { title: 'Investor Relations', subtitle: 'Illustrative 2045 financial model & governance', category: 'Page', to: '/investors' },
  { title: 'Corporate Newsroom', subtitle: 'Scenario press releases & developments', category: 'Page', to: '/newsroom' },
  { title: 'Contact ARG', subtitle: 'Institutional inquiry routing portal', category: 'Page', to: '/contact' },
  { title: 'Aether Labs — Overview', subtitle: 'Always Cited. Always Verifiable. Intelligence Terminal & Portfolio Co.', category: 'Aether Labs', to: '/portfolio/aether-labs' },
  { title: 'Aether Intelligence Terminal', subtitle: 'Technology, startup, AI, market & India-first regulatory intelligence', category: 'Aether Product', to: '/portfolio/aether-labs/intelligence' },
  { title: 'Aether Pitch Deck Analyzer', subtitle: 'Eight-dimension AI-assisted startup diligence workflow', category: 'Aether Product', to: '/portfolio/aether-labs/pitch-deck-analyzer' },
  { title: 'Aether Portfolio Analyzer & Watchlists', subtitle: 'Exposure diagnostics, concentration & monitoring concepts', category: 'Aether Product', to: '/portfolio/aether-labs/portfolio-analyzer' },
  { title: 'THE MAGNATE (Planned Concept)', subtitle: 'Finance & economic-life simulation within ARG Interactive', category: 'Simulation Concept', to: '/businesses/arg-interactive' }
];

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const index = useMemo<SearchEntry[]>(() => {
    return [
      ...STATIC_PAGES,
      ...DIVISIONS.map((d) => ({
        title: d.name,
        subtitle: d.tagline,
        category: d.category === 'portfolio' ? 'Portfolio Co.' : 'Division',
        to: `/businesses/${d.slug}`
      })),
      ...TECH_CAPABILITIES.map((t) => ({
        title: t.name,
        subtitle: t.headline,
        category: 'Technology',
        to: `/technology#${t.id}`
      })),
      ...RESEARCH_ARTICLES.map((a) => ({
        title: a.title,
        subtitle: `${a.code} · ${a.category}`,
        category: 'Research',
        to: `/research/${a.slug}`
      })),
      ...JOB_ROLES.map((j) => ({
        title: j.title,
        subtitle: `${j.department} · ${j.location}`,
        category: 'Career Role',
        to: `/careers/${j.id}`
      })),
      ...NEWS_ITEMS.map((n) => ({
        title: n.title,
        subtitle: `${n.category} · ${n.date}`,
        category: 'Newsroom',
        to: `/newsroom/${n.slug}`
      })),
      ...GLOBAL_HUBS.map((h) => ({
        title: `${h.city}, ${h.country}`,
        subtitle: `${h.role} · ${h.primaryDivisions.join(', ')}`,
        category: 'Global Hub',
        to: '/global-presence'
      }))
    ];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 8);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [query, index]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSelect = (to: string) => {
    onClose();
    navigate(to);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Global Institutional Search"
        >
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-2xl surface-smoked-glass rounded-[1.75rem] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-[#3B82F6] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search divisions, research monographs, technologies, careers, hubs..."
                className="w-full bg-transparent text-sm text-[#F2F4F8] placeholder-[#666E7E] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 text-[#666E7E] hover:text-white"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-white/[0.05]">
              {results.length === 0 ? (
                <div className="px-5 py-10 text-center text-sm text-[#666E7E]">
                  No institutional records matched “{query}”.
                </div>
              ) : (
                results.map((item, idx) => (
                  <button
                    key={`${item.to}-${idx}`}
                    type="button"
                    onClick={() => handleSelect(item.to)}
                    className="w-full text-left px-5 py-3.5 hover:bg-white/[0.04] transition-colors flex items-center justify-between gap-4 group"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#F2F4F8] group-hover:text-[#3B82F6] truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#666E7E] truncate mt-0.5">{item.subtitle}</div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 border border-white/10 text-[#9DA5B4]">
                        {item.category}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#666E7E] group-hover:text-[#3B82F6]" />
                    </div>
                  </button>
                ))
              )}
            </div>

            <div className="px-5 py-2.5 bg-[#07090D] border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono-tech text-[#666E7E]">
              <span>ARG CORPORATION INDEX</span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
