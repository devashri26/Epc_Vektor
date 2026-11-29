import React from 'react';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { DELIVERABLES_META } from '../data/deliverablesData';

export default function Footer({ navigate, onOpenDemoModal }) {
  const handleNavClick = (href, e) => {
    e.preventDefault();
    navigate(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B121C] text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand Overview */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center">
                <img 
                  src="/vektorepc-logo.png" 
                  alt="VektorEPC Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-lg font-bold text-white font-display">
                Vektor<span className="text-[#4B74FF]">EPC</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              AI-powered engineering intelligence platform converting P&ID and PFD drawings into structured engineering data, connected knowledge graphs, and EPC deliverables.
            </p>
            <button
              onClick={() => onOpenDemoModal()}
              className="inline-flex items-center text-xs font-semibold text-[#6E90FF] hover:text-white transition-colors"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2 text-xs">
              {COMPANY_INFO.navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(link.href, e)}
                    className="hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Deliverables */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Deliverables
            </h4>
            <ul className="space-y-2 text-xs">
              {DELIVERABLES_META.map((item) => (
                <li key={item.id}>
                  <a
                    href="/solutions"
                    onClick={(e) => handleNavClick('/solutions', e)}
                    className="hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#4B74FF] shrink-0" />
                <span>{COMPANY_INFO.contactEmail}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#4B74FF] shrink-0" />
                <span>{COMPANY_INFO.contactPhone}</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#4B74FF] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.location}</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.</span>
          <span>EPC Engineering Intelligence & Automation</span>
        </div>
      </div>
    </footer>
  );
}
