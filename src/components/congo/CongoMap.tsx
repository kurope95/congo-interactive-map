'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  riverSections,
  railwayBypasses,
  keyCities,
  mapConfig,
} from '@/data/congo-river-data';
import type { RailwayBypass } from '@/data/congo-river-data';

interface CongoMapProps {
  onBypassSelect: (bypass: RailwayBypass | null) => void;
  selectedBypassId: string | null;
}

export default function CongoMap({ onBypassSelect, selectedBypassId }: CongoMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const bypassLayersRef = useRef<Map<string, L.LayerGroup>>(new Map());
  const [mapReady, setMapReady] = useState(false);

  // Fix Leaflet default icon paths
  useEffect(() => {
    delete (L.Icon.Default.prototype as Record<string, unknown>)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });
  }, []);

  const createCityIcon = useCallback((city: typeof keyCities[0]) => {
    const size = city.isCapital ? 36 : city.hasPort ? 28 : 22;
    const borderColor = city.isCapital ? '#fbbf24' : city.hasPort ? '#60a5fa' : '#a78bfa';
    const bgColor = city.isCapital ? '#fef3c7' : city.hasPort ? '#dbeafe' : '#ede9fe';
    const iconChar = city.isCapital ? '★' : city.hasPort ? '⚓' : '●';

    return L.divIcon({
      className: 'custom-city-marker',
      html: `
        <div style="
          width: ${size}px;
          height: ${size}px;
          background: ${bgColor};
          border: 2.5px solid ${borderColor};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: ${size * 0.45}px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3), 0 0 0 3px rgba(255,255,255,0.4);
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          position: relative;
        " onmouseover="this.style.transform='scale(1.3)'; this.style.boxShadow='0 4px 16px rgba(0,0,0,0.4), 0 0 0 5px rgba(255,255,255,0.5)';"
           onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 2px 8px rgba(0,0,0,0.3), 0 0 0 3px rgba(255,255,255,0.4)';">
          ${iconChar}
        </div>
        <div style="
          position: absolute;
          top: ${size + 2}px;
          left: 50%;
          transform: translateX(-50%);
          white-space: nowrap;
          font-size: 11px;
          font-weight: 700;
          color: #1e293b;
          text-shadow: 0 0 3px white, 0 0 6px white, 0 0 9px white, 1px 1px 2px rgba(0,0,0,0.3);
          pointer-events: none;
          letter-spacing: 0.02em;
        ">${city.name}</div>
      `,
      iconSize: [size, size + 16],
      iconAnchor: [size / 2, size / 2],
    });
  }, []);

  const createBypassButton = useCallback((bypass: RailwayBypass) => {
    return L.divIcon({
      className: 'bypass-button-marker',
      html: `
        <div class="bypass-btn-wrapper" data-bypass-id="${bypass.id}" style="
          position: relative;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
        ">
          <div style="
            width: 38px;
            height: 38px;
            background: linear-gradient(135deg, #ef4444 0%, #dc2626 50%, #b91c1c 100%);
            border: 3px solid #ffffff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            color: white;
            box-shadow: 0 4px 12px rgba(239, 68, 68, 0.5), 0 0 0 2px rgba(239, 68, 68, 0.3);
            transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s;
            animation: pulse-red 2s infinite;
          " onmouseover="this.style.transform='scale(1.2)'; this.style.boxShadow='0 6px 20px rgba(239,68,68,0.7), 0 0 0 4px rgba(239,68,68,0.4)';"
             onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 4px 12px rgba(239,68,68,0.5), 0 0 0 2px rgba(239,68,68,0.3)';">
            🚂
          </div>
          <div style="
            margin-top: 2px;
            white-space: nowrap;
            font-size: 10px;
            font-weight: 800;
            color: #dc2626;
            text-shadow: 0 0 3px white, 0 0 6px white, 0 0 9px white;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            pointer-events: none;
          ">RAIL BYPASS</div>
        </div>
      `,
      iconSize: [50, 55],
      iconAnchor: [25, 19],
    });
  }, []);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: mapConfig.center,
      zoom: mapConfig.zoom,
      minZoom: mapConfig.minZoom,
      maxZoom: mapConfig.maxZoom,
      maxBounds: mapConfig.bounds,
      zoomControl: false,
      attributionControl: true,
    });

    // Add zoom control to top-right
    L.control.zoom({ position: 'topright' }).addTo(map);

    // Topographic map layer - OpenTopoMap
    L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenTopoMap (CC-BY-SA) | © OpenStreetMap contributors',
      maxZoom: 17,
    }).addTo(map);

    // Also add an optional satellite-ish layer
    const esriLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: '© Esri',
        maxZoom: 18,
      }
    );

    // Base layer control
    const baseLayers = {
      'Topographic': L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenTopoMap (CC-BY-SA)',
        maxZoom: 17,
      }),
      'Satellite': esriLayer,
    };

    // Remove the initially added tile layer and use the control
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) map.removeLayer(layer);
    });

    L.control.layers(baseLayers, {}, { position: 'topright' }).addTo(map);

    // Add the default topographic layer
    baseLayers['Topographic'].addTo(map);

    // ===== RIVER SECTIONS =====
    riverSections.forEach((section) => {
      const coords = section.coordinates.map(
        (c) => [c[0], c[1]] as [number, number]
      );

      // Background glow for navigable sections
      if (section.navigable) {
        L.polyline(coords, {
          color: '#3b82f6',
          weight: 12,
          opacity: 0.2,
          lineCap: 'round',
          lineJoin: 'round',
        }).addTo(map);
      }

      // Main river line
      const polyline = L.polyline(coords, {
        color: section.navigable ? '#2563eb' : '#dc2626',
        weight: section.navigable ? 5 : 5,
        opacity: section.navigable ? 0.9 : 0.9,
        dashArray: section.navigable ? undefined : '12, 8',
        lineCap: 'round',
        lineJoin: 'round',
        className: section.navigable ? 'river-navigable' : 'river-non-navigable',
      }).addTo(map);

      // Add animated dashes for non-navigable sections
      if (!section.navigable) {
        // Red glow background for non-navigable
        L.polyline(coords, {
          color: '#dc2626',
          weight: 14,
          opacity: 0.15,
          lineCap: 'round',
          lineJoin: 'round',
        }).addTo(map);

        // Animated overlay
        L.polyline(coords, {
          color: '#fca5a5',
          weight: 3,
          opacity: 0.6,
          dashArray: '6, 14',
          lineCap: 'round',
          className: 'river-rapids-animation',
        }).addTo(map);
      }

      // Section popup
      polyline.bindPopup(
        `<div style="min-width: 220px; font-family: system-ui;">
          <h3 style="margin: 0 0 8px; font-size: 15px; font-weight: 800; color: ${section.navigable ? '#1e40af' : '#991b1b'};">
            ${section.navigable ? '🌊' : '⚠️'} ${section.name}
          </h3>
          <div style="display: flex; gap: 8px; margin-bottom: 8px;">
            <span style="background: ${section.navigable ? '#dbeafe' : '#fee2e2'}; color: ${section.navigable ? '#1e40af' : '#991b1b'}; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 700;">
              ${section.navigable ? 'NAVIGABLE' : 'NON-NAVIGABLE'}
            </span>
            <span style="background: #f1f5f9; color: #475569; padding: 2px 8px; border-radius: 4px; font-size: 11px;">
              ${section.distanceKm} km
            </span>
          </div>
          <p style="margin: 0; font-size: 12px; line-height: 1.5; color: #334155;">
            ${section.description.substring(0, 200)}...
          </p>
        </div>`,
        { maxWidth: 320, className: 'custom-popup' }
      );
    });

    // ===== RAILWAY BYPASSES =====
    railwayBypasses.forEach((bypass) => {
      const coords = bypass.coordinates.map(
        (c) => [c[0], c[1]] as [number, number]
      );

      const layerGroup = L.layerGroup();

      // Railway background glow
      L.polyline(coords, {
        color: '#f97316',
        weight: 10,
        opacity: 0.15,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(layerGroup);

      // Main railway line
      L.polyline(coords, {
        color: '#ea580c',
        weight: 4,
        opacity: 0.85,
        dashArray: '8, 6',
        lineCap: 'round',
        lineJoin: 'round',
        className: 'railway-line',
      }).addTo(layerGroup);

      // Railway ties (cross lines)
      L.polyline(coords, {
        color: '#9a3412',
        weight: 2,
        opacity: 0.4,
        dashArray: '2, 8',
        lineCap: 'butt',
      }).addTo(layerGroup);

      // Interactive bypass button at midpoint
      const bypassMarker = L.marker(
        bypass.coordinates[Math.floor(bypass.coordinates.length / 2)],
        {
          icon: createBypassButton(bypass),
          interactive: true,
        }
      ).addTo(layerGroup);

      bypassMarker.on('click', () => {
        onBypassSelect(bypass);
      });

      // Start/end markers for bypass
      [bypass.coordinates[0], bypass.coordinates[bypass.coordinates.length - 1]].forEach(
        (coord, i) => {
          L.circleMarker(coord, {
            radius: 6,
            fillColor: '#f97316',
            color: '#fff',
            weight: 2,
            fillOpacity: 0.9,
          })
            .addTo(layerGroup)
            .bindPopup(
              `<div style="font-family: system-ui;">
                <b style="color: #ea580c;">🚂 ${bypass.name}</b><br/>
                <span style="font-size: 11px; color: #64748b;">${i === 0 ? 'Start' : 'End'}: ${bypass.citiesServed[i === 0 ? 0 : bypass.citiesServed.length - 1]}</span>
              </div>`
            );
        }
      );

      layerGroup.addTo(map);
      bypassLayersRef.current.set(bypass.id, layerGroup);
    });

    // ===== KEY CITIES =====
    keyCities.forEach((city) => {
      const marker = L.marker(city.coordinates, {
        icon: createCityIcon(city),
        interactive: true,
      }).addTo(map);

      const flagEmoji = city.country === 'DRC' ? '🇨🇩' : city.country === 'Congo' ? '🇨🇬' : '🇦🇴';

      marker.bindPopup(
        `<div style="min-width: 250px; font-family: system-ui;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
            <h3 style="margin: 0; font-size: 15px; font-weight: 800; color: #0f172a;">
              ${flagEmoji} ${city.name}
            </h3>
            ${city.isCapital ? '<span style="background: #fef3c7; color: #92400e; padding: 1px 6px; border-radius: 3px; font-size: 10px; font-weight: 700;">CAPITAL</span>' : ''}
          </div>
          <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 8px;">
            <span style="background: #f1f5f9; color: #475569; padding: 2px 8px; border-radius: 4px; font-size: 11px;">👥 ${city.population}</span>
            <span style="background: #f1f5f9; color: #475569; padding: 2px 8px; border-radius: 4px; font-size: 11px;">🏛️ ${city.country}</span>
            ${city.hasPort ? '<span style="background: #dbeafe; color: #1e40af; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">⚓ Port</span>' : ''}
            ${city.hasRailway ? '<span style="background: #ffedd5; color: #9a3412; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">🚂 Railway</span>' : ''}
          </div>
          <p style="margin: 0 0 6px; font-size: 11px; font-weight: 600; color: #475569;">${city.importance}</p>
          <p style="margin: 0; font-size: 12px; line-height: 1.5; color: #334155;">${city.description.substring(0, 250)}${city.description.length > 250 ? '...' : ''}</p>
        </div>`,
        { maxWidth: 320, className: 'custom-popup' }
      );
    });

    // ===== SCALE CONTROL =====
    L.control.scale({ position: 'bottomleft', imperial: false }).addTo(map);

    mapInstanceRef.current = map;
    // Use timeout to avoid synchronous setState in effect
    setTimeout(() => setMapReady(true), 0);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [createCityIcon, createBypassButton, onBypassSelect]);

  // Handle bypass selection highlighting
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    bypassLayersRef.current.forEach((layerGroup, id) => {
      if (id === selectedBypassId) {
        // Highlight selected bypass
        layerGroup.eachLayer((layer) => {
          if (layer instanceof L.Polyline) {
            layer.setStyle({ opacity: 1, weight: (layer.options.weight || 4) + 2 });
          }
        });
      } else {
        // Reset non-selected bypasses
        layerGroup.eachLayer((layer) => {
          if (layer instanceof L.Polyline) {
            const isGlow = layer.options.opacity === 0.15;
            if (!isGlow) {
              layer.setStyle({ opacity: 0.6, weight: Math.max((layer.options.weight || 4) - 1, 2) });
            }
          }
        });
      }
    });
  }, [selectedBypassId]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapRef} className="w-full h-full" />
      {!mapReady && (
        <div className="absolute inset-0 bg-slate-900 flex items-center justify-center z-[1000]">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white text-lg font-semibold">Loading Congo River Map...</p>
            <p className="text-slate-400 text-sm mt-1">Fetching topographic data</p>
          </div>
        </div>
      )}
    </div>
  );
}
