/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Decorative multi-layered starfield and nebula ambient background
 *               hidden from assistive technologies.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import styles from './StarfieldBackdrop.module.css';

export function StarfieldBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.nebulaWash} />
      <div className={styles.starsSmall} />
      <div className={styles.starsMedium} />
    </div>
  );
}
