export interface AetherProduct {
  slug: 'intelligence' | 'pitch-deck-analyzer' | 'portfolio-analyzer';
  route: string;
  code: string;
  name: string;
  tagline: string;
  summary: string;
  statusLabel: string;
  capabilities: string[];
  workflowSteps: { step: string; title: string; detail: string }[];
  sampleDimensions: { label: string; value: string; note: string }[];
}

export interface AetherSource {
  name: string;
  category: 'Regulatory' | 'Startup & Venture' | 'Research & Technical' | 'Corporate & News';
  scope: string;
  verificationRule: string;
}

export interface AetherWatchlistConcept {
  id: string;
  name: string;
  focus: string;
  trackedSignals: string[];
  updateCadence: string;
}

export const AETHER_IDENTITY = {
  name: 'Aether Labs',
  parentRelationship: 'Flagship Intelligence Portfolio Company · 80% Modeled ARG Ownership Scenario',
  positioning:
    'An intelligence terminal for understanding the world of technology, markets, startups and emerging industries.',
  philosophy: 'Always Cited. Always Verifiable.',
  summary:
    'Aether Labs transforms fragmented regulatory filings, technical papers, startup announcements, and market disclosures into structured, source-attributed intelligence. Every analytical output separates published primary source facts from AI-assisted synthesis.',
  domains: [
    'Technology Intelligence',
    'Startup Intelligence',
    'Artificial Intelligence Research Tracking',
    'Market & Sector Intelligence',
    'Digital Asset & Crypto Research',
    'Company Monitoring & Watchlists',
    'Research Discovery',
    'Investment Analysis & Strategic Reporting'
  ]
};

