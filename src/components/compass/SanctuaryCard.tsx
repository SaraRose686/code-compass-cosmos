/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Individual dark-sky sanctuary card showing Bortle class rating,
 *               live geodesic bearing/distance, celestial highlights, and actions
 *               to lock the compass needle or save a waypoint.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { BearingTelemetry, DarkSkySanctuary } from '../../types';

import { formatCoordinatePair } from '../../utils/geoMath';
import { Badge, Button, Card } from '../ui';
import { Sep } from '../ui/Sep';

import styles from './SanctuaryCard.module.css';

export interface SanctuaryCardProps {
  sanctuary: DarkSkySanctuary;
  telemetry: BearingTelemetry;
  isLocked: boolean;
  onLockTarget: (id: string) => void;
  className?: string;
}

export function SanctuaryCard({
  sanctuary,
  telemetry,
  isLocked,
  onLockTarget,
  className = '',
}: SanctuaryCardProps) {
  return (
    <article className={className} aria-labelledby={`sanctuary-${sanctuary.id}-title`}>
      <Card
        as="div"
        tone={sanctuary.tone}
        drift={sanctuary.drift}
        floating
        floatPhase={sanctuary.floatPhase}
        interactive
        className={`${styles.sanctuaryCard} ${isLocked ? styles.lockedCard : ''}`.trim()}
      >
        <div className={styles.headerRow}>
          <Badge variant={sanctuary.tone}>
            {sanctuary.sectorCode} // BORTLE {sanctuary.bortleClass}
          </Badge>
          <span className={styles.vectorBadge}>
            {telemetry.distanceMiles.toLocaleString()} mi
            <Sep />
            {telemetry.bearingDegrees}&deg;&nbsp;{telemetry.cardinalDirection}
          </span>
        </div>

        <p className={styles.metaLine}>
          <strong>{sanctuary.region}</strong>
          <Sep />
          {sanctuary.designation}
        </p>

        <h3 id={`sanctuary-${sanctuary.id}-title`} className={styles.title}>
          {sanctuary.name}
        </h3>

        <p className={styles.summary}>{sanctuary.summary}</p>

        <div className={styles.highlightsRow} aria-label="Notable night-sky targets">
          {sanctuary.highlights.map((item) => (
            <Badge key={item} variant="neutral">
              {item}
            </Badge>
          ))}
        </div>

        <p className={styles.fieldNote}>
          <strong>Field Note:</strong> {sanctuary.fieldNotes}
        </p>

        <div className={styles.footerRow}>
          <span className={styles.coordsText}>
            {formatCoordinatePair(sanctuary)}
            <Sep />
            Peak: {sanctuary.bestSeason}
          </span>

          <div className={styles.actions}>
            <Button
              variant={isLocked ? 'primary' : 'secondary'}
              tone={sanctuary.tone}
              size="sm"
              aria-pressed={isLocked}
              onClick={() => onLockTarget(sanctuary.id)}
            >
              {isLocked ? 'Compass Locked ✓' : 'Lock Bearing'}
            </Button>
          </div>
        </div>
      </Card>
    </article>
  );
}
