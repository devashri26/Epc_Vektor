import React from 'react';
import { Target, Eye, CheckCircle2, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function AboutPage({ onOpenDemoModal }) {
  return (
    <div className="bg-white text-slate-900">
      
      {/* Header */}
      <section className="bg-[#0B121C] text-white pt-14 pb-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E90FF] block">
              About VektorEPC
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
              Building Smarter Engineering Workflows
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              An industrial engineering technology venture developing intelligent automation software for EPC and process engineering teams.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            Who We Are
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">
            VektorEPC is a newly launched engineering technology company focused on simplifying complex EPC engineering workflows. We entered the industrial market to address a persistent bottleneck in capital projects: the manual extraction, cross-referencing, and maintenance of data from Piping & Instrumentation Diagrams (P&IDs) and Process Flow Diagrams (PFDs).
          </p>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            By pairing visual-semantic drawing analysis with structured engineering ontologies, our platform helps teams convert static engineering drawings into connected plant intelligence and ready-to-use deliverables.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-xl border border-slate-200 bg-white space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#EBF3FA] flex items-center justify-center">
                <Eye className="w-5 h-5 text-[#1E5894]" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1E5894] block">
                Our Vision
              </span>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                "{COMPANY_INFO.vision}"
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We envision engineering workflows where drawings act as connected semantic models—accessible and synchronized across disciplines.
              </p>
            </div>

            <div className="p-8 rounded-xl border border-slate-200 bg-white space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#EBF3FA] flex items-center justify-center">
                <Target className="w-5 h-5 text-[#1E5894]" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1E5894] block">
                Our Mission
              </span>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                "{COMPANY_INFO.mission}"
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We aim to free skilled engineers from repetitive manual data entry so they can focus on process safety, design quality, and project delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            Our Approach to Engineering Automation
          </h2>
          <p className="text-sm text-slate-600">
            Core principles guiding how we build software for industrial engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: 'Structured Determinism',
              desc: 'We combine AI perception with deterministic engineering rules and ISA-5.1 standards rather than unconstrained text generation.'
            },
            {
              title: 'Data Confidentiality',
              desc: 'Designed for offline-capable, on-premise execution so sensitive facility drawings remain within your secure network.'
            },
            {
              title: 'Human-in-the-Loop Validation',
              desc: 'Validation is built into the workflow, providing clear visual traceability so engineers retain full review and sign-off control.'
            },
            {
              title: 'Standards Interoperability',
              desc: 'Deliverables export cleanly in Excel and CSV formats aligned with established EPC and plant engineering practices.'
            }
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-xl border border-slate-200 bg-white space-y-2">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#1E5894]" />
                <h3 className="text-base font-bold text-slate-900 font-display">{item.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-10 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            Interested in learning how VektorEPC can support your engineering team?
          </p>
          <button
            onClick={() => onOpenDemoModal()}
            className="inline-flex items-center px-5 py-2.5 rounded bg-[#0B121C] hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
          >
            <span>Request a Demo</span>
            <ArrowRight className="w-3.5 h-3.5 ml-2" />
          </button>
        </div>
      </section>

    </div>
  );
}
