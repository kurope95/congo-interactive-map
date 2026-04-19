'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';

export default function Legend() {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="absolute bottom-6 left-4 z-[1001] pointer-events-auto">
      <div className="bg-white/95 backdrop-blur-xl rounded-xl shadow-lg border border-slate-200/50 overflow-hidden max-w-[260px]">
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between p-3 hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-slate-600" />
            <span className="text-sm font-bold text-slate-800">Map Legend</span>
          </div>
          {expanded ? (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {expanded && (
          <div className="px-3 pb-3 space-y-2.5">
            {/* Navigable River */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-1.5 bg-blue-600 rounded-full shrink-0" />
              <span className="text-xs font-medium text-slate-700">Navigable River Section</span>
            </div>

            {/* Non-Navigable River */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-1.5 border-t-2 border-dashed border-red-600 shrink-0" />
              <span className="text-xs font-medium text-slate-700">Non-Navigable (Rapids/Falls)</span>
            </div>

            {/* Railway Bypass */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-1.5 border-t-2 border-dashed border-orange-600 shrink-0" />
              <span className="text-xs font-medium text-slate-700">Railway Bypass</span>
            </div>

            {/* Bypass Button */}
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-[9px] shrink-0 shadow-sm">
                🚂
              </div>
              <span className="text-xs font-medium text-slate-700">Click for Bypass Details</span>
            </div>

            <div className="border-t border-slate-200 my-2" />

            {/* Capital City */}
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-amber-100 border-2 border-amber-400 flex items-center justify-center text-amber-600 text-[8px] shrink-0">
                ★
              </div>
              <span className="text-xs font-medium text-slate-700">Capital City</span>
            </div>

            {/* Port City */}
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-blue-100 border-2 border-blue-400 flex items-center justify-center text-blue-600 text-[8px] shrink-0">
                ⚓
              </div>
              <span className="text-xs font-medium text-slate-700">Port City</span>
            </div>

            {/* Other City */}
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-violet-100 border-2 border-violet-400 flex items-center justify-center text-violet-600 text-[8px] shrink-0">
                ●
              </div>
              <span className="text-xs font-medium text-slate-700">Other City</span>
            </div>

            <div className="border-t border-slate-200 my-2" />

            <p className="text-[10px] text-slate-500 leading-relaxed">
              Click on river sections, cities, or the 🚂 bypass buttons for detailed information about navigation conditions, infrastructure, and history.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
