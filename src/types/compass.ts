/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  TypeScript interfaces for the Dark-Sky Compass page, including
 *               observer coordinates, Bortle scale classifications, dark-sky
 *               sanctuaries, and geodesic bearing telemetry.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { CardDrift, FloatPhase, Tone } from './ui';

export type BortleClass = 1 | 2 | 3 | 4;
export type SanctuaryFilterId = 'all' | 'pristine' | 'rural';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface ObserverLocation extends Coordinates {
  label: string;
  source: 'gps' | 'preset' | 'manual';
}

export interface ObserverPreset extends Coordinates {
  id: string;
  label: string;
  region: string;
}

export interface SanctuaryFilterOption {
  id: SanctuaryFilterId;
  label: string;
  code: string;
}

export interface DarkSkySanctuary {
  id: string;
  sectorCode: string;
  name: string;
  region: string;
  designation: string;
  bortleClass: BortleClass;
  bortleLabel: string;
  elevationFt: number;
  latitude: number;
  longitude: number;
  bestSeason: string;
  highlights: string[];
  summary: string;
  fieldNotes: string;
  tone: Tone;
  drift: CardDrift;
  floatPhase: FloatPhase;
}

export interface BearingTelemetry {
  distanceMiles: number;
  distanceKm: number;
  bearingDegrees: number;
  cardinalDirection: string;
}

export interface LunarTelemetry {
  phaseName: string;
  illuminationPercent: number;
  stargazingVerdict: string;
}

export interface CompassContent {
  presets: ObserverPreset[];
  filters: SanctuaryFilterOption[];
  sanctuaries: DarkSkySanctuary[];
}
