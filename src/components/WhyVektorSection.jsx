import React from 'react';
import { WifiOff, Cpu, Layers, FileSpreadsheet, Zap, Languages } from 'lucide-react';
import { SIX_USPS } from '../data/companyData';

export default function WhyVektorSection({ compact = false }) {
  const getIcon = (name, highlight) => {
    const colorClass = highlight ? 'text-white' : 'text-[#28639A]';
    switch (name) {
      case 'WifiOff': return <WifiOff className={`w-5 h-5 ${colorClass}`} />;
      case 'Cpu': return <Cpu className={`w-5 h-5 ${colorClass}`} />;
      case 'Layers': return <Layers className={`w-5 h-5 ${colorClass}`} />;
      case 'FileSpreadsheet': return <FileSpreadsheet className={`w-5 h-5 ${colorClass}`} />;
      case 'Zap': return <Zap className={`w-5 h-5 ${colorClass}`} />;
      case 'Languages': return <Languages className={`w-5 h-5 ${colorClass}`} />;
      default: return <Layers className={`w-5 h-5 ${colorClass}`} />;
    }
  };

  return (
    <section className={`${compact ? 'py-16 lg:py-20' : 'py-20 lg:py-24'} bg-[#F4F6F8] border-y border-slate-200`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-2xl mb-12 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#28639A]">
            Key Advantages
          </span>
          <h2 className="text-3xl font-bold text-[#142B45] font-display">
            Why VEKTOR EPC?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Advanced engineering automation designed for speed, simplicity and efficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SIX_USPS.map((usp) => (
            <div
              key={usp.number}
              className={`rounded-xl p-6 transition-all duration-200 flex flex-col justify-between space-y-4 hover:-translate-y-0.5 hover:shadow-card ${
                usp.highlight
                  ? 'bg-[#142B45] text-white border border-[#28639A] shadow-card'
                  : 'bg-white text-slate-900 border border-slate-200 shadow-subtle hover:border-[#28639A]/50'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    usp.highlight ? 'bg-[#28639A]' : 'bg-[#F4F6F8]'
                  }`}>
                    {getIcon(usp.icon, usp.highlight)}
                  </div>

                  {usp.badge ? (
                    <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded bg-[#28639A]/30 text-blue-100 border border-[#28639A]/60">
                      {usp.badge}
                    </span>
                  ) : (
                    <span className="text-xs font-mono text-slate-400">
                      {usp.number}
                    </span>
                  )}
                </div>

                <h3 className={`text-base font-bold font-display ${
                  usp.highlight ? 'text-white' : 'text-[#142B45]'
                }`}>
                  {usp.title}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed ${
                  usp.highlight ? 'text-slate-200' : 'text-slate-600'
                }`}>
                  {usp.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
