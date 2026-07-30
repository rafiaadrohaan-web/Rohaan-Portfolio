import React, { useState } from 'react';
import { Play, PlusCircle, Calculator, Mail, Menu, X, Youtube, Film, Sparkles, Cpu, Lock, Database, LogOut, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenAddVideo: () => void;
  onOpenCalculator: () => void;
  isAdminLoggedIn: boolean;
  onOpenAdminLogin: () => void;
  onOpenInquiriesHub: () => void;
  onAdminLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAddVideo,
  onOpenCalculator,
  isAdminLoggedIn,
  onOpenAdminLogin,
  onOpenInquiriesHub,
  onAdminLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-zinc-900 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <a 
          href="#hero" 
          onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}
          className="flex items-center gap-3 group shrink-0"
        >
          <div className="w-8 h-8 bg-zinc-100 flex items-center justify-center rotate-45 shadow-md group-hover:rotate-0 transition-transform duration-300">
            <span className="text-black font-black text-sm -rotate-45 group-hover:rotate-0 font-mono">R</span>
          </div>
          <div>
            <span className="font-black text-base sm:text-lg tracking-widest text-zinc-100 uppercase group-hover:text-zinc-300 transition-colors block leading-none">
              ROHAAN
            </span>
            <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono block mt-0.5">
              Video Editor
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-7 text-xs font-mono tracking-widest uppercase text-zinc-400">
          <button 
            onClick={() => scrollToSection('portfolio')}
            className="hover:text-zinc-100 transition-colors py-1"
          >
            Portfolio
          </button>
          
          <button 
            onClick={() => scrollToSection('before-after')}
            className="hover:text-zinc-100 transition-colors py-1"
          >
            FX & Grade
          </button>

          <button 
            onClick={() => scrollToSection('skills')}
            className="hover:text-zinc-100 transition-colors py-1"
          >
            Skills
          </button>

          <button 
            onClick={() => scrollToSection('services')}
            className="hover:text-zinc-100 transition-colors py-1"
          >
            Services
          </button>

          <button 
            onClick={() => scrollToSection('calculator')}
            className="hover:text-zinc-100 transition-colors py-1"
          >
            Estimate
          </button>

          <button 
            onClick={() => scrollToSection('testimonials')}
            className="hover:text-zinc-100 transition-colors py-1"
          >
            Reviews
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0 font-mono">
          {/* Admin Toggle */}
          {isAdminLoggedIn ? (
            <div className="flex items-center gap-1.5">
              <button
                onClick={onOpenInquiriesHub}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold tracking-wider uppercase bg-emerald-950/80 border border-emerald-700 text-emerald-300 hover:bg-emerald-900 transition-all duration-200"
                title="Open Inquiries Database"
              >
                <Database className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden md:inline">Inquiries</span>
              </button>
              <button
                onClick={onAdminLogout}
                className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
                title="Admin Logout"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAdminLogin}
              className="p-2 text-zinc-500 hover:text-zinc-200 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800/80 transition-colors"
              title="Admin Login"
            >
              <Lock className="w-3.5 h-3.5 text-zinc-400" />
            </button>
          )}

          <button
            onClick={onOpenAddVideo}
            className="flex items-center gap-1.5 px-3 py-2 text-xs text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-all duration-200"
            title="Add custom YouTube showreel link"
          >
            <PlusCircle className="w-3.5 h-3.5 text-zinc-400" />
            <span className="hidden lg:inline">Add Video</span>
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-zinc-100 hover:bg-zinc-200 text-black transition-all duration-200"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Hire Me</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex xl:hidden items-center gap-2">
          {isAdminLoggedIn ? (
            <button
              onClick={onOpenInquiriesHub}
              className="p-2 text-emerald-400 bg-emerald-950/80 border border-emerald-800"
              title="Inquiries Hub"
            >
              <Database className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onOpenAdminLogin}
              className="p-2 text-zinc-400 bg-zinc-900 border border-zinc-800"
              title="Admin Login"
            >
              <Lock className="w-4 h-4 text-zinc-400" />
            </button>
          )}

          <button
            onClick={onOpenAddVideo}
            className="p-2 text-zinc-400 bg-zinc-900 border border-zinc-800"
            title="Add Video"
          >
            <PlusCircle className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-zinc-900 bg-[#0A0A0A] px-4 py-4 space-y-3 font-mono text-xs uppercase tracking-widest">
          <button
            onClick={() => scrollToSection('portfolio')}
            className="block w-full text-left py-2 px-3 text-zinc-300 hover:bg-zinc-900"
          >
            Showreel & Projects
          </button>
          <button
            onClick={() => scrollToSection('before-after')}
            className="block w-full text-left py-2 px-3 text-zinc-300 hover:bg-zinc-900"
          >
            Color & VFX Compare
          </button>
          <button
            onClick={() => scrollToSection('skills')}
            className="block w-full text-left py-2 px-3 text-zinc-300 hover:bg-zinc-900"
          >
            Skills & Software Breakdown
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className="block w-full text-left py-2 px-3 text-zinc-300 hover:bg-zinc-900"
          >
            Editing Services
          </button>
          <button
            onClick={() => scrollToSection('calculator')}
            className="block w-full text-left py-2 px-3 text-zinc-300 hover:bg-zinc-900"
          >
            Project Estimator
          </button>
          <button
            onClick={() => scrollToSection('testimonials')}
            className="block w-full text-left py-2 px-3 text-zinc-300 hover:bg-zinc-900"
          >
            Client Reviews
          </button>
          <div className="pt-2 border-t border-zinc-900 flex flex-col gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAddVideo(); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-200 font-bold"
            >
              <PlusCircle className="w-4 h-4 text-zinc-400" />
              Add YouTube Link
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-zinc-100 text-black font-bold uppercase tracking-widest"
            >
              <Mail className="w-4 h-4" />
              Hire For Project
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
