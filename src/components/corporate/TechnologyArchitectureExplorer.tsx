import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { useTheme } from '../../theme/ThemeProvider';

interface ArchitectureLayer {
  id: string;
  level: string;
  title: string;
  owner: string;
  ownerRoute: string;
  summary: string;
  components: string[];
  connectsTo: string;
}

const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'layer-research',
    level: 'L0 · Scientific Substrate',
    title: 'Fundamental & Applied Research',
    owner: 'ARG Research',
    ownerRoute: '/businesses/arg-research',
    summary:
      'Explores silicon photonics, non-von-Neumann architectures, formal verification, and computational science prior to industrial deployment.',
    components: ['Photonic Interconnects', 'Formal Verification Proofs', 'Cryogenic & Energy Physics'],
    connectsTo: 'Transfers verified architectures to ARG Technologies and ARG AI.'
  },
  {
    id: 'layer-tech',
    level: 'L1 · Sovereign Infrastructure',
    title: 'Distributed Systems & Enterprise Platforms',
    owner: 'ARG Technologies',
    ownerRoute: '/businesses/arg-technologies',
    summary:
      'Provides deterministic operating systems, multi-region cloud substrates, and compiler toolchains across all internal and enterprise workloads.',
    components: ['ARG Strata Cloud', 'ARG CoreOS Enterprise', 'Helios Compiler Suite'],
    connectsTo: 'Hosts training clusters for ARG AI and persistent shards for ARG Interactive.'
  },
  {
    id: 'layer-ai',
    level: 'L2 · Intelligence & Orchestration',
    title: 'Machine Intelligence & Model Governance',
    owner: 'ARG AI',
    ownerRoute: '/businesses/arg-ai',
    summary:
      'Treats artificial intelligence as an auditable engineering discipline: model orchestration, compute scheduling, and interpretability guardrails.',
    components: ['Axiom Reasoning Engine', 'Meridian Compute Grid', 'Sentinel Governance Layer'],
    connectsTo: 'Powers verifiable synthesis in Aether Labs and synthetic environments in ARG Interactive.'
  },
  {
    id: 'layer-interactive',
    level: 'L3 · Simulation & Capital Products',
    title: 'Interactive Worlds & Intelligence Terminals',
    owner: 'ARG Interactive & Aether Labs',
    ownerRoute: '/portfolio/aether-labs',
    summary:
      'Applies the underlying stack to persistent economic simulations (THE MAGNATE concept) and source-attributed market intelligence (Aether Labs).',
    components: ['Aether Intelligence Terminal', 'THE MAGNATE (Planned Sim)', 'Chronos Twin Suite'],
    connectsTo: 'Backed by ARG Ventures permanent capital and continuous R&D feedback loops.'
  }
];

export const TechnologyArchitectureExplorer: React.FC = () => {
  const { resolvedTheme, webglTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const accentHex = webglTheme.accentHex;
  const [activeId, setActiveId] = useState(ARCHITECTURE_LAYERS[1].id);
  const current = ARCHITECTURE_LAYERS.find((l) => l.id === activeId) || ARCHITECTURE_LAYERS[0];

  return (
    <div className="surface-smoked-glass rounded-[2rem] p-6 sm:p-10 border" style={{ borderColor: 'var(--arg-border-strong)' }}>
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b" style={{ borderColor: 'var(--arg-border)' }}>
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em]" style={{ color: accentHex }}>
            Interactive Stack Explorer
          </div>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-light" style={{ color: 'var(--arg-text)' }}>
            How ARG’s Divisions Form One Stack
          </h3>
        </div>
        <Cpu className="w-5 h-5" style={{ color: accentHex }} />
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-2.5">
          {ARCHITECTURE_LAYERS.map((layer) => {
            const active = layer.id === current.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                className="w-full text-left px-4 py-3.5 rounded-[1.15rem] border transition-all"
                style={
                  active
                    ? {
                        borderColor: accentHex,
                        backgroundColor: isLight ? 'rgba(169,216,255,0.34)' : 'rgba(101,185,255,0.14)',
                        color: 'var(--arg-text)'
                      }
                    : {
                        borderColor: 'var(--arg-border)',
                        color: 'var(--arg-text-muted)'
                      }
                }
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: active ? accentHex : 'var(--arg-text-subtle)' }}>
                  {layer.level}
                </div>
                <div className="font-display text-base font-medium mt-0.5" style={{ color: active ? 'var(--arg-text)' : 'var(--arg-text-muted)' }}>
                  {layer.title}
                </div>
              </button>
            );
          })}
        </div>

        <div
          className="lg:col-span-7 rounded-[1.5rem] p-6 sm:p-8 border"
          style={{
            borderColor: 'var(--arg-border)',
            backgroundColor: isLight ? 'rgba(255,255,255,0.72)' : 'rgba(7,13,23,0.65)'
          }}
        >
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: accentHex }}>
            {current.level} · {current.owner}
          </div>
          <h4 className="mt-2 font-display text-2xl font-light" style={{ color: 'var(--arg-text)' }}>
            {current.title}
          </h4>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--arg-text-muted)' }}>
            {current.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {current.components.map((comp) => (
              <span
                key={comp}
                className="px-3 py-1 rounded-full border text-xs font-mono-tech"
                style={{ borderColor: 'var(--arg-border)', color: 'var(--arg-text)' }}
              >
                {comp}
              </span>
            ))}
          </div>

          <p className="mt-5 pt-4 border-t text-xs" style={{ borderColor: 'var(--arg-border)', color: 'var(--arg-text-muted)' }}>
            <strong style={{ color: 'var(--arg-text)' }}>Ecosystem Integration:</strong> {current.connectsTo}
          </p>

          <div className="mt-5">
            <Link
              to={current.ownerRoute}
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em]"
              style={{ color: accentHex }}
            >
              <span>Inspect {current.owner}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
