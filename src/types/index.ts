export type DivisionCategory = 'operating' | 'portfolio';

export interface DivisionMetric {
  label: string;
  value: string;
  note?: string;
}

export interface DivisionProduct {
  name: string;
  code: string;
  summary: string;
  domain: string;
}

export interface Division {
  slug: string;
  id: string;
  name: string;
  shortName: string;
  category: DivisionCategory;
  parentRelationship: string;
  tagline: string;
  summary: string;
  mandate: string;
  visualTheme: 'technologies' | 'ai' | 'interactive' | 'ventures' | 'research' | 'aether';
  establishedScenario: string;
  headquartersRegion: string;
  capabilities: string[];
  products: DivisionProduct[];
  metrics: DivisionMetric[];
  interconnections: {
    targetSlug: string;
    targetName: string;
    synergy: string;
  }[];
}

export interface TechCapability {
  id: string;
  index: string;
  name: string;
  domain: string;
  headline: string;
  description: string;
  architectureSummary: string;
  specs: { label: string; value: string }[];
  relatedDivision: string;
}

export interface GlobalHub {
  id: string;
  city: string;
  country: string;
  region: 'Americas' | 'Europe' | 'Asia-Pacific' | 'Middle East';
  role: 'Global Headquarters' | 'Regional Headquarters' | 'Research Center' | 'Compute & Infrastructure Hub' | 'Interactive Studio';
  coordinates: { x: number; y: number }; // Percentage on equirectangular/editorial projection (0-100)
  latLonLabel: string;
  timezone: string;
  primaryDivisions: string[];
  focus: string;
  scenarioDesignation: string;
}

export interface ResearchArticle {
  slug: string;
  code: string;
  category:
    | 'Research Publications'
    | 'Technology Papers'
    | 'Industry Insights'
    | 'Innovation Reports'
    | 'Future Outlook'
    | 'Engineering Perspectives';
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  authors: { name: string; role: string }[];
  division: string;
  abstract: string;
  keyFindings: string[];
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    callout?: string;
  }[];
}

export type CareerDepartment =
  | 'Engineering'
  | 'Artificial Intelligence'
  | 'Research'
  | 'Product Development'
  | 'Corporate Strategy'
  | 'Finance'
  | 'Global Operations';

export interface JobRole {
  id: string;
  title: string;
  department: CareerDepartment;
  division: string;
  location: string;
  level: 'Principal' | 'Senior' | 'Staff' | 'Director' | 'Fellow';
  workModel: string;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  impactStatement: string;
}

export type NewsCategory =
  | 'Press Releases'
  | 'Corporate Announcements'
  | 'Technology Developments'
  | 'Acquisitions'
  | 'Research Publications'
  | 'Leadership Announcements';

export interface NewsItem {
  slug: string;
  category: NewsCategory;
  date: string;
  title: string;
  summary: string;
  dateline: string;
  body: string[];
  relatedDivision?: string;
}
