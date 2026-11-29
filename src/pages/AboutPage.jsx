import React from 'react';
import { Eye, Target, Compass, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function AboutPage({ onOpenDemoModal }) {
  return (
    <div className="bg-white text-slate-900">
      
      {/* Header */}
      <section className="bg-[#101B28] text-white pt-14 pb-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E90FF] block">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
              Engineering a Smarter Future
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              VEKTOR EPC is focused on developing intelligent solutions that simplify engineering documentation and support modern EPC workflows.
            </p>
          </div>
        </div>
      </section>

      {/* Three Compact Sections: Vision, Mission, Our Focus */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-8 rounded-xl border border-slate-200 bg-white space-y-4 shadow-subtle">
            <div className="w-10 h-10 rounded-lg bg-[#F4F6F8] flex items-center justify-center">
              <Eye className="w-5 h-5 text-[#28639A]" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#28639A] block">
              Vision
            </span>
            <p className="text-lg font-bold text-[#142B45] font-display leading-snug">
              "{COMPANY_INFO.vision}"
            </p>
          </div>

          <div className="p-8 rounded-xl border border-slate-200 bg-white space-y-4 shadow-subtle">
            <div className="w-10 h-10 rounded-lg bg-[#F4F6F8] flex items-center justify-center">
              <Target className="w-5 h-5 text-[#28639A]" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#28639A] block">
              Mission
            </span>
            <p className="text-lg font-bold text-[#142B45] font-display leading-snug">
              "{COMPANY_INFO.mission}"
            </p>
          </div>

          <div className="p-8 rounded-xl border border-slate-200 bg-white space-y-4 shadow-subtle">
            <div className="w-10 h-10 rounded-lg bg-[#F4F6F8] flex items-center justify-center">
              <Compass className="w-5 h-5 text-[#28639A]" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#28639A] block">
              Our Focus
            </span>
            <p className="text-lg font-bold text-[#142B45] font-display leading-snug">
              "{COMPANY_INFO.focus}"
            </p>
          </div>

        </div>

        <div className="mt-16 p-8 rounded-2xl bg-[#F4F6F8] border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-[#142B45]">
            Interested in learning how VEKTOR EPC can support your engineering workflows?
          </p>
          <button
            onClick={() => onOpenDemoModal('Company Overview & Demo')}
            className="shrink-0 inline-flex items-center px-5 py-2.5 rounded-lg bg-[#142B45] hover:bg-[#28639A] text-white text-xs font-semibold transition-colors"
          >
            <span>Request a Demo</span>
            <ArrowRight className="w-3.5 h-3.5 ml-2" />
          </button>
        </div>
      </section>

    </div>
  );
}
