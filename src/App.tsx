import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Layout } from './components/layout/Layout';
import { ThemeProvider } from './theme/ThemeProvider';
import { ARG_EASE } from './components/ui/MotionPrimitives';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const FoundersVisionPage = lazy(() => import('./pages/FoundersVisionPage').then((m) => ({ default: m.FoundersVisionPage })));
const LeadershipPage = lazy(() => import('./pages/LeadershipPage').then((m) => ({ default: m.LeadershipPage })));
const GovernancePage = lazy(() => import('./pages/GovernancePage').then((m) => ({ default: m.GovernancePage })));
const BusinessesPage = lazy(() => import('./pages/BusinessesPage').then((m) => ({ default: m.BusinessesPage })));
const DivisionDetailPage = lazy(() => import('./pages/DivisionDetailPage').then((m) => ({ default: m.DivisionDetailPage })));
const TechnologyPage = lazy(() => import('./pages/TechnologyPage').then((m) => ({ default: m.TechnologyPage })));
const VenturesPage = lazy(() => import('./pages/VenturesPage').then((m) => ({ default: m.VenturesPage })));
const GlobalPresencePage = lazy(() => import('./pages/GlobalPresencePage').then((m) => ({ default: m.GlobalPresencePage })));
const ResearchPage = lazy(() => import('./pages/ResearchPage').then((m) => ({ default: m.ResearchPage })));
const ResearchArticlePage = lazy(() => import('./pages/ResearchArticlePage').then((m) => ({ default: m.ResearchArticlePage })));
const SustainabilityPage = lazy(() => import('./pages/SustainabilityPage').then((m) => ({ default: m.SustainabilityPage })));
const CareersPage = lazy(() => import('./pages/CareersPage').then((m) => ({ default: m.CareersPage })));
const CareerDetailPage = lazy(() => import('./pages/CareerDetailPage').then((m) => ({ default: m.CareerDetailPage })));
const InvestorsPage = lazy(() => import('./pages/InvestorsPage').then((m) => ({ default: m.InvestorsPage })));
const NewsroomPage = lazy(() => import('./pages/NewsroomPage').then((m) => ({ default: m.NewsroomPage })));
const NewsArticlePage = lazy(() => import('./pages/NewsArticlePage').then((m) => ({ default: m.NewsArticlePage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const AetherLabsPage = lazy(() => import('./pages/AetherLabsPage').then((m) => ({ default: m.AetherLabsPage })));

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center" style={{ backgroundColor: 'var(--arg-bg)' }}>
    <div className="font-mono-tech text-xs uppercase tracking-[0.22em]" style={{ color: 'var(--arg-text-muted)' }}>
      Loading Institutional Module...
    </div>
  </div>
);

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.24, ease: ARG_EASE }}
      >
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/founders-vision" element={<FoundersVisionPage />} />
            <Route path="/leadership" element={<LeadershipPage />} />
            <Route path="/governance" element={<GovernancePage />} />
            <Route path="/businesses" element={<BusinessesPage />} />
            <Route path="/businesses/:slug" element={<DivisionDetailPage />} />
            <Route path="/portfolio/aether-labs" element={<AetherLabsPage initialTab="overview" />} />
            <Route path="/portfolio/aether-labs/intelligence" element={<AetherLabsPage initialTab="intelligence" />} />
            <Route path="/portfolio/aether-labs/pitch-deck-analyzer" element={<AetherLabsPage initialTab="pitch-deck-analyzer" />} />
            <Route path="/portfolio/aether-labs/portfolio-analyzer" element={<AetherLabsPage initialTab="portfolio-analyzer" />} />
            <Route path="/technology" element={<TechnologyPage />} />
            <Route path="/ventures" element={<VenturesPage />} />
            <Route path="/global-presence" element={<GlobalPresencePage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/research/publications" element={<ResearchPage />} />
            <Route path="/research/:slug" element={<ResearchArticlePage />} />
            <Route path="/sustainability" element={<SustainabilityPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/careers/:roleId" element={<CareerDetailPage />} />
            <Route path="/investors" element={<InvestorsPage />} />
            <Route path="/investor-relations" element={<InvestorsPage />} />
            <Route path="/newsroom" element={<NewsroomPage />} />
            <Route path="/newsroom/:slug" element={<NewsArticlePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
};

export default App;
