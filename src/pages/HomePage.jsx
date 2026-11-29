import React from 'react';
import { 
  ArrowRight, 
  ScanLine, 
  Compass, 
  GitFork, 
  Network, 
  ShieldCheck, 
  FileSpreadsheet,
  Cpu,
  Layers,
  CheckCircle2,
  Languages,
  ChevronRight
} from 'lucide-react';
import { COMPANY_INFO, CORE_ADVANTAGES, ENGINEERING_CHALLENGES, KEY_CAPABILITIES } from '../data/companyData';
import { DELIVERABLES_META, WORKFLOW_STAGES } from '../data/deliverablesData';
import { INDUSTRIES_DATA } from '../data/industriesData';

export default function HomePage({ navigate, onOpenDemoModal }) {
  const handleNavClick = (href, e) => {
    e.preventDefault();
    navigate(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getCapabilityIcon = (name) => {
    switch (name) {
      case 'ScanLine': return <ScanLine className="w-5 h-5 text-[#1E5894]" />;
      case 'Compass': return <Compass className="w-5 h-5 text-[#1E5894]" />;
      case 'GitFork': return <GitFork className="w-5 h-5 text-[#1E5894]" />;
      case 'Network': return <Network className="w-5 h-5 text-[#1E5894]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-[#1E5894]" />;
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-5 h-5 text-[#1E5894]" />;
      default: return <Layers className="w-5 h-5 text-[#1E5894]" />;
    }
  };

  const getAdvantageIcon = (name) => {
    switch (name) {
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-[#4B74FF]" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-[#4B74FF]" />;
      case 'Layers': return <Layers className="w-5 h-5 text-[#4B74FF]" />;
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-5 h-5 text-[#4B74FF]" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-5 h-5 text-[#4B74FF]" />;
      case 'Languages': return <Languages className="w-5 h-5 text-[#4B74FF]" />;
      default: return <ShieldCheck className="w-5 h-5 text-[#4B74FF]" />;
    }
  };

  return (
    <div className="bg-white text-slate-900">
      
      {/* ================= HERO SECTION ================= */}
      <section className="bg-[#0B121C] text-white pt-14 pb-20 lg:pt-20 lg:pb-24 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800/70 border border-slate-700 text-[11px] font-medium tracking-wider uppercase text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4B74FF]"></span>
                <span>EPC Engineering Automation</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15] font-display">
                From Engineering Drawings to Complete EPC Intelligence.
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                {COMPANY_INFO.heroSubheadline}
              </p>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <a
                  href="/product"
                  onClick={(e) => handleNavClick('/product', e)}
                  className="inline-flex items-center px-6 py-3 rounded-lg bg-[#4B74FF] hover:bg-[#3A63EB] text-white font-semibold text-sm transition-colors shadow-sm"
                >
                  <span>Explore Platform</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>

                <button
                  onClick={() => onOpenDemoModal()}
                  className="inline-flex items-center px-6 py-3 rounded border border-slate-600 hover:border-slate-400 text-white font-medium text-sm transition-colors"
                >
                  Request a Demo
                </button>
              </div>
            </div>

            {/* Right Clean Bespoke Illustration */}
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-800 shadow-2xl bg-[#0B121C]">
                <img 
                  src="/hero-pid-illustration.jpg" 
                  alt="P&ID drawing transforming into structured EPC engineering deliverables" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SECTION 1: THE CHALLENGE ================= */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#1E5894]">
            The Challenge
          </span>
          <h2 className="text-3xl font-bold text-slate-900 font-display">
            Eliminating Manual P&ID Bottlenecks
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Capital engineering teams spend countless hours manually extracting and reconciling data from complex drawings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ENGINEERING_CHALLENGES.map((item, idx) => (
            <div key={idx} className="p-6 rounded-xl border border-slate-200 bg-white space-y-2.5">
              <span className="text-xs font-mono text-slate-400">0{idx + 1}</span>
              <h3 className="text-base font-bold text-slate-900 font-display">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 2: CORE CAPABILITIES ================= */}
      <section className="py-20 lg:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1E5894]">
              Platform Overview
            </span>
            <h2 className="text-3xl font-bold text-slate-900 font-display">
              Unified Engineering Intelligence
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              VektorEPC converts static drawings into connected plant data through one streamlined pipeline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {KEY_CAPABILITIES.map((cap, idx) => (
              <div key={idx} className="p-6 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#EBF3FA] flex items-center justify-center">
                  {getCapabilityIcon(cap.icon)}
                </div>
                <h3 className="text-base font-bold text-slate-900 font-display">{cap.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: HOW IT WORKS ================= */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#1E5894]">
            Workflow
          </span>
          <h2 className="text-3xl font-bold text-slate-900 font-display">
            From Drawings to Deliverables in Four Steps
          </h2>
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
      </section>

      {/* ================= SECTION 4: EPC DELIVERABLES OVERVIEW ================= */}
      <section className="py-20 lg:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1E5894]">
                Structured Outputs
              </span>
              <h2 className="text-3xl font-bold text-slate-900 font-display">
                Essential EPC Deliverables
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Generate synchronized engineering schedules in Excel and CSV formats from connected drawing data.
              </p>
            </div>
            <a
              href="/solutions"
              onClick={(e) => handleNavClick('/solutions', e)}
              className="inline-flex items-center text-sm font-semibold text-[#1E5894] hover:text-slate-900 transition-colors"
            >
              <span>View All Deliverables</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERABLES_META.map((item) => (
              <div key={item.id} className="p-5 rounded-xl border border-slate-200 bg-white space-y-2">
                <h3 className="text-sm font-bold text-slate-900 font-display">{item.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.shortDescription}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: ARCHITECTURAL ADVANTAGES ================= */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#1E5894]">
            Why VektorEPC
          </span>
          <h2 className="text-3xl font-bold text-slate-900 font-display">
            Built for Secure Industrial Environments
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Designed around data security, efficient infrastructure requirements, and standard engineering compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_ADVANTAGES.map((adv, idx) => (
            <div key={idx} className="p-6 rounded-xl border border-slate-200 bg-white space-y-3">
              <div className="w-9 h-9 rounded-lg bg-[#EBF3FA] flex items-center justify-center">
                {getAdvantageIcon(adv.icon)}
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display">{adv.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{adv.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 6: INDUSTRIES WE SERVE ================= */}
      <section className="py-20 lg:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1E5894]">
                Industries
              </span>
              <h2 className="text-3xl font-bold text-slate-900 font-display">
                Across Process & Energy Sectors
              </h2>
            </div>
            <a
              href="/industries"
              onClick={(e) => handleNavClick('/industries', e)}
              className="inline-flex items-center text-sm font-semibold text-[#1E5894] hover:text-slate-900 transition-colors"
            >
              <span>Explore Industries</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_DATA.slice(0, 6).map((ind) => (
              <div key={ind.id} className="rounded-xl border border-slate-200 bg-white overflow-hidden group">
                <div className="h-44 overflow-hidden relative">
                  <img 
                    src={ind.image} 
                    alt={ind.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"></div>
                  <h3 className="absolute bottom-3 left-4 text-base font-bold text-white font-display">{ind.name}</h3>
                </div>
                <div className="p-4">
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{ind.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 7: CLEAN CTA ================= */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#0B121C] text-white rounded-2xl p-10 sm:p-14 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
            Make Engineering Information More Connected, Accessible, and Actionable.
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Schedule a technical walkthrough to see how VektorEPC streamlines P&ID processing and EPC deliverable generation.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onOpenDemoModal()}
              className="inline-flex items-center px-6 py-3 rounded-lg bg-[#4B74FF] hover:bg-[#3A63EB] text-white font-semibold text-sm transition-colors shadow-sm"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
