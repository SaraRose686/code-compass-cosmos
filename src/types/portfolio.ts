/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  TypeScript interfaces for Mission Deck hero telemetry, orbital sector
 *               cards, and portfolio timeline/project entries.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { RouteId } from './navigation';
import type { BadgeVariant, CardDrift, FloatPhase, Tone } from './ui';

export interface TelemetryMetric {
  label: string;
  value: string;
}

export interface HeroContent {
  eyebrow: string;
  courseBadge: string;
  title: string;
  bio: string;
  telemetry: TelemetryMetric[];
  primaryCta: { label: string; target: RouteId };
  secondaryCta: { label: string; target: RouteId };
  floatPhase: FloatPhase;
}

export interface SectorNode {
  id: Exclude<RouteId, 'home' | 'style-guide'>;
  sector: string;
  title: string;
  tagline: string;
  description: string;
  cta: string;
  tone: Tone;
  drift: CardDrift;
  floatPhase: FloatPhase;
}

export interface PageHeaderContent {
  eyebrow: string;
  eyebrowVariant: BadgeVariant;
  title: string;
  subtitle: string;
}

export type PageHeadersMap = Record<Exclude<RouteId, 'home'>, PageHeaderContent>;
