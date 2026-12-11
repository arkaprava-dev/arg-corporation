import { ResearchArticle } from '../types';

export const RESEARCH_ARTICLES: ResearchArticle[] = [
  {
    slug: 'coherent-silicon-nitride-photonics-2045',
    code: 'ARG-MONO-045',
    category: 'Research Publications',
    title: 'Coherent Silicon-Nitride Photonics for Sub-Picojoule Exascale Matrix Compute',
    subtitle:
      'Experimental architectural evaluation of optical waveguide meshes replacing copper-bound matrix interconnects in frontier model clusters.',
    date: 'Q4 2045 (Scenario Monograph)',
    readTime: '14 min read',
    authors: [
      { name: 'Dr. Kenji Takahashi', role: 'Chief Scientist, ARG Research' },
      { name: 'Dr. Mei-Ling Zhou', role: 'Principal Photonic Architect' }
    ],
    division: 'ARG Research',
    abstract:
      'As transformer and neuro-symbolic architectures scale past multi-trillion parameter regimes, electrical interconnect energy dominates total cluster power budgets. This monograph documents ARG Research’s Project Lumina methodology: monolithic silicon-nitride optical matrix units co-packaged alongside high-bandwidth memory stacks, demonstrating an illustrative 6.8x improvement in compute-per-watt under controlled laboratory benchmarks.',
    keyFindings: [
      'Coherent optical interference arrays perform dense linear projections at 0.08 pJ per multiply-accumulate operation in scenario trials.',
      'Closed-loop thermal stabilization maintains phase fidelity within +/- 0.002 radians across 64-wafer interconnected racks.',
      'Hybrid optical-electronic scheduling reduces tail latency across continental inference topologies by 41%.'
    ],
    sections: [
      {
        id: 'context',
        heading: '1. Beyond the Electrical Interconnect Wall',
        paragraphs: [
          'For two decades, scaling machine intelligence relied primarily on transistor density improvements and ever-larger liquid-cooled electrical clusters. By the late 2030s, capacitive charging along copper traces and SerDes serialization accounted for over sixty percent of datacenter energy expenditure.',
          'Project Lumina was initiated inside ARG Research with a clear architectural premise: move data movement and linear algebra onto coherent light wherever matrix dimensionality justifies optical coupling.'
        ],
        callout:
          'Optical matrix execution transforms heat dissipation from a cluster-level bottleneck into a deterministic waveguide routing problem.'
      },
      {
        id: 'architecture',
        heading: '2. Monolithic Waveguide Mesh Topology',
        paragraphs: [
          'Rather than treating photonics solely as rack-to-rack transceivers, our fabrication architecture embeds Mach-Zehnder interferometer meshes directly onto low-loss silicon-nitride interposers. Weights are held in non-volatile phase-change cells adjacent to each optical modulator.',
          'By multiplexing sixteen wavelength channels simultaneously through shared waveguides, a single photonic tile sustains parallel tensor contractions without repeated DRAM fetches.'
        ]
      },
      {
        id: 'implications',
        heading: '3. Institutional Deployment Outlook',
        paragraphs: [
          'Within the 2045 ARG infrastructure roadmap, photonic co-processors operate inside Meridian Compute Grid regional pods alongside conventional CMOS control logic, executing high-throughput scientific inference and deterministic verification workloads.'
        ]
      }
    ]
  },
  {
    slug: 'formal-verification-for-autonomous-enterprise-systems',
    code: 'ARG-TECH-118',
    category: 'Technology Papers',
    title: 'Deterministic Guardrails: Neural-Symbolic Verification in Critical Infrastructure',
    subtitle:
      'Embedding SMT-backed invariant proofs directly inside the Axiom Reasoning Engine inference loop.',
    date: 'Q3 2045 (Scenario Paper)',
    readTime: '11 min read',
    authors: [
      { name: 'Dr. Elena Lindqvist', role: 'CEO, ARG Technologies' },
      { name: 'Soren Halvorsen', role: 'Fellow, Formal Systems' }
    ],
    division: 'ARG AI',
    abstract:
      'Purely stochastic language and world models cannot govern electrical transmission grids, aerospace flight envelopes, or institutional financial clearing without mathematical guarantees. We present the Sentinel Governance Layer: a runtime architecture that compiles operational policies into machine-checkable invariants enforced before any downstream action token is emitted.',
    keyFindings: [
      'Zero unverified actuator commands permitted across grid-balancing and industrial robotics deployments.',
      'Sub-12ms formal proof checking achieved through incremental satisfiability caching.',
      'Complete cryptographic audit trails bind model state, input provenance, and policy signatures.'
    ],
    sections: [
      {
        id: 'problem',
        heading: '1. Why Probabilistic Safety Is Insufficient',
        paragraphs: [
          'Statistical alignment techniques lower failure rates dramatically, yet a 0.01% edge-case error rate remains unacceptable across systems operating millions of decisions per hour. Critical infrastructure demands deterministic boundary enforcement.',
          'ARG AI separates hypothesis generation—handled by large foundation weights—from admissibility verification—enforced by compiled formal kernels.'
        ]
      },
      {
        id: 'architecture',
        heading: '2. Compiled Invariant Kernels',
        paragraphs: [
          'Every Axiom Reasoning Engine deployment in regulated sectors pairs neural state proposals with a domain-specific formal specification written in ARG CoreOS policy notation. Proposed state transitions that violate physical, financial, or safety invariants are rejected deterministically prior to execution.'
        ],
        callout:
          'Intelligence proposes within unbounded possibility; formal verification disposes strictly within proven safety envelopes.'
      }
    ]
  },
  {
    slug: 'sovereign-compute-economics-2045',
    code: 'ARG-OUTL-022',
    category: 'Future Outlook',
    title: 'The Geopolitics and Economics of Sovereign Compute Infrastructure',
    subtitle:
      'How regional energy baseloads, cryptographic attestation, and optical backbones define industrial competitiveness in 2045.',
    date: 'Q3 2045 (Scenario Outlook)',
    readTime: '9 min read',
    authors: [
      { name: 'Amara Okafor', role: 'Managing Partner, ARG Ventures' },
      { name: 'ARG Strategy Desk', role: 'Global Macroeconomic Research' }
    ],
    division: 'ARG Ventures',
    abstract:
      'Compute has evolved from an enterprise IT expense into primary civilizational capital—comparable to rail networks, electrical grids, and deepwater ports in prior centuries. This outlook examines how sovereign cloud fabrics and clean-baseload co-location govern industrial productivity in the 2045 scenario landscape.',
    keyFindings: [
      'Regions pairing abundant zero-carbon baseload energy with optical compute pods capture disproportionate scientific and manufacturing output.',
      'Hardware-attested data residency becomes a baseline requirement for cross-border institutional capital.',
      'Patient balance-sheet financing outperforms short-term debt structures for multi-gigawatt infrastructure buildouts.'
    ],
    sections: [
      {
        id: 'capital',
        heading: '1. Compute as Long-Duration Infrastructure',
        paragraphs: [
          'The capital intensity of exascale computing mirrors regulated utilities rather than legacy software businesses. Institutions that integrate chip architecture, thermal engineering, power procurement, and enterprise software platforms achieve compounding structural advantages.'
        ]
      },
      {
        id: 'strategy',
        heading: '2. The ARG Integrated Holding Model',
        paragraphs: [
          'By aligning ARG Technologies’ sovereign cloud software with ARG Ventures’ long-duration infrastructure partnerships, ARG Corporation treats regional compute regions as permanent productive assets.'
        ]
      }
    ]
  },
  {
    slug: 'spatial-continuity-in-chronos-digital-twins',
    code: 'ARG-ENG-089',
    category: 'Engineering Perspectives',
    title: 'Synchronizing Four Million Concurrent Entities in Aethelgard & Chronos',
    subtitle:
      'Inside ARG Interactive’s deterministic state-sharding architecture for persistent simulation worlds.',
    date: 'Q2 2045 (Scenario Perspective)',
    readTime: '10 min read',
    authors: [
      { name: 'Claire Beaumont', role: 'President, ARG Interactive' },
      { name: 'Henrik Solberg', role: 'Distinguished Engine Architect' }
    ],
    division: 'ARG Interactive',
    abstract:
      'Whether rendering a global interactive entertainment world or simulating autonomous port logistics across ten thousand vehicles, traditional spatial partitioning breaks down at boundary seams. This perspective details our dynamic octree-migration protocol and neural acoustic occlusion pipeline.',
    keyFindings: [
      'Seamless shard handoff eliminates perceptible simulation stutter across dense entity clusters.',
      'Aether Labs spatial telemetry streams directly into Chronos Twin Suite with sub-5ms end-to-end latency.'
    ],
    sections: [
      {
        id: 'sharding',
        heading: '1. Dynamic Boundary Migration',
        paragraphs: [
          'Static geographic server zones fail whenever thousands of active entities converge on a single focal point. Aethelgard Engine continuously partitions space based on computational density rather than fixed coordinates, handing off state ownership across Strata Cloud edge nodes in under two milliseconds.'
        ]
      }
    ]
  },
  {
    slug: 'carbon-aware-compute-scheduling-report',
    code: 'ARG-INNO-014',
    category: 'Innovation Reports',
    title: '2045 Annual Infrastructure Efficiency & Grid-Harmonized Computing Report',
    subtitle:
      'Measuring workload shifting, waste-heat district recovery, and closed-loop cooling across 38 illustrative regions.',
    date: 'Q1 2045 (Scenario Report)',
    readTime: '12 min read',
    authors: [
      { name: 'ARG Sustainability & Infrastructure Council', role: 'Global Operations' }
    ],
    division: 'ARG Technologies',
    abstract:
      'As AI and simulation workloads expand globally, responsible institutions must design compute fabrics that strengthen rather than strain regional power grids. This scenario report outlines ARG’s grid-interactive workload scheduler and closed-loop thermal recovery deployments.',
    keyFindings: [
      'Non-urgent frontier training runs dynamically shift across continental regions to absorb surplus renewable generation.',
      'Closed-loop immersion cooling achieves near-zero evaporative freshwater consumption in arid operating zones.'
    ],
    sections: [
      {
        id: 'scheduling',
        heading: '1. Compute as a Flexible Grid Stabilizer',
        paragraphs: [
          'By treating batch AI training as an elastic electrical load connected via Strata Cloud optical links, Meridian Compute Grid pods ramp consumption down within seconds during peak municipal demand and absorb excess solar or wind power elsewhere on the continent.'
        ]
      }
    ]
  },
  {
    slug: 'aether-labs-spatial-perception-monograph',
    code: 'ARG-IND-063',
    category: 'Industry Insights',
    title: 'Sub-Watt Coherent Perception: Bridging Physical Robotics and Foundation Models',
    subtitle:
      'How Aether Labs’ solid-state optical arrays compress real-world geometry for edge autonomy.',
    date: 'Q1 2045 (Scenario Insight)',
    readTime: '8 min read',
    authors: [
      { name: 'Dr. Lukas Weber', role: 'Chief Architect, Aether Labs' }
    ],
    division: 'Aether Labs',
    abstract:
      'Autonomous machines operating in factories, hospitals, and infrastructure corridors cannot wait on cloud round-trips nor carry power-hungry discrete sensor rigs. Aether Labs demonstrates how on-chip coherent LiDAR fusion produces semantically structured spatial meshes inside a 1.8W envelope.',
    keyFindings: [
      'On-sensor optical preprocessing reduces raw telemetry bandwidth by 94% before reaching host compute.',
      'Direct integration with ARG AI enables zero-shot obstacle semantics in unstructured environments.'
    ],
    sections: [
      {
        id: 'edge',
        heading: '1. Intelligence at the Sensor Plane',
        paragraphs: [
          'Moving geometric feature extraction onto the photonic focal plane allows autonomous platforms to perceive depth, surface velocity, and material reflectance simultaneously with minimal thermal signature.'
        ]
      }
    ]
  }
];

export const getArticleBySlug = (slug: string): ResearchArticle | undefined =>
  RESEARCH_ARTICLES.find((a) => a.slug === slug);
