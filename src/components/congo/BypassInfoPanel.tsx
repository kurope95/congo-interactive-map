'use client';

import { X, Train, AlertTriangle, Building2, MapPin, Route, Calendar, Gauge, Activity } from 'lucide-react';
import type { RailwayBypass } from '@/data/congo-river-data';

interface BypassInfoPanelProps {
  bypass: RailwayBypass | null;
  onClose: () => void;
}

export default function BypassInfoPanel({ bypass, onClose }: BypassInfoPanelProps) {
  if (!bypass) return null;

  const statusColors: Record<string, { bg: string; text: string; label: string }> = {
    operational: { bg: 'bg-emerald-100', text: 'text-emerald-800', label: 'Operational' },
    'partially-operational': { bg: 'bg-amber-100', text: 'text-amber-800', label: 'Partially Operational' },
    disused: { bg: 'bg-red-100', text: 'text-red-800', label: 'Disused' },
  };

  const status = statusColors[bypass.status] || statusColors['partially-operational'];

  return (
    <div className="absolute top-0 right-0 h-full w-full sm:w-[420px] z-[1005] pointer-events-auto">
      <div className="h-full bg-white/95 backdrop-blur-xl shadow-2xl border-l border-slate-200/50 overflow-y-auto">
        {/* Header with gradient */}
        <div className="sticky top-0 z-10 bg-gradient-to-br from-red-600 via-orange-600 to-amber-500 text-white">
          <div className="p-5 pb-6">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <Train className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold leading-tight">{bypass.name}</h2>
                  <p className="text-white/80 text-xs font-medium">Railway Bypass</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-lg bg-white/30 hover:bg-white/50 flex items-center justify-center transition-colors border border-white/40"
                aria-label="Close panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className={`${status.bg} ${status.text} px-2.5 py-1 rounded-md text-xs font-bold`}>
                {status.label}
              </span>
              <span className="bg-white/20 px-2.5 py-1 rounded-md text-xs font-semibold">
                {bypass.lengthKm} km
              </span>
              <span className="bg-white/20 px-2.5 py-1 rounded-md text-xs font-semibold">
                Est. {bypass.yearBuilt}
              </span>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {/* Why Non-Navigable */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <h3 className="text-sm font-bold text-red-800">Why This Section is Non-Navigable</h3>
            </div>
            <p className="text-sm text-red-900/80 leading-relaxed">
              {bypass.reasonNonNavigable}
            </p>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
              <Route className="w-4 h-4 text-orange-600" />
              Railway Description
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">{bypass.description}</p>
          </div>

          {/* Technical Details */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Gauge className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs font-semibold text-slate-500 uppercase">Gauge</span>
              </div>
              <p className="text-sm font-bold text-slate-800">{bypass.gauge}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Activity className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs font-semibold text-slate-500 uppercase">Status</span>
              </div>
              <p className="text-sm font-bold text-slate-800">{status.label}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Route className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs font-semibold text-slate-500 uppercase">Length</span>
              </div>
              <p className="text-sm font-bold text-slate-800">{bypass.lengthKm} km</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs font-semibold text-slate-500 uppercase">Built</span>
              </div>
              <p className="text-sm font-bold text-slate-800">{bypass.yearBuilt}</p>
            </div>
          </div>

          {/* Cities Served */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-600" />
              Cities Served
            </h3>
            <div className="flex flex-wrap gap-2">
              {bypass.citiesServed.map((city) => (
                <span
                  key={city}
                  className="bg-blue-50 text-blue-800 px-3 py-1.5 rounded-lg text-xs font-bold border border-blue-200"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>

          {/* Key Infrastructure */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-600" />
              Key Infrastructure
            </h3>
            <ul className="space-y-2">
              {bypass.keyInfrastructure.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-slate-600 bg-slate-50 rounded-lg p-2.5"
                >
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
