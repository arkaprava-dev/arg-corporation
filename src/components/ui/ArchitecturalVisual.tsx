import React from 'react';

export type VisualAssetKey =
  | 'odyssey-hero-campus'
  | 'odyssey-sculpture-atrium'
  | 'div-ventures-rotunda'
  | 'hero-hq'
  | 'ai-infrastructure'
  | 'research-lab'
  | 'global-city'
  | 'interactive-sim'
  | 'institutional-atrium'
  | 'arg-technologies'
  | 'arg-ventures'
  | 'aether-optics';

const ASSET_MAP: Record<VisualAssetKey, { src: string; alt: string }> = {
  'odyssey-hero-campus': {
    src: '/images/odyssey-hero-campus.jpg',
    alt: 'Sweeping curved titanium and smoked glass 2045 ARG Corporation campus hovering over misty obsidian reflecting water'
  },
  'odyssey-sculpture-atrium': {
    src: '/images/odyssey-sculpture-atrium.jpg',
    alt: 'Circular dark basalt architectural rotunda containing a suspended liquid-titanium Mobius sculpture'
  },
  'div-ventures-rotunda': {
    src: '/images/div-ventures-rotunda.jpg',
    alt: 'Circular Swiss-institutional dark graphite boardroom overlooking twilight horizon'
  },
  'hero-hq': {
    src: '/images/hero-hq.jpg',
    alt: 'ARG Corporation 2045 conceptual monolithic obsidian and titanium global headquarters at twilight'
  },
  'ai-infrastructure': {
    src: '/images/ai-infrastructure.jpg',
    alt: 'Exascale optical AI supercomputing monoliths inside a 2045 cleanroom facility'
  },
  'research-lab': {
    src: '/images/research-lab.jpg',
    alt: 'Cryogenic quantum and post-silicon research chamber illuminated by cool platinum light'
  },
  'global-city': {
    src: '/images/global-city.jpg',
    alt: 'High-altitude twilight horizon of a 2045 global financial and technology metropolis'
  },
  'interactive-sim': {
    src: '/images/interactive-sim.jpg',
    alt: 'Real-time topographic spatial simulation studio rendering precision wireframe geometry'
  },
  'institutional-atrium': {
    src: '/images/institutional-atrium.jpg',
    alt: 'Monumental dark basalt and brushed titanium executive atrium gallery'
  },
  'arg-technologies': {
    src: '/images/arg-technologies.jpg',
    alt: 'Subterranean 2045 sovereign cloud and optical switching cavern with graphite server monoliths'
  },
  'arg-ventures': {
    src: '/images/arg-ventures.jpg',
    alt: 'Monumental 2045 global institutional capital and financial headquarters monolith hall'
  },
  'aether-optics': {
    src: '/images/aether-optics.jpg',
    alt: 'Aether Labs precision solid-state coherent optical perception sensor module on basalt stone'
  }
};

interface ArchitecturalVisualProps {
  asset: VisualAssetKey;
  caption?: string;
  code?: string;
  aspectClass?: string;
  className?: string;
  shape?: 'arch' | 'oval' | 'curved' | 'full';
  priority?: boolean;
}

const SHAPE_CLASSES: Record<NonNullable<ArchitecturalVisualProps['shape']>, string> = {
  arch: 'rounded-t-[999px] rounded-b-2xl',
  oval: 'rounded-[3rem]',
  curved: 'rounded-[2rem]',
  full: 'rounded-none'
};

export const ArchitecturalVisual: React.FC<ArchitecturalVisualProps> = ({
  asset,
  caption,
  code,
  aspectClass = 'aspect-[16/9]',
  className = '',
  shape = 'curved',
  priority = false
}) => {
  const meta = ASSET_MAP[asset];

  return (
    <figure
      className={`group relative overflow-hidden ${SHAPE_CLASSES[shape]} ${className}`}
      style={{ backgroundColor: 'var(--arg-surface)' }}
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <img
          src={meta.src}
          alt={meta.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] brightness-[0.92] contrast-[1.05]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050608]/85 via-transparent to-[#050608]/25 pointer-events-none"
        />
        {code && (
          <div className="on-dark-media absolute top-4 left-5 px-3 py-1 rounded-full bg-[#070D17]/80 backdrop-blur-md border border-white/15 text-[10px] font-mono-tech tracking-[0.18em] text-[#E5ECF6] uppercase">
            {code}
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          className="px-6 py-4 flex items-center justify-between gap-4 text-xs backdrop-blur-md border-t"
          style={{
            backgroundColor: 'var(--arg-glass-bg)',
            borderColor: 'var(--arg-border)',
            color: 'var(--arg-text-muted)'
          }}
        >
          <span>{caption}</span>
          <span
            className="font-mono-tech text-[10px] uppercase tracking-[0.16em] shrink-0"
            style={{ color: 'var(--arg-text-subtle)' }}
          >
            2045 Concept
          </span>
        </figcaption>
      )}
    </figure>
  );
};
