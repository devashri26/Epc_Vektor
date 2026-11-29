import React from 'react';
import { 
  Compass, 
  GitCommit, 
  Box, 
  Layers, 
  Wrench, 
  Cpu, 
  Activity, 
  Sliders,
  ArrowRight
} from 'lucide-react';
import { DELIVERABLES_LIST } from '../data/deliverablesData';

export default function SolutionsPage({ onOpenDemoModal }) {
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
              Deliverables
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
              Engineering Deliverables
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Structured engineering documentation for diverse project requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Clean Grid of 8 Deliverables */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DELIVERABLES_LIST.map((item) => (
            <div key={item.id} className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-between space-y-5 shadow-subtle hover:border-[#28639A]/50 transition-colors">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#F4F6F8] flex items-center justify-center">
                  {getIcon(item.icon)}
                </div>
                <h2 className="text-base font-bold text-[#142B45] font-display">{item.name}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={() => onOpenDemoModal(`Deliverable Request: ${item.name}`)}
                  className="inline-flex items-center text-xs font-semibold text-[#28639A] hover:text-[#142B45] transition-colors"
                >
                  <span>Request Service</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
