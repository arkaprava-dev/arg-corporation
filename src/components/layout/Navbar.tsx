import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Moon, Search, SlidersHorizontal, Sun, X, ArrowUpRight } from 'lucide-react';
import { ARG_EASE } from '../ui/MotionPrimitives';
import { useTheme } from '../../theme/ThemeProvider';

interface MegaMenuColumn {
  heading: string;
  links: { label: string; to: string; description: string }[];
}

interface NavGroup {
  id: string;
  label: string;
  featured: {
    eyebrow: string;
    title: string;
    description: string;
    to: string;
  };
  columns: MegaMenuColumn[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'institution',
    label: 'Institution',
    featured: {
      eyebrow: '2045 Scenario Profile',
      title: 'ARG Corporation',
      description:
        'Global technology and investment holding institution founded by Chairman Arkaprava Chattaraj.',
      to: '/about'
    },
    columns: [
      {
        heading: 'Corporate Overview',
        links: [
          { label: 'About ARG', to: '/about', description: 'History, institutional origins & 2045 mandate' },
          { label: "Founder's Vision", to: '/founders-vision', description: 'Arkaprava Chattaraj — 50-year architectural thesis' },
          { label: 'Executive Leadership', to: '/leadership', description: 'Office of the Chairman & division leadership council' },
          { label: 'Corporate Governance', to: '/governance', description: 'Board committees, AI safety & fiduciary charter' }
        ]
      },
      {
        heading: 'Footprint & Stewardship',
        links: [
          { label: 'Global Presence', to: '/global-presence', description: 'Interactive 3D Neural Globe & 2045 scenario hubs' },
          { label: 'Investor Relations', to: '/investors', description: 'Illustrative financial framework & governance disclosures' },
          { label: 'Sustainability & Impact', to: '/sustainability', description: 'Energy-disciplined infrastructure & social commitments' },
          { label: 'Contact Institutional Desk', to: '/contact', description: 'Media, investor, partnership & career routing' }
        ]
      }
    ]
  },
  {
    id: 'businesses',
    label: 'Businesses',
    featured: {
      eyebrow: 'Holding Architecture',
      title: 'Five Divisions & Ecosystem',
      description:
        'Operating subsidiaries spanning sovereign cloud, frontier AI, simulation, venture capital, and R&D.',
      to: '/businesses'
    },
    columns: [
      {
        heading: 'Operating Divisions',
        links: [
          { label: 'ARG Technologies', to: '/businesses/arg-technologies', description: 'Enterprise software, Strata Cloud & verified kernels' },
          { label: 'ARG AI', to: '/businesses/arg-ai', description: 'Axiom reasoning systems & Meridian compute grid' },
          { label: 'ARG Interactive', to: '/businesses/arg-interactive', description: 'Aethelgard simulation engine & interactive worlds' }
        ]
      },
      {
        heading: 'Capital, Science & Aether Labs',
        links: [
          { label: 'ARG Ventures', to: '/businesses/arg-ventures', description: 'Permanent capital, M&A & Forge incubation' },
          { label: 'ARG Research', to: '/businesses/arg-research', description: 'Silicon photonics, quantum & long-horizon monographs' },
          { label: 'Aether Labs (Portfolio)', to: '/portfolio/aether-labs', description: 'Always Cited intelligence terminal & analyzers' },
          { label: 'Aether Pitch Deck & Portfolio', to: '/portfolio/aether-labs/pitch-deck-analyzer', description: '8-dimension diligence & portfolio watchlists' }
        ]
      }
    ]
  },
  {
    id: 'technology',
    label: 'Technology',
    featured: {
      eyebrow: 'Core Architecture',
      title: 'Nine Foundational Domains',
      description:
        'From photonic matrix processors to deterministic neural-symbolic verification and digital twins.',
      to: '/technology'
    },
    columns: [
      {
        heading: 'Platforms & Systems',
        links: [
          { label: 'Technology & Innovation', to: '/technology', description: 'Full interactive capability matrix & architectural layers' },
          { label: 'ARG Research Platform', to: '/research', description: 'Published monographs, technical papers & outlooks' }
        ]
      },
      {
        heading: 'Capital & Scale',
        links: [
          { label: 'Ventures & Investments', to: '/ventures', description: 'Multi-decade capital allocation & portfolio strategy' },
          { label: 'Sustainability Engineering', to: '/sustainability', description: 'Closed-loop cooling & grid-interactive workloads' }
        ]
      }
    ]
  },
  {
    id: 'resources',
    label: 'Perspectives',
    featured: {
      eyebrow: 'Institutional Intelligence',
      title: 'Research & Newsroom',
      description:
        'Monographs, engineering perspectives, corporate milestones, and open careers across global hubs.',
      to: '/research'
    },
    columns: [
      {
        heading: 'Publications & Media',
        links: [
          { label: 'Research Monographs', to: '/research', description: 'Peer-reviewed technical papers and future outlooks' },
          { label: 'Corporate Newsroom', to: '/newsroom', description: 'Scenario announcements, acquisitions & releases' }
        ]
      },
      {
        heading: 'Talent & Engagement',
        links: [
          { label: 'Careers at ARG', to: '/careers', description: 'Engineering, AI, research, strategy & finance roles' },
          { label: 'Investor Portal', to: '/investors', description: 'Illustrative 2045 financial model & charter' }
        ]
      }
    ]
  }
];

