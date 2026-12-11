/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Field-guide card for an individual constellation detailing its
 *               brightest star, deep-sky objects, navigation lore, and an
 *               action to highlight it on the interactive star chart.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { ConstellationEntry } from '../../types';

import { Badge, Button, Card } from '../ui';
import { Sep } from '../ui/Sep';

import styles from './ConstellationCard.module.css';

export interface ConstellationCardProps {
  constellation: ConstellationEntry;
  isSelected: boolean;
  onFocusChart: (id: string) => void;
  className?: string;
}

export function ConstellationCard({
  constellation,
  isSelected,
  onFocusChart,
  className = '',
}: ConstellationCardProps) {
  return (
    <article className={className} aria-labelledby={`constellation-${constellation.id}-title`}>
      <Card
        as="div"
        tone={isSelected ? 'aurora' : constellation.tone}
        drift={constellation.drift}
        floating
        floatPhase={constellation.floatPhase}
        interactive
        className={`${styles.card} ${isSelected ? styles.selectedCard : ''}`.trim()}
      >
        <div className={styles.headerRow}>
          <Badge variant={isSelected ? 'aurora' : constellation.tone}>
            {constellation.iauCode}
          </Badge>
          <span className={styles.seasonTag}>
            {constellation.seasonLabel}
            <Sep />
            {constellation.location}
          </span>
        </div>

        <p className={styles.latinLine}>
          &ldquo;{constellation.latinMeaning}&rdquo;
          <Sep />
          Alpha:&nbsp;
          <strong>{constellation.brightestStar}</strong>
        </p>

        <h3 id={`constellation-${constellation.id}-title`} className={styles.title}>
          {constellation.name}
        </h3>

        <p className={styles.summary}>{constellation.summary}</p>

        <div className={styles.dsoRow} aria-label="Deep-sky objects">
          {constellation.deepSkyObjects.map((dso) => (
            <Badge key={dso} variant="neutral">
              {dso}
            </Badge>
          ))}
        </div>

        <p className={styles.navTip}>
          <strong>Star-Hopping Cue:</strong> {constellation.navigationTip}
        </p>

        <div className={styles.footerRow}>
          <span className={styles.spectralText}>{constellation.spectralType}</span>

          <Button
            variant={isSelected ? 'primary' : 'secondary'}
            tone="aurora"
            size="sm"
            aria-pressed={isSelected}
            onClick={() => onFocusChart(constellation.id)}
          >
            {isSelected ? 'Active on Chart ✓' : 'Highlight on Chart'}
          </Button>
        </div>
      </Card>
    </article>
  );
}
