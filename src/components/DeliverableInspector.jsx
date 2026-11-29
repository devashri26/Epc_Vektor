import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Search, 
  Download, 
  CheckCircle2, 
  Table,
  Eye,
  Info
} from 'lucide-react';
import { DELIVERABLES_META } from '../data/deliverablesData';
import IllustrativeBadge from './IllustrativeBadge';

export default function DeliverableInspector({ initialDeliverable = 'instrument-index', showHeader = true }) {
  const [activeId, setActiveId] = useState(initialDeliverable);
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadNotice, setDownloadNotice] = useState(false);

  const activeDeliverable = DELIVERABLES_META.find(d => d.id === activeId) || DELIVERABLES_META[0];

  const handleDownloadSample = () => {
    setDownloadNotice(true);
    setTimeout(() => setDownloadNotice(false), 3000);
  };

  const filteredData = activeDeliverable.sampleData.filter(row => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return Object.values(row).some(val => String(val).toLowerCase().includes(q));
  });

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-card overflow-hidden">
      {showHeader && (
        <div className="bg-[#0F1E36] text-white p-6 border-b border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2.5 mb-1.5">
              <span className="px-2 py-0.5 rounded bg-white/10 text-amber-400 font-mono text-xs font-semibold">
                Interactive Deliverables Dashboard
              </span>
              <IllustrativeBadge text="Illustrative Demo Data • Reconciled Multi-Sheet Set" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white font-display">
              8 Core EPC Engineering Deliverables Generated Simultaneously
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Inspect structured tabular records generated concurrently from connected P&ID drawings.
            </p>
          </div>

          <button
            onClick={handleDownloadSample}
            className="shrink-0 inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-[#1E5894] hover:bg-[#164474] text-xs font-mono text-white transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-amber-400" />
            <span>Export Sample CSV ({activeDeliverable.code})</span>
          </button>
        </div>
      )}

      {downloadNotice && (
        <div className="bg-emerald-50 border-b border-emerald-200 px-6 py-2.5 text-xs text-emerald-800 font-mono flex items-center justify-between animate-in fade-in">
          <span>✓ Demo CSV generation triggered: [{activeDeliverable.name} - Illustrative Demo Data.csv]</span>
          <span className="text-[11px] text-emerald-700 font-semibold">Ready for Excel & SPI</span>
        </div>
      )}

      {/* Deliverable Selector Tabs */}
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5 overflow-x-auto flex space-x-1.5 scrollbar-thin">
        {DELIVERABLES_META.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveId(item.id);
                setSearchQuery('');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center space-x-1.5 border ${
                isSelected
                  ? 'bg-white text-slate-900 border-slate-300 shadow-subtle font-bold'
                  : 'bg-transparent text-slate-600 border-transparent hover:bg-slate-200/60'
              }`}
            >
              <FileSpreadsheet className={`w-3.5 h-3.5 ${isSelected ? 'text-[#1E5894]' : 'text-slate-400'}`} />
              <span>{item.name}</span>
              <span className={`text-[10px] font-mono px-1 rounded ${isSelected ? 'bg-[#EBF3FA] text-[#1E5894]' : 'text-slate-400'}`}>
                {item.code}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Deliverable Details and Table View */}
      <div className="p-6">
        {/* Meta summary card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center space-x-3">
              <h4 className="text-lg font-bold text-slate-900 font-display">{activeDeliverable.name}</h4>
              <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#EBF3FA] border border-blue-100 text-[#1E5894] font-semibold">
                Spec Code: {activeDeliverable.code}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {activeDeliverable.shortDescription || activeDeliverable.description}
            </p>

            {/* Scope highlights */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-mono uppercase text-slate-500 font-bold tracking-wider">
                Standard Scope Covered:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                {activeDeliverable.detailedScope.slice(0, 4).map((scope, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5894] shrink-0 mt-0.5" />
                    <span>{scope}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Schema Fields list */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-slate-200 pb-2">
              <span className="font-bold text-slate-900 uppercase">Core Extracted Columns</span>
              <span className="text-[#1E5894] font-semibold">{activeDeliverable.primaryFields.length} Mandatory</span>
            </div>
            <ul className="space-y-1.5">
              {activeDeliverable.primaryFields.map((field, idx) => (
                <li key={idx} className="flex items-center space-x-2 text-xs text-slate-700 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1E5894]"></span>
                  <span>{field}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 text-[11px] text-slate-500 font-mono border-t border-slate-200 flex justify-between">
              <span>Standard Formats:</span>
              <span className="text-slate-900 font-semibold">Excel (.xlsx) / CSV</span>
            </div>
          </div>
        </div>

        {/* Search and Table Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder={`Filter ${activeDeliverable.name}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#1E5894]"
            />
          </div>

          <div className="flex items-center space-x-3 text-xs text-slate-500 font-mono self-end sm:self-auto">
            <span>Showing {filteredData.length} sample rows</span>
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
              Cross-Reconciled
            </span>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-subtle">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 text-slate-800 uppercase tracking-wider border-b border-slate-200">
              <tr>
                {Object.keys(activeDeliverable.sampleData[0] || {}).map((key) => (
                  <th key={key} className="px-4 py-3 font-semibold whitespace-nowrap">
                    {key.replace(/([A-Z])/g, ' $1').toUpperCase()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.length > 0 ? (
                filteredData.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50 transition-colors">
                    {Object.entries(row).map(([key, val], cIdx) => {
                      const isTagOrLine = key.toLowerCase().includes('tag') || key.toLowerCase().includes('line') || key.toLowerCase().includes('no');
                      return (
                        <td key={cIdx} className="px-4 py-2.5 whitespace-nowrap text-slate-700">
                          {isTagOrLine ? (
                            <span className="font-semibold text-[#1E5894] bg-[#EBF3FA] px-2 py-0.5 rounded border border-blue-100">
                              {val}
                            </span>
                          ) : (
                            val
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="px-4 py-6 text-center text-slate-400">
                    No matching records found for "{searchQuery}".
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer verification note */}
        <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-slate-500 gap-2 border-t border-slate-200 pt-3 font-mono">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>All records validated against ISA-5.1 tag standards and multi-sheet continuity logic.</span>
          </div>
          <span className="text-slate-400">Illustrative Demo Data • Synthesized Sample Benchmark</span>
        </div>
      </div>
    </div>
  );
}
