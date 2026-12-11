export interface TimelineMilestone {
  year: string;
  phase: string;
  title: string;
  description: string;
}

export interface GovernanceMember {
  name: string;
  role: string;
  committee: string;
  tenure: string;
  bio: string;
}

export interface InstitutionalValue {
  index: string;
  title: string;
  statement: string;
  detail: string;
}

export const BRAND_PILLARS: string[] = [
  'Engineering the Next Era.',
  'Intelligence at Global Scale.',
  'Building What Comes Next.',
  'Long-Term Thinking. Extraordinary Execution.',
  'Technology as the Foundation of Progress.'
];

export const CORPORATE_HISTORY: TimelineMilestone[] = [
  {
    year: '2026–2028',
    phase: 'Foundation Era',
    title: 'Incorporation of ARG & Systems Architecture Origins',
    description:
      'Founded by Arkaprava Chattaraj as a systems engineering and computational architecture venture focused on deterministic software infrastructure and high-assurance cloud primitives.'
  },
  {
    year: '2029–2031',
    phase: 'Capital & Intelligence Expansion',
    title: 'Establishment of ARG Ventures & ARG AI',
    description:
      'Expanded from core software systems into sovereign machine intelligence and permanent balance-sheet venture investing, establishing early foundational compute partnerships.'
  },
  {
    year: '2032–2035',
    phase: 'Simulation & Ecosystem Scale',
    title: 'Launch of ARG Interactive & Aether Labs Spin-Out',
    description:
      'Built persistent real-time simulation capabilities for both industrial digital twins and interactive entertainment, while incubating Aether Labs out of the ARG Venture Forge.'
  },
  {
    year: '2036–2040',
    phase: 'Global Infrastructure Integration',
    title: 'Transcontinental Optical & Energy-Disciplined Compute Grid',
    description:
      'Commissioned carbon-aware exascale data regions across Europe, North America, and Asia-Pacific, unifying enterprise software, frontier AI, and photonic hardware R&D.'
  },
  {
    year: '2041–2045',
    phase: 'Institutional Maturity',
    title: 'Global Technology & Investment Holding Institution',
    description:
      'By 2045 (scenario horizon), ARG Corporation operates as a multi-division Fortune-scale institutional benchmark across five core operating groups and an ecosystem of deep-tech holdings.'
  }
];

export const FOUNDER_PROFILE = {
  name: 'Arkaprava Chattaraj',
  title: 'Founder & Chairman, ARG Corporation',
  scenarioContext: '2045 Future-State Executive Profile',
  quote:
    'Institutions endure when they treat engineering rigor, patient capital, and human ambition as a single unified discipline.',
  summary:
    'Within the 2045 future-state scenario of ARG Corporation, Arkaprava Chattaraj serves as Founder and Chairman, overseeing the long-term architectural thesis, capital allocation framework, and multi-decade research mandate connecting ARG Technologies, ARG AI, ARG Interactive, ARG Ventures, and ARG Research.',
  thesisPoints: [
    {
      label: 'Systems Sovereignty',
      text: 'Civilizational infrastructure requires verifiable software, deterministic compute, and architectures engineered to remain reliable across decades.'
    },
    {
      label: 'Patient Compounding',
      text: 'True breakthroughs in photonics, silicon alternatives, and foundational intelligence cannot be constrained by ninety-day financial cycles.'
    },
    {
      label: 'Vertical Coherence',
      text: 'Fundamental research informs infrastructure, infrastructure empowers intelligence and interactive worlds, and strategic capital compounds the entire flywheel.'
    }
  ]
};

export const GOVERNANCE_LEADERSHIP: GovernanceMember[] = [
  {
    name: 'Arkaprava Chattaraj',
    role: 'Founder & Chairman of the Board',
    committee: 'Executive Architecture & Capital Allocation Committee',
    tenure: '2026 — 2045 (Scenario)',
    bio: 'Architect of ARG Corporation’s holding structure, setting multi-decade capital allocation, foundational R&D priorities, and institutional stewardship.'
  },
  {
    name: 'Dr. Elena Lindqvist',
    role: 'Chief Executive Officer — ARG Technologies',
    committee: 'Infrastructure & Sovereign Cloud Council',
    tenure: '2033 — 2045 (Scenario)',
    bio: 'Former distributed systems architect leading global deployment of ARG Strata Cloud and formally verified enterprise kernels.'
  },
  {
    name: 'Dr. Kenji Takahashi',
    role: 'Chief Scientist & Director — ARG Research',
    committee: 'Scientific Advisory & Ethics Board',
    tenure: '2031 — 2045 (Scenario)',
    bio: 'Leads long-horizon programs in silicon-nitride photonics, fault-tolerant quantum interfaces, and formal verification of autonomous reasoning.'
  },
  {
    name: 'Amara Okafor',
    role: 'Managing Partner — ARG Ventures',
    committee: 'Investment & Strategic Acquisitions Committee',
    tenure: '2034 — 2045 (Scenario)',
    bio: 'Directs permanent capital deployment, strategic M&A, and governance across 42 illustrative deep-technology ecosystem holdings including Aether Labs.'
  },
  {
    name: 'Marcus Vance',
    role: 'Chief Financial Officer — ARG Corporation',
    committee: 'Audit, Risk & Balance Sheet Stewardship',
    tenure: '2036 — 2045 (Scenario)',
    bio: 'Oversees global treasury liquidity, multi-horizon infrastructure financing, and transparent institutional scenario reporting.'
  },
  {
    name: 'Claire Beaumont',
    role: 'President — ARG Interactive & Simulation',
    committee: 'Interactive Media & Spatial Standards Group',
    tenure: '2037 — 2045 (Scenario)',
    bio: 'Guides global interactive entertainment studios and industrial digital-twin simulation initiatives across nine scenario studio hubs.'
  }
];

export const INSTITUTIONAL_VALUES: InstitutionalValue[] = [
  {
    index: '01',
    title: 'Architectural Rigor',
    statement: 'Precision before velocity.',
    detail:
      'Every platform shipped under the ARG name is engineered for formal durability, operational clarity, and decades of backward and forward compatibility.'
  },
  {
    index: '02',
    title: 'Capital Discipline',
    statement: 'Permanent conviction over short-term consensus.',
    detail:
      'We deploy balance-sheet capital with a fifteen-to-twenty-five-year horizon, insulating scientific discovery from quarterly volatility.'
  },
  {
    index: '03',
    title: 'Verifiable Intelligence',
    statement: 'Capability anchored in auditability.',
    detail:
      'Artificial intelligence deployed across critical enterprises must be interpretable, bounded, and mathematically accountable.'
  },
  {
    index: '04',
    title: 'Ecological Stewardship',
    statement: 'Performance measured per watt and per carbon unit.',
    detail:
      'Advancing compute density means relentlessly reducing thermal, water, and grid burdens through photonic interconnects and clean baseload alignment.'
  }
];
