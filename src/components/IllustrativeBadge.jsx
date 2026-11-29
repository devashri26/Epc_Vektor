import React from 'react';
import { Info } from 'lucide-react';

export default function IllustrativeBadge({ text = "Illustrative Demo Data • Synthetic Engineering Benchmark" }) {
  return (
    <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-[#F4F6F8] border border-slate-300 text-[11px] font-mono text-slate-700 shadow-xs">
      <Info className="w-3.5 h-3.5 text-[#D98A32] shrink-0" />
      <span>{text}</span>
    </div>
  );
}
