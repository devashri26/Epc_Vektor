import React, { useState } from 'react';
import { 
  Compass, 
  GitCommit, 
  Box, 
  Layers, 
  Wrench, 
  Cpu, 
  Activity, 
  Sliders, 
  ArrowRight, 
  X,
  FileCheck2
} from 'lucide-react';
import { TOOLS_OFFERING, SERVICES_OFFERING } from '../data/deliverablesData';

export default function ProductsPage({ onOpenDemoModal }) {
  const [detailItem, setDetailItem] = useState(null);

  const getIcon = (name) => {
    switch (name) {
      case 'Compass': return <Compass className="w-5 h-5 text-[#28639A]" />;
      case 'GitCommit': return <GitCommit className="w-5 h-5 text-[#28639A]" />;
      case 'Box': return <Box className="w-5 h-5 text-[#28639A]" />;
      case 'Layers': return <Layers className="w-5 h-5 text-[#28639A]" />;
      case 'Wrench': return <Wrench className="w-5 h-5 text-[#28639A]" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-[#28639A]" />;
      case 'Activity': return <Activity className="w-5 h-5 text-[#28639A]" />;
      case 'Sliders': return <Sliders className="w-5 h-5 text-[#28639A]" />;
      default: return <FileCheck2 className="w-5 h-5 text-[#28639A]" />;
    }
  };

  return (
    <div className="bg-white text-slate-900">
      
      {/* Header */}
      <section className="bg-[#101B28] text-white pt-14 pb-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E90FF] block">
              Offerings
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
              Products & Services
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Choose the engineering solution that fits your requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Guidance Callout */}
      <section className="pt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-5 rounded-xl bg-[#F4F6F8] border border-slate-200 text-center">
          <p className="text-sm sm:text-base font-medium text-[#142B45]">
            Choose a tool if you want to generate deliverables yourself. Choose our services if you want us to prepare the required documents for you.
          </p>
        </div>
      </section>

      {/* OPTION 1: TOOLS FOR SPECIFIC NEEDS */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#28639A]">
            Option 1
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#142B45] font-display">
            Tools for Specific Needs
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Get access to individual engineering automation tools designed for specific deliverable requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOOLS_OFFERING.map((tool) => (
            <div key={tool.id} className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-between space-y-5 shadow-subtle hover:border-[#28639A]/50 transition-colors">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#F4F6F8] flex items-center justify-center">
                  {getIcon(tool.icon)}
                </div>
                <h3 className="text-base font-bold text-[#142B45] font-display">{tool.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{tool.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                <button
                  onClick={() => setDetailItem(tool)}
                  className="font-medium text-slate-600 hover:text-[#142B45] transition-colors"
                >
                  View Details
                </button>
                <button
                  onClick={() => onOpenDemoModal(`Tool Access: ${tool.name}`)}
                  className="px-3 py-1.5 rounded bg-[#142B45] hover:bg-[#28639A] text-white font-semibold transition-colors"
                >
                  Request Access
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OPTION 2: ENGINEERING SERVICES */}
      <section className="py-16 bg-[#F4F6F8] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#28639A]">
              Option 2
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142B45] font-display">
              Engineering Services
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Need a specific engineering document? Share your requirements and let Kshipr EPC assist with preparing the required deliverable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES_OFFERING.map((service) => (
              <div key={service.id} className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-between space-y-5 shadow-subtle hover:border-[#28639A]/50 transition-colors">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-[#142B45] font-display">{service.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{service.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <button
                    onClick={() => onOpenDemoModal(`Engineering Service: ${service.name}`)}
                    className="w-full py-2 rounded-lg bg-[#28639A] hover:bg-[#142B45] text-white text-xs font-semibold transition-colors flex items-center justify-center"
                  >
                    <span>Request Service</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple High-Level Tool Details Modal */}
      {detailItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="bg-[#101B28] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-base font-bold font-display text-white">{detailItem.name}</h3>
              <button
                onClick={() => setDetailItem(null)}
                className="p-1 rounded text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                {detailItem.description}
              </p>
              <div className="p-4 rounded-xl bg-[#F4F6F8] border border-slate-200 text-xs text-slate-700 space-y-1">
                <span className="font-semibold text-[#142B45] block">Primary Output:</span>
                <span>Structured {detailItem.deliverable} documentation formatted for EPC engineering review.</span>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  onClick={() => setDetailItem(null)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const name = detailItem.name;
                    setDetailItem(null);
                    onOpenDemoModal(`Tool Access: ${name}`);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#28639A] hover:bg-[#142B45] text-white text-xs font-semibold"
                >
                  Request Access
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
