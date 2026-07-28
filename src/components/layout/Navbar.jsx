import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Collections', path: '/collections' },
    { name: 'Lookbook', path: '/lookbook' },
    { name: 'Craftsmanship', path: '/craftsmanship' },
    { name: 'Journal', path: '/journal' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 transition-all duration-500',
        scrolled ? 'bg-brand-ivory/80 backdrop-blur-md py-4' : 'bg-transparent py-8'
      )}
    >
      <div className="flex-1">
        <Link to="/" className="font-display text-xl font-medium tracking-widest text-brand-charcoal">
          LUMORA STUDIO
        </Link>
      </div>

      <nav className="hidden md:flex flex-1 justify-center space-x-12">
        {links.map((link) => {
          // Home should only match exactly '/'
          const isActive = link.path === '/' 
            ? location.pathname === '/'
            : location.pathname.startsWith(link.path);

          return (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-sm uppercase tracking-widest transition-colors font-medium relative after:absolute after:-bottom-2 after:left-0 after:h-[1px] after:bg-brand-charcoal after:transition-all after:duration-300",
                isActive ? "text-brand-charcoal after:w-full" : "text-brand-charcoal/70 hover:text-brand-charcoal after:w-0 hover:after:w-full"
              )}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>

      <div className="flex-1 flex justify-end items-center gap-6">
        <Link
          to="/collections"
          className="hidden md:block text-xs font-medium uppercase tracking-[0.2em] text-brand-charcoal border-b border-brand-charcoal pb-1 hover:text-brand-charcoal/70 transition-colors"
        >
          View Collection
        </Link>
        <button 
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 z-[60]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          <span className={cn("block w-6 h-px bg-brand-charcoal transition-all duration-300", mobileMenuOpen ? "rotate-45 translate-y-[1px]" : "-translate-y-1")} />
          <span className={cn("block w-6 h-px bg-brand-charcoal transition-all duration-300", mobileMenuOpen ? "-rotate-45 -translate-y-[0px]" : "translate-y-1")} />
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-brand-ivory flex flex-col items-center justify-center pt-safe pb-safe px-8 h-[100dvh]"
          >
            <nav className="flex flex-col items-center space-y-8 w-full max-w-sm">
              {links.map((link, i) => {
                const isActive = link.path === '/' 
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.path);

                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: i * 0.05 + 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      to={link.path}
                      className={cn(
                        "text-3xl md:text-4xl font-display font-light uppercase tracking-widest transition-colors",
                        isActive ? "text-brand-charcoal" : "text-brand-charcoal/50 hover:text-brand-charcoal"
                      )}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-12 text-center"
            >
              <Link to="/collections" className="text-xs uppercase tracking-[0.2em] text-brand-charcoal border-b border-brand-charcoal pb-1">
                View Entire Collection
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
