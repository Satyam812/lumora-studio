import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AnimatedRoutes } from './components/ui/AnimatedRoutes';

// Lazy loaded routes
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const Collections = lazy(() => import('./pages/Collections').then(module => ({ default: module.Collections })));
const Product = lazy(() => import('./pages/Product').then(module => ({ default: module.Product })));
const Craftsmanship = lazy(() => import('./pages/Craftsmanship').then(module => ({ default: module.Craftsmanship })));
const Journal = lazy(() => import('./pages/Journal').then(module => ({ default: module.Journal })));
const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));
const Contact = lazy(() => import('./pages/Contact').then(module => ({ default: module.Contact })));
const Lookbook = lazy(() => import('./pages/Lookbook').then(module => ({ default: module.Lookbook })));
const NotFound = lazy(() => import('./pages/NotFound').then(module => ({ default: module.NotFound })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 2.0, // slower, more cinematic
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      smooth: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-brand-ivory flex flex-col font-sans text-brand-charcoal selection:bg-brand-oak selection:text-brand-ivory">
        <Navbar />
        <main className="flex-grow">
          <AnimatedRoutes>
            <Route path="/" element={<Home />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/collections/:productId" element={<Product />} />
            <Route path="/craftsmanship" element={<Craftsmanship />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/lookbook" element={<Lookbook />} />
            <Route path="*" element={<NotFound />} />
          </AnimatedRoutes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
