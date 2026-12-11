/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Constellation Map page pairing an interactive SVG northern-hemisphere
 *               star chart with an active telemetry readout and a seasonal
 *               13-column staggered field guide.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { useMemo, useRef, useState } from 'react';

import type {
  ConstellationEntry,
  ConstellationsContent,
  PageHeadersMap,
  SeasonFilterId,
} from '../types';

import { ConstellationCanvas, ConstellationCard } from '../components/constellations';
import { Badge, Card, PageHeader } from '../components/ui';
import { Sep } from '../components/ui/Sep';
import constellationsData from '../data/constellations.json';
import pageHeadersData from '../data/pageHeaders.json';

import styles from './ConstellationMap.module.css';

const pageHeaders = pageHeadersData as PageHeadersMap;
const header = pageHeaders.constellations;
const content = constellationsData as ConstellationsContent;

const SLOT_CLASSES = [
  styles.slotA,
  styles.slotB,
  styles.slotC,
  styles.slotD,
  styles.slotE,
  styles.slotF,
];

export default function ConstellationMap() {
  const [selectedId, setSelectedId] = useState<string>(content.constellations[0].id);
  const [activeSeason, setActiveSeason] = useState<SeasonFilterId>('all');
  const [showLines, setShowLines] = useState<boolean>(true);

  const chartSectionRef = useRef<HTMLElement | null>(null);

  const selectedConstellation: ConstellationEntry = useMemo(() => {
    return (
      content.constellations.find((item) => item.id === selectedId) ?? content.constellations[0]
    );
  }, [selectedId]);

  const visibleConstellations = useMemo(() => {
    if (activeSeason === 'all') return content.constellations;
    return content.constellations.filter((item) => item.season === activeSeason);
  }, [activeSeason]);

  const handleSelectSeason = (season: SeasonFilterId) => {
    setActiveSeason(season);
    if (season !== 'all') {
      const firstMatch = content.constellations.find((item) => item.season === season);
      if (firstMatch && selectedConstellation.season !== season) {
        setSelectedId(firstMatch.id);
      }
    }
  };

  const handleFocusFromCard = (id: string) => {
    setSelectedId(id);
    chartSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow={header.eyebrow}
        eyebrowVariant={header.eyebrowVariant}
        title={header.title}
        subtitle={header.subtitle}
      />

      {/* Section 1: Interactive SVG Star Chart + Active Constellation Telemetry */}
      <section
        ref={chartSectionRef}
        className={styles.observatoryGrid}
        aria-labelledby="selected-constellation-heading"
      >
        <ConstellationCanvas
          constellations={content.constellations}
          selectedId={selectedConstellation.id}
          activeSeason={activeSeason}
          showLines={showLines}
          onSelectConstellation={setSelectedId}
          onToggleLines={() => setShowLines((prev) => !prev)}
          className={styles.chartSlot}
        />

        <aside className={styles.inspectorSlot} aria-live="polite">
          <Card as="div" tone="aurora" drift="up" className={styles.inspectorCard}>
            <div className={styles.inspectorTop}>
              <Badge variant="aurora">LOCKED ASTERISM // {selectedConstellation.iauCode}</Badge>
              <span className={styles.starCountTag}>
                {selectedConstellation.stars.length} PRIMARY STARS
              </span>
            </div>

            <h2 id="selected-constellation-heading" className={styles.inspectorTitle}>
              {selectedConstellation.name}
            </h2>
            <p className={styles.inspectorSub}>
              &ldquo;{selectedConstellation.latinMeaning}&rdquo;
              <Sep />
              {selectedConstellation.seasonLabel}
              <Sep />
              {selectedConstellation.location}
            </p>

            <p className={styles.inspectorSummary}>{selectedConstellation.summary}</p>

            <dl className={styles.telemetryList}>
              <div className={styles.telemetryRow}>
                <dt className={styles.telemetryLabel}>ALPHA / BRIGHTEST STAR</dt>
                <dd className={styles.telemetryValue}>{selectedConstellation.brightestStar}</dd>
              </div>
              <div className={styles.telemetryRow}>
                <dt className={styles.telemetryLabel}>SPECTRAL CLASSIFICATION</dt>
                <dd className={styles.telemetryValue}>{selectedConstellation.spectralType}</dd>
              </div>
              <div className={styles.telemetryRow}>
                <dt className={styles.telemetryLabel}>NOTABLE DEEP-SKY TARGETS</dt>
                <dd className={styles.telemetryValue}>
                  {selectedConstellation.deepSkyObjects.map((dso, index) => (
                    <span key={dso}>
                      {index > 0 && <Sep />}
                      {dso}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <p className={styles.inspectorTip}>
              <strong>Star-Hopping Guide:</strong> {selectedConstellation.navigationTip}
            </p>
          </Card>
        </aside>
      </section>

      {/* Section 2: Seasonal Sky Filter + Staggered Constellation Field Guide */}
      <section className={styles.guideSection} aria-labelledby="constellation-guide-heading">
        <div className={styles.hudRow}>
          <Card as="div" tone="starlight" className={styles.hudPod}>
            <div className={styles.hudTop}>
              <div>
                <Badge variant="starlight">CELESTIAL INDEX // SEASONAL VISIBILITY</Badge>
                <h2 id="constellation-guide-heading" className={styles.hudTitle}>
                  Northern Hemisphere Field Guide
                </h2>
              </div>

              <p className={styles.countTag} aria-live="polite">
                SHOWING {visibleConstellations.length} OF {content.constellations.length}{' '}
                CONSTELLATIONS
              </p>
            </div>

            <div className={styles.filterGroup} role="group" aria-label="Filter by season">
              {content.filters.map((filter) => {
                const isSelected = activeSeason === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectSeason(filter.id)}
                    className={`${styles.filterPill} ${
                      isSelected ? styles.filterPillActive : ''
                    }`.trim()}
                  >
                    <span className={styles.filterCode}>{filter.code}</span>
                    <span>{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        <div className={styles.guideGrid}>
          {visibleConstellations.map((constellation, index) => (
            <ConstellationCard
              key={constellation.id}
              constellation={constellation}
              isSelected={constellation.id === selectedConstellation.id}
              onFocusChart={handleFocusFromCard}
              className={`${styles.guideSlot} ${SLOT_CLASSES[index % SLOT_CLASSES.length]}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
