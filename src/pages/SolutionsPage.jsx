import React from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck, FileSpreadsheet } from 'lucide-react';
import { DELIVERABLES_META } from '../data/deliverablesData';

export default function SolutionsPage({ onOpenDemoModal }) {
  return (
    <div className="bg-white text-slate-900">
      
      {/* Header */}
      <section className="bg-[#0B121C] text-white pt-14 pb-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E90FF] block">
              EPC Deliverables
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
              Engineering Deliverables, Generated from Connected Data
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Compile eight core EPC engineering schedules from one unified drawing topology, formatted cleanly for Excel and CSV workflows.
            </p>
          </div>
        </div>
      </section>

      {/* 8 Deliverables Cards */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DELIVERABLES_META.map((item, idx) => (
            <div key={item.id} className="p-7 rounded-xl border border-slate-200 bg-white space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <FileSpreadsheet className="w-5 h-5 text-[#1E5894]" />
                    <h2 className="text-xl font-bold text-slate-900 font-display">{item.name}</h2>
                  </div>
                  <span className="text-xs font-mono text-slate-400">0{idx + 1}</span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.shortDescription}
                </p>

                <div className="pt-2 space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                    Typical Scope Covered
                  </span>
                  <ul className="space-y-1.5">
                    {item.keyAttributes.map((attr, aIdx) => (
                      <li key={aIdx} className="flex items-start space-x-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5894] shrink-0 mt-0.5" />
                        <span>{attr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Export: Excel (.xlsx) / CSV</span>
                <button
                  onClick={() => onOpenDemoModal()}
                  className="font-semibold text-[#1E5894] hover:text-slate-900 transition-colors"
                >
                  Request Sample &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Validation Note */}
      <section className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2 text-[#1E5894] text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Human-in-the-Loop Validation</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-display">
              Built for Engineering Verification
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Engineering schedules require rigorous verification. VektorEPC pairs automated data extraction with built-in consistency checks and visual traceability so engineers can efficiently review, validate, and approve deliverables before project handover.
            </p>
          </div>
          <button
            onClick={() => onOpenDemoModal()}
            className="shrink-0 inline-flex items-center px-6 py-3 rounded-lg bg-[#4B74FF] hover:bg-[#3A63EB] text-white font-semibold text-xs transition-colors"
          >
            <span>Request a Demo</span>
            <ArrowRight className="w-3.5 h-3.5 ml-2" />
          </button>
        </div>
      </section>

    </div>
  );
}
