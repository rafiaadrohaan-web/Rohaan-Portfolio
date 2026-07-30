import React from 'react';
import { Film, Youtube, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-zinc-900 py-12 text-zinc-400 text-xs font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-zinc-100 text-black flex items-center justify-center rotate-45 transform">
            <Film className="w-4 h-4 -rotate-45" />
          </div>
          <div>
            <span className="font-black text-zinc-100 text-sm uppercase tracking-wider block">Rafiaad Ahmed Rohaan</span>
            <p className="text-zinc-500 text-[10px] uppercase tracking-widest">Video Editor & Media Post-Production</p>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-zinc-400 font-bold uppercase tracking-widest text-[10px]">
          <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
          <a href="#before-after" className="hover:text-white transition-colors">Color & FX</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills Stack</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#calculator" className="hover:text-white transition-colors">Estimator</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        {/* Back to top */}
        <div className="flex items-center gap-4">
          <span className="text-zinc-600 text-[10px] uppercase">© {new Date().getFullYear()} Rafiaad. All rights reserved.</span>
          <button
            onClick={scrollToTop}
            className="p-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 transition-colors"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
