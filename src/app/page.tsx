'use client';

import { useState } from 'react';
import MapController from '@/components/congo/MapController';
import BypassInfoPanel from '@/components/congo/BypassInfoPanel';
import Legend from '@/components/congo/Legend';
import type { RailwayBypass } from '@/data/congo-river-data';
import { railwayBypasses, miningLocations, logisticsCorridors } from '@/data/congo-river-data';
import { Train, Waves, X, ChevronRight } from 'lucide-react';

export default function Home() {
  const [selectedBypass, setSelectedBypass] = useState<RailwayBypass | null>(null);
  const [showBypassList, setShowBypassList] = useState(false);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-900">
      {/* Map */}
      <MapController
        onBypassSelect={setSelectedBypass}
        selectedBypassId={selectedBypass?.id || null}
      />

      {/* Top Title Bar */}
      <div className="absolute top-0 left-0 right-0 z-[1002] pointer-events-none">
        <div className="bg-gradient-to-b from-black/60 via-black/30 to-transparent px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="pointer-events-auto">
              <h1 className="text-white text-lg sm:text-2xl font-extrabold tracking-tight flex items-center gap-2">
                <Waves className="w-5 h-5 sm:w-7 sm:h-7 text-blue-400" />
                <span>
                  Congo River <span className="hidden sm:inline">Navigation & Railway</span> Map
                </span>
              </h1>
              <p className="text-white/70 text-xs sm:text-sm mt-0.5 ml-7 sm:ml-9">
                Interactive topographic map — navigable sections, rapids, and railway bypasses
              </p>
            </div>

            {/* Bypass List Toggle */}
            <button
              onClick={() => setShowBypassList(!showBypassList)}
              className="pointer-events-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-3 py-2 rounded-lg flex items-center gap-2 transition-all text-sm font-semibold border border-white/10"
            >
              <Train className="w-4 h-4 text-orange-400" />
              <span className="hidden sm:inline">Railway Bypasses</span>
              <span className="sm:hidden">Bypasses</span>
              <span className="bg-orange-500 text-white text-xs px-1.5 py-0.5 rounded-full font-bold">
                {railwayBypasses.length}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bypass List Dropdown */}
      {showBypassList && (
        <div className="absolute top-16 sm:top-20 right-4 sm:right-6 z-[1003] pointer-events-auto">
          <div className="bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-slate-200/50 overflow-hidden w-[320px] max-h-[60vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-orange-600 to-red-600 text-white p-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm flex items-center gap-2">
                  <Train className="w-4 h-4" />
                  Railway Bypasses
                </h3>
                <button
                  onClick={() => setShowBypassList(false)}
                  className="w-6 h-6 rounded-md bg-white/20 hover:bg-white/30 flex items-center justify-center"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-white/80 text-xs mt-1">
                Click any bypass to view detailed information
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {railwayBypasses.map((bypass) => {
                const statusColors: Record<string, string> = {
                  operational: 'bg-emerald-100 text-emerald-700',
                  'partially-operational': 'bg-amber-100 text-amber-700',
                  disused: 'bg-red-100 text-red-700',
                };

                return (
                  <button
                    key={bypass.id}
                    onClick={() => {
                      setSelectedBypass(bypass);
                      setShowBypassList(false);
                    }}
                    className={`w-full text-left p-3.5 hover:bg-slate-50 transition-colors ${
                      selectedBypass?.id === bypass.id ? 'bg-orange-50 border-l-3 border-orange-500' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-bold text-slate-800 truncate">
                            {bypass.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`${statusColors[bypass.status]} px-1.5 py-0.5 rounded text-[10px] font-bold`}>
                            {bypass.status.replace('-', ' ').toUpperCase()}
                          </span>
                          <span className="text-xs text-slate-500">{bypass.lengthKm} km</span>
                          <span className="text-xs text-slate-500">Est. {bypass.yearBuilt}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bypass Info Panel */}
      <BypassInfoPanel
        bypass={selectedBypass}
        onClose={() => setSelectedBypass(null)}
      />

      {/* Legend */}
      <Legend />

      {/* Stats Bar */}
      <div className="absolute bottom-6 right-4 z-[1001] pointer-events-auto hidden sm:block">
        <div className="bg-white/95 backdrop-blur-xl rounded-xl shadow-lg border border-slate-200/50 px-4 py-3">
          <div className="flex items-center gap-5 text-xs">
            <div className="text-center">
              <div className="text-lg font-extrabold text-blue-600">4,700</div>
              <div className="text-slate-500 font-medium">km total</div>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div className="text-center">
              <div className="text-lg font-extrabold text-emerald-600">2,935</div>
              <div className="text-slate-500 font-medium">km navigable</div>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div className="text-center">
              <div className="text-lg font-extrabold text-amber-600">{miningLocations.length}</div>
              <div className="text-slate-500 font-medium">mining sites</div>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div className="text-center">
              <div className="text-lg font-extrabold text-orange-600">{railwayBypasses.length}</div>
              <div className="text-slate-500 font-medium">railway bypasses</div>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div className="text-center">
              <div className="text-lg font-extrabold text-violet-600">{logisticsCorridors.length}</div>
              <div className="text-slate-500 font-medium">logistics corridors</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
