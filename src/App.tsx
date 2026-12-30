import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar, Hero, Services, About, Contact, Footer } from './components';
import { ServicePage, ProjectsPage, BlogPage, BlogPostPage, HosurPage, CaseStudiesPage, QuotePage, IndustriesPage, IndustryPage } from './pages';
import { Reviews } from './components/Reviews';
import { initAnalytics, track, trackContactClicks } from './analytics';
import { useSeo } from './hooks/useSeo';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Process, Faq } from './components/Sections';
import { FloatingContact } from './components/FloatingContact';
import './theme.css';

// Old links keep working.
const oldRoutes = ['website-development', 'app-development', 'logo-design', 'digital-marketing'];

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Analytics() {
  const { pathname } = useLocation();
  useEffect(() => { initAnalytics(); return trackContactClicks(); }, []);
  useEffect(() => {
    // wait a moment so the page title is updated first
    const id = setTimeout(() => track('page_view', { page_path: pathname, page_title: document.title }), 100);
    return () => clearTimeout(id);
  }, [pathname]);
  return null;
}

function Home() {
  useSeo('Worldwide SEO, Website, App & ERP Development | Sadham Solutions',
    'SEO, website and app development, ERP, CRM and digital marketing for businesses worldwide.', '/');
  return (<><Hero /><Services /><Process /><About /><Reviews /><Faq /><Contact /></>);
}

function App() {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <MotionConfig reducedMotion="user">
    <div className="flex min-h-screen flex-col">
      <motion.div aria-hidden className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-[#f8bd36]" style={{ scaleX: progress }} />
      <ScrollManager />
      <Analytics />
      <Navbar />
      <div key={pathname} className="page-fade flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/hosur" element={<HosurPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/industries/:slug" element={<IndustryPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          {oldRoutes.map((r) => <Route key={r} path={`/${r}`} element={<Navigate to={`/services/${r}`} replace />} />)}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
      <FloatingContact />
    </div>
    </MotionConfig>
  );
}

export default App;
