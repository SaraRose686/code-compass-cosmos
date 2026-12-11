/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Primary spotlight viewer for NASA's Astronomy Picture of the Day,
 *               supporting high-resolution images, embedded videos/iframes,
 *               attribution metadata, and localStorage bookmarking.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { ApodEntry, TelemetrySource } from '../../types';

import { resolveApodImageSrc } from '../../utils/nasaApod';
import { Badge, Button, Card } from '../ui';
import { Sep } from '../ui/Sep';

import styles from './ApodSpotlight.module.css';

export interface ApodSpotlightProps {
  entry: ApodEntry;
  source: TelemetrySource;
  isLoading: boolean;
  isSaved: boolean;
  onToggleSave: (entry: ApodEntry) => void;
  className?: string;
}

function isEmbeddablePlayerUrl(url: string): boolean {
  return /(youtube\.com\/embed\/|player\.vimeo\.com\/video\/)/i.test(url);
}

export function ApodSpotlight({
  entry,
  source,
  isLoading,
  isSaved,
  onToggleSave,
  className = '',
}: ApodSpotlightProps) {
  const imageSrc = resolveApodImageSrc(entry);
  const articleUrl = entry.permalink || entry.url;
  const attribution = entry.copyright || entry.credit || 'NASA Public Domain';
  const canEmbedIframe = entry.media_type !== 'image' && isEmbeddablePlayerUrl(entry.url);

  return (
    <article className={className} aria-labelledby="apod-spotlight-title">
      <Card as="div" tone="nebula" drift="up" className={styles.spotlightCard}>
        <div className={styles.topBar}>
          <div className={styles.badges}>
            <Badge variant={source === 'live' ? 'aurora' : 'starlight'}>
              {source === 'live' ? 'LIVE NASA APOD' : 'ARCHIVE CACHE'}
            </Badge>
            <Badge variant="neutral">{entry.media_type.toUpperCase()}</Badge>
          </div>
          <span className={styles.dateTag}>
            EPOCH
            <Sep />
            {entry.date}
          </span>
        </div>

        <h2 id="apod-spotlight-title" className={styles.title}>
          {entry.title}
        </h2>

        {/* Viewport Media Frame */}
        <div className={styles.mediaFrame} aria-busy={isLoading}>
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={entry.alt || entry.title}
              className={styles.apodImage}
              loading="eager"
            />
          ) : canEmbedIframe ? (
            <div className={styles.embedWrapper}>
              <iframe
                src={entry.url}
                title={entry.title}
                className={styles.embedFrame}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className={styles.externalMediaNotice}>
              <Badge variant="celestial">EXTERNAL NASA MULTIMEDIA FEATURE</Badge>
              <p className={styles.externalMediaText}>
                This date&apos;s APOD is an interactive audio or video feature hosted directly on
                NASA Science.
              </p>
              {articleUrl && (
                <a
                  href={articleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.launchMediaButton}
                >
                  Launch Media on NASA Science &#8599;
                </a>
              )}
            </div>
          )}
        </div>

        {/* Structured Telemetry Metadata Strip */}
        <dl className={styles.metaGrid}>
          <div className={styles.metaCell}>
            <dt className={styles.metaLabel}>OBSERVATION DATE</dt>
            <dd className={styles.metaValue}>{entry.date}</dd>
          </div>
          <div className={styles.metaCell}>
            <dt className={styles.metaLabel}>IMAGE CREDIT &amp; COPYRIGHT</dt>
            <dd className={styles.metaValueText}>{attribution}</dd>
          </div>
        </dl>

        {/* Scientific Field Brief */}
        <div className={styles.briefBox}>
          <span className={styles.briefLabel}>ASTRONOMICAL FIELD BRIEF</span>
          <p className={styles.explanation}>{entry.explanation}</p>
        </div>

        {/* Action Bar */}
        <div className={styles.footerRow}>
          <Button
            variant={isSaved ? 'primary' : 'secondary'}
            tone="starlight"
            aria-pressed={isSaved}
            onClick={() => onToggleSave(entry)}
          >
            {isSaved ? '★ Saved in Vault' : '☆ Save to Vault'}
          </Button>

          <div className={styles.linkGroup}>
            {articleUrl && (
              <a
                href={articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.externalLink}
              >
                NASA Article &#8599;
              </a>
            )}
          </div>
        </div>
      </Card>
    </article>
  );
}
