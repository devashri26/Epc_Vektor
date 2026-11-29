import React, { useState } from 'react';
import { 
  Scan, 
  Layers, 
  GitBranch, 
  CheckCircle2, 
  Cpu, 
  ArrowRight, 
  Maximize2,
  FileCheck,
  Zap,
  Info
} from 'lucide-react';
import IllustrativeBadge from './IllustrativeBadge';

export default function PIDDiagramVisualizer() {
  const [activeLayer, setActiveLayer] = useState('all');

  const layers = [
    { id: 'all', label: 'Composite P&ID View', color: 'text-white' },
    { id: 'equipment', label: 'Equipment & Vessels', color: 'text-cyan-400' },
    { id: 'piping', label: 'Process Piping & Streams', color: 'text-amber-400' },
    { id: 'instruments', label: 'ISA-5.1 Instruments & Loops', color: 'text-emerald-400' },
    { id: 'valves', label: 'Inline Valves & Actuators', color: 'text-orange-400' },
    { id: 'offpage', label: 'Off-Page Connectors', color: 'text-purple-400' },
  ];

  return (
    <div className="bg-navy-900 border border-charcoal-700 rounded-2xl overflow-hidden shadow-2xl">
      {/* Visualizer Top Bar */}
      <div className="bg-charcoal-800/90 px-6 py-4 border-b border-charcoal-700 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/40 flex items-center justify-center">
            <Scan className="w-4 h-4 text-orange-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-display">Technical Drawing Perception Simulation</h4>
            <p className="text-[11px] text-steel-400 font-mono">Sample Sheet: PID-101-01 (Atmospheric Crude Distillation Column)</p>
          </div>
        </div>

        <IllustrativeBadge text="Illustrative Demo Diagram • Synthesized CAD Representation" />
      </div>

      {/* Layer Selector */}
      <div className="bg-navy-950 px-6 py-3 border-b border-charcoal-800 flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-steel-400 mr-2 flex items-center">
          <Layers className="w-3.5 h-3.5 mr-1" />
          Visual Layer:
        </span>
        {layers.map((l) => (
          <button
            key={l.id}
            onClick={() => setActiveLayer(l.id)}
            className={`px-3 py-1 rounded-md text-xs font-mono transition-all border ${
              activeLayer === l.id
                ? 'bg-charcoal-700 text-white border-orange-500 font-semibold shadow-sm'
                : 'bg-charcoal-800/50 text-steel-400 border-charcoal-700 hover:text-white'
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      {/* SVG Engineering Blueprint Canvas */}
      <div className="relative bg-[#0A111A] p-4 sm:p-8 min-h-[420px] flex items-center justify-center overflow-x-auto">
        {/* Subtle CAD grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-25"></div>

        {/* Blueprint SVG Diagram */}
        <svg 
          viewBox="0 0 920 460" 
          className="w-full max-w-4xl h-auto relative z-10 font-mono select-none"
        >
          <defs>
            {/* Arrow marker for flow direction */}
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#E99A36" />
            </marker>
            <marker id="arrow-cyan" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#38BDF8" />
            </marker>
          </defs>

          {/* Drawing Border & Title Block */}
          <rect x="10" y="10" width="900" height="440" fill="none" stroke="#2D3E52" strokeWidth="1.5" strokeDasharray="6,4" />
          <rect x="660" y="380" width="240" height="60" fill="#142232" stroke="#2D3E52" strokeWidth="1" />
          <text x="675" y="402" fill="#E2E8F0" fontSize="11" fontWeight="bold">DWG: PID-101-01 (REV C)</text>
          <text x="675" y="420" fill="#728FA8" fontSize="9">CRUDE FRACTIONATION UNIT 100</text>
          <text x="675" y="432" fill="#E99A36" fontSize="8">EXTRACTED ENTITIES: 48 ITEMS</text>

          {/* ================= LAYER: EQUIPMENT ================= */}
          <g opacity={activeLayer === 'all' || activeLayer === 'equipment' ? '1' : '0.15'} className="transition-opacity duration-300">
            {/* Crude Tower C-101 */}
            <rect x="360" y="60" width="80" height="260" rx="30" fill="#131F2E" stroke="#38BDF8" strokeWidth="2.5" />
            <text x="375" y="195" fill="#FFFFFF" fontSize="14" fontWeight="bold">C-101</text>
            <text x="365" y="210" fill="#728FA8" fontSize="8">ATM. CRUDE</text>
            <text x="372" y="222" fill="#728FA8" fontSize="8">COLUMN</text>

            {/* Trays inside tower */}
            <line x1="365" y1="120" x2="435" y2="120" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3,3" />
            <line x1="365" y1="150" x2="435" y2="150" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3,3" />
            <line x1="365" y1="240" x2="435" y2="240" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3,3" />
            <line x1="365" y1="270" x2="435" y2="270" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3,3" />

            {/* Nozzles on C-101 */}
            <rect x="348" y="228" width="12" height="6" fill="#38BDF8" />
            <text x="330" y="234" fill="#38BDF8" fontSize="8">N1</text>
            <rect x="395" y="52" width="10" height="8" fill="#38BDF8" />
            <text x="410" y="56" fill="#38BDF8" fontSize="8">N2 (Top)</text>
            <rect x="395" y="320" width="10" height="8" fill="#38BDF8" />
            <text x="410" y="332" fill="#38BDF8" fontSize="8">N3 (Btm)</text>

            {/* Feed Pump P-101A */}
            <circle cx="150" cy="280" r="26" fill="#131F2E" stroke="#38BDF8" strokeWidth="2" />
            <path d="M 150 254 L 170 280 L 130 280 Z" fill="#1B2C40" stroke="#38BDF8" strokeWidth="1.5" />
            <text x="130" y="325" fill="#FFFFFF" fontSize="11" fontWeight="bold">P-101A/B</text>
            <text x="120" y="338" fill="#728FA8" fontSize="8">CRUDE CHARGE PUMP</text>

            {/* Overhead Condenser E-101 */}
            <circle cx="620" cy="110" r="30" fill="#131F2E" stroke="#38BDF8" strokeWidth="2" />
            <path d="M 595 110 L 645 110 M 620 85 L 620 135" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="2,2" />
            <text x="605" y="114" fill="#FFFFFF" fontSize="11" fontWeight="bold">E-101</text>
            <text x="590" y="155" fill="#728FA8" fontSize="8">OVHD CONDENSER</text>

            {/* Reflux Drum V-101 */}
            <rect x="730" y="180" width="100" height="50" rx="15" fill="#131F2E" stroke="#38BDF8" strokeWidth="2" />
            <text x="760" y="210" fill="#FFFFFF" fontSize="11" fontWeight="bold">V-101</text>
            <text x="742" y="245" fill="#728FA8" fontSize="8">REFLUX ACCUMULATOR</text>
          </g>

          {/* ================= LAYER: PIPING ================= */}
          <g opacity={activeLayer === 'all' || activeLayer === 'piping' ? '1' : '0.15'} className="transition-opacity duration-300">
            {/* Feed line from suction to pump */}
            <line x1="40" y1="280" x2="124" y2="280" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arrow)" />
            <text x="45" y="272" fill="#F59E0B" fontSize="8">10"-P-1101-CS150</text>

            {/* Pump discharge to Column feed */}
            <path d="M 150 254 L 150 230 L 348 230" fill="none" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arrow)" />
            <text x="180" y="222" fill="#F59E0B" fontSize="8">8"-P-1102-CS150-H</text>

            {/* Column overhead vapor line to Condenser */}
            <path d="M 400 52 L 400 35 L 620 35 L 620 80" fill="none" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arrow)" />
            <text x="440" y="30" fill="#F59E0B" fontSize="8">12"-V-1105-CS150 (VAPOR)</text>

            {/* Condenser outlet to Reflux drum */}
            <path d="M 620 140 L 620 205 L 730 205" fill="none" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#arrow)" />
            <text x="635" y="198" fill="#F59E0B" fontSize="8">8"-HC-1106-CS150</text>

            {/* Reflux Drum bottoms reflux line back to Column */}
            <path d="M 780 230 L 780 300 L 480 300 L 480 120 L 440 120" fill="none" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#arrow)" />
            <text x="540" y="294" fill="#F59E0B" fontSize="8">4"-R-1109-CS150 (REFLUX)</text>

            {/* Column bottoms to Off-page */}
            <path d="M 400 328 L 400 390 L 560 390" fill="none" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arrow)" />
            <text x="420" y="382" fill="#F59E0B" fontSize="8">8"-B-1110-CS300-H</text>
          </g>

          {/* ================= LAYER: VALVES ================= */}
          <g opacity={activeLayer === 'all' || activeLayer === 'valves' ? '1' : '0.15'} className="transition-opacity duration-300">
            {/* Suction Gate Valve */}
            <path d="M 70 274 L 84 286 L 84 274 L 70 286 Z" fill="#E99A36" stroke="#FFFFFF" strokeWidth="0.8" />
            <text x="68" y="268" fill="#CBD5E1" fontSize="7">HV-101</text>

            {/* Discharge Control Valve FV-1102 */}
            <path d="M 230 224 L 246 236 L 246 224 L 230 236 Z" fill="#E99A36" stroke="#FFFFFF" strokeWidth="0.8" />
            {/* Actuator diaphragm */}
            <circle cx="238" cy="214" r="6" fill="#1E293B" stroke="#E99A36" strokeWidth="1" />
            <line x1="238" y1="220" x2="238" y2="230" stroke="#E99A36" strokeWidth="1" />
            <text x="225" y="202" fill="#E99A36" fontSize="8" fontWeight="bold">FV-1102</text>

            {/* Reflux Control Valve FV-1109 */}
            <path d="M 600 294 L 616 306 L 616 294 L 600 306 Z" fill="#E99A36" stroke="#FFFFFF" strokeWidth="0.8" />
            <circle cx="608" cy="284" r="6" fill="#1E293B" stroke="#E99A36" strokeWidth="1" />
            <line x1="608" y1="290" x2="608" y2="300" stroke="#E99A36" strokeWidth="1" />
            <text x="595" y="275" fill="#E99A36" fontSize="8" fontWeight="bold">FV-1109</text>

            {/* Column Top Safety Relief Valve PSV-101 */}
            <path d="M 416 35 L 426 35 L 421 24 Z" fill="#EF4444" stroke="#FFFFFF" strokeWidth="0.8" />
            <circle cx="421" cy="18" r="4" fill="#EF4444" />
            <text x="432" y="22" fill="#EF4444" fontSize="8" fontWeight="bold">PSV-101</text>
          </g>

          {/* ================= LAYER: INSTRUMENTS & CONTROL LOOPS ================= */}
          <g opacity={activeLayer === 'all' || activeLayer === 'instruments' ? '1' : '0.15'} className="transition-opacity duration-300">
            {/* Flow Transmitter FT-1102 on feed */}
            <circle cx="200" cy="260" r="14" fill="#13271F" stroke="#10B981" strokeWidth="1.5" />
            <line x1="186" y1="260" x2="214" y2="260" stroke="#10B981" strokeWidth="1" />
            <text x="193" y="256" fill="#FFFFFF" fontSize="7" fontWeight="bold">FT</text>
            <text x="188" y="268" fill="#10B981" fontSize="6">1102</text>
            <line x1="200" y1="246" x2="200" y2="230" stroke="#10B981" strokeWidth="1" strokeDasharray="2,2" />

            {/* Signal from FT-1102 to FIC-1102 Controller */}
            <circle cx="238" cy="165" r="14" fill="#13271F" stroke="#10B981" strokeWidth="1.5" />
            <line x1="224" y1="165" x2="252" y2="165" stroke="#10B981" strokeWidth="1" />
            <text x="230" y="161" fill="#FFFFFF" fontSize="7" fontWeight="bold">FIC</text>
            <text x="226" y="173" fill="#10B981" fontSize="6">1102</text>
            <line x1="200" y1="260" x2="200" y2="165" stroke="#10B981" strokeWidth="1" strokeDasharray="3,2" />
            <line x1="200" y1="165" x2="224" y2="165" stroke="#10B981" strokeWidth="1" strokeDasharray="3,2" />
            {/* Output to valve */}
            <line x1="238" y1="179" x2="238" y2="208" stroke="#10B981" strokeWidth="1" strokeDasharray="3,2" />

            {/* Column Temperature Transmitter TT-101 */}
            <circle cx="470" cy="180" r="14" fill="#13271F" stroke="#10B981" strokeWidth="1.5" />
            <line x1="456" y1="180" x2="484" y2="180" stroke="#10B981" strokeWidth="1" />
            <text x="463" y="176" fill="#FFFFFF" fontSize="7" fontWeight="bold">TT</text>
            <text x="460" y="188" fill="#10B981" fontSize="6">101</text>
            <line x1="435" y1="180" x2="456" y2="180" stroke="#10B981" strokeWidth="1" />

            {/* Level Transmitter LT-102 on Reflux Drum */}
            <circle cx="855" cy="205" r="14" fill="#13271F" stroke="#10B981" strokeWidth="1.5" />
            <line x1="841" y1="205" x2="869" y2="205" stroke="#10B981" strokeWidth="1" />
            <text x="848" y="201" fill="#FFFFFF" fontSize="7" fontWeight="bold">LT</text>
            <text x="845" y="213" fill="#10B981" fontSize="6">102</text>
            <line x1="830" y1="205" x2="841" y2="205" stroke="#10B981" strokeWidth="1" />
          </g>

          {/* ================= LAYER: OFF-PAGE CONNECTORS ================= */}
          <g opacity={activeLayer === 'all' || activeLayer === 'offpage' ? '1' : '0.15'} className="transition-opacity duration-300">
            {/* Left entry off-page connector */}
            <polygon points="30,270 40,280 30,290 18,290 18,270" fill="#2E1B4E" stroke="#C084FC" strokeWidth="1.5" />
            <text x="20" y="308" fill="#C084FC" fontSize="7">FROM CRUDE TANK FARM</text>
            <text x="20" y="318" fill="#94A3B8" fontSize="6">DWG: PID-098-02</text>

            {/* Bottoms exit off-page connector */}
            <polygon points="560,380 575,390 560,400 545,400 545,380" fill="#2E1B4E" stroke="#C084FC" strokeWidth="1.5" />
            <text x="580" y="388" fill="#C084FC" fontSize="7">TO VACUUM RESIDUE UNIT</text>
            <text x="580" y="398" fill="#94A3B8" fontSize="6">DWG: PID-102-01 [LINE #8-B-1110]</text>
          </g>

          {/* Real-time AI Extraction Tag Bounding Boxes */}
          <g className="animate-pulse">
            <rect x="355" y="55" width="90" height="270" fill="none" stroke="#E99A36" strokeWidth="1" strokeDasharray="4,2" />
            <rect x="220" y="150" width="36" height="30" fill="none" stroke="#10B981" strokeWidth="0.8" strokeDasharray="3,1" />
            <rect x="225" y="200" width="30" height="40" fill="none" stroke="#E99A36" strokeWidth="0.8" strokeDasharray="3,1" />
          </g>
        </svg>
      </div>

      {/* Visualizer Bottom Explanation Bar */}
      <div className="bg-charcoal-800/80 px-6 py-4 border-t border-charcoal-700 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 text-steel-300">
          <Zap className="w-4 h-4 text-orange-400" />
          <span>
            <strong>Deterministic Spatial-Semantic Engine:</strong> Every graphical symbol, line path, and text block is indexed into an interconnected Knowledge Graph with exact pixel & vector coordinates.
          </span>
        </div>

        <div className="flex items-center space-x-4 shrink-0 font-mono text-[11px] text-steel-400">
          <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-cyan-400 mr-1.5"></span>Equipment</span>
          <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-amber-400 mr-1.5"></span>Piping</span>
          <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-400 mr-1.5"></span>Instruments</span>
          <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-purple-400 mr-1.5"></span>Off-Page</span>
        </div>
      </div>
    </div>
  );
}
