#!/usr/bin/env python3
"""Build a single self-contained HTML file from the Congo River Map project."""
import re
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

DATA_FILE = 'src/data/congo-river-data.ts'
OUTPUT_FILE = 'congo-river-map.html'

# Read the TypeScript data file
with open(DATA_FILE, 'r', encoding='utf-8') as f:
    ts_content = f.read()

def extract_block(text, var_name, start_char='['):
    """Extract an exported const block from TypeScript."""
    close_char = ']' if start_char == '[' else '}'
    pattern = r'export const ' + var_name + r'(\s*:\s*\w+(\[\])?)?\s*=\s*' + re.escape(start_char)
    match = re.search(pattern, text)
    if not match:
        print(f"  WARNING: Could not find {var_name}")
        return f"const {var_name} = []"
    start = match.start()
    depth = 0
    i = match.end() - 1
    while i < len(text):
        if text[i] == start_char:
            depth += 1
        elif text[i] == close_char:
            depth -= 1
            if depth == 0:
                block = text[start:i+1]
                # Clean TypeScript syntax
                block = re.sub(r'export const (\w+)(\s*:\s*\w+(\[\])?)?\s*=', r'const \1 =', block)
                block = re.sub(r'\s+as\s+\[[\w,\s]+\]', '', block)
                block = re.sub(r'\s+as\s+\[[\w,\s\[\]]+\]', '', block)
                return block
        i += 1
    print(f"  WARNING: Could not find end of {var_name}")
    return f"const {var_name} = []"

# Extract all data blocks
print("Extracting data...")
sections = {}
for name, char in [('riverSections', '['), ('tributaries', '['), ('railwayBypasses', '['), ('keyCities', '['), ('mapConfig', '{')]:
    block = extract_block(ts_content, name, char)
    sections[name] = block
    print(f"  {name}: {len(block)} chars")

# Read the HTML shell
with open(OUTPUT_FILE, 'r', encoding='utf-8') as f:
    html_shell = f.read()

# Find the insertion point
marker = "const mapConfig = {"
marker_idx = html_shell.find(marker)
if marker_idx == -1:
    print("ERROR: Could not find insertion marker in HTML shell")
    sys.exit(1)

