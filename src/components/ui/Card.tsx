/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Glassmorphic container card supporting thematic edge glows,
 *               vertical drift offsets, and desynchronized zero-G floating motion.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { ReactNode } from 'react';

import type { CardDrift, FloatPhase, Tone } from '../../types';

import styles from './Card.module.css';

export interface CardProps {
  as?: 'article' | 'section' | 'div';
  tone?: Tone | 'none';
  drift?: CardDrift;
  floating?: boolean;
  floatPhase?: FloatPhase;
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}

const TONE_CLASS_MAP: Record<Tone, string> = {
  aurora: styles.toneAurora,
  nebula: styles.toneNebula,
  celestial: styles.toneCelestial,
  starlight: styles.toneStarlight,
};

const DRIFT_CLASS_MAP: Record<Exclude<CardDrift, 'none'>, string> = {
  up: styles.driftUp,
  down: styles.driftDown,
};

export function Card({
  as: Component = 'article',
  tone = 'none',
  drift = 'none',
  floating = false,
  floatPhase = 0,
  interactive = false,
  className = '',
  children,
}: CardProps) {
  const toneClass = tone !== 'none' ? TONE_CLASS_MAP[tone] : '';
  const driftClass = drift !== 'none' ? DRIFT_CLASS_MAP[drift] : '';
  const floatClass = floating ? `${styles.floating} ${styles[`phase${floatPhase}`]}` : '';
  const interactiveClass = interactive ? styles.interactive : '';

  return (
    <Component
      className={`${styles.card} ${toneClass} ${driftClass} ${floatClass} ${interactiveClass} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
