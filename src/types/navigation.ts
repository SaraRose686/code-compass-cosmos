/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  TypeScript types defining valid application route identifiers and
 *               navigation item metadata.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { Tone } from './ui';

export type RouteId =
  | 'home'
  | 'code'
  | 'compass'
  | 'cosmos'
  | 'constellations'
  | 'contact'
  | 'style-guide';

export interface NavItem {
  id: RouteId;
  code: string;
  label: string;
  path: string;
  tone: Tone;
}
