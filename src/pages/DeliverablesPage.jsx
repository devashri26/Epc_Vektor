import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  ArrowRight, 
  CheckCircle2, 
  Download, 
  Table, 
  Layers, 
  Sparkles,
  Info,
  ShieldCheck,
  Eye,
  ChevronRight
} from 'lucide-react';
import { DELIVERABLES_META } from '../data/deliverablesData';
import DeliverableInspector from '../components/DeliverableInspector';
import IllustrativeBadge from '../components/IllustrativeBadge';

export default function DeliverablesPage({ onOpenDemoModal }) {
  const [selectedModalItem, setSelectedModalItem] = useState(null);

  return (
    <div className="space-y-24">
      {/* Top Banner */}
      <section className="pt-12 pb-8 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-mono font-semibold">
                Multi-Deliverable Automation
              </span>
              <IllustrativeBadge text="Illustrative Demo Data • Standard Industrial Formats" />
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-display tracking-tight">
              8 Core EPC Engineering Deliverables Generated in One Go
            </h1>
            <p className="text-base sm:text-lg text-steel-300 leading-relaxed">
              Eliminate manual data transcription and multi-contractor cross-check mismatches. OmniP&ID interprets the unified P&ID drawing topology once and exports 8 harmonized engineering schedules simultaneously in structured Excel and CSV formats.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Deliverable Live Inspector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DeliverableInspector initialDeliverable="instrument-index" showHeader={true} />
      </section>

      {/* 8 Dedicated Deep Dive Deliverable Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <h2 className="text-3xl font-bold text-white font-display">
            Detailed Deliverable Architecture
          </h2>
          <p className="text-sm text-steel-300">
            Inspect the exact target parameters, engineering fields, and standardization criteria parsed for each deliverable schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {DELIVERABLES_META.map((item, index) => (
            <div
              key={item.id}
              className="bg-navy-900 border border-charcoal-700/80 rounded-2xl p-7 flex flex-col justify-between hover:border-orange-500/60 transition-all duration-300 shadow-xl group"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-sm font-bold text-orange-400 px-2 py-0.5 rounded bg-charcoal-800 border border-charcoal-700">
                      DELIVERABLE 0{index + 1}
                    </span>
                    <span className="text-xs font-mono text-steel-400">Spec: {item.code}</span>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 flex items-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                    Automated Ingestion
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white font-display group-hover:text-orange-400 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-steel-300 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Primary Extracted Fields Checklist */}
                <div className="space-y-2 pt-1 bg-charcoal-800/50 p-4 rounded-xl border border-charcoal-700">
                  <span className="text-[11px] font-mono uppercase text-steel-400 font-semibold tracking-wider block">
                    Core Engineering Parameters Extracted:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.primaryFields.map((field, fIdx) => (
                      <div key={fIdx} className="flex items-center space-x-2 text-xs font-mono text-slate-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                        <span>{field}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical scope highlights */}
                <div className="space-y-1.5 pt-1 text-xs text-steel-300">
                  <span className="text-[11px] font-mono uppercase text-steel-400 font-semibold tracking-wider block">
                    Standardization & Mapping Scope:
                  </span>
                  {item.detailedScope.slice(0, 3).map((scope, sIdx) => (
                    <div key={sIdx} className="flex items-start space-x-2">
                      <span className="text-orange-400 mt-0.5">•</span>
                      <span>{scope}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-6 pt-4 border-t border-charcoal-800 flex items-center justify-between text-xs">
                <span className="text-steel-400 font-mono">Format: .XLSX / .CSV / SPI Compatible</span>
                <button
                  onClick={() => onOpenDemoModal()}
                  className="inline-flex items-center font-bold text-orange-400 hover:text-orange-300 transition-colors group-hover:underline"
                >
                  <span>Request Full Sample Template</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cross-Deliverable Consistency Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 rounded-2xl bg-gradient-to-r from-charcoal-800 to-navy-900 border border-steel-500/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2 text-orange-400 font-mono text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Zero-Mismatch Cross-Schedule Reconciliation</span>
            </div>
            <h3 className="text-2xl font-bold text-white font-display">
              Why Simultaneous Multi-Deliverable Generation Matters
            </h3>
            <p className="text-sm text-steel-300 leading-relaxed">
              When piping teams, instrumentation teams, and package vendors extract data independently from drawings using separate spreadsheets, discrepancies inevitably occur. Generating all 8 deliverables from a single topological Knowledge Graph guarantees absolute tag, size, and service alignment across every schedule.
            </p>
          </div>

          <button
            onClick={() => onOpenDemoModal()}
            className="shrink-0 inline-flex items-center px-6 py-3.5 rounded-xl bg-orange-500 text-slate-950 font-bold hover:bg-orange-400 transition-colors shadow-glow-orange"
          >
            <span>Request Technical Demo</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </section>
    </div>
  );
}
