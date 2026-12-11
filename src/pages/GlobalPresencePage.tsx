import React, { useState } from 'react';
import { GlobalMap } from '../components/ui/GlobalMap';
import { IntelligenceNetwork } from '../components/three/IntelligenceNetwork';
import { ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';
import { GLOBAL_HUBS } from '../data/globalPresence';

export const GlobalPresencePage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');

  return (
    <div className="pt-[72px] bg-[#060709] text-[#F2F4F8]">
      {/* Header */}
      <section className="py-20 lg:py-28 border-b border-white/[0.08] bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <ScenarioBadge label="Fictional 2045 Scenario Footprint · Not Currently Operational" className="mb-6" />
          <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.03em] leading-[1.05] max-w-4xl">
            Global Presence & Operating Hubs
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#9DA5B4] max-w-3xl leading-relaxed">
            In our 2045 future-state corporate vision, ARG Corporation interconnects global headquarters,
            fundamental research centers, photonic compute corridors, and interactive simulation studios
            across major international cities. None of these scenario campuses are claimed as currently
            operational offices.
          </p>
        </div>
      </section>

      {/* Interactive Globe / Meridian Map Switcher */}
      <section className="py-16 lg:py-24 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#3B82F6]">
              Spatial Telemetry View
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                className={`px-4 py-1.5 text-xs font-mono-tech uppercase tracking-[0.14em] border transition-colors ${
                  viewMode === '3d'
                    ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                    : 'border-white/[0.08] text-[#9DA5B4] hover:text-white'
                }`}
              >
                3D Neural Globe
              </button>
              <button
                type="button"
                onClick={() => setViewMode('2d')}
                className={`px-4 py-1.5 text-xs font-mono-tech uppercase tracking-[0.14em] border transition-colors ${
                  viewMode === '2d'
                    ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                    : 'border-white/[0.08] text-[#9DA5B4] hover:text-white'
                }`}
              >
                2D Meridian Map
              </button>
            </div>
          </div>

          {viewMode === '3d' ? <IntelligenceNetwork /> : <GlobalMap />}
        </div>
      </section>

      {/* Complete Hub Directory */}
      <section className="py-20 lg:py-28 bg-[#090B0F]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeader
            index="01"
            eyebrow="Regional Directory"
            title="Conceptual 2045 hubs by function and region."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {GLOBAL_HUBS.map((hub) => (
              <div
                key={hub.id}
                className="surface-smoked-glass rounded-[1.75rem] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.16em]">
                    <span className="text-[#3B82F6]">{hub.region}</span>
                    <span className="text-[#666E7E]">{hub.timezone}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-light text-[#F4F6FA]">
                    {hub.city}
                  </h3>
                  <div className="text-xs text-[#9CA3B4]">{hub.country}</div>
                  <div className="mt-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#DBEAFE]">
                    {hub.role}
                  </div>
                  <p className="mt-4 text-xs text-[#9CA3B4] leading-relaxed">{hub.focus}</p>
                </div>
                <div className="mt-6 pt-3 border-t border-white/[0.08] font-mono-tech text-[10px] text-[#666E7E]">
                  {hub.primaryDivisions.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
