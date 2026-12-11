export interface FinancialYearData {
  year: string;
  revenueUsdB: number;
  operatingIncomeUsdB: number;
  rdInvestmentUsdB: number;
  enterpriseValUsdB: number;
}

export interface SegmentAllocation {
  segment: string;
  revenueSharePct: number;
  annualRevenueUsdB: number;
  operatingMarginPct: string;
  role: string;
}

export interface AetherMilestone {
  phase: string;
  periodLabel: string;
  metricName: string;
  formattedValue: string;
  clarification: string;
}

export interface InvestorDocument {
  id: string;
  type: 'Annual Report' | 'Quarterly Results' | 'Investor Presentation' | 'Governance Filing';
  period: string;
  title: string;
  summary: string;
  pages: string;
}

export const SCENARIO_DISCLAIMER =
  '2045 SCENARIO & HISTORICAL PLANNING ILLUSTRATION: ARG Corporation’s USD 1.2 Trillion ($1.2T) enterprise valuation, consolidated revenue, AUM, and 2041E–2045E financial trajectories are fictional future-state scenario models. Aether Labs historical milestones ($2.0M ARR, earlier $16–20M valuation, later $116M valuation, 80% ownership) reflect preserved internal planning scenarios and must not be represented as audited present-day disclosures.';

export const ENTERPRISE_HEADLINE_METRICS = [
  {
    label: 'Illustrative Enterprise Valuation',
    value: '$1.2T',
    classification: '2045 Scenario EV',
    detail: 'Consolidated multi-division holding institution valuation (fictional 2045 horizon)'
  },
  {
    label: 'Modeled Annual Revenue',
    value: '$214.0B',
    classification: 'FY45E Scenario Revenue',
    detail: 'Operating revenue across Technologies, AI, Interactive, and Ecosystem distributions'
  },
  {
    label: 'Modeled Operating Income',
    value: '$73.9B',
    classification: '34.5% Operating Margin',
    detail: 'Disciplined software, compute, and intellectual property compounding'
  },
  {
    label: 'ARG Ventures AUM',
    value: '$148.0B',
    classification: 'Assets Under Management',
    detail: 'Permanent balance-sheet and sovereign co-investment capital'
  }
];

export const AETHER_LABS_MILESTONES: AetherMilestone[] = [
  {
    phase: 'Earlier Planning Milestone',
    periodLabel: 'Initial Commercialization Stage',
    metricName: 'Annual Recurring Revenue (ARR)',
    formattedValue: '$2.0M',
    clarification: 'Preserved early-stage recurring revenue planning benchmark.'
  },
  {
    phase: 'Earlier Planning Scenario',
    periodLabel: 'Seed / Early Expansion Valuation',
    metricName: 'Earlier Modeled Valuation',
    formattedValue: '$16–20M',
    clarification: 'Earlier planning-stage valuation range (distinct from the later $116M valuation).'
  },
  {
    phase: 'Later Modeled Scenario',
    periodLabel: 'Scaled Ecosystem Milestone',
    metricName: 'Later Modeled Valuation',
    formattedValue: '$116M',
    clarification: 'Post-scale modeled valuation following coherent optics hardware deployment.'
  },
  {
    phase: 'ARG Institutional Holding',
    periodLabel: 'Controlling Equity Position',
    metricName: 'ARG Corporation Ownership',
    formattedValue: '80%',
    clarification: 'Direct majority equity ownership held within the ARG ecosystem.'
  }
];

export const FINANCIAL_SERIES: FinancialYearData[] = [
  { year: '2041E', revenueUsdB: 118.4, operatingIncomeUsdB: 36.2, rdInvestmentUsdB: 21.8, enterpriseValUsdB: 640 },
  { year: '2042E', revenueUsdB: 136.9, operatingIncomeUsdB: 43.1, rdInvestmentUsdB: 25.4, enterpriseValUsdB: 760 },
  { year: '2043E', revenueUsdB: 158.2, operatingIncomeUsdB: 51.4, rdInvestmentUsdB: 29.1, enterpriseValUsdB: 895 },
  { year: '2044E', revenueUsdB: 184.6, operatingIncomeUsdB: 61.8, rdInvestmentUsdB: 33.7, enterpriseValUsdB: 1040 },
  { year: '2045E', revenueUsdB: 214.0, operatingIncomeUsdB: 73.9, rdInvestmentUsdB: 38.5, enterpriseValUsdB: 1200 }
];

export const SEGMENT_ALLOCATION: SegmentAllocation[] = [
  {
    segment: 'ARG Technologies',
    revenueSharePct: 41,
    annualRevenueUsdB: 87.7,
    operatingMarginPct: '36.0% Operating Margin',
    role: 'Sovereign cloud fabrics, CoreOS enterprise kernels, and Helios toolchains'
  },
  {
    segment: 'ARG AI',
    revenueSharePct: 31,
    annualRevenueUsdB: 66.3,
    operatingMarginPct: '39.0% Operating Margin',
    role: 'Axiom neural-symbolic reasoning and Meridian optical compute grid'
  },
  {
    segment: 'ARG Interactive',
    revenueSharePct: 16,
    annualRevenueUsdB: 34.2,
    operatingMarginPct: '28.0% Operating Margin',
    role: 'Aethelgard world simulation engines and Chronos industrial digital twins'
  },
  {
    segment: 'ARG Ventures & Ecosystem',
    revenueSharePct: 12,
    annualRevenueUsdB: 25.8,
    operatingMarginPct: 'Permanent NAV + Dividends',
    role: 'Strategic holdings ($148.0B AUM) and 80% stake in Aether Labs'
  }
];

export const INVESTOR_DOCUMENTS: InvestorDocument[] = [
  {
    id: 'ar-2045',
    type: 'Annual Report',
    period: 'FY 2045 (Scenario)',
    title: '2045 Chairman’s Letter & $1.2T Institutional Architecture Review',
    summary:
      'Founder & Chairman Arkaprava Chattaraj examines multi-decade capital compounding, photonic infrastructure economics, and ARG’s 2055 horizon.',
    pages: '112 pp · Scenario Monograph'
  },
  {
    id: 'q3-2045',
    type: 'Quarterly Results',
    period: 'Q3 2045 (Scenario)',
    title: 'Third Quarter 2045 Illustrative Revenue & Operating Income Briefing',
    summary:
      'Segment analysis across ARG Strata Cloud utilization, Axiom-7 enterprise contracts, and Aether Labs hardware deployment.',
    pages: '38 pp · Scenario Summary'
  },
  {
    id: 'cap-2045',
    type: 'Investor Presentation',
    period: '2045 Institutional Day',
    title: 'Capital Allocation, $148.0B AUM & Venture Forge Returns',
    summary:
      'Distinction between balance-sheet infrastructure CapEx, venture AUM, and historical milestones such as Aether Labs ($2.0M ARR to $116M modeled valuation).',
    pages: '64 slides · Scenario Deck'
  },
  {
    id: 'gov-2045',
    type: 'Governance Filing',
    period: '2045 Charter',
    title: 'Corporate Governance Charter & AI Audit Committee Mandate',
    summary:
      'Standing board committee framework, fiduciary stewardship standards, and formal AI safety verification protocols.',
    pages: '46 pp · Governance Framework'
  }
];
