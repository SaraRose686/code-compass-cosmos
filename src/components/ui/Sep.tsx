/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Accessible decorative separator primitive defaulting to "//"
 *               with an optional override for custom divider characters.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { ReactNode } from 'react';

import styles from './Sep.module.css';

export interface SepProps {
  /** Optional custom separator character or node (defaults to "//") */
  children?: ReactNode;
}

export function Sep({ children = '//' }: SepProps) {
  return (
    <span aria-hidden="true" className={styles.sep}>
      {children}
    </span>
  );
}
