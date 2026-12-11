import React, { useMemo, useState } from 'react';
import { GLOBAL_HUBS } from '../../data/globalPresence';
import { GlobalHub } from '../../types';
import { ScenarioBadge } from './MotionPrimitives';
import { MapPin, Clock, Layers } from 'lucide-react';
import { useTheme } from '../../theme/ThemeProvider';

const REGIONS = ['All', 'Europe', 'Americas', 'Asia-Pacific'] as const;

/**
 * Precision editorial world projection with interactive meridian corridors and clickable hubs.
 * All locations are explicitly designated as fictional 2045 scenario concepts.
 */
export const GlobalMap: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { resolvedTheme, webglTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const accentHex = webglTheme.accentHex;
  const [selectedRegion, setSelectedRegion] = useState<(typeof REGIONS)[number]>('All');
  const [selectedHub, setSelectedHub] = useState<GlobalHub>(GLOBAL_HUBS[0]);

  const filteredHubs = useMemo(() => {
    if (selectedRegion === 'All') return GLOBAL_HUBS;
    return GLOBAL_HUBS.filter((h) => h.region === selectedRegion);
  }, [selectedRegion]);

  const zurich = GLOBAL_HUBS[0];

  return (
    <div
      className="surface-smoked-glass rounded-[2rem] overflow-hidden border"
      style={{ borderColor: 'var(--arg-border-strong)' }}
    >
      {/* Control Bar */}
      <div
        className="px-5 py-4 border-b flex flex-wrap items-center justify-between gap-4"
        style={{ borderColor: 'var(--arg-border)' }}
      >
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter global regions">
          {REGIONS.map((region) => {
            const active = selectedRegion === region;
            return (
              <button
                key={region}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedRegion(region);
                  const firstMatch =
                    region === 'All'
                      ? GLOBAL_HUBS[0]
                      : GLOBAL_HUBS.find((h) => h.region === region) || GLOBAL_HUBS[0];
                  setSelectedHub(firstMatch);
                }}
                className="px-3.5 py-1.5 rounded-full text-xs font-mono-tech uppercase tracking-[0.14em] transition-colors border"
                style={
                  active
                    ? {
                        borderColor: accentHex,
                        backgroundColor: isLight
                          ? 'rgba(169, 216, 255, 0.36)'
                          : 'rgba(101, 185, 255, 0.16)',
                        color: 'var(--arg-text)'
                      }
                    : {
                        borderColor: 'var(--arg-border)',
                        color: 'var(--arg-text-muted)'
                      }
                }
              >
                {region}
              </button>
            );
          })}
        </div>
        <ScenarioBadge label="Illustrative 2045 Footprint — Not Currently Operational" />
      </div>

      {/* Map + Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Interactive SVG Projection */}
        <div
          className={`lg:col-span-8 relative ${compact ? 'min-h-[340px]' : 'min-h-[440px]'} overflow-hidden`}
          style={{ backgroundColor: isLight ? '#E8F2FC' : '#060A13' }}
        >
          <svg
            viewBox="0 0 1000 500"
            className="w-full h-full block select-none"
            role="img"
            aria-label="Interactive 2045 ARG Corporation Scenario World Footprint Map"
          >
            <defs>
              <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={accentHex} stopOpacity="0.45" />
                <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Meridian & Latitude Lines */}
            {[100, 200, 300, 400].map((y) => (
              <line
                key={`lat-${y}`}
                x1="0"
                y1={y}
                x2="1000"
                y2={y}
                stroke={isLight ? 'rgba(23,76,131,0.08)' : 'rgba(255,255,255,0.04)'}
                strokeWidth="1"
              />
            ))}
            {[125, 250, 375, 500, 625, 750, 875].map((x) => (
              <line
                key={`lon-${x}`}
                x1={x}
                y1="0"
                x2={x}
                y2="500"
                stroke={isLight ? 'rgba(23,76,131,0.08)' : 'rgba(255,255,255,0.04)'}
                strokeWidth="1"
              />
            ))}

            {/* Stylized Continental Geometries */}
            <g
              fill={isLight ? '#FFFFFF' : '#121A2A'}
              stroke={isLight ? 'rgba(23,76,131,0.2)' : 'rgba(255,255,255,0.12)'}
              strokeWidth="1"
            >
              {/* North America */}
              <path d="M90,95 L155,75 L255,82 L310,115 L295,160 L250,195 L220,215 L185,225 L165,200 L145,175 L110,145 Z" />
              {/* Greenland */}
              <path d="M325,45 L385,40 L395,75 L345,88 Z" />
              {/* South America */}
              <path d="M235,245 L285,255 L325,295 L305,365 L270,435 L245,425 L240,350 L225,290 Z" />
              {/* Europe */}
              <path d="M455,95 L520,75 L575,90 L585,135 L555,155 L515,155 L475,145 L460,120 Z" />
              {/* Africa */}
              <path d="M465,175 L540,170 L585,215 L595,275 L560,360 L515,380 L485,310 L455,240 Z" />
              {/* Asia */}
              <path d="M585,82 L715,72 L860,92 L905,130 L880,185 L830,225 L770,245 L720,255 L685,220 L635,195 L595,165 Z" />
              {/* Japan Arc */}
              <path d="M878,145 L898,138 L896,172 L875,180 Z" />
              {/* SE Asia / Maritime */}
              <path d="M765,255 L815,260 L825,285 L775,285 Z" />
              {/* Australia */}
              <path d="M800,320 L885,315 L910,365 L875,405 L805,390 L790,350 Z" />
            </g>

            {/* Optical Backbone Corridors from Zurich HQ */}
            {filteredHubs
              .filter((h) => h.id !== zurich.id)
              .map((hub) => {
                const x1 = zurich.coordinates.x * 10;
                const y1 = zurich.coordinates.y * 5;
                const x2 = hub.coordinates.x * 10;
                const y2 = hub.coordinates.y * 5;
                const mx = (x1 + x2) / 2;
                const my = Math.min(y1, y2) - 42;
                const isSelected = selectedHub.id === hub.id;
                return (
                  <path
                    key={`arc-${hub.id}`}
                    d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
                    fill="none"
                    stroke={isSelected ? accentHex : isLight ? 'rgba(66,143,232,0.34)' : 'rgba(59,130,246,0.24)'}
                    strokeWidth={isSelected ? 1.6 : 1}
                    strokeDasharray={isSelected ? 'none' : '4 4'}
                  />
                );
              })}

            {/* Interactive Hub Nodes */}
            {filteredHubs.map((hub) => {
              const cx = hub.coordinates.x * 10;
              const cy = hub.coordinates.y * 5;
              const isSelected = selectedHub.id === hub.id;
              return (
                <g
                  key={hub.id}
                  onClick={() => setSelectedHub(hub)}
                  className="cursor-pointer group"
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${hub.city}, ${hub.country}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedHub(hub);
                    }
                  }}
                >
                  {isSelected && <circle cx={cx} cy={cy} r="24" fill="url(#hubGlow)" />}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 7 : 4.5}
                    fill={isSelected ? accentHex : isLight ? '#FFFFFF' : '#0B0D12'}
                    stroke={isSelected ? (isLight ? '#10243B' : '#F2F4F8') : isLight ? '#526B85' : '#9DA5B4'}
                    strokeWidth={isSelected ? 2 : 1.5}
                  />
                  <text
                    x={cx + 11}
                    y={cy + 4}
                    fill={isSelected ? (isLight ? '#10243B' : '#F2F4F8') : isLight ? '#526B85' : '#9DA5B4'}
                    fontSize="11"
                    fontFamily="IBM Plex Mono, monospace"
                    letterSpacing="0.08em"
                  >
                    {hub.city.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Hub Dossier */}
        <div
          className="lg:col-span-4 border-t lg:border-t-0 lg:border-l p-6 sm:p-8 flex flex-col justify-between"
          style={{
            borderColor: 'var(--arg-border)',
            backgroundColor: 'var(--arg-surface)'
          }}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                {selectedHub.role}
              </span>
              <span className="font-mono-tech text-[10px] text-[#666E7E]">
                {selectedHub.latLonLabel}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-medium text-[#F2F4F8]">
              {selectedHub.city}
              <span className="text-[#666E7E] font-normal">, {selectedHub.country}</span>
            </h3>

            <p className="mt-2 text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#9DA5B4]">
              {selectedHub.scenarioDesignation}
            </p>

            <p className="mt-5 text-sm text-[#9DA5B4] leading-relaxed">
              {selectedHub.focus}
            </p>

            <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-3 text-xs">
              <div className="flex items-center gap-2.5 text-[#E2E6EE]">
                <Clock className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>Timezone: {selectedHub.timezone}</span>
              </div>
              <div className="flex items-start gap-2.5 text-[#E2E6EE]">
                <Layers className="w-3.5 h-3.5 text-[#3B82F6] mt-0.5 shrink-0" />
                <span>Divisions: {selectedHub.primaryDivisions.join(' · ')}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#666E7E]">
                <MapPin className="w-3.5 h-3.5 text-[#666E7E]" />
                <span>Status: Fictional 2045 Scenario Concept</span>
              </div>
            </div>
          </div>

          {/* Quick Hub Switcher */}
          <div className="mt-8 pt-5 border-t border-white/[0.08]">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#666E7E] mb-3">
              Select Hub ({filteredHubs.length})
            </div>
            <div className="flex flex-wrap gap-1.5">
              {filteredHubs.map((hub) => (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedHub(hub)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-mono-tech border transition-colors"
                  style={
                    selectedHub.id === hub.id
                      ? {
                          borderColor: accentHex,
                          backgroundColor: isLight
                            ? 'rgba(169, 216, 255, 0.36)'
                            : 'rgba(101, 185, 255, 0.16)',
                          color: 'var(--arg-text)'
                        }
                      : {
                          borderColor: 'var(--arg-border)',
                          color: 'var(--arg-text-muted)'
                        }
                  }
                >
                  {hub.city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
