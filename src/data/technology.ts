import { TechCapability } from '../types';

export const TECH_CAPABILITIES: TechCapability[] = [
  {
    id: 'artificial-intelligence',
    index: '01',
    name: 'Artificial Intelligence',
    domain: 'Reasoning & Foundation Systems',
    headline: 'Neural-symbolic intelligence engineered for verifiable enterprise truth.',
    description:
      'ARG AI moves beyond opaque probabilistic generation by unifying foundation neural weights with formal symbolic verifiers, enabling autonomous analysis across engineering, finance, and scientific workflows.',
    architectureSummary: 'Multi-modal Mixture-of-Verifiers paired with deterministic policy enforcement kernels.',
    specs: [
      { label: 'Verification Mode', value: 'Formal Proof-Checked' },
      { label: 'Context Topology', value: '10M+ Structured Tokens' },
      { label: 'Deployment Tier', value: 'Sovereign / Air-Gapped' }
    ],
    relatedDivision: 'arg-ai'
  },
  {
    id: 'distributed-computing',
    index: '02',
    name: 'Distributed Computing',
    domain: 'Global State Synchronization',
    headline: 'Continental-scale compute fabrics operating as a single coherent machine.',
    description:
      'Our consensus engines and optical synchronization layers coordinate millions of heterogeneous compute nodes with microsecond-bounded deterministic scheduling.',
    architectureSummary: 'Byzantine-resilient state planes with photonic clock distribution.',
    specs: [
      { label: 'Cross-Region Jitter', value: '< 180 µs (Model)' },
      { label: 'Consensus Protocol', value: 'Deterministic BFT-4' },
      { label: 'Fault Isolation', value: 'Hardware Enclave' }
    ],
    relatedDivision: 'arg-technologies'
  },
  {
    id: 'ai-infrastructure',
    index: '03',
    name: 'AI Infrastructure',
    domain: 'Exascale Compute Clusters',
    headline: 'Optical-interconnect supercomputing built for continuous frontier workloads.',
    description:
      'Meridian Compute Grid integrates custom liquid-cooled server monoliths, direct-to-chip thermal recovery, and all-optical switching fabrics to eliminate memory-wall bottlenecks.',
    architectureSummary: 'Co-packaged silicon photonics linking rack-scale HBM pools into unified fabrics.',
    specs: [
      { label: 'Interconnect Bandwidth', value: '12.8 Tbps / Node' },
      { label: 'Cooling Architecture', value: 'Closed-Loop Immersion' },
      { label: 'PUE Target', value: '1.04 (2045 Scenario)' }
    ],
    relatedDivision: 'arg-ai'
  },
  {
    id: 'cloud-platforms',
    index: '04',
    name: 'Cloud Platforms',
    domain: 'Sovereign Enterprise Fabric',
    headline: 'Zero-trust sovereign cloud execution across jurisdictional boundaries.',
    description:
      'ARG Strata Cloud delivers cryptographic tenant isolation, hardware-attested workloads, and seamless hybrid portability for global financial, energy, and public-sector institutions.',
    architectureSummary: 'Confidential-compute hypervisors anchored in root-of-trust optical HSMs.',
    specs: [
      { label: 'Attestation', value: 'Continuous Hardware Root' },
      { label: 'Regions', value: '38 Scenario Zones' },
      { label: 'Workload Portability', value: 'Universal OCI / WASM-X' }
    ],
    relatedDivision: 'arg-technologies'
  },
  {
    id: 'advanced-software-engineering',
    index: '05',
    name: 'Advanced Software Engineering',
    domain: 'Verified Systems & Toolchains',
    headline: 'Software built with the mathematical certainty of civil engineering.',
    description:
      'ARG CoreOS and the Helios Compiler Suite bring automated theorem proving, memory-safe low-level runtimes, and zero-downtime hot patching to critical infrastructure.',
    architectureSummary: 'Microkernel architecture with static capability proofs compiled at build time.',
    specs: [
      { label: 'Kernel Footprint', value: '< 480 KB Verified Core' },
      { label: 'Memory Safety', value: 'Compile-Time Proven' },
      { label: 'Telemetry Overhead', value: '< 0.3% CPU' }
    ],
    relatedDivision: 'arg-technologies'
  },
  {
    id: 'intelligent-automation',
    index: '06',
    name: 'Intelligent Automation',
    domain: 'Autonomous Industrial Systems',
    headline: 'Closed-loop autonomous operations for factories, grids, and logistics.',
    description:
      'Combining ARG AI reasoning with Aether Labs’ spatial sensing, our automation platforms orchestrate physical robotics fleets, predictive grid balancing, and supply-chain resilience.',
    architectureSummary: 'Hierarchical edge-to-cloud control loops with deterministic safety interlocks.',
    specs: [
      { label: 'Safety Override', value: 'Sub-millisecond Local' },
      { label: 'Sensor Fusion', value: 'Optical + Acoustic + LiDAR' },
      { label: 'Fleet Coordination', value: '100k+ Units / Fabric' }
    ],
    relatedDivision: 'aether-labs'
  },
  {
    id: 'data-infrastructure',
    index: '07',
    name: 'Data Infrastructure',
    domain: 'Planetary Knowledge Fabrics',
    headline: 'Real-time petabyte-scale provenance, lineage, and semantic indexing.',
    description:
      'ARG’s structured data planes unify streaming telemetry, multi-modal archives, and zero-knowledge cross-enterprise data cleanrooms without sacrificing privacy or governance.',
    architectureSummary: 'Immutable cryptographic ledger indexed over columnar vector-relational engines.',
    specs: [
      { label: 'Ingestion Throughput', value: '1.2 PB / Minute' },
      { label: 'Lineage Granularity', value: 'Cell & Token Level' },
      { label: 'Encryption', value: 'Post-Quantum Lattice' }
    ],
    relatedDivision: 'arg-technologies'
  },
  {
    id: 'simulation-technologies',
    index: '08',
    name: 'Simulation Technologies',
    domain: 'Physics & Digital Twins',
    headline: 'Real-time physical fidelity powering both interactive worlds and industrial testing.',
    description:
      'Built on the Aethelgard and Chronos engines, ARG Interactive simulates fluid dynamics, acoustic propagation, urban mobility, and richly detailed entertainment worlds in real time.',
    architectureSummary: 'GPU/photonic hybrid solvers unifying differentiable physics with neural rendering.',
    specs: [
      { label: 'Solver Accuracy', value: 'Sub-millimeter Continuum' },
      { label: 'Concurrent Agents', value: '4M+ Per Shard' },
      { label: 'Synthetic Data Rate', value: '1000x Real-Time' }
    ],
    relatedDivision: 'arg-interactive'
  },
  {
    id: 'next-generation-computing',
    index: '09',
    name: 'Next-Generation Computing',
    domain: 'Post-Silicon & Quantum Frontiers',
    headline: 'Beyond conventional CMOS: silicon photonics, reversible logic, and quantum hybrids.',
    description:
      'Inside ARG Research, physicists and chip architects pioneer optical matrix multiplication and fault-tolerant quantum co-processors engineered to break classical energy scaling walls.',
    architectureSummary: 'Coherent silicon-nitride waveguides integrated alongside cryogenic logical qubits.',
    specs: [
      { label: 'Photonic Efficiency', value: '0.08 pJ / MAC (Lab)' },
      { label: 'Quantum Interface', value: 'Optical Cryo-Link' },
      { label: 'Horizon', value: '2045–2055 Deployment' }
    ],
    relatedDivision: 'arg-research'
  }
];
