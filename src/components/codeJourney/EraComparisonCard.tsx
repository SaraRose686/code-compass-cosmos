/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Comparative timeline card contrasting early-career engineering
 *               eras against modern typed architecture, tooling, and practices.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { EraSnapshot } from '../../types';

import { Badge, Card } from '../ui';

import styles from './EraComparisonCard.module.css';

export interface EraComparisonCardProps {
  snapshot: EraSnapshot;
  className?: string;
}

export function EraComparisonCard({ snapshot, className = '' }: EraComparisonCardProps) {
  return (
    <article className={className} aria-labelledby={`era-${snapshot.id}-title`}>
      <Card
        as="div"
        tone={snapshot.tone}
        drift={snapshot.drift}
        className={`${styles.eraCard} ${
          snapshot.id === 'now' ? styles.eraCardNow : styles.eraCardThen
        }`}
      >
        <div className={styles.podHeader}>
          <Badge variant={snapshot.tone}>{snapshot.eyebrow}</Badge>
          <span className={styles.podMeta}>ERA // {snapshot.year}</span>
        </div>

        <h2 id={`era-${snapshot.id}-title`} className={styles.eraTitle}>
          {snapshot.title}
        </h2>

        <p className={styles.eraSummary}>{snapshot.summary}</p>

        <dl className={styles.eraPoints}>
          {snapshot.points.map((point) => (
            <div key={point.dimension} className={styles.eraPointRow}>
              <dt className={styles.eraDimension}>{point.dimension}</dt>
              <dd className={styles.eraDetail}>{point.detail}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </article>
  );
}
