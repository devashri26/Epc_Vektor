import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function Navbar({ currentPath, navigate, onOpenDemoModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href, e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`sticky top-0 z-40 transition-all duration-200 bg-white ${
      isScrolled 
        ? 'border-b border-slate-200/90 shadow-subtle py-2.5' 
        : 'border-b border-slate-200 py-3.5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a 
            href="/" 
            onClick={(e) => handleNavClick('/', e)}
            className="flex items-center space-x-2.5 group focus:outline-none"
          >
            <img 
              src="/vektorepc-logo.png" 
              alt="VektorEPC Logo" 
              className="w-8 h-8 object-contain"
            />
            <span className="text-xl font-bold tracking-tight text-[#0D1F4F] font-display">
              Vektor<span className="text-[#4B74FF]">EPC</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {COMPANY_INFO.navLinks.map((link) => {
              const isActive = currentPath === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(link.href, e)}
                  className={`px-3 py-1.5 text-sm transition-colors ${
                    isActive 
                      ? 'text-[#4B74FF] font-semibold border-b-2 border-[#4B74FF]' 
                      : 'text-slate-600 hover:text-[#0D1F4F]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right CTA Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => onOpenDemoModal()}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-[#0D1F4F] hover:bg-[#4B74FF] text-white text-xs font-semibold tracking-wide transition-colors shadow-sm"
            >
              Request a Demo
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded text-slate-700 hover:text-[#0D1F4F]"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-5 space-y-1">
          {COMPANY_INFO.navLinks.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(link.href, e)}
                className={`block px-3 py-2.5 rounded text-sm ${
                  isActive ? 'text-[#4B74FF] font-semibold bg-slate-50' : 'text-slate-700 hover:text-[#0D1F4F]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <div className="pt-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemoModal();
              }}
              className="w-full py-2.5 rounded-lg bg-[#0D1F4F] text-white text-xs font-semibold flex items-center justify-center"
            >
              Request a Demo
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