export const AETHER_PRODUCTS: AetherProduct[] = [
  {
    slug: 'intelligence',
    route: '/portfolio/aether-labs/intelligence',
    code: 'AET-TERM',
    name: 'Aether Intelligence Terminal',
    tagline: 'Centralized intelligence environment for technology, startups, AI, and emerging markets.',
    summary:
      'Unifies regulatory records, technical preprints, startup funding disclosures, and sector signals into a single verifiable terminal with inline citation lineage.',
    statusLabel: 'Illustrative Product Architecture',
    capabilities: [
      'Cross-indexed technology & AI development streams',
      'India-first regulatory & corporate registry entity linking (SEBI, MCA public filings)',
      'Global startup cohort, accelerator, and sector intelligence tracking',
      'Digital asset protocol & market structure research briefs',
      'Structured citation graph linking every claim to its primary public source'
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Public Source Ingestion',
        detail: 'Collects publicly available filings, research preprints, and official disclosures with timestamped URLs.'
      },
      {
        step: '02',
        title: 'Entity & Claim Normalization',
        detail: 'Maps companies, founders, technologies, and financial figures to canonical entity graphs.'
      },
      {
        step: '03',
        title: 'Attributed Synthesis',
        detail: 'Separates verbatim source facts from AI-generated analytical summaries with inline citations.'
      }
    ],
    sampleDimensions: [
      { label: 'Attribution Standard', value: '100% Cited', note: 'Every claim linked to public source' },
      { label: 'Primary Strategy', value: 'India-First', note: 'SEBI & MCA public records + global tech' },
      { label: 'Access Tier Concept', value: '₹499 / mo', note: 'Proposed individual plan assumption' }
    ]
  },
  {
    slug: 'pitch-deck-analyzer',
    route: '/portfolio/aether-labs/pitch-deck-analyzer',
    code: 'AET-PDA',
    name: 'Pitch Deck Analyzer',
    tagline: 'Structured AI-assisted evaluation of startup pitch decks across eight institutional dimensions.',
    summary:
      'Converts founder pitch materials into standardized diligence memos that highlight assumptions, market sizing logic, competitive overlaps, unit-economics sensitivities, and open verification questions.',
    statusLabel: 'Interactive Workflow Concept',
    capabilities: [
      'Business model & revenue-engine decomposition',
      'TAM / SAM / SOM assumption stress-testing against public benchmarks',
      'Competitive landscape & moat differentiation mapping',
      'Financial projection consistency & runway sensitivity checks',
      'Team, execution risk, and strategic positioning red-flag surfacing'
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Slide & Claim Extraction',
        detail: 'Parses narrative claims, financial tables, market sizing slides, and go-to-market milestones.'
      },
      {
        step: '02',
        title: 'Eight-Dimension Scoring',
        detail: 'Evaluates Business Model, Market, Competition, Financials, Revenue, Team, Risk, and Positioning.'
      },
      {
        step: '03',
        title: 'Diligence Question Pack',
        detail: 'Generates source-backed verification prompts for analyst and investment-committee review.'
      }
    ],
    sampleDimensions: [
      { label: 'Business Model', value: 'Clarity & Unit Economics', note: 'Pricing, CAC/LTV, margin structure' },
      { label: 'Market Opportunity', value: 'Bottom-Up Sizing', note: 'Addressable demand vs. top-down claims' },
      { label: 'Competitive Landscape', value: 'Incumbent & Startup Map', note: 'Direct, adjacent, and substitute actors' },
      { label: 'Financial & Risk Audit', value: 'Assumption Traceability', note: 'Burn, dilution, and execution bottlenecks' }
    ]
  },
  {
    slug: 'portfolio-analyzer',
    route: '/portfolio/aether-labs/portfolio-analyzer',
    code: 'AET-PRT',
    name: 'Portfolio Analyzer & Watchlists',
    tagline: 'Continuous exposure monitoring, concentration diagnostics, and curated sector watchlists.',
    summary:
      'Enables venture teams, analysts, and research groups to monitor portfolio holdings and thematic watchlists against regulatory updates, technical breakthroughs, and competitive shifts.',
    statusLabel: 'Portfolio & Watchlist Concept',
    capabilities: [
      'Sector, geography, and stage concentration diagnostics',
      'Company-level risk indicator & milestone drift tracking',
      'Custom watchlists for startups, AI models, and emerging industries',
      'Automated research & regulatory alert digests',
      'Structured LP and investment-committee portfolio reporting'
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Holdings & Watchlist Setup',
        detail: 'Organizes portfolio entities alongside tracked private companies, sectors, and research domains.'
      },
      {
        step: '02',
        title: 'Signal & Exposure Mapping',
        detail: 'Cross-references holdings against sector concentration, regulatory notices, and competitive launches.'
      },
      {
        step: '03',
        title: 'Strategic Review Output',
        detail: 'Produces citation-backed monitoring briefs distinguishing verified events from analytical commentary.'
      }
    ],
    sampleDimensions: [
      { label: 'Concentration View', value: 'Sector / Stage', note: 'Cross-portfolio overlap & risk flags' },
      { label: 'Watchlist Scope', value: 'Companies & Tech', note: 'Startups, AI releases, public filings' },
      { label: 'Enterprise Delivery', value: 'B2B API & Reports', note: 'Proposed institutional integration' }
    ]
  }
];

export const AETHER_SOURCE_METHODOLOGY: AetherSource[] = [
  {
    name: 'SEBI Public Publications & Disclosures',
    category: 'Regulatory',
    scope: 'Public regulatory circulars, offer documents, and market disclosures in India.',
    verificationRule: 'Publicly accessible filings only; no privileged or non-public regulatory access.'
  },
  {
    name: 'MCA Public Company Information',
    category: 'Regulatory',
    scope: 'Publicly filed corporate registry metadata, incorporations, and statutory disclosures.',
    verificationRule: 'Timestamped citation to public registry records; explicitly separated from estimates.'
  },
  {
    name: 'Y Combinator & Startup Ecosystem Resources',
    category: 'Startup & Venture',
    scope: 'Public company directories, launch notes, and ecosystem benchmarks.',
    verificationRule: 'Attributed to named directory entries and founder-published announcements.'
  },
  {
    name: 'TechCrunch & Technology Reporting',
    category: 'Corporate & News',
    scope: 'Reported financing rounds, product launches, and sector developments.',
    verificationRule: 'Tagged as secondary journalistic reporting with publication date and link.'
  },
  {
    name: 'arXiv Preprints & Official Disclosures',
    category: 'Research & Technical',
    scope: 'Open-access scientific preprints, model cards, and official company announcements.',
    verificationRule: 'Distinguishes unreviewed preprints from peer-reviewed work and official releases.'
  }
];

