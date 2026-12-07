/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Saved observation card rendered inside the user's persistent
 *               localStorage Cosmos Vault gallery.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { useState } from 'react';

import type { ApodEntry } from '../../types';
import type { CardDrift, FloatPhase, Tone } from '../../types/ui';

import { resolveApodImageSrc } from '../../utils/nasaApod';
import { Badge, Button, Card } from '../ui';

import styles from './SavedApodCard.module.css';

export interface SavedApodCardProps {
  entry: ApodEntry;
  isActive: boolean;
  tone: Tone;
  drift: CardDrift;
  floatPhase: FloatPhase;
  onSelect: (entry: ApodEntry) => void;
  onRemove: (date: string) => void;
  className?: string;
}

export function SavedApodCard({
  entry,
  isActive,
  tone,
  drift,
  floatPhase,
  onSelect,
  onRemove,
  className = '',
}: SavedApodCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const thumbSrc = resolveApodImageSrc(entry);

  return (
    <article className={className} aria-labelledby={`saved-apod-${entry.date}-title`}>
      <Card
        as="div"
        tone={isActive ? 'starlight' : tone}
        drift={drift}
        floating
        floatPhase={floatPhase}
        interactive
        className={styles.savedCard}
      >
        <div className={styles.headerRow}>
          <Badge variant={isActive ? 'starlight' : tone}>{entry.date}</Badge>
          <span className={styles.mediaTag}>{entry.media_type.toUpperCase()}</span>
        </div>

        {thumbSrc && !imageFailed && (
          <div className={styles.thumbFrame}>
            <img
              src={thumbSrc}
              alt={entry.alt || entry.title}
              className={styles.thumbImg}
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          </div>
        )}

        <h3 id={`saved-apod-${entry.date}-title`} className={styles.title}>
          {entry.title}
        </h3>

        <p className={styles.snippet}>{entry.explanation}</p>

        <div className={styles.actions}>
          <Button
            variant={isActive ? 'primary' : 'secondary'}
            tone="starlight"
            size="sm"
            onClick={() => onSelect(entry)}
          >
            {isActive ? 'Viewing Now' : 'Inspect Observation'}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            aria-label={`Remove ${entry.title} from saved vault`}
            onClick={() => onRemove(entry.date)}
          >
            Remove &times;
          </Button>
        </div>
      </Card>
    </article>
  );
}
