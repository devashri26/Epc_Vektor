import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function Navbar({ currentPath, navigate, onOpenDemoModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href, e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setProductsOpen(false);

    if (href.includes('#')) {
      const [path, hash] = href.split('#');
      navigate(path || '/');
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      navigate(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const productSubLinks = [
    { name: 'Tools for Specific Needs', href: '/products#tools' },
    { name: 'Engineering Services', href: '/products#services' }
  ];

  return (
    <header className={`sticky top-0 z-40 transition-all duration-200 bg-white/95 backdrop-blur-md ${
      isScrolled
        ? 'border-b border-slate-200 shadow-subtle py-2'
        : 'border-b border-slate-200/80 py-2.5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick('/', e)}
            className="flex items-center group focus:outline-none shrink-0"
          >
            <img
              src="/kshipr-logo.png"
              alt="Kshipr EPC Logo"
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop 7-Item Navigation (Centered) */}
          <nav className="hidden lg:flex items-center justify-center flex-1 space-x-3 xl:space-x-6">
            {COMPANY_INFO.navLinks.map((link) => {
              const isActive = currentPath === link.href || (link.href === '/products' && currentPath.startsWith('/products'));

              if (link.name === 'Products') {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setProductsOpen(true)}
                    onMouseLeave={() => setProductsOpen(false)}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(link.href, e)}
                      className={`inline-flex items-center px-2.5 py-1.5 text-sm transition-colors whitespace-nowrap ${
                        isActive
                          ? 'text-[#2B62F6] font-semibold border-b-2 border-[#2B62F6]'
                          : 'text-slate-600 hover:text-[#0B1E54]'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className={`w-3.5 h-3.5 ml-1 transition-transform duration-150 ${productsOpen ? 'rotate-180' : ''}`} />
                    </a>

                    {productsOpen && (
                      <div className="absolute left-0 top-full pt-2 w-60 z-50">
                        <div className="bg-white border border-slate-200 rounded-xl shadow-card py-2 overflow-hidden">
                          {productSubLinks.map((sub) => (
                            <a
                              key={sub.name}
                              href={sub.href}
                              onClick={(e) => handleNavClick(sub.href, e)}
                              className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-[#F4F6F8] hover:text-[#2B62F6] transition-colors"
                            >
                              {sub.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(link.href, e)}
                  className={`px-2.5 py-1.5 text-sm transition-colors whitespace-nowrap ${isActive
                    ? 'text-[#2B62F6] font-semibold border-b-2 border-[#2B62F6]'
                    : 'text-slate-600 hover:text-[#0B1E54]'
                    }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right CTA Button */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => onOpenDemoModal()}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-[#0B1E54] hover:bg-[#2B62F6] text-white text-xs font-semibold tracking-wide transition-colors shadow-sm"
            >
              Request a Demo
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded text-slate-700 hover:text-[#142B45]"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-5 space-y-1">
          {COMPANY_INFO.navLinks.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <div key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(link.href, e)}
                  className={`block px-3 py-2.5 rounded text-sm ${
                    isActive ? 'text-[#2B62F6] font-semibold bg-[#F4F6F8]' : 'text-slate-700 hover:text-[#142B45]'
                  }`}
                >
                  {link.name}
                </a>
                {link.name === 'Products' && (
                  <div className="pl-5 space-y-1 pb-1">
                    {productSubLinks.map((sub) => (
                      <a
                        key={sub.name}
                        href={sub.href}
                        onClick={(e) => handleNavClick(sub.href, e)}
                        className="block px-3 py-1.5 rounded text-xs text-slate-600 hover:text-[#2B62F6]"
                      >
                        {sub.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <div className="pt-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemoModal();
              }}
              className="w-full py-2.5 rounded-lg bg-[#0B1E54] text-white text-xs font-semibold flex items-center justify-center"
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
