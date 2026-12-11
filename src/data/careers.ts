import { JobRole } from '../types';

export const JOB_ROLES: JobRole[] = [
  {
    id: 'arg-eng-01',
    title: 'Principal Distributed Systems Architect — Strata Cloud',
    department: 'Engineering',
    division: 'ARG Technologies',
    location: 'Zurich / Hybrid (2045 Scenario)',
    level: 'Principal',
    workModel: 'On-Campus / Cross-Hub',
    summary:
      'Lead multi-region consensus, hardware attestation, and deterministic workload scheduling across ARG Strata Cloud’s 38 global compute zones.',
    impactStatement:
      'Define the execution fabric trusted by sovereign institutions, financial clearing networks, and planetary AI clusters.',
    responsibilities: [
      'Architect ultra-low-jitter state synchronization protocols over transcontinental optical backbones.',
      'Collaborate with formal verification teams to prove safety invariants in core kernel and hypervisor layers.',
      'Mentor staff systems engineers across Zurich, San Francisco, and Bengaluru hubs.'
    ],
    qualifications: [
      'Deep expertise in distributed consensus, kernel architecture, or high-assurance cloud runtimes.',
      'Track record delivering fault-tolerant infrastructure at continental scale.',
      'Fluency in systems languages (Rust, C++, or formally verified specifications).'
    ]
  },
  {
    id: 'arg-ai-02',
    title: 'Staff Research Engineer — Neural-Symbolic Reasoning',
    department: 'Artificial Intelligence',
    division: 'ARG AI',
    location: 'London / Bengaluru (2045 Scenario)',
    level: 'Staff',
    workModel: 'Hybrid Research Campus',
    summary:
      'Advance the Axiom Reasoning Engine by uniting large-scale foundation models with formal theorem provers and verifiable execution traces.',
    impactStatement:
      'Bridge the gap between probabilistic intelligence and mathematically auditable enterprise reliability.',
    responsibilities: [
      'Design hybrid training objectives combining symbolic constraint satisfaction with multimodal pretraining.',
      'Optimize inference latency for Sentinel Governance Layer proof checking on Meridian Compute Grid.',
      'Publish open architectural benchmarks via ARG Open Monographs.'
    ],
    qualifications: [
      'Strong background in foundation model architectures, formal methods, or automated reasoning.',
      'Experience scaling distributed training across multi-thousand accelerator topologies.',
      'Demonstrated publications or production systems in verifiable AI.'
    ]
  },
  {
    id: 'arg-res-03',
    title: 'Research Fellow — Coherent Silicon Photonics',
    department: 'Research',
    division: 'ARG Research',
    location: 'Zurich / Munich (2045 Scenario)',
    level: 'Fellow',
    workModel: 'Laboratory Campus',
    summary:
      'Lead fundamental experimental programs inside Project Lumina, pioneering next-generation silicon-nitride optical matrix processors.',
    impactStatement:
      'Shape post-CMOS computing architecture ten to fifteen years ahead of global commercial deployment.',
    responsibilities: [
      'Direct fabrication and wafer-level optical characterization of coherent waveguide meshes.',
      'Partner with cryogenic and thermal physicists to integrate optical links with next-generation memory.',
      'Author peer-reviewed monographs and mentor postdoctoral researchers.'
    ],
    qualifications: [
      'Ph.D. or equivalent research leadership in integrated photonics, applied physics, or optical computing.',
      'Proven record bringing laboratory optical architectures toward foundry manufacturability.'
    ]
  },
  {
    id: 'arg-prd-04',
    title: 'Director of Simulation Platforms — Chronos & Aethelgard',
    department: 'Product Development',
    division: 'ARG Interactive',
    location: 'Tokyo / Toronto (2045 Scenario)',
    level: 'Director',
    workModel: 'Studio Campus',
    summary:
      'Oversee product architecture and developer ecosystems for ARG Interactive’s real-time physics and digital-twin simulation suites.',
    impactStatement:
      'Empower both creative world-builders and industrial robotics teams on a unified physical simulation substrate.',
    responsibilities: [
      'Define multi-year product strategy across entertainment studios and enterprise simulation clients.',
      'Coordinate spatial telemetry integrations with Aether Labs hardware engineering.',
      'Ensure rigorous frame-latency, photorealism, and developer ergonomics.'
    ],
    qualifications: [
      'Leadership experience shipping real-time 3D engines, spatial simulation platforms, or enterprise SDKs.',
      'Ability to synthesize artistic direction with deep technical architecture.'
    ]
  },
  {
    id: 'arg-str-05',
    title: 'Vice President, Institutional Capital & Ventures',
    department: 'Corporate Strategy',
    division: 'ARG Ventures',
    location: 'Singapore / San Francisco (2045 Scenario)',
    level: 'Director',
    workModel: 'Regional HQ',
    summary:
      'Evaluate frontier deep-tech acquisitions, structure compute-for-equity partnerships, and guide portfolio governance across the ARG ecosystem.',
    impactStatement:
      'Steward permanent capital into category-defining companies in photonics, robotics, and energy systems.',
    responsibilities: [
      'Lead technical and commercial due diligence on late-stage deep-tech acquisitions.',
      'Partner with ARG Research leadership to spin out internal discoveries via ARG Forge.',
      'Serve as board observer for emerging portfolio companies alongside Aether Labs leadership.'
    ],
    qualifications: [
      'Experience in institutional deep-tech investing, corporate M&A, or technology strategy.',
      'Strong technical literacy across semiconductors, AI infrastructure, and industrial automation.'
    ]
  },
  {
    id: 'arg-fin-06',
    title: 'Senior Director, Infrastructure Treasury & Capital Markets',
    department: 'Finance',
    division: 'ARG Corporation',
    location: 'Zurich / London (2045 Scenario)',
    level: 'Director',
    workModel: 'Corporate HQ',
    summary:
      'Structure multi-decade capital allocation, energy-hedging instruments, and balance-sheet liquidity for global compute expansion.',
    impactStatement:
      'Maintain Fortune-grade financial resilience while funding generational R&D and sovereign cloud buildouts.',
    responsibilities: [
      'Manage global capital deployment models across five operating subsidiaries.',
      'Coordinate institutional investor reporting, rating-agency engagement, and risk stress-testing.',
      'Design long-duration project finance structures for clean-baseload compute campuses.'
    ],
    qualifications: [
      'Senior experience in corporate treasury, institutional asset management, or infrastructure finance.',
      'Command of cross-border capital allocation and quantitative balance-sheet modeling.'
    ]
  },
  {
    id: 'arg-ops-07',
    title: 'Principal Grid & Thermal Infrastructure Lead',
    department: 'Global Operations',
    division: 'ARG Technologies',
    location: 'Toronto / Singapore (2045 Scenario)',
    level: 'Principal',
    workModel: 'Field & Campus',
    summary:
      'Engineer closed-loop liquid cooling, waste-heat district recovery, and renewable baseload synchronization across ARG’s global data regions.',
    impactStatement:
      'Ensure ARG’s planetary compute footprint advances technological capability while minimizing environmental intensity.',
    responsibilities: [
      'Lead commissioning of next-generation immersion cooling and zero-evaporation thermal systems.',
      'Partner with municipal utilities to deploy elastic grid-balancing compute workloads.',
      'Establish global reliability and safety standards across all operating regions.'
    ],
    qualifications: [
      'Deep experience in hyperscale datacenter thermodynamics, power systems, or energy engineering.',
      'Proven ability to execute complex physical infrastructure programs globally.'
    ]
  }
];

export const getJobById = (id: string): JobRole | undefined => JOB_ROLES.find((j) => j.id === id);
