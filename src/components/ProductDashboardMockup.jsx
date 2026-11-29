import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  Sliders, 
  ZoomIn, 
  ZoomOut, 
  Maximize2,
  Table,
  Cpu,
  ArrowRight,
  GitFork
} from 'lucide-react';
import IllustrativeBadge from './IllustrativeBadge';

export default function ProductDashboardMockup() {
  const [selectedTagCategory, setSelectedTagCategory] = useState('all');

  const sampleTags = [
    { tag: 'PT-10101', type: 'Pressure Transmitter', line: '12"-V-1105-CS150', status: 'Verified' },
    { tag: 'FT-10102', type: 'Flow Transmitter', line: '8"-P-1102-CS150', status: 'Verified' },
    { tag: 'TT-10104', type: 'Temperature Transmitter', line: 'Vessel V-101 Shell', status: 'Verified' },
    { tag: 'LT-10108', type: 'Guided Wave Radar', line: 'Bridle B-101', status: 'Verified' },
    { tag: 'FV-20412', type: 'Globe Control Valve', line: '8"-P-1102-CS150', status: 'Verified' },
    { tag: 'PSV-1002A', type: 'Safety Relief Valve', line: 'Nozzle N1 Top Head', status: 'Verified' },
  ];

  const sampleEquipment = [
    { tag: 'C-101', name: 'Crude Fractionator Column', nozzles: 18, spec: '3.5 bar(g) @ 360°C' },
    { tag: 'P-101A/B', name: 'Crude Charge Booster Pump', nozzles: 2, spec: '450 m³/h @ 14.2 bar' },
    { tag: 'E-101', name: 'Overhead Condenser Shell & Tube', nozzles: 4, spec: 'TEMA Type AES (14 MW)' },
    { tag: 'V-101', name: 'Reflux Overhead Accumulator', nozzles: 6, spec: 'Vol: 24 m³ @ 45°C' },
  ];

  const sampleConnections = [
    { from: 'P-101 Discharge', to: 'C-101 Nozzle N1', line: '8"-P-1102-CS150-H', opc: 'Sheet Internal' },
    { from: 'C-101 Overhead N2', to: 'E-101 Shell In', line: '12"-V-1105-CS150', opc: 'Sheet Internal' },
    { from: 'C-101 Bottom N3', to: 'Unit 200 Reboiler', line: '8"-B-1110-CS300-H', opc: 'OPC -> PID-102-01' },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-card overflow-hidden">
      
      {/* Top Application Bar */}
      <div className="bg-[#0F1E36] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-[#1E5894] flex items-center justify-center font-bold text-white text-xs">
            VE
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-bold font-display text-white">VektorEPC Workspace</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold">
                AI Inference Complete
              </span>
            </div>
            <span className="text-xs text-slate-400 font-mono">Document: PID-101-01_Rev_C_Crude_Distillation.pdf</span>
          </div>
        </div>

        {/* Action Controls & Export */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => alert('Demo notice: Excel (.xlsx) deliverable export package with all 8 sheets compiled.')}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#1E5894] hover:bg-[#164474] text-white text-xs font-mono transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-amber-400" />
            <span>Export to Excel (.xlsx)</span>
          </button>
          <button
            onClick={() => alert('Demo notice: Structured CSV export bundle ready.')}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        
        {/* Left Side: Document Preview & Interactive Drawing Canvas */}
        <div className="lg:col-span-8 p-5 bg-slate-50 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-slate-900 uppercase">Drawing Viewport</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-slate-600 border border-slate-200">
                Vector PDF Coordinate Grid
              </span>
            </div>

            <div className="flex items-center space-x-2 text-xs font-mono text-slate-600">
              <span className="flex items-center text-emerald-600 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                48 Entities Detected
              </span>
              <span>|</span>
              <span className="flex items-center text-amber-600 font-semibold">
                <AlertCircle className="w-3.5 h-3.5 mr-1" />
                0 Discrepancies
              </span>
            </div>
          </div>

          {/* Blueprint Canvas with Extracted Tag Overlays */}
          <div className="relative bg-[#0A1322] rounded-xl p-6 border border-slate-800 min-h-[320px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-grid-blueprint-dark opacity-35"></div>

            {/* Graphical representation */}
            <svg viewBox="0 0 600 280" className="w-full h-auto relative z-10 font-mono select-none">
              <rect x="5" y="5" width="590" height="270" fill="none" stroke="#1E293B" strokeWidth="1" strokeDasharray="4,4" />

              {/* Column C-101 */}
              <rect x="250" y="30" width="70" height="210" rx="20" fill="#132235" stroke="#38BDF8" strokeWidth="2" />
              <text x="268" y="130" fill="#FFFFFF" fontSize="12" fontWeight="bold">C-101</text>
              <text x="255" y="145" fill="#94A3B8" fontSize="8">ATM. CRUDE</text>
              <text x="263" y="156" fill="#94A3B8" fontSize="8">COLUMN</text>

              {/* Detection Box on Column */}
              <rect x="245" y="25" width="80" height="220" fill="none" stroke="#10B981" strokeWidth="1" strokeDasharray="3,2" />
              <text x="248" y="20" fill="#10B981" fontSize="7">[EQUIP: C-101 • Conf: 99.8%]</text>

              {/* Overhead Vapor Line */}
              <path d="M 285 30 L 285 15 L 480 15 L 480 70" fill="none" stroke="#F59E0B" strokeWidth="2" />
              <text x="320" y="12" fill="#F59E0B" fontSize="8">12"-V-1105-CS150</text>

              {/* Tag Detection on PT-10101 */}
              <circle cx="380" cy="15" r="12" fill="#0D281E" stroke="#10B981" strokeWidth="1.5" />
              <text x="373" y="13" fill="#FFFFFF" fontSize="7" fontWeight="bold">PT</text>
              <text x="369" y="21" fill="#10B981" fontSize="6">10101</text>
              <rect x="364" y="0" width="32" height="28" fill="none" stroke="#D97706" strokeWidth="1" />
              <text x="364" y="-3" fill="#D97706" fontSize="6">[TAG: PT-10101]</text>

              {/* Pump P-101 */}
              <circle cx="90" cy="180" r="22" fill="#132235" stroke="#38BDF8" strokeWidth="2" />
              <path d="M 90 158 L 105 180 L 75 180 Z" fill="#1E3A5F" stroke="#38BDF8" strokeWidth="1.5" />
              <text x="73" y="216" fill="#FFFFFF" fontSize="9" fontWeight="bold">P-101A/B</text>

              {/* Line 8"-P-1102 */}
              <path d="M 90 158 L 90 120 L 250 120" fill="none" stroke="#F59E0B" strokeWidth="2" />
              <text x="110" y="112" fill="#F59E0B" fontSize="8">8"-P-1102-CS150-H</text>

              {/* Control Valve FV-20412 */}
              <path d="M 170 114 L 186 126 L 186 114 L 170 126 Z" fill="#D97706" stroke="#FFFFFF" strokeWidth="0.8" />
              <circle cx="178" cy="106" r="5" fill="#1E293B" stroke="#D97706" strokeWidth="1" />
              <line x1="178" y1="111" x2="178" y2="119" stroke="#D97706" strokeWidth="1" />
              <text x="160" y="98" fill="#F59E0B" fontSize="8" fontWeight="bold">FV-20412</text>

              {/* Bottoms Off-Page Connector */}
              <path d="M 285 240 L 285 265 L 470 265" fill="none" stroke="#F59E0B" strokeWidth="2" />
              <polygon points="470,260 484,265 470,270 465,270 465,260" fill="#2E1B4E" stroke="#C084FC" strokeWidth="1" />
              <text x="320" y="260" fill="#F59E0B" fontSize="8">8"-B-1110-CS300-H</text>
              <text x="360" y="275" fill="#C084FC" fontSize="7">TO UNIT 200 (PID-102-01)</text>
            </svg>

            {/* Bottom Floating Canvas Bar */}
            <div className="absolute bottom-3 left-4 right-4 bg-slate-900/90 backdrop-blur-sm border border-slate-700 px-3 py-1.5 rounded-lg flex items-center justify-between text-[11px] font-mono text-slate-300">
              <span>Coordinates: X=428.4 Y=190.2 mm</span>
              <span>Layer: Process Piping & ISA Instrumentation</span>
              <span className="text-emerald-400 font-semibold">Validation: Clean</span>
            </div>
          </div>

          <div className="text-xs text-slate-500 font-mono flex items-center justify-between">
            <span>Illustrative Demo Mockup • Synthetic Refinery Unit</span>
            <span>Scale: 1:1 Metric</span>
          </div>
        </div>

        {/* Right Side: Tabular Extraction Inspector */}
        <div className="lg:col-span-4 p-5 bg-white space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="border-b border-slate-200 pb-2">
              <span className="text-xs font-mono font-bold text-slate-900 uppercase block">
                Extracted Entities & Process Links
              </span>
              <span className="text-[11px] text-slate-500">Live inspection of parsed drawing objects:</span>
            </div>

            {/* Category Filter Pills */}
            <div className="flex space-x-1 text-[11px] font-mono">
              <button
                onClick={() => setSelectedTagCategory('instruments')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  selectedTagCategory === 'instruments' || selectedTagCategory === 'all'
                    ? 'bg-[#0F1E36] text-white font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Instruments (6)
              </button>
              <button
                onClick={() => setSelectedTagCategory('equipment')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  selectedTagCategory === 'equipment'
                    ? 'bg-[#0F1E36] text-white font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Equipment (4)
              </button>
              <button
                onClick={() => setSelectedTagCategory('connections')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  selectedTagCategory === 'connections'
                    ? 'bg-[#0F1E36] text-white font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Connections (3)
              </button>
            </div>

            {/* List based on category */}
            <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1 text-xs font-mono">
              {(selectedTagCategory === 'all' || selectedTagCategory === 'instruments') && (
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Instrument Tags</span>
                  {sampleTags.map((t, idx) => (
                    <div key={idx} className="p-2 rounded bg-slate-50 border border-slate-200 flex items-center justify-between hover:border-[#1E5894] transition-colors">
                      <div>
                        <span className="font-bold text-[#1E5894]">{t.tag}</span>
                        <p className="text-[11px] text-slate-600">{t.type}</p>
                      </div>
                      <span className="text-[10px] text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 font-semibold">
                        {t.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {selectedTagCategory === 'equipment' && (
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Equipment Items</span>
                  {sampleEquipment.map((eq, idx) => (
                    <div key={idx} className="p-2 rounded bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-slate-900">{eq.tag}</span>
                        <p className="text-[11px] text-slate-600">{eq.name}</p>
                      </div>
                      <span className="text-[10px] text-slate-500">{eq.nozzles} Nozzles</span>
                    </div>
                  ))}
                </div>
              )}

              {selectedTagCategory === 'connections' && (
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Topological Connections</span>
                  {sampleConnections.map((cn, idx) => (
                    <div key={idx} className="p-2 rounded bg-slate-50 border border-slate-200 text-[11px]">
                      <div className="font-bold text-[#1E5894]">{cn.line}</div>
                      <p className="text-slate-600">{cn.from} &rarr; {cn.to}</p>
                      <span className="text-[10px] text-purple-700 font-semibold">{cn.opc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#EBF3FA] border border-blue-100 text-xs text-[#0F1E36] space-y-1">
            <span className="font-bold block text-[11px] uppercase font-mono">Synchronized Across Deliverables</span>
            <p className="text-[11px] text-slate-600">
              When an engineer approves this extraction, data populates into Instrument Indexes, Line Lists, Equipment Lists, and Piping MTOs simultaneously.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