interface NavbarProps {
  onOpenSearch: () => void;
  onToggleAppearance: () => void;
  appearanceOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  onToggleAppearance,
  appearanceOpen
}) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentGroup = NAV_GROUPS.find((g) => g.id === activeMenu);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300 backdrop-blur-xl"
      style={{
        background:
          scrolled || activeMenu || mobileOpen
            ? isLight
              ? 'linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(244,249,255,0.84) 100%)'
              : 'linear-gradient(180deg, rgba(7,13,23,0.92) 0%, rgba(13,23,37,0.86) 100%)'
            : isLight
              ? 'linear-gradient(180deg, rgba(244,249,255,0.78) 0%, rgba(244,249,255,0) 100%)'
              : 'linear-gradient(180deg, rgba(7,13,23,0.82) 0%, rgba(7,13,23,0) 100%)',
        borderBottom:
          scrolled || activeMenu || mobileOpen
            ? isLight
              ? '1px solid rgba(23, 76, 131, 0.12)'
              : '1px solid rgba(155, 207, 255, 0.12)'
            : '1px solid transparent'
      }}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between">
        {/* Institutional Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-3.5 group focus:outline-none"
          aria-label="ARG Corporation Home"
        >
          <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect width="64" height="64" fill={isLight ? '#EAF3FC' : '#0D1725'} />
            <rect
              x="2"
              y="2"
              width="60"
              height="60"
              stroke={isLight ? '#174C83' : '#9BCFFF'}
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
            <path d="M18 46L32 16L46 46H40.5L32 27.5L23.5 46H18Z" fill={isLight ? '#10243B' : '#F2F7FF'} />
            <rect x="26" y="38" width="12" height="2.4" fill="var(--arg-accent)" />
          </svg>
          <div className="flex flex-col">
            <span
              className="font-display text-sm font-semibold tracking-[0.2em] uppercase"
              style={{ color: 'var(--arg-text)' }}
            >
              ARG Corporation
            </span>
            <span
              className="font-mono-tech text-[9px] tracking-[0.22em] uppercase"
              style={{ color: 'var(--arg-text-muted)' }}
            >
              2045 Scenario HQ
            </span>
          </div>
        </Link>

        {/* Desktop Mega Menu Triggers */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_GROUPS.map((group) => {
            const isOpen = activeMenu === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onMouseEnter={() => setActiveMenu(group.id)}
                onClick={() => setActiveMenu(isOpen ? null : group.id)}
                aria-expanded={isOpen}
                className="px-4 py-2 text-[13px] tracking-[0.04em] transition-colors flex items-center gap-1.5"
                style={{ color: isOpen ? 'var(--arg-text)' : 'var(--arg-text-muted)' }}
              >
                <span>{group.label}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  style={{ color: isOpen ? 'var(--arg-accent)' : 'var(--arg-text-subtle)' }}
                />
              </button>
            );
          })}
          <Link
            to="/careers"
            className="px-4 py-2 text-[13px] tracking-[0.04em] transition-colors"
            style={{
              color: location.pathname.startsWith('/careers')
                ? 'var(--arg-text)'
                : 'var(--arg-text-muted)'
            }}
          >
            Careers
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            data-appearance-trigger
            onClick={onToggleAppearance}
            aria-expanded={appearanceOpen}
            aria-label="Customize theme, accent, and typography"
            className="flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs transition-all backdrop-blur-md"
            style={{
              borderColor: appearanceOpen
                ? 'var(--arg-accent)'
                : isLight
                  ? 'rgba(23,76,131,0.16)'
                  : 'rgba(155,207,255,0.18)',
              backgroundColor: isLight ? 'rgba(255,255,255,0.72)' : 'rgba(13,23,37,0.72)',
              color: 'var(--arg-text)'
            }}
          >
            {isLight ? (
              <Sun className="w-3.5 h-3.5" style={{ color: 'var(--arg-accent)' }} />
            ) : (
              <Moon className="w-3.5 h-3.5" style={{ color: 'var(--arg-accent)' }} />
            )}
            <SlidersHorizontal className="w-3 h-3 opacity-70" />
            <span className="hidden xl:inline font-mono-tech text-[10px] uppercase tracking-[0.14em]">
              Theme
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full border backdrop-blur-md text-xs transition-colors"
            style={{
              borderColor: isLight ? 'rgba(23,76,131,0.16)' : 'rgba(155,207,255,0.16)',
              backgroundColor: isLight ? 'rgba(255,255,255,0.72)' : 'rgba(13,23,37,0.72)',
              color: 'var(--arg-text-muted)'
            }}
            aria-label="Search ARG Corporation"
          >
            <Search className="w-3.5 h-3.5" style={{ color: 'var(--arg-accent)' }} />
            <span className="hidden sm:inline">Search</span>
            <kbd
              className="hidden md:inline font-mono-tech text-[10px] px-1.5 py-0.5 rounded"
              style={{
                backgroundColor: isLight ? 'rgba(23,76,131,0.08)' : 'rgba(255,255,255,0.06)',
                color: 'var(--arg-text-subtle)'
              }}
            >
              Ctrl K
            </kbd>
          </button>

          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 rounded-full border text-xs font-medium tracking-[0.08em] uppercase transition-colors"
            style={{
              borderColor: 'color-mix(in srgb, var(--arg-accent) 45%, transparent)',
              backgroundColor: 'color-mix(in srgb, var(--arg-accent) 12%, transparent)',
              color: 'var(--arg-text)'
            }}
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2.5 rounded-full border"
            style={{
              borderColor: isLight ? 'rgba(23,76,131,0.18)' : 'rgba(155,207,255,0.18)',
              color: 'var(--arg-text)'
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Dropdown (Liquid Glass) */}
      <AnimatePresence>
        {currentGroup && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: ARG_EASE }}
            className="hidden lg:block backdrop-blur-2xl shadow-2xl"
            style={{
              borderTop: isLight
                ? '1px solid rgba(23,76,131,0.12)'
                : '1px solid rgba(155,207,255,0.12)',
              background: isLight
                ? 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(234,243,252,0.96) 100%)'
                : 'linear-gradient(180deg, rgba(10,18,30,0.96) 0%, rgba(7,13,23,0.98) 100%)'
            }}
          >
            <div className="max-w-[1440px] mx-auto px-12 py-10 grid grid-cols-12 gap-10">
              {/* Featured Institution Column */}
              <div
                className="col-span-4 pr-8 flex flex-col justify-between"
                style={{
                  borderRight: isLight
                    ? '1px solid rgba(23,76,131,0.12)'
                    : '1px solid rgba(155,207,255,0.1)'
                }}
              >
                <div>
                  <span
                    className="font-mono-tech text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: 'var(--arg-accent)' }}
                  >
                    {currentGroup.featured.eyebrow}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-medium" style={{ color: 'var(--arg-text)' }}>
                    {currentGroup.featured.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
                    {currentGroup.featured.description}
                  </p>
                </div>
                <Link
                  to={currentGroup.featured.to}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] transition-colors"
                  style={{ color: 'var(--arg-text)' }}
                >
                  <span>Explore Overview</span>
                  <ArrowUpRight className="w-3.5 h-3.5" style={{ color: 'var(--arg-accent)' }} />
                </Link>
              </div>

              {/* Navigation Columns */}
              <div className="col-span-8 grid grid-cols-2 gap-10">
                {currentGroup.columns.map((col) => (
                  <div key={col.heading}>
                    <div
                      className="font-mono-tech text-[10px] uppercase tracking-[0.2em] mb-4"
                      style={{ color: 'var(--arg-text-subtle)' }}
                    >
                      {col.heading}
                    </div>
                    <ul className="space-y-3">
                      {col.links.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            className="group block p-2.5 -mx-2.5 rounded-2xl border border-transparent transition-colors"
                            style={{}}
                          >
                            <div
                              className="flex items-center justify-between text-sm font-medium transition-colors"
                              style={{ color: 'var(--arg-text)' }}
                            >
                              <span className="group-hover:underline decoration-[var(--arg-accent)] underline-offset-4">
                                {item.label}
                              </span>
                              <ArrowUpRight
                                className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                style={{ color: 'var(--arg-accent)' }}
                              />
                            </div>
                            <p className="mt-0.5 text-xs" style={{ color: 'var(--arg-text-muted)' }}>
                              {item.description}
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: ARG_EASE }}
            className="lg:hidden max-h-[82vh] overflow-y-auto backdrop-blur-2xl"
            style={{
              backgroundColor: isLight ? 'rgba(244,249,255,0.97)' : 'rgba(7,13,23,0.97)',
              borderTop: isLight
                ? '1px solid rgba(23,76,131,0.12)'
                : '1px solid rgba(155,207,255,0.12)'
            }}
          >
            <div className="px-5 py-6 space-y-6">
              {NAV_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="pb-5"
                  style={{
                    borderBottom: isLight
                      ? '1px solid rgba(23,76,131,0.1)'
                      : '1px solid rgba(155,207,255,0.08)'
                  }}
                >
                  <div
                    className="font-mono-tech text-[10px] uppercase tracking-[0.2em] mb-3"
                    style={{ color: 'var(--arg-accent)' }}
                  >
                    {group.label}
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {group.columns.flatMap((c) => c.links).map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="flex items-center justify-between py-1.5 text-sm"
                        style={{ color: 'var(--arg-text)' }}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" style={{ color: 'var(--arg-text-muted)' }} />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex flex-col gap-3">
                <Link to="/careers" className="py-2 text-sm" style={{ color: 'var(--arg-text)' }}>
                  Careers at ARG
                </Link>
                <Link
                  to="/contact"
                  className="w-full py-2.5 text-center rounded-full border text-xs font-mono-tech uppercase tracking-[0.16em]"
                  style={{
                    borderColor: 'var(--arg-accent)',
                    backgroundColor: 'color-mix(in srgb, var(--arg-accent) 12%, transparent)',
                    color: 'var(--arg-text)'
                  }}
                >
                  Institutional Contact
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
