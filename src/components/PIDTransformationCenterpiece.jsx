import React, { useState } from 'react';
import { 
  ArrowRight, 
  Layers, 
  FileSpreadsheet, 
  Network, 
  CheckCircle2, 
  FileText, 
  Cpu, 
  Zap,
  Tag,
  Box,
  GitFork,
  SlidersHorizontal
} from 'lucide-react';
import IllustrativeBadge from './IllustrativeBadge';

export default function PIDTransformationCenterpiece() {
  const [activeOutputTab, setActiveOutputTab] = useState('instrument-index');
  const [selectedEntity, setSelectedEntity] = useState('PT-10101');

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-card overflow-hidden text-slate-900">
      
      {/* Top Header Bar */}
      <div className="bg-[#0F1E36] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-[#1E5894] flex items-center justify-center text-white font-bold">
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold font-display text-white">
              Autonomous Drawing Transformation Pipeline
            </h3>
            <p className="text-[11px] text-slate-300 font-mono">
              Vector P&ID Drawing &rarr; Connected Plant Knowledge Graph &rarr; Validated Schedules
            </p>
          </div>
        </div>

        <IllustrativeBadge text="Illustrative Demonstration Data • Unit 100 Crude Fractionation" />
      </div>

      {/* 3-Column Pipeline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        
        {/* Column 1: Input Vector Drawing Viewport */}
        <div className="lg:col-span-5 p-5 bg-slate-50 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono uppercase font-bold text-slate-900 flex items-center">
                <FileText className="w-3.5 h-3.5 mr-1.5 text-[#1E5894]" />
                1. Input P&ID Drawing
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600 font-medium">
                DWG: PID-101-01
              </span>
            </div>
            <p className="text-xs text-slate-600 mb-3">
              Click an entity below to inspect how its spatial coordinates trace into tabular schedules:
            </p>

            {/* Interactive Miniature P&ID Vector Graphic */}
            <div className="relative bg-[#0A1322] rounded-xl p-4 border border-slate-800 font-mono select-none overflow-hidden text-[10px]">
              <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-slate-800/80 text-slate-400 text-[9px] border border-slate-700">
                Vector Precision: 0.1mm
              </div>

              {/* Schematic SVG */}
              <svg viewBox="0 0 380 220" className="w-full h-auto">
                {/* Column C-101 */}
                <rect x="150" y="25" width="45" height="150" rx="15" fill="#132235" stroke="#38BDF8" strokeWidth="1.8" />
                <text x="157" y="105" fill="#FFFFFF" fontSize="9" fontWeight="bold">C-101</text>
                <text x="153" y="117" fill="#94A3B8" fontSize="7">CRUDE TOWER</text>

                {/* Overhead Vapor Line */}
                <path d="M 172 25 L 172 10 L 300 10 L 300 45" fill="none" stroke="#F59E0B" strokeWidth="1.8" />
                <text x="190" y="22" fill="#F59E0B" fontSize="7">12"-V-1105-CS150</text>

                {/* Pressure Transmitter PT-10101 */}
                <circle cx="240" cy="10" r="10" fill="#0D281E" stroke="#10B981" strokeWidth="1.2" />
                <text x="234" y="8" fill="#FFFFFF" fontSize="6" fontWeight="bold">PT</text>
                <text x="230" y="15" fill="#10B981" fontSize="5">10101</text>

                {/* Feed Line to Column */}
                <path d="M 20 130 L 100 130 L 150 130" fill="none" stroke="#F59E0B" strokeWidth="1.8" />
                <text x="35" y="123" fill="#F59E0B" fontSize="7">8"-P-1102-CS150-H</text>

                {/* Control Valve FV-20412 on Feed */}
                <path d="M 70 125 L 82 135 L 82 125 L 70 135 Z" fill="#D97706" stroke="#FFFFFF" strokeWidth="0.8" />
                <circle cx="76" cy="118" r="4" fill="#1E293B" stroke="#D97706" strokeWidth="0.8" />
                <line x1="76" y1="122" x2="76" y2="128" stroke="#D97706" strokeWidth="0.8" />
                <text x="64" y="110" fill="#F59E0B" fontSize="6" fontWeight="bold">FV-20412</text>

                {/* Feed Booster Pump P-101 */}
                <circle cx="35" cy="160" r="14" fill="#132235" stroke="#38BDF8" strokeWidth="1.5" />
                <path d="M 35 146 L 46 160 L 24 160 Z" fill="#1E3A5F" stroke="#38BDF8" strokeWidth="1" />
                <text x="23" y="184" fill="#FFFFFF" fontSize="7" fontWeight="bold">P-101A/B</text>

                {/* Flow Transmitter FT-10102 */}
                <circle cx="115" cy="155" r="9" fill="#0D281E" stroke="#10B981" strokeWidth="1.2" />
                <line x1="115" y1="130" x2="115" y2="146" stroke="#10B981" strokeWidth="1" strokeDasharray="2,2" />
                <text x="110" y="153" fill="#FFFFFF" fontSize="6" fontWeight="bold">FT</text>
                <text x="107" y="160" fill="#10B981" fontSize="5">10102</text>

                {/* Off-page connector on bottoms */}
                <path d="M 172 175 L 172 205 L 310 205" fill="none" stroke="#F59E0B" strokeWidth="1.8" />
                <polygon points="310,200 322,205 310,210 305,210 305,200" fill="#2E1B4E" stroke="#C084FC" strokeWidth="1" />
                <text x="210" y="200" fill="#F59E0B" fontSize="7">8"-B-1110-CS300-H</text>
                <text x="240" y="215" fill="#C084FC" fontSize="6">TO UNIT 200 (PID-102-01)</text>

                {/* Active Selection Ring */}
                {selectedEntity === 'PT-10101' && (
                  <circle cx="240" cy="10" r="16" fill="none" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3,2" className="animate-pulse" />
                )}
                {selectedEntity === 'FV-20412' && (
                  <circle cx="76" cy="122" r="16" fill="none" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3,2" className="animate-pulse" />
                )}
                {selectedEntity === 'C-101' && (
                  <rect x="145" y="20" width="55" height="160" rx="18" fill="none" stroke="#D97706" strokeWidth="1.5" strokeDasharray="4,2" className="animate-pulse" />
                )}
              </svg>
            </div>
          </div>

          {/* Quick Trace Entity Buttons */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono text-slate-500 uppercase block font-semibold">Select Drawing Entity to Inspect:</span>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setSelectedEntity('PT-10101')}
                className={`px-2 py-1.5 rounded-lg text-xs font-mono transition-all text-center border ${
                  selectedEntity === 'PT-10101' 
                    ? 'bg-[#0F1E36] text-white border-[#0F1E36] font-bold shadow-subtle' 
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                PT-10101 (Inst)
              </button>
              <button
                onClick={() => setSelectedEntity('FV-20412')}
                className={`px-2 py-1.5 rounded-lg text-xs font-mono transition-all text-center border ${
                  selectedEntity === 'FV-20412' 
                    ? 'bg-[#0F1E36] text-white border-[#0F1E36] font-bold shadow-subtle' 
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                FV-20412 (Valve)
              </button>
              <button
                onClick={() => setSelectedEntity('C-101')}
                className={`px-2 py-1.5 rounded-lg text-xs font-mono transition-all text-center border ${
                  selectedEntity === 'C-101' 
                    ? 'bg-[#0F1E36] text-white border-[#0F1E36] font-bold shadow-subtle' 
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                C-101 (Equip)
              </button>
            </div>
          </div>
        </div>

        {/* Column 2: Central AI Perception & Semantic Graph Engine */}
        <div className="lg:col-span-3 p-5 bg-white flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase font-bold text-slate-900 flex items-center">
              <Cpu className="w-3.5 h-3.5 mr-1.5 text-[#1E5894]" />
              2. Semantic Engine
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              Extracts text, graphics, and topology in a deterministic semantic pipeline:
            </p>

            <div className="space-y-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-[#EBF3FA] border border-[#1E5894]/20 text-slate-800">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span>VECTOR / OCR PARSER</span>
                  <span className="text-emerald-700 font-bold">PARSED</span>
                </div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Selected tag: <strong className="text-[#1E5894]">{selectedEntity}</strong>
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-[#EBF3FA] border border-[#1E5894]/20 text-slate-800">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span>ISA-5.1 TAXONOMY</span>
                  <span className="text-emerald-700 font-bold">CLASSIFIED</span>
                </div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  {selectedEntity === 'PT-10101' ? 'Pressure Transmitter (P=Var, T=Trans)' : selectedEntity === 'FV-20412' ? 'Flow Control Valve (F=Flow, V=Valve)' : 'Distillation Column (C=Column)'}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-[#EBF3FA] border border-[#1E5894]/20 text-slate-800">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span>TOPOLOGICAL LINK</span>
                  <span className="text-emerald-700 font-bold">LINKED</span>
                </div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Line: 8"-P-1102 &rarr; Column C-101 (N1)
                </p>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs font-mono">
            <span className="font-bold block text-[11px]">Validation Check:</span>
            <span className="text-[11px] text-amber-800">Class 150 rating verified against PMS.</span>
          </div>
        </div>

        {/* Column 3: Generated Structured Deliverables & Knowledge Graph */}
        <div className="lg:col-span-4 p-5 bg-white flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono uppercase font-bold text-slate-900 flex items-center">
                <FileSpreadsheet className="w-3.5 h-3.5 mr-1.5 text-[#1E5894]" />
                3. Connected EPC Output
              </span>
              <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                Excel Ready
              </span>
            </div>

            {/* Sub-Tabs for Deliverables vs Knowledge Graph */}
            <div className="flex border-b border-slate-200 mb-3 text-xs font-medium">
              <button
                onClick={() => setActiveOutputTab('instrument-index')}
                className={`pb-1.5 px-2.5 border-b-2 font-mono text-xs transition-colors ${
                  activeOutputTab === 'instrument-index'
                    ? 'border-[#1E5894] text-[#1E5894] font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                Instrument Index
              </button>
              <button
                onClick={() => setActiveOutputTab('line-list')}
                className={`pb-1.5 px-2.5 border-b-2 font-mono text-xs transition-colors ${
                  activeOutputTab === 'line-list'
                    ? 'border-[#1E5894] text-[#1E5894] font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                Line List
              </button>
              <button
                onClick={() => setActiveOutputTab('knowledge-graph')}
                className={`pb-1.5 px-2.5 border-b-2 font-mono text-xs transition-colors ${
                  activeOutputTab === 'knowledge-graph'
                    ? 'border-[#1E5894] text-[#1E5894] font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                Graph Model
              </button>
            </div>

            {/* Tab 1: Instrument Index Output */}
            {activeOutputTab === 'instrument-index' && (
              <div className="overflow-x-auto rounded-lg border border-slate-200 text-[11px] font-mono">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-800 border-b border-slate-200">
                    <tr>
                      <th className="px-2 py-1.5">TAG</th>
                      <th className="px-2 py-1.5">SERVICE</th>
                      <th className="px-2 py-1.5">SIGNAL</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className={selectedEntity === 'PT-10101' ? 'bg-amber-50 font-bold' : ''}>
                      <td className="px-2 py-1 text-[#1E5894]">PT-10101</td>
                      <td className="px-2 py-1 text-slate-700">Column Overhead Press.</td>
                      <td className="px-2 py-1 text-slate-500">4-20mA HART</td>
                    </tr>
                    <tr className={selectedEntity === 'FV-20412' ? 'bg-amber-50 font-bold' : ''}>
                      <td className="px-2 py-1 text-[#1E5894]">FV-20412</td>
                      <td className="px-2 py-1 text-slate-700">Feed Flow Control Valve</td>
                      <td className="px-2 py-1 text-slate-500">Analog Out (AO)</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-1 text-[#1E5894]">TT-10104</td>
                      <td className="px-2 py-1 text-slate-700">Reflux Temperature</td>
                      <td className="px-2 py-1 text-slate-500">RTD Pt100</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* Tab 2: Line List Output */}
            {activeOutputTab === 'line-list' && (
              <div className="overflow-x-auto rounded-lg border border-slate-200 text-[11px] font-mono">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-800 border-b border-slate-200">
                    <tr>
                      <th className="px-2 py-1.5">LINE NO</th>
                      <th className="px-2 py-1.5">SIZE</th>
                      <th className="px-2 py-1.5">SPEC</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="bg-amber-50 font-bold">
                      <td className="px-2 py-1 text-[#1E5894]">8"-P-1102-CS150-H</td>
                      <td className="px-2 py-1 text-slate-700">8" NB</td>
                      <td className="px-2 py-1 text-slate-500">A106-B Cl 150</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-1 text-[#1E5894]">12"-V-1105-CS150</td>
                      <td className="px-2 py-1 text-slate-700">12" NB</td>
                      <td className="px-2 py-1 text-slate-500">A106-B Cl 150</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-1 text-[#1E5894]">8"-B-1110-CS300-H</td>
                      <td className="px-2 py-1 text-slate-700">8" NB</td>
                      <td className="px-2 py-1 text-slate-500">A106-B Cl 300</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* Tab 3: Knowledge Graph Model */}
            {activeOutputTab === 'knowledge-graph' && (
              <div className="p-3 rounded-lg bg-[#0A1322] text-white text-[10px] font-mono space-y-1">
                <div className="text-cyan-400 font-bold">NODE: Column C-101 (Equipment)</div>
                <div className="pl-2 border-l border-slate-700 text-slate-300">
                  <div>&bull; HAS_NOZZLE: N1 (Suction)</div>
                  <div className="pl-2 text-amber-300">&rarr; CONNECTED_TO: Line 8"-P-1102</div>
                  <div className="pl-4 text-emerald-300">&bull; INLINE_VALVE: FV-20412</div>
                  <div className="pl-4 text-emerald-300">&bull; SENSING_ELEMENT: FT-10102</div>
                </div>
                <div className="text-purple-400 pt-1">
                  &bull; OFF_PAGE_CONNECTOR: PID-102-01 (Line 8"-B-1110)
                </div>
              </div>
            )}
          </div>

          <div className="pt-2 flex items-center justify-between text-xs text-slate-500 font-mono border-t border-slate-200">
            <span>Outputs: 8 Schedules</span>
            <span className="text-[#1E5894] font-semibold">Zero Discrepancy</span>
          </div>
        </div>

      </div>
    </div>
  );
}
