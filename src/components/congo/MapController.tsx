'use client';

import dynamic from 'next/dynamic';
import type { RailwayBypass } from '@/data/congo-river-data';

const CongoMap = dynamic(() => import('./CongoMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-slate-900 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white text-lg font-semibold">Initializing Map...</p>
        <p className="text-slate-400 text-sm mt-1">Loading Leaflet engine</p>
      </div>
    </div>
  ),
});

interface MapControllerProps {
  onBypassSelect: (bypass: RailwayBypass | null) => void;
  selectedBypassId: string | null;
}

export default function MapController({ onBypassSelect, selectedBypassId }: MapControllerProps) {
  return <CongoMap onBypassSelect={onBypassSelect} selectedBypassId={selectedBypassId} />;
}
