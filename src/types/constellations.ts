/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  TypeScript interfaces for the interactive Constellation Map SVG
 *               star chart and seasonal celestial field guide.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { CardDrift, FloatPhase, Tone } from './ui';

export type SkySeason = 'winter' | 'spring' | 'summer' | 'autumn';
export type SeasonFilterId = 'all' | SkySeason;

export interface StarNode {
  id: string;
  name: string;
  /** Normalized SVG X coordinate within 0..600 viewBox */
  x: number;
  /** Normalized SVG Y coordinate within 0..420 viewBox */
  y: number;
  /** Visual radius in SVG units (1.8 to 4.2 based on apparent magnitude) */
  radius: number;
  isAlpha?: boolean;
}

export interface ConstellationEntry {
  id: string;
  iauCode: string;
  name: string;
  latinMeaning: string;
  season: SkySeason;
  seasonLabel: string;
  location: string;
  brightestStar: string;
  spectralType: string;
  deepSkyObjects: string[];
  navigationTip: string;
  summary: string;
  stars: StarNode[];
  /** Pairs of StarNode IDs connected to form the constellation's stick figure */
  lines: [string, string][];
  /** Anchor coordinates for the constellation name label on the SVG map */
  labelPosition: { x: number; y: number };
  tone: Tone;
  drift: CardDrift;
  floatPhase: FloatPhase;
}

export interface SeasonFilterOption {
  id: SeasonFilterId;
  label: string;
  code: string;
}

export interface ConstellationsContent {
  filters: SeasonFilterOption[];
  constellations: ConstellationEntry[];
}
