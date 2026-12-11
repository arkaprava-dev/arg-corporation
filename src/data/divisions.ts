import { Division } from '../types';

export const DIVISIONS: Division[] = [
  {
    slug: 'arg-technologies',
    id: 'DIV-01',
    name: 'ARG Technologies',
    shortName: 'Technologies',
    category: 'operating',
    parentRelationship: 'Core Operating Subsidiary — Wholly Owned by ARG Corporation',
    tagline: 'Mission-critical enterprise software, distributed cloud fabrics, and sovereign computing architecture.',
    summary:
      'ARG Technologies engineers the foundational software substrates, high-assurance cloud systems, and next-generation compute fabrics that power global enterprises, industrial infrastructure, and institutional networks.',
    mandate:
      'To deliver deterministic reliability, exascale throughput, and architectural security across the world’s most demanding software and computing environments.',
    visualTheme: 'technologies',
    establishedScenario: '2028 Scenario Formation',
    headquartersRegion: 'Zurich & San Francisco Hubs',
    capabilities: [
      'Distributed sovereign cloud fabrics',
      'High-assurance enterprise operating systems',
      'Photonic and heterogeneous compute compilers',
      'Zero-trust cryptographic data pipelines',
      'Real-time industrial telemetry & orchestration'
    ],
    products: [
      {
        name: 'ARG Strata Cloud',
        code: 'STR-45',
        domain: 'Cloud Infrastructure',
        summary:
          'Multi-region sovereign cloud fabric unifying bare-metal photonic clusters with deterministic workload scheduling across continents.'
      },
      {
        name: 'ARG CoreOS Enterprise',
        code: 'COS-9',
        domain: 'Systems Software',
        summary:
          'Formally verified microkernel and enterprise runtime engineered for financial clearing, autonomous logistics, and energy grids.'
      },
      {
        name: 'Helios Compiler Suite',
        code: 'HCS-4',
        domain: 'Engineering Platforms',
        summary:
          'Unified toolchain compiling high-level systems code across silicon, optical interconnects, and specialized AI accelerators.'
      }
    ],
    metrics: [
      { label: 'Fabric Availability Target', value: '99.9999%', note: '2045 Scenario SLA' },
      { label: 'Active Compute Regions', value: '38', note: 'Illustrative Footprint' },
      { label: 'Enterprise Node Capacity', value: '14.2M+', note: 'Scenario Model' }
    ],
    interconnections: [
      {
        targetSlug: 'arg-ai',
        targetName: 'ARG AI',
        synergy: 'Supplies distributed orchestration and verified runtime layers for frontier model training and inference.'
      },
      {
        targetSlug: 'arg-interactive',
        targetName: 'ARG Interactive',
        synergy: 'Powers global low-latency state synchronization for persistent simulated environments.'
      }
    ]
  },
  {
    slug: 'arg-ai',
    id: 'DIV-02',
    name: 'ARG AI',
    shortName: 'Intelligence',
    category: 'operating',
    parentRelationship: 'Core Operating Subsidiary — Wholly Owned by ARG Corporation',
    tagline: 'Frontier machine intelligence, planetary-scale AI infrastructure, and verifiable autonomous systems.',
    summary:
      'ARG AI develops foundational reasoning architectures, physical-world intelligence models, and vertically integrated AI compute clusters designed for scientific discovery, enterprise synthesis, and industrial automation.',
    mandate:
      'To establish intelligence as an auditable, energy-disciplined utility operating reliably at civilizational scale.',
    visualTheme: 'ai',
    establishedScenario: '2030 Scenario Formation',
    headquartersRegion: 'London & Bengaluru Hubs',
    capabilities: [
      'Multimodal scientific & engineering foundation models',
      'Exascale optical training & inference clusters',
      'Verifiable alignment & deterministic guardrails',
      'Autonomous systems orchestration for physical industry',
      'Low-wattage edge intelligence architectures'
    ],
    products: [
      {
        name: 'Axiom Reasoning Engine',
        code: 'AXM-7',
        domain: 'Foundation Intelligence',
        summary:
          'Enterprise-grade neural-symbolic intelligence platform combining mathematical verification with multimodal synthesis.'
      },
      {
        name: 'Meridian Compute Grid',
        code: 'MCG-X',
        domain: 'AI Infrastructure',
        summary:
          'Liquid-cooled, carbon-aware AI supercomputing topology linking regional training pods through ultra-low-latency optical links.'
      },
      {
        name: 'Sentinel Governance Layer',
        code: 'SGL-3',
        domain: 'AI Safety & Audit',
        summary:
          'Continuous interpretability, provenance, and policy-verification layer embedded into every institutional deployment.'
      }
    ],
    metrics: [
      { label: 'Peak Cluster Throughput', value: '18.4 EF', note: '2045 Scenario Capacity' },
      { label: 'Energy Efficiency Gain', value: '6.8x', note: 'vs. 2035 Baseline' },
      { label: 'Verified Enterprise Models', value: '120+', note: 'Scenario Portfolio' }
    ],
    interconnections: [
      {
        targetSlug: 'arg-research',
        targetName: 'ARG Research',
        synergy: 'Translates fundamental breakthroughs in non-von-Neumann and neuro-symbolic computing into production systems.'
      },
      {
        targetSlug: 'aether-labs',
        targetName: 'Aether Labs',
        synergy: 'Integrates spatial perception models with Aether Labs’ photonic hardware interfaces.'
      }
    ]
  },
  {
    slug: 'arg-interactive',
    id: 'DIV-03',
    name: 'ARG Interactive',
    shortName: 'Interactive',
    category: 'operating',
    parentRelationship: 'Core Operating Subsidiary — Wholly Owned by ARG Corporation',
    tagline: 'Persistent digital worlds, real-time physics simulation, and next-generation interactive media.',
    summary:
      'ARG Interactive merges cinematic artistry with real-time computational physics to craft expansive interactive entertainment universes alongside high-fidelity industrial and architectural simulation platforms.',
    mandate:
      'To pioneer the convergence of interactive storytelling, human creativity, and physically accurate simulated environments.',
    visualTheme: 'interactive',
    establishedScenario: '2032 Scenario Formation',
    headquartersRegion: 'Tokyo & Toronto Hubs',
    capabilities: [
      'Real-time neural rendering & ray-traced acoustics',
      'Large-scale persistent world simulation engines',
      'Digital twin environments for aerospace & urban planning',
      'Procedural narrative & reactive world-state systems',
      'Cross-reality spatial authoring pipelines'
    ],
    products: [
      {
        name: 'THE MAGNATE (Planned Concept)',
        code: 'MGN-SIM',
        domain: 'Economic-Life Simulation',
        summary:
          'Illustrative finance and economic-life simulation concept featuring a living economy, banking systems, credit mechanics, loans & repayments, taxation, gig economy dynamics, and persistent dynamic NPCs.'
      },
      {
        name: 'Aethelgard Engine',
        code: 'AEG-6',
        domain: 'Simulation & Rendering',
        summary:
          'Next-generation distributed simulation engine capable of rendering millions of concurrent physics-accurate entities.'
      },
      {
        name: 'Continuum Worlds',
        code: 'CTW-1',
        domain: 'Interactive Entertainment',
        summary:
          'Flagship studio collective building enduring interactive franchises and cultural experiences across global platforms.'
      },
      {
        name: 'Chronos Twin Suite',
        code: 'CTS-4',
        domain: 'Enterprise Simulation',
        summary:
          'Synthetic environment platform for training robotics, simulating climate infrastructure, and testing urban logistics.'
      }
    ],
    metrics: [
      { label: 'Concurrent World Entities', value: '4.0M+', note: 'Single-Shard Scenario' },
      { label: 'Global Simulation Studios', value: '9', note: '2045 Scenario Network' },
      { label: 'Frame Latency Floor', value: '< 4.2ms', note: 'Edge-Stream Target' }
    ],
    interconnections: [
      {
        targetSlug: 'arg-technologies',
        targetName: 'ARG Technologies',
        synergy: 'Runs simulation shards on ARG Strata Cloud edge nodes.'
      },
      {
        targetSlug: 'arg-ai',
        targetName: 'ARG AI',
        synergy: 'Uses synthetic simulation environments to generate physically grounded training corpora.'
      }
    ]
  },
  {
    slug: 'arg-ventures',
    id: 'DIV-04',
    name: 'ARG Ventures',
    shortName: 'Ventures',
    category: 'operating',
    parentRelationship: 'Strategic Capital Arm — Wholly Owned by ARG Corporation',
    tagline: 'Patient institutional capital, strategic acquisitions, and deep-technology company building.',
    summary:
      'ARG Ventures deploys permanent and multi-decade institutional capital into foundational deep-tech enterprises, strategic acquisitions, and internal venture incubation across computing, energy, autonomy, and frontier science.',
    mandate:
      'To compound long-term technological and economic value by backing visionary founders with patient capital and full-stack institutional infrastructure.',
    visualTheme: 'ventures',
    establishedScenario: '2029 Scenario Formation',
    headquartersRegion: 'Singapore & New York Hubs',
    capabilities: [
      'Multi-decade balance-sheet venture investing',
      'Strategic M&A and institutional integration',
      'Internal venture studio & spin-out incubation',
      'Compute-for-equity infrastructure partnerships',
      'Cross-border sovereign and industrial co-investment'
    ],
    products: [
      {
        name: 'Frontier Core Fund',
        code: 'FCF-IV',
        domain: 'Institutional Venture',
        summary:
          'Dedicated capital vehicle backing Series A through pre-public leaders in silicon photonics, materials science, and autonomous robotics.'
      },
      {
        name: 'ARG Forge Incubator',
        code: 'AFG-0',
        domain: 'Venture Creation',
        summary:
          'Internal company-building engine pairing ARG Research breakthroughs with seasoned operational leadership.'
      },
      {
        name: 'Strategic Holdings Desk',
        code: 'SHD-1',
        domain: 'Acquisitions & Partnerships',
        summary:
          'Permanent-capital acquisition platform integrating category-defining technology companies into the ARG ecosystem.'
      }
    ],
    metrics: [
      { label: 'Assets Under Management', value: '$148.0B', note: '2045 Scenario AUM' },
      { label: 'Committed Horizon', value: '15–25 Yrs', note: 'Patient Capital Model' },
      { label: 'Ecosystem Portfolio', value: '42 Co.', note: 'incl. 80% Aether Labs' }
    ],
    interconnections: [
      {
        targetSlug: 'aether-labs',
        targetName: 'Aether Labs',
        synergy: 'Flagship portfolio company backed from seed incubation through global commercial deployment.'
      },
      {
        targetSlug: 'arg-research',
        targetName: 'ARG Research',
        synergy: 'Commercializes long-horizon laboratory breakthroughs into independent or wholly owned operating companies.'
      }
    ]
  },
  {
    slug: 'arg-research',
    id: 'DIV-05',
    name: 'ARG Research',
    shortName: 'Research',
    category: 'operating',
    parentRelationship: 'Fundamental R&D Division — Wholly Owned by ARG Corporation',
    tagline: 'Long-horizon scientific discovery, post-silicon computing, and civilizational technology research.',
    summary:
      'ARG Research operates free from short-term commercial cycles, uniting physicists, computer scientists, mathematicians, and systems architects to solve foundational problems ten to twenty years ahead of market adoption.',
    mandate:
      'To expand the frontier of human technical capability through disciplined, peer-reviewed, and verifiable scientific inquiry.',
    visualTheme: 'research',
    establishedScenario: '2027 Scenario Formation',
    headquartersRegion: 'Zurich, Cambridge (UK) & Kyoto Hubs',
    capabilities: [
      'Photonic & topological quantum computing architectures',
      'Thermodynamically reversible logic & ultra-low-energy chips',
      'Formal verification & mathematically provable AI',
      'Computational materials & clean energy storage modeling',
      'Next-generation human-computer spatial interfaces'
    ],
    products: [
      {
        name: 'Project Lumina',
        code: 'PRJ-L9',
        domain: 'Optical Computing',
        summary:
          'Coherent silicon-nitride photonic matrix processors achieving sub-picojoule per operation efficiency in laboratory trials.'
      },
      {
        name: 'CryoNode Program',
        code: 'CRN-2',
        domain: 'Quantum Systems',
        summary:
          'Fault-tolerant error-corrected logical qubit architecture integrated directly with classical control planes.'
      },
      {
        name: 'ARG Open Monographs',
        code: 'AOM-45',
        domain: 'Scientific Publishing',
        summary:
          'Institutional peer-reviewed publication series sharing foundational frameworks with the global academic community.'
      }
    ],
    metrics: [
      { label: 'Published Monographs', value: '340+', note: '2045 Scenario Archive' },
      { label: 'Research Horizon', value: '10–20 Yrs', note: 'Non-Commercial Mandate' },
      { label: 'Global Labs', value: '6', note: 'Illustrative Campuses' }
    ],
    interconnections: [
      {
        targetSlug: 'arg-ai',
        targetName: 'ARG AI',
        synergy: 'Transfers formal verification and neural-symbolic breakthroughs into Axiom models.'
      },
      {
        targetSlug: 'arg-technologies',
        targetName: 'ARG Technologies',
        synergy: 'Transitions post-silicon interconnect research into production cloud clusters.'
      }
    ]
  },
  {
    slug: 'aether-labs',
    id: 'ECO-01',
    name: 'Aether Labs',
    shortName: 'Aether Labs',
    category: 'portfolio',
    parentRelationship: 'ARG Ecosystem Portfolio Company — 80% ARG Corporation Equity Ownership',
    tagline: 'An intelligence terminal for understanding technology, markets, startups and emerging industries.',
    summary:
      'Guided by the principle "Always Cited. Always Verifiable.", Aether Labs transforms fragmented public filings, research preprints, and startup disclosures into structured intelligence across its Intelligence Terminal, Pitch Deck Analyzer, and Portfolio Analyzer.',
    mandate:
      'To make fragmented technological, market, and regulatory information structured, source-attributed, and verifiable without claiming privileged data access.',
    visualTheme: 'aether',
    establishedScenario: 'Illustrative Venture Scenario',
    headquartersRegion: 'India-First Strategy · Global Scope',
    capabilities: [
      'Technology, startup, AI, market & crypto intelligence',
      'Always Cited, Always Verifiable source-lineage architecture',
      'India-first public registry indexing (SEBI, MCA, arXiv, YC, TechCrunch)',
      'AI-assisted Pitch Deck Analyzer across 8 diligence dimensions',
      'Portfolio Analyzer, sector concentration & custom watchlists'
    ],
    products: [
      {
        name: 'Aether Intelligence Terminal',
        code: 'AET-TERM',
        domain: 'Intelligence Terminal',
        summary:
          'Centralized environment synthesizing technology developments, startup activity, AI releases, and regulatory disclosures with inline citations.'
      },
      {
        name: 'Pitch Deck Analyzer',
        code: 'AET-PDA',
        domain: 'Diligence Workflow',
        summary:
          'Evaluates startup pitch decks across business model, market sizing, competition, financials, revenue, team, risk, and positioning.'
      },
      {
        name: 'Portfolio Analyzer & Watchlists',
        code: 'AET-PRT',
        domain: 'Monitoring & Risk',
        summary:
          'Tracks portfolio exposure, sector concentration, and curated company or technology watchlists against public updates.'
      }
    ],
    metrics: [
      { label: 'Modeled ARG Ownership', value: '80%', note: 'Illustrative Assumption' },
      { label: 'Later Valuation Scenario', value: '$116M', note: 'Separate Planning Model' },
      { label: 'Earlier Planning ARR', value: '$2.0M', note: 'Earlier Scenario: $16–20M' }
    ],
    interconnections: [
      {
        targetSlug: 'arg-ventures',
        targetName: 'ARG Ventures',
        synergy: 'Supports institutional diligence, portfolio exposure diagnostics, and venture intelligence workflows.'
      },
      {
        targetSlug: 'arg-ai',
        targetName: 'ARG AI',
        synergy: 'Applies verifiable citation-grounded synthesis and structured entity extraction to public corpora.'
      }
    ]
  }
];

const SLUG_ALIASES: Record<string, string> = {
  technologies: 'arg-technologies',
  ai: 'arg-ai',
  interactive: 'arg-interactive',
  ventures: 'arg-ventures',
  research: 'arg-research',
  aether: 'aether-labs'
};

export const getDivisionBySlug = (slug: string): Division | undefined => {
  const normalized = SLUG_ALIASES[slug] || slug;
  return DIVISIONS.find((d) => d.slug === normalized);
};
