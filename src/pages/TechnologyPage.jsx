import React from 'react';
import { 
  Cpu, 
  ShieldCheck, 
  Layers, 
  GitFork, 
  CheckCircle2, 
  FileSpreadsheet, 
  Database, 
  Scan, 
  Sliders, 
  Lock,
  ArrowRight,
  Server,
  Zap,
  Workflow,
  Sparkles
} from 'lucide-react';
import { ARCHITECTURE_LAYERS, TECHNICAL_SPECS } from '../data/solutionsData';
import PIDDiagramVisualizer from '../components/PIDDiagramVisualizer';
import IllustrativeBadge from '../components/IllustrativeBadge';

export default function TechnologyPage({ onOpenDemoModal }) {
  const techPillars = [
    {
      title: 'Offline-First AI Architecture',
      badge: 'Air-Gapped Security',
      description: 'The neural models, OCR interpreters, and topological graph solvers run directly within local server binaries or local workstations. Zero network packets are sent outside your network perimeter.',
      impact: 'Enables compliant use on high-security defense, nuclear, refinery, and confidential joint-venture projects with zero internet dependency.'
    },
    {
      title: 'Lightweight CPU Optimization',
      badge: 'Zero Dedicated GPU',
      description: 'Built with optimized AVX-512 / NEON vector processing and quantized visual neural encoders. Runs efficiently on standard Intel Core i7 / Xeon or AMD Ryzen enterprise hardware.',
      impact: 'Eliminates thousands of dollars in high-end datacenter GPU procurement, power consumption, and cooling infrastructure.'
    },
    {
      title: 'Lossless CAD Vector & Deep OCR',
      badge: 'Hybrid Dual Ingestion',
      description: 'Directly parses vector primitives and embedded fonts from CAD PDFs (AutoCAD, SmartPlant, AVEVA) alongside neural deskewing and OCR for legacy scanned paper drawings.',
      impact: 'Handles both modern digital engineering workflows and legacy scanned brownfield drawings within one unified tool.'
    },
    {
      title: 'Deterministic Knowledge Graph (EKG)',
      badge: 'Topological Engine',
      description: 'Every recognized component is linked via relational graph semantics: Equipment -> Nozzle -> Line -> Valve -> Instrument -> Control Loop -> Skid Module.',
      impact: 'Prevents AI hallucinations by anchoring every schedule row in deterministic geometric and relational plant topology.'
    },
    {
      title: 'Automated Engineering QA Engine',
      badge: 'Automated Rule Checking',
      description: 'Automatically scans drawings for common human drafting errors: broken off-page connectors, orphan lines, duplicate tags, and pipe rating mismatches against PMS rules.',
      impact: 'Reduces costly field rework by catching design discrepancies during early FEED and detailed engineering stages.'
    },
    {
      title: 'Configurable Project Rule Engine',
      badge: 'Client Specification Rules',
      description: 'Ingest company-specific Lead Sheets, legend symbology, and Piping Material Specifications (PMS) to calibrate tag deciphering and fluid service codes.',
      impact: 'Adapts seamlessly to diverse owner-operator numbering philosophies (e.g., Shell, ExxonMobil, Aramco, Chevron drawing practices).'
    }
  ];

  return (
    <div className="space-y-24">
      {/* Top Banner */}
      <section className="pt-12 pb-8 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-mono font-semibold">
              Deep Technology Architecture
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-display tracking-tight">
              Deterministic AI & Topological Graph Engineering
            </h1>
            <p className="text-base sm:text-lg text-steel-300 leading-relaxed">
              Industrial engineering cannot tolerate probabilistic hallucinations. OmniP&ID combines neural computer vision with deterministic spatial graph logic, running 100% offline without dedicated GPU hardware.
            </p>
          </div>
        </div>
      </section>

      {/* Visual CAD Simulation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PIDDiagramVisualizer />
      </section>

      {/* 6 Technology Pillars Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <h2 className="text-3xl font-bold text-white font-display">
            The Six Core Technology Advantages
          </h2>
          <p className="text-sm text-steel-300">
            Engineered specifically to solve the data security, hardware cost, and accuracy demands of the EPC industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-navy-900 border border-charcoal-700/80 rounded-2xl p-7 flex flex-col justify-between hover:border-orange-500/60 transition-all duration-300 shadow-xl group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-charcoal-800 text-orange-400 border border-charcoal-700">
                    {pillar.badge}
                  </span>
                  <span className="text-xs font-mono text-steel-500">0{idx + 1}</span>
                </div>

                <h3 className="text-xl font-bold text-white font-display group-hover:text-orange-400 transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-xs sm:text-sm text-steel-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-charcoal-800 text-xs font-mono text-steel-400">
                <strong className="text-orange-300 block mb-0.5">Engineering Impact:</strong>
                <span>{pillar.impact}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6-Layer Architecture Pipeline Diagram */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-charcoal-900/60 border border-charcoal-700 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase text-orange-400 font-bold tracking-wider">
              System Pipeline Architecture
            </span>
            <h2 className="text-3xl font-bold text-white font-display">
              End-to-End Multi-Layer Processing Stack
            </h2>
            <p className="text-xs sm:text-sm text-steel-300">
              How drawing pixels and vector paths are systematically transformed into multi-sheet engineering deliverables.
            </p>
          </div>

          <div className="space-y-4">
            {ARCHITECTURE_LAYERS.map((layer, idx) => (
              <div 
                key={idx}
                className="bg-navy-900 border border-charcoal-700 rounded-xl p-5 hover:border-steel-500/50 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-2 max-w-xl">
                    <div className="flex items-center space-x-3">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-charcoal-800 text-orange-400 border border-charcoal-700">
                        {layer.layer}
                      </span>
                      <h3 className="text-base font-bold text-white font-display">{layer.title}</h3>
                    </div>
                    <p className="text-xs text-steel-300 leading-relaxed">
                      {layer.description}
                    </p>
                  </div>

                  <div className="md:w-72 shrink-0 bg-charcoal-800/60 p-3 rounded-lg border border-charcoal-700 space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-steel-400 font-semibold block">Key Algorithmic Modules:</span>
                    <ul className="space-y-1 text-[11px] font-mono text-slate-300">
                      {layer.capabilities.slice(0, 2).map((cap, cIdx) => (
                        <li key={cIdx} className="flex items-start space-x-1.5">
                          <span className="text-orange-400">•</span>
                          <span className="line-clamp-2">{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-navy-900 border border-charcoal-700 rounded-2xl p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-6 mb-6">
            <div>
              <h3 className="text-xl font-bold text-white font-display">Technical Specifications Matrix</h3>
              <p className="text-xs text-steel-400 font-mono mt-1">Platform Release v1.0 • Enterprise EPC Edition</p>
            </div>
            <IllustrativeBadge text="Deployment Standard • Air-Gapped Compliant" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {TECHNICAL_SPECS.map((spec, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-charcoal-800/40 border border-charcoal-700/60 text-xs gap-1">
                <span className="font-mono text-steel-400 uppercase tracking-wider">{spec.label}</span>
                <span className="font-mono font-semibold text-slate-100 text-left sm:text-right">{spec.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-charcoal-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-steel-400">
              Need custom PMS integration or project legend calibration?
            </span>
            <button
              onClick={() => onOpenDemoModal()}
              className="px-6 py-2.5 rounded-lg bg-orange-500 text-slate-950 font-bold text-xs hover:bg-orange-400 transition-colors shadow-glow-orange"
            >
              Request Architecture Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
