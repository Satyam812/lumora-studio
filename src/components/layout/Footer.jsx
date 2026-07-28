import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-ivory py-40 px-8 flex flex-col items-center justify-center text-center">
      <h2 className="font-display text-4xl md:text-7xl font-light mb-16 opacity-90 tracking-wide">LUMORA STUDIO</h2>
      <div className="flex flex-wrap justify-center gap-10 mb-20 text-sm uppercase tracking-[0.15em] opacity-50">
        <a href="#" className="hover:opacity-100 transition-opacity duration-700">Instagram</a>
        <a href="#" className="hover:opacity-100 transition-opacity duration-700">Pinterest</a>
        <Link to="/contact" className="hover:opacity-100 transition-opacity duration-700">Contact</Link>
        <a href="#" className="hover:opacity-100 transition-opacity duration-700">Terms</a>
      </div>
      <p className="text-xs uppercase tracking-[0.2em] opacity-40">
        &copy; {new Date().getFullYear()} Lumora Studio. Crafted for Timeless Living.
      </p>
    </footer>
  );
}
