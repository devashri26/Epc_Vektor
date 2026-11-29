import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PRODUCT_SECTIONS } from '../data/solutionsData';
import { WORKFLOW_STAGES } from '../data/deliverablesData';

export default function ProductPage({ onOpenDemoModal }) {
  return (
    <div className="bg-white text-slate-900">
      
      {/* Header */}
      <section className="bg-[#0B121C] text-white pt-14 pb-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E90FF] block">
              The Platform
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
              One Platform for Intelligent Engineering Automation
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              An integrated software suite that analyzes engineering drawings, models plant connectivity, and compiles structured EPC deliverables.
            </p>
          </div>
        </div>
      </section>

      {/* Platform Visual Overview */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1E5894]">
              Architecture Overview
            </span>
            <h2 className="text-3xl font-bold text-slate-900 font-display">
              From Static Drawings to Connected Plant Data
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Rather than treating engineering drawings as isolated raster pages, VektorEPC analyzes vector geometry, text annotations, and symbol topology into a unified Knowledge Graph—enabling consistent generation of downstream engineering schedules.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onOpenDemoModal()}
                className="inline-flex items-center px-5 py-2.5 rounded bg-[#0B121C] hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
              >
                <span>Request Platform Walkthrough</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-card bg-[#0B121C]">
              <img 
                src="/hero-pid-illustration.jpg" 
                alt="VektorEPC P&ID Processing Overview" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Workflow */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
              End-to-End Processing Workflow
            </h2>
            <p className="text-sm text-slate-600">
              How engineering drawing files are systematically processed into verified deliverables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {WORKFLOW_STAGES.map((stg) => (
              <div key={stg.step} className="p-6 rounded-xl border border-slate-200 bg-white space-y-3">
                <span className="inline-block text-xs font-mono font-semibold text-[#1E5894] bg-[#EBF3FA] px-2.5 py-0.5 rounded">
                  Step {stg.step}
                </span>
                <h3 className="text-base font-bold text-slate-900 font-display">{stg.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{stg.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Platform Capabilities */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            Platform Capabilities
          </h2>
          <p className="text-sm text-slate-600">
            Key functional modules engineered for P&ID analysis, connectivity modeling, and quality validation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRODUCT_SECTIONS.map((sec, idx) => (
            <div key={sec.id} className="p-7 rounded-xl border border-slate-200 bg-white space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 font-display">{sec.title}</h3>
                <span className="text-xs font-mono text-slate-400">0{idx + 1}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{sec.description}</p>
              <ul className="space-y-2 pt-2 border-t border-slate-100">
                {sec.keyPoints.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start space-x-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5894] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
