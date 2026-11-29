import React from 'react';
import { INDUSTRIES_DATA } from '../data/industriesData';

export default function IndustriesPage() {
  return (
    <div className="bg-white text-slate-900">
      
      {/* Header */}
      <section className="bg-[#101B28] text-white pt-14 pb-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E90FF] block">
              Industries
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
              Supporting Industrial Engineering
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Structured engineering documentation across process and energy sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Clean 8-Sector Image Cards */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES_DATA.map((ind) => (
            <div key={ind.id} className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-subtle group">
              <div className="relative h-44 overflow-hidden">
                <img 
                  src={ind.image} 
                  alt={ind.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101B28]/80 to-transparent"></div>
                <h2 className="absolute bottom-3 left-4 text-base font-bold text-white font-display">
                  {ind.name}
                </h2>
              </div>
              <div className="p-5">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {ind.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
