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

            {/* Tributary */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-1 border-t-2 border-dashed border-blue-400 shrink-0" />
              <span className="text-xs font-medium text-slate-700">Major Tributary</span>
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
              Click on river sections, cities, mines, or the 🚂 bypass buttons for detailed information about navigation conditions, infrastructure, and history.
            </p>

            <div className="border-t border-slate-200 my-2" />

            <p className="text-[10px] text-slate-600 font-bold uppercase tracking-wider mb-1.5">Mining & Resources</p>

            {/* Copper-Cobalt Mine */}
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-yellow-300 flex items-center justify-center text-white text-[8px] shrink-0 shadow-sm" style={{ transform: 'rotate(45deg)', borderRadius: '2px' }}>
                <span style={{ transform: 'rotate(-45deg)' }}>⛏</span>
              </div>
              <span className="text-xs font-medium text-slate-700">Copper-Cobalt Mine</span>
            </div>

            {/* Gold Mine */}
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-gradient-to-br from-yellow-300 to-yellow-500 border-2 border-yellow-200 flex items-center justify-center text-white text-[8px] shrink-0 shadow-sm" style={{ transform: 'rotate(45deg)', borderRadius: '2px' }}>
                <span style={{ transform: 'rotate(-45deg)' }}>🥇</span>
              </div>
              <span className="text-xs font-medium text-slate-700">Gold Mine</span>
            </div>

            {/* Diamond Mine */}
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-gradient-to-br from-violet-400 to-violet-600 border-2 border-violet-300 flex items-center justify-center text-white text-[8px] shrink-0 shadow-sm" style={{ transform: 'rotate(45deg)', borderRadius: '2px' }}>
                <span style={{ transform: 'rotate(-45deg)' }}>💎</span>
              </div>
              <span className="text-xs font-medium text-slate-700">Diamond Mine</span>
            </div>

            {/* Coltan/Tin Mine */}
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-gradient-to-br from-emerald-300 to-emerald-500 border-2 border-emerald-200 flex items-center justify-center text-white text-[8px] shrink-0 shadow-sm" style={{ transform: 'rotate(45deg)', borderRadius: '2px' }}>
                <span style={{ transform: 'rotate(-45deg)' }}>⚡</span>
              </div>
              <span className="text-xs font-medium text-slate-700">Coltan / Tin Mine</span>
            </div>

            <div className="border-t border-slate-200 my-2" />

            <p className="text-[10px] text-slate-600 font-bold uppercase tracking-wider mb-1.5">Logistics Corridors</p>

            {/* Railway Corridor */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-1 border-t-2 border-dashed border-orange-400 shrink-0" />
              <span className="text-xs font-medium text-slate-700">Railway Corridor</span>
            </div>

            {/* Road Corridor */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-1 border-t-2 border-dashed border-red-400 shrink-0" />
              <span className="text-xs font-medium text-slate-700">Road Corridor</span>
            </div>

            {/* River-Rail Corridor */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-1 border-t-2 border-dashed border-blue-400 shrink-0" />
              <span className="text-xs font-medium text-slate-700">River-Rail Corridor</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
