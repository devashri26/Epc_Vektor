import React, { useState } from 'react';
import { CheckCircle2, ShieldAlert, ArrowRight } from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/industriesData';

export default function IndustriesPage({ onOpenDemoModal }) {
  const [selectedId, setSelectedId] = useState(INDUSTRIES_DATA[0].id);
  const activeInd = INDUSTRIES_DATA.find(i => i.id === selectedId) || INDUSTRIES_DATA[0];

  return (
    <div className="bg-white text-slate-900">
      
      {/* Header */}
      <section className="bg-[#0B121C] text-white pt-14 pb-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E90FF] block">
              Industries
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
              Engineering Intelligence Across Industrial Sectors
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Supporting capital projects, plant revamps, and operational handovers across process and energy infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Sector Explorer */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex overflow-x-auto gap-2 pb-4 border-b border-slate-200">
          {INDUSTRIES_DATA.map((ind) => {
            const isSelected = ind.id === selectedId;
            return (
              <button
                key={ind.id}
                onClick={() => setSelectedId(ind.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors border ${
                  isSelected
                    ? 'bg-[#0B121C] text-white border-[#0B121C]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {ind.name}
              </button>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[300px]">
            <img 
              src={activeInd.image} 
              alt={activeInd.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h2 className="text-2xl font-bold font-display text-white">{activeInd.name}</h2>
              <p className="text-xs text-slate-200 mt-1">{activeInd.tagline}</p>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            <p className="text-sm text-slate-700 leading-relaxed">
              {activeInd.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <span className="text-xs font-semibold uppercase text-slate-900 flex items-center">
                  <ShieldAlert className="w-3.5 h-3.5 mr-1.5 text-amber-600" />
                  Key Challenges
                </span>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {activeInd.challenges.map((c, i) => (
                    <li key={i}>• {c}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#EBF3FA] border border-blue-100 space-y-2.5">
                <span className="text-xs font-semibold uppercase text-[#1E5894] flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                  Platform Support
                </span>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {activeInd.capabilities.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {activeInd.keyDeliverables.map((kd, idx) => (
                  <span key={idx} className="text-xs px-2.5 py-1 rounded bg-slate-100 text-slate-700 font-medium">
                    {kd}
                  </span>
                ))}
              </div>

              <button
                onClick={() => onOpenDemoModal()}
                className="inline-flex items-center px-4 py-2 rounded-lg bg-[#4B74FF] hover:bg-[#3A63EB] text-white font-semibold text-xs transition-colors"
              >
                <span>Request Demo</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* All 8 Sectors Grid */}
      <section className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INDUSTRIES_DATA.map((ind) => (
            <div
              key={ind.id}
              onClick={() => {
                setSelectedId(ind.id);
                window.scrollTo({ top: 320, behavior: 'smooth' });
              }}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden cursor-pointer hover:border-slate-300 transition-colors group"
            >
              <div className="relative h-36 overflow-hidden">
                <img 
                  src={ind.image} 
                  alt={ind.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                <span className="absolute bottom-3 left-3 text-sm font-bold text-white font-display">
                  {ind.name}
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs text-slate-600 line-clamp-2">{ind.tagline}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