export const AETHER_WATCHLIST_CONCEPTS: AetherWatchlistConcept[] = [
  {
    id: 'wl-india-ai',
    name: 'India Deep-Tech & AI Infrastructure',
    focus: 'Compute, foundation-model tooling, and enterprise SaaS',
    trackedSignals: ['MCA filings', 'arXiv releases', 'Seed-to-Series B announcements'],
    updateCadence: 'Daily Digest Concept'
  },
  {
    id: 'wl-reg-capital',
    name: 'Regulatory & Capital Markets Watch',
    focus: 'SEBI circulars, public DRHP filings, and governance notices',
    trackedSignals: ['SEBI publications', 'Exchange circulars', 'Audit disclosures'],
    updateCadence: 'Event-Triggered Concept'
  },
  {
    id: 'wl-frontier-compute',
    name: 'Photonic & Distributed Systems Frontier',
    focus: 'Next-generation interconnects, compilers, and silicon',
    trackedSignals: ['arXiv cs.AR / cs.DC', 'Official lab notes', 'Patent publications'],
    updateCadence: 'Weekly Brief Concept'
  }
];

export const AETHER_COMMERCIAL_MODEL = [
  {
    tier: 'Individual Terminal Concept',
    priceAssumption: '₹499 / month',
    audience: 'Independent analysts, founders, and researchers',
    scope: 'Proposed entry subscription assumption for intelligence terminal, search, and core watchlists.'
  },
  {
    tier: 'B2B Intelligence API',
    priceAssumption: 'Proposed Usage / Enterprise Licensing',
    audience: 'Financial institutions, SaaS platforms, and internal research stacks',
    scope: 'Structured JSON entity graphs, citation lineage, and monitoring webhooks.'
  },
  {
    tier: 'Bulk Reports & Enterprise Access',
    priceAssumption: 'Proposed Institutional Contract',
    audience: 'Venture funds, corporate development teams, and advisory firms',
    scope: 'Batch Pitch Deck Analyzer workflows, Portfolio Analyzer seats, and white-label deployments.'
  }
];

export const AETHER_HISTORICAL_PLANNING = {
  disclaimer:
    'Illustrative Historical Planning Scenarios Only — These figures come from distinct internal planning discussions and must NOT be combined into one financial statement or interpreted as audited results or live market valuations.',
  scenarios: [
    {
      label: 'Initial ARR Milestone Discussed',
      value: '$2.0M',
      context: 'Early-stage commercial planning target',
      note: 'Proposed subscription & API traction benchmark in initial planning.'
    },
    {
      label: 'Earlier Valuation Scenario',
      value: '$16–20M',
      context: 'Earlier Planning Scenario',
      note: 'Historical early-stage valuation model; distinct from later scale assumptions.'
    },
    {
      label: 'Later Valuation Scenario',
      value: '$116M',
      context: 'Later Scaled Planning Scenario',
      note: 'Later-stage scenario assumption reflecting expanded B2B & terminal adoption.'
    },
    {
      label: 'Modeled ARG Ownership',
      value: '80%',
      context: 'Holding Structure Assumption',
      note: 'Illustrative majority ownership assumption within the ARG ecosystem.'
    }
  ]
};
