/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  TypeScript interfaces for the Code Journey page, including era
 *               filters, "Then vs. Now" architectural comparisons, and trajectory
 *               milestone cards.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { CardDrift, FloatPhase, Tone } from './ui';

export type TrajectoryEraId = 'undergrad' | 'public-service' | 'grad-school';
export type TrajectoryCategoryFilter = 'all' | TrajectoryEraId;

export interface TrajectoryFilterOption {
  id: TrajectoryCategoryFilter;
  label: string;
  code: string;
}

export interface EraComparisonPoint {
  dimension: string;
  detail: string;
}

export interface EraSnapshot {
  id: 'then' | 'now';
  eyebrow: string;
  year: string;
  title: string;
  summary: string;
  tone: Tone;
  drift: CardDrift;
  points: EraComparisonPoint[];
}

export interface TrajectoryMilestone {
  id: string;
  sectorCode: string;
  era: TrajectoryEraId;
  eraLabel: string;
  period: string;
  organization: string;
  roleOrContext: string;
  title: string;
  summary: string;
  architectureNotes: string[];
  stack: string[];
  tone: Tone;
  drift: CardDrift;
  floatPhase: FloatPhase;
  gridSpan: 'compact' | 'standard' | 'wide';
}

export interface CodeJourneyContent {
  filters: TrajectoryFilterOption[];
  comparison: {
    then: EraSnapshot;
    now: EraSnapshot;
  };
  milestones: TrajectoryMilestone[];
}
