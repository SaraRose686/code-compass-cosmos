/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Shared union types for design-system tones, badge variants,
 *               button variants/sizes, and zero-G card drift states.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

export type Tone = 'aurora' | 'nebula' | 'celestial' | 'starlight';
export type BadgeVariant = Tone | 'neutral';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md';

export type CardDrift = 'none' | 'up' | 'down';

export type FloatPhase = 0 | 1 | 2 | 3;
