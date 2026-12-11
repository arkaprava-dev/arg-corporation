import { NewsItem } from '../types';

export const NEWS_ITEMS: NewsItem[] = [
  {
    slug: 'arg-commissions-alpine-photonic-compute-campus',
    category: 'Technology Developments',
    date: 'November 2045 (Scenario)',
    title: 'ARG Technologies Commissions Next-Generation Alpine Optical Compute Region',
    summary:
      'New hydro-backed sovereign cloud campus integrates Project Lumina photonic matrix interconnects with closed-loop thermal recovery.',
    dateline: 'ZURICH — 2045 Future-State Scenario Release',
    relatedDivision: 'ARG Technologies',
    body: [
      'ARG Technologies today marked the full commissioning of its flagship Alpine Sovereign Compute Region, engineered to deliver deterministic enterprise cloud capacity and high-density AI training backed entirely by zero-carbon hydroelectric baseload.',
      'Within this 2045 scenario milestone, the campus deploys ARG’s Meridian Compute Grid topology paired with silicon-nitride optical interconnects developed by ARG Research, demonstrating an illustrative 1.04 Power Usage Effectiveness profile.',
      'Surplus low-grade thermal output from the closed-loop immersion bays is routed directly into neighboring municipal district heating networks, exemplifying ARG Corporation’s commitment to grid-harmonized infrastructure.'
    ]
  },
  {
    slug: 'aether-labs-aperture-s4-global-industrial-rollout',
    category: 'Acquisitions',
    date: 'October 2045 (Scenario)',
    title: 'Aether Labs Expands Autonomous Spatial Sensing Across Global Logistics Corridors',
    summary:
      'ARG Ventures portfolio company scales Aperture S4 solid-state photonic arrays in partnership with ARG Interactive’s Chronos Twin Suite.',
    dateline: 'MUNICH & SAN FRANCISCO — 2045 Future-State Scenario Release',
    relatedDivision: 'Aether Labs',
    body: [
      'Aether Labs, originally incubated within the ARG Venture Forge and anchored by ARG Ventures, announced broad industrial availability of its Aperture S4 coherent optical sensor platform.',
      'Operating within a 1.8-watt thermal envelope, Aperture S4 fuses solid-state LiDAR and spectral telemetry directly into real-time Chronos digital-twin environments maintained by ARG Interactive.',
      '“Aether Labs embodies our long-horizon company-building philosophy: foundational photonics originating in research, scaled patiently with balance-sheet capital, and integrated seamlessly across the ARG ecosystem,” noted Amara Okafor, Managing Partner of ARG Ventures.'
    ]
  },
  {
    slug: 'chairman-2045-annual-institutional-letter',
    category: 'Corporate Announcements',
    date: 'September 2045 (Scenario)',
    title: 'Chairman Arkaprava Chattaraj Releases 2045 Institutional Letter on Multi-Decade Engineering',
    summary:
      'Annual address outlines ARG Corporation’s 2055 technical horizon across post-silicon computing, formal AI verification, and patient capital.',
    dateline: 'GLOBAL HEADQUARTERS — 2045 Future-State Scenario Release',
    relatedDivision: 'ARG Corporation',
    body: [
      'In his 2045 annual institutional letter, ARG Corporation Founder and Chairman Arkaprava Chattaraj emphasized the foundational link between architectural discipline and long-term capital stewardship.',
      '“Civilization’s most consequential systems cannot be built on fragile abstractions or quarterly impatience,” Chattaraj wrote. “Whether we are verifying autonomous grid software inside ARG AI or funding fifteen-year materials science programs in ARG Research, our standard remains identical: build infrastructure worthy of enduring for half a century.”',
      'The letter highlights illustrative scenario capital commitments toward optical computing, clean energy grid integration, and open scientific monographs.'
    ]
  },
  {
    slug: 'arg-ai-introduces-axiom-7-formal-verification',
    category: 'Press Releases',
    date: 'August 2045 (Scenario)',
    title: 'ARG AI Introduces Axiom-7 with Embedded Formal Proof Verification',
    summary:
      'Next-generation enterprise reasoning platform enforces deterministic safety and regulatory invariants prior to every autonomous action.',
    dateline: 'LONDON & BENGALURU — 2045 Future-State Scenario Release',
    relatedDivision: 'ARG AI',
    body: [
      'ARG AI unveiled Axiom-7, the latest release of its flagship enterprise intelligence engine, introducing hardware-accelerated invariant proof checking through the Sentinel Governance Layer.',
      'Designed for regulated financial clearing, aerospace simulation, and autonomous manufacturing, Axiom-7 guarantees that every generated execution plan conforms to explicit mathematical and operational boundaries.'
    ]
  },
  {
    slug: 'arg-research-publishes-project-lumina-monograph',
    category: 'Research Publications',
    date: 'July 2045 (Scenario)',
    title: 'ARG Research Publishes Landmark Monograph on Sub-Picojoule Photonic Matrix Compute',
    summary:
      'Peer-reviewed open monograph details fabrication breakthroughs reducing cluster interconnect energy by nearly an order of magnitude.',
    dateline: 'ZURICH — 2045 Future-State Scenario Release',
    relatedDivision: 'ARG Research',
    body: [
      'ARG Research has released Monograph ARG-MONO-045 through the ARG Open Monographs program, presenting five years of experimental validation behind Project Lumina.',
      'Led by Chief Scientist Dr. Kenji Takahashi, the team demonstrated coherent silicon-nitride interferometer meshes operating stably across 64-wafer interconnected testbeds.'
    ]
  },
  {
    slug: 'arg-interactive-unveils-aethelgard-6-tokyo-showcase',
    category: 'Leadership Announcements',
    date: 'May 2045 (Scenario)',
    title: 'ARG Interactive Expands Tokyo & Toronto Studios Under New Simulation Architecture Charter',
    summary:
      'President Claire Beaumont outlines unified roadmap bridging next-generation interactive worlds and industrial digital twins.',
    dateline: 'TOKYO & TORONTO — 2045 Future-State Scenario Release',
    relatedDivision: 'ARG Interactive',
    body: [
      'ARG Interactive announced an expanded engineering charter across its Tokyo and Toronto simulation campuses, deploying Aethelgard Engine 6 across both interactive entertainment productions and enterprise industrial twin deployments.'
    ]
  }
];

export const getNewsBySlug = (slug: string): NewsItem | undefined =>
  NEWS_ITEMS.find((n) => n.slug === slug);
