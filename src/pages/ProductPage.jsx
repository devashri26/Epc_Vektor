import React from 'react';
import { 
  FileText, 
  Compass, 
  Box, 
  GitCommit, 
  Database, 
  Layers, 
  FileSpreadsheet, 
  CheckCircle2, 
  Languages,
  ArrowRight
} from 'lucide-react';
import { PLATFORM_CAPABILITIES } from '../data/solutionsData';
import WhyVektorSection from '../components/WhyVektorSection';

export default function ProductPage({ onOpenDemoModal }) {
  const getCapIcon = (name) => {
    switch (name) {
      case 'FileText': return <FileText className="w-5 h-5 text-[#28639A]" />;
      case 'Compass': return <Compass className="w-5 h-5 text-[#28639A]" />;
      case 'Box': return <Box className="w-5 h-5 text-[#28639A]" />;
      case 'GitCommit': return <GitCommit className="w-5 h-5 text-[#28639A]" />;
      case 'Database': return <Database className="w-5 h-5 text-[#28639A]" />;
      case 'Layers': return <Layers className="w-5 h-5 text-[#28639A]" />;
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-5 h-5 text-[#28639A]" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-5 h-5 text-[#28639A]" />;
      case 'Languages': return <Languages className="w-5 h-5 text-[#28639A]" />;
      default: return <Layers className="w-5 h-5 text-[#28639A]" />;
    }
  };

  return (
    <div className="bg-white text-slate-900">
      
      {/* Header */}
      <section className="bg-[#101B28] text-white pt-14 pb-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E90FF] block">
              Platform
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
              One Platform. Smarter Engineering.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              An integrated engineering platform designed to simplify drawing-related workflows and support the generation of structured EPC information.
            </p>
          </div>
        </div>
      </section>

      {/* High-Level Capabilities Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PLATFORM_CAPABILITIES.map((cap, idx) => (
            <div key={idx} className="p-7 rounded-xl border border-slate-200 bg-white space-y-3 shadow-subtle hover:border-[#28639A]/40 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#F4F6F8] flex items-center justify-center">
                {getCapIcon(cap.icon)}
              </div>
              <h2 className="text-lg font-bold text-[#142B45] font-display">{cap.title}</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{cap.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Complete 6 USPs Section */}
      <WhyVektorSection compact={false} />

      {/* Generic Visual Overview CTA */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-2xl bg-[#142B45] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-card">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-xl font-bold text-white font-display">
              See What VEKTOR EPC Can Support for Your Team
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Schedule a live overview tailored to your engineering documentation requirements.
            </p>
          </div>
          <button
            onClick={() => onOpenDemoModal('Platform Overview Demo')}
            className="shrink-0 inline-flex items-center px-6 py-3 rounded-lg bg-[#28639A] hover:bg-[#1E4F7D] text-white font-semibold text-xs transition-colors"
          >
            <span>Request a Demo</span>
            <ArrowRight className="w-3.5 h-3.5 ml-2" />
          </button>
        </div>
      </section>

    </div>
  );
}
