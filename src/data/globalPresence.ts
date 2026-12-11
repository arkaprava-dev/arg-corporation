import { GlobalHub } from '../types';

export const GLOBAL_HUBS: GlobalHub[] = [
  {
    id: 'zurich',
    city: 'Zurich',
    country: 'Switzerland',
    region: 'Europe',
    role: 'Global Headquarters',
    coordinates: { x: 52.3, y: 24.5 },
    latLonLabel: '47.37° N, 8.54° E',
    timezone: 'CET (UTC+1)',
    primaryDivisions: ['ARG Corporation', 'ARG Technologies', 'ARG Research'],
    focus: 'Institutional governance, sovereign cloud architecture, formal verification labs, and European executive coordination.',
    scenarioDesignation: 'Conceptual 2045 Global HQ Campus'
  },
  {
    id: 'san-francisco',
    city: 'San Francisco',
    country: 'United States',
    region: 'Americas',
    role: 'Regional Headquarters',
    coordinates: { x: 16.0, y: 31.0 },
    latLonLabel: '37.77° N, 122.41° W',
    timezone: 'PST (UTC-8)',
    primaryDivisions: ['ARG Technologies', 'ARG Ventures', 'Aether Labs'],
    focus: 'North American enterprise platforms, strategic deep-tech venture deployment, and spatial hardware partnerships.',
    scenarioDesignation: 'Conceptual 2045 Americas Hub'
  },
  {
    id: 'london',
    city: 'London',
    country: 'United Kingdom',
    region: 'Europe',
    role: 'Research Center',
    coordinates: { x: 49.5, y: 21.8 },
    latLonLabel: '51.50° N, 0.12° W',
    timezone: 'GMT (UTC+0)',
    primaryDivisions: ['ARG AI', 'ARG Ventures'],
    focus: 'AI alignment & formal interpretability research, European capital markets coordination, and financial systems intelligence.',
    scenarioDesignation: 'Conceptual 2045 Intelligence Center'
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    country: 'India',
    region: 'Asia-Pacific',
    role: 'Compute & Infrastructure Hub',
    coordinates: { x: 71.5, y: 43.2 },
    latLonLabel: '12.97° N, 77.59° E',
    timezone: 'IST (UTC+5:30)',
    primaryDivisions: ['ARG AI', 'ARG Technologies'],
    focus: 'Large-scale AI systems engineering, foundational model training pipelines, and global enterprise cloud operations.',
    scenarioDesignation: 'Conceptual 2045 Engineering & AI Hub'
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    region: 'Asia-Pacific',
    role: 'Interactive Studio',
    coordinates: { x: 88.8, y: 32.0 },
    latLonLabel: '35.67° N, 139.65° E',
    timezone: 'JST (UTC+9)',
    primaryDivisions: ['ARG Interactive', 'ARG Research'],
    focus: 'Flagship interactive world simulation, neural graphics rendering, robotics digital twins, and precision semiconductor collaborations.',
    scenarioDesignation: 'Conceptual 2045 Interactive Studio'
  },
  {
    id: 'singapore',
    city: 'Singapore',
    country: 'Singapore',
    region: 'Asia-Pacific',
    role: 'Regional Headquarters',
    coordinates: { x: 78.8, y: 49.5 },
    latLonLabel: '1.35° N, 103.81° E',
    timezone: 'SGT (UTC+8)',
    primaryDivisions: ['ARG Ventures', 'ARG Technologies'],
    focus: 'Asia-Pacific institutional capital allocation, sovereign infrastructure partnerships, and maritime-logistics telemetry.',
    scenarioDesignation: 'Conceptual 2045 APAC Capital Hub'
  },
  {
    id: 'munich',
    city: 'Munich',
    country: 'Germany',
    region: 'Europe',
    role: 'Compute & Infrastructure Hub',
    coordinates: { x: 53.2, y: 23.6 },
    latLonLabel: '48.13° N, 11.58° E',
    timezone: 'CET (UTC+1)',
    primaryDivisions: ['Aether Labs', 'ARG AI'],
    focus: 'Photonic sensing hardware engineering, industrial robotics perception, and European manufacturing automation.',
    scenarioDesignation: 'Conceptual 2045 Photonics Hub'
  },
  {
    id: 'toronto',
    city: 'Toronto',
    country: 'Canada',
    region: 'Americas',
    role: 'Interactive Studio',
    coordinates: { x: 27.8, y: 26.5 },
    latLonLabel: '43.65° N, 79.38° W',
    timezone: 'EST (UTC-5)',
    primaryDivisions: ['ARG Interactive', 'ARG Research'],
    focus: 'Persistent simulation engines, computational acoustics, and clean-grid hydro-powered AI compute clusters.',
    scenarioDesignation: 'Conceptual 2045 Simulation Campus'
  }
];