# Build the data + JS portion
data_js = """{mapConfig};

{riverSections};

{tributaries};

{railwayBypasses};

{keyCities};

// ====================================================================
// MAP INITIALIZATION
// ====================================================================

let map;
let bypassLayers = new Map();
let selectedBypassId = null;

document.addEventListener('DOMContentLoaded', function() {{
  map = L.map('map', {{
    center: mapConfig.center,
    zoom: mapConfig.zoom,
    minZoom: mapConfig.minZoom,
    maxZoom: mapConfig.maxZoom,
    maxBounds: mapConfig.bounds,
    zoomControl: false,
    attributionControl: true,
  }});

  L.control.zoom({{ position: 'topright' }}).addTo(map);

  var topoLayer = L.tileLayer('https://{{s}}.tile.opentopomap.org/{{z}}/{{x}}/{{y}}.png', {{
    attribution: '&copy; OpenTopoMap (CC-BY-SA) | &copy; OpenStreetMap contributors',
    maxZoom: 17,
  }});

  var esriLayer = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{{z}}/{{y}}/{{x}}',
    {{ attribution: '&copy; Esri', maxZoom: 18 }}
  );

  L.control.layers({{ 'Topographic': topoLayer, 'Satellite': esriLayer }}, {{}}, {{ position: 'topright' }}).addTo(map);
  topoLayer.addTo(map);

  // RIVER SECTIONS
  riverSections.forEach(function(section) {{
    var coords = section.coordinates;

    if (section.navigable) {{
      L.polyline(coords, {{ color: '#3b82f6', weight: 12, opacity: 0.2, lineCap: 'round', lineJoin: 'round' }}).addTo(map);
    }}

    var mainLine = L.polyline(coords, {{
      color: section.navigable ? '#2563eb' : '#dc2626',
      weight: 5, opacity: 0.9,
      dashArray: section.navigable ? null : '12, 8',
      lineCap: 'round', lineJoin: 'round',
    }}).addTo(map);

    if (!section.navigable) {{
      L.polyline(coords, {{ color: '#dc2626', weight: 14, opacity: 0.15, lineCap: 'round', lineJoin: 'round' }}).addTo(map);
      L.polyline(coords, {{ color: '#fca5a5', weight: 3, opacity: 0.6, dashArray: '6, 14', lineCap: 'round' }}).addTo(map);
    }}

    var popupColor = section.navigable ? '#1e40af' : '#991b1b';
    var badgeBg = section.navigable ? '#dbeafe' : '#fee2e2';
    var badgeColor = section.navigable ? '#1e40af' : '#991b1b';
    var badgeText = section.navigable ? 'NAVIGABLE' : 'NON-NAVIGABLE';
    var icon = section.navigable ? '🌊' : '⚠️';
    var desc = section.description.length > 200 ? section.description.substring(0, 200) + '...' : section.description;

    mainLine.bindPopup(
      '<div style="min-width:220px;font-family:system-ui;">' +
      '<h3 style="margin:0 0 8px;font-size:15px;font-weight:800;color:' + popupColor + ';">' + icon + ' ' + section.name + '</h3>' +
      '<div style="display:flex;gap:8px;margin-bottom:8px;">' +
      '<span style="background:' + badgeBg + ';color:' + badgeColor + ';padding:2px 8px;border-radius:4px;font-size:11px;font-weight:700;">' + badgeText + '</span>' +
      '<span style="background:#f1f5f9;color:#475569;padding:2px 8px;border-radius:4px;font-size:11px;">' + section.distanceKm + ' km</span>' +
      '</div>' +
      '<p style="margin:0;font-size:12px;line-height:1.5;color:#334155;">' + desc + '</p>' +
      '</div>',
      {{ maxWidth: 320, className: 'custom-popup' }}
    );
  }});

  // TRIBUTARIES
  tributaries.forEach(function(trib) {{
    var coords = trib.coordinates;
    L.polyline(coords, {{ color: '#60a5fa', weight: 8, opacity: 0.12, lineCap: 'round', lineJoin: 'round' }}).addTo(map);
    var line = L.polyline(coords, {{ color: '#3b82f6', weight: 3, opacity: 0.6, lineCap: 'round', lineJoin: 'round', dashArray: '6, 4' }}).addTo(map);
    line.bindPopup(
      '<div style="min-width:200px;font-family:system-ui;">' +
      '<h3 style="margin:0 0 6px;font-size:14px;font-weight:800;color:#1e40af;">' + trib.name + '</h3>' +
      '<div style="display:flex;gap:6px;margin-bottom:6px;">' +
      '<span style="background:#dbeafe;color:#1e40af;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600;">TRIBUTARY</span>' +
      '<span style="background:#f1f5f9;color:#475569;padding:2px 8px;border-radius:4px;font-size:11px;">' + trib.lengthKm + ' km</span>' +
      '</div>' +
      '<p style="margin:0;font-size:12px;line-height:1.5;color:#334155;">' + trib.description + '</p>' +
      '</div>',
      {{ maxWidth: 300, className: 'custom-popup' }}
    );
  }});

  // RAILWAY BYPASSES
  railwayBypasses.forEach(function(bypass) {{
    var coords = bypass.coordinates;
    var layerGroup = L.layerGroup();

    L.polyline(coords, {{ color: '#f97316', weight: 10, opacity: 0.15, lineCap: 'round', lineJoin: 'round' }}).addTo(layerGroup);
    L.polyline(coords, {{ color: '#ea580c', weight: 4, opacity: 0.85, dashArray: '8, 6', lineCap: 'round', lineJoin: 'round' }}).addTo(layerGroup);
    L.polyline(coords, {{ color: '#9a3412', weight: 2, opacity: 0.4, dashArray: '2, 8', lineCap: 'butt' }}).addTo(layerGroup);

    var midIdx = Math.floor(bypass.coordinates.length / 2);
    var bypassMarker = L.marker(bypass.coordinates[midIdx], {{
      icon: L.divIcon({{
        className: '',
        html: '<div style="cursor:pointer;display:flex;flex-direction:column;align-items:center;">' +
          '<div style="width:38px;height:38px;background:linear-gradient(135deg,#ef4444,#dc2626,#b91c1c);border:3px solid #fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;color:white;box-shadow:0 4px 12px rgba(239,68,68,0.5);">🚂</div>' +
          '<div style="margin-top:2px;font-size:10px;font-weight:800;color:#dc2626;text-shadow:0 0 3px white,0 0 6px white;">RAIL BYPASS</div>' +
          '</div>',
        iconSize: [50, 55], iconAnchor: [25, 19],
      }}),
      interactive: true,
    }}).addTo(layerGroup);

    bypassMarker.on('click', function() {{ openBypassPanel(bypass); }});

    [bypass.coordinates[0], bypass.coordinates[bypass.coordinates.length - 1]].forEach(function(coord, i) {{
      L.circleMarker(coord, {{ radius: 6, fillColor: '#f97316', color: '#fff', weight: 2, fillOpacity: 0.9 }}).addTo(layerGroup).bindPopup(
        '<div style="font-family:system-ui;"><b style="color:#ea580c;">🚂 ' + bypass.name + '</b><br/>' +
        '<span style="font-size:11px;color:#64748b;">' + (i === 0 ? 'Start' : 'End') + ': ' + bypass.citiesServed[i === 0 ? 0 : bypass.citiesServed.length - 1] + '</span></div>'
      );
    }});

    layerGroup.addTo(map);
    bypassLayers.set(bypass.id, layerGroup);
  }});

  // KEY CITIES
  keyCities.forEach(function(city) {{
    var size = city.isCapital ? 36 : city.hasPort ? 28 : 22;
    var borderColor = city.isCapital ? '#fbbf24' : city.hasPort ? '#60a5fa' : '#a78bfa';
    var bgColor = city.isCapital ? '#fef3c7' : city.hasPort ? '#dbeafe' : '#ede9fe';
    var iconChar = city.isCapital ? '★' : city.hasPort ? '⚓' : '●';
    var flag = city.country === 'DRC' ? '🇨🇩' : city.country === 'Congo' ? '🇨🇬' : '🇦🇴';

    var marker = L.marker(city.coordinates, {{
      icon: L.divIcon({{
        className: '',
        html: '<div style="width:' + size + 'px;height:' + size + 'px;background:' + bgColor + ';border:2.5px solid ' + borderColor + ';border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:' + Math.round(size * 0.45) + 'px;box-shadow:0 2px 8px rgba(0,0,0,0.3),0 0 0 3px rgba(255,255,255,0.4);cursor:pointer;">' + iconChar + '</div>' +
          '<div style="position:absolute;top:' + (size + 2) + 'px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:11px;font-weight:700;color:#1e293b;text-shadow:0 0 3px white,0 0 6px white,0 0 9px white,1px 1px 2px rgba(0,0,0,0.3);pointer-events:none;">' + city.name + '</div>',
        iconSize: [size, size + 16], iconAnchor: [size / 2, size / 2],
      }}),
      interactive: true,
    }}).addTo(map);

    var capitalTag = city.isCapital ? '<span style="background:#fef3c7;color:#92400e;padding:1px 6px;border-radius:3px;font-size:10px;font-weight:700;">CAPITAL</span>' : '';
    var portTag = city.hasPort ? '<span style="background:#dbeafe;color:#1e40af;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600;">⚓ Port</span>' : '';
    var railTag = city.hasRailway ? '<span style="background:#ffedd5;color:#9a3412;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600;">🚂 Railway</span>' : '';
    var desc = city.description;

    marker.bindPopup(
      '<div style="min-width:250px;font-family:system-ui;">' +
      '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">' +
      '<h3 style="margin:0;font-size:15px;font-weight:800;color:#0f172a;">' + flag + ' ' + city.name + '</h3>' + capitalTag +
      '</div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">' +
      '<span style="background:#f1f5f9;color:#475569;padding:2px 8px;border-radius:4px;font-size:11px;">👥 ' + city.population + '</span>' +
      '<span style="background:#f1f5f9;color:#475569;padding:2px 8px;border-radius:4px;font-size:11px;">🏛️ ' + city.country + '</span>' +
      portTag + railTag +
      '</div>' +
      '<p style="margin:0 0 6px;font-size:11px;font-weight:600;color:#475569;">' + city.importance + '</p>' +
      '<p style="margin:0;font-size:12px;line-height:1.5;color:#334155;">' + desc + '</p>' +
      '</div>',
      {{ maxWidth: 320, maxHeight: 400, className: 'custom-popup' }}
    );
  }});

  L.control.scale({{ position: 'bottomleft', imperial: false }}).addTo(map);

  setTimeout(function() {{
    document.getElementById('loading').classList.add('hidden');
  }}, 500);
}});

// UI FUNCTIONS
function toggleLegend() {{
  var body = document.getElementById('legend-body');
  var arrow = document.getElementById('legend-arrow');
  if (body.style.display === 'none') {{
    body.style.display = 'block';
    arrow.textContent = '▼';
  }} else {{
    body.style.display = 'none';
    arrow.textContent = '▲';
  }}
}}

function openBypassPanel(bypass) {{
  selectedBypassId = bypass.id;
  document.getElementById('bypassName').textContent = bypass.name;

  var statusLabels = {{ 'operational': 'Operational', 'partially-operational': 'Partially Operational', 'disused': 'Disused' }};
  var statusClasses = {{ 'operational': 'tag-operational', 'partially-operational': 'tag-partial', 'disused': 'tag-disused' }};

  document.getElementById('bypassTags').innerHTML =
    '<span class="bypass-tag ' + (statusClasses[bypass.status] || 'tag-partial') + '">' + (statusLabels[bypass.status] || bypass.status) + '</span>' +
    '<span class="bypass-tag tag-neutral">' + bypass.lengthKm + ' km</span>' +
    '<span class="bypass-tag tag-neutral">Est. ' + bypass.yearBuilt + '</span>';

  var content = '<div class="bypass-section alert-box"><h3>⚠️ Why This Section is Non-Navigable</h3><p>' + bypass.reasonNonNavigable + '</p></div>';
  content += '<div class="bypass-section"><h3>🛤️ Railway Description</h3><p>' + bypass.description + '</p></div>';
  content += '<div class="bypass-section detail-grid">' +
    '<div class="detail-card"><div class="detail-card-label">Gauge</div><div class="detail-card-value">' + bypass.gauge + '</div></div>' +
    '<div class="detail-card"><div class="detail-card-label">Status</div><div class="detail-card-value">' + (statusLabels[bypass.status] || bypass.status) + '</div></div>' +
    '<div class="detail-card"><div class="detail-card-label">Length</div><div class="detail-card-value">' + bypass.lengthKm + ' km</div></div>' +
    '<div class="detail-card"><div class="detail-card-label">Built</div><div class="detail-card-value">' + bypass.yearBuilt + '</div></div></div>';
  content += '<div class="bypass-section"><h3>📍 Cities Served</h3><div class="city-tags">';
  bypass.citiesServed.forEach(function(c) {{ content += '<span class="city-tag">' + c + '</span>'; }});
  content += '</div></div>';
  content += '<div class="bypass-section"><h3>🏗️ Key Infrastructure</h3><ul class="infra-list">';
  bypass.keyInfrastructure.forEach(function(item, i) {{ content += '<li><span class="infra-num">' + (i+1) + '</span>' + item + '</li>'; }});
  content += '</ul></div>';

  document.getElementById('bypassContent').innerHTML = content;
  document.getElementById('bypassPanel').classList.add('open');

  bypassLayers.forEach(function(lg, id) {{
    lg.eachLayer(function(layer) {{
      if (layer instanceof L.Polyline) {{
        if (id === selectedBypassId) {{
          layer.setStyle({{ opacity: 1, weight: (layer.options.weight || 4) + 2 }});
        }} else if (layer.options.opacity !== 0.15) {{
          layer.setStyle({{ opacity: 0.6, weight: Math.max((layer.options.weight || 4) - 1, 2) }});
        }}
      }}
    }});
  }});
}}

function closeBypassPanel() {{
  document.getElementById('bypassPanel').classList.remove('open');
  selectedBypassId = null;
}}
</script>
</body>
</html>"""

data_js = data_js.format(**sections)

# Write the complete HTML
html = html_shell[:marker_idx] + data_js
with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
    f.write(html)

size = os.path.getsize(OUTPUT_FILE)
print(f"\nDone! {OUTPUT_FILE}: {size/1024:.1f} KB")
print(f"Open it by double-clicking or: start {OUTPUT_FILE}")
