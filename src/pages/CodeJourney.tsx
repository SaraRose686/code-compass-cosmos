/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Code Journey view contrasting 2006 vs. 2026 engineering eras
 *               with an overlapping diagonal matrix and a filterable zero-G
 *               stream of undergraduate, public-service, and graduate milestones.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { useState } from 'react';

import type { CodeJourneyContent, PageHeadersMap, TrajectoryCategoryFilter } from '../types';

import { EraComparisonCard, MilestoneCard } from '../components/codeJourney';
import { Badge, Card, PageHeader } from '../components/ui';
import codeJourneyData from '../data/codeJourney.json';
import pageHeadersData from '../data/pageHeaders.json';

import styles from './CodeJourney.module.css';

const pageHeaders = pageHeadersData as PageHeadersMap;
const header = pageHeaders.code;
const content = codeJourneyData as CodeJourneyContent;

const SLOT_CLASS_BY_INDEX: string[] = [
  styles.slotA,
  styles.slotB,
  styles.slotC,
  styles.slotD,
  styles.slotE,
  styles.slotF,
  styles.slotG,
  styles.slotH,
  styles.slotI,
];

export default function CodeJourney() {
  const [activeFilter, setActiveFilter] = useState<TrajectoryCategoryFilter>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const visibleMilestones =
    activeFilter === 'all'
      ? content.milestones
      : content.milestones.filter((item) => item.era === activeFilter);

  const countForFilter = (filterId: TrajectoryCategoryFilter) =>
    filterId === 'all'
      ? content.milestones.length
      : content.milestones.filter((item) => item.era === filterId).length;

  const toggleNotes = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow={header.eyebrow}
        eyebrowVariant={header.eyebrowVariant}
        title={header.title}
        subtitle={header.subtitle}
      />

      {/* Section 1: Overlapping Diagonal "Then vs. Now" Matrix */}
      <section className={styles.comparisonSection} aria-labelledby="era-matrix-heading">
        <div className={styles.sectionHeader}>
          <h2 id="era-matrix-heading" className={styles.sectionTitle}>
            Architectural Shift: Two Decades in Motion
          </h2>
          <span className={styles.sectorTag}>MATRIX // 2006 → 2026</span>
        </div>

        <div className={styles.comparisonGrid}>
          <EraComparisonCard snapshot={content.comparison.then} className={styles.thenSlot} />
          <EraComparisonCard snapshot={content.comparison.now} className={styles.nowSlot} />
        </div>
      </section>

      {/* Section 2: HUD Filter Pod + Zero-G Staggered Trajectory Stream */}
      <section className={styles.streamSection} aria-labelledby="trajectory-stream-heading">
        <div className={styles.hudRow}>
          <Card as="div" tone="starlight" className={styles.hudPod}>
            <div className={styles.hudTop}>
              <div>
                <Badge variant="starlight">FLIGHT CONTROLS // ERA FILTER</Badge>
                <h2 id="trajectory-stream-heading" className={styles.hudTitle}>
                  Engineering Trajectory &amp; Key Systems
                </h2>
              </div>

              <p className={styles.telemetryCount} aria-live="polite">
                SHOWING {visibleMilestones.length} OF {content.milestones.length} MILESTONES
              </p>
            </div>

            <div className={styles.filterGroup} role="group" aria-label="Filter milestones by era">
              {content.filters.map((filter) => {
                const isSelected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`${styles.filterPill} ${
                      isSelected ? styles.filterPillActive : ''
                    }`.trim()}
                  >
                    <span className={styles.filterCode}>{filter.code}</span>
                    <span>{filter.label}</span>
                    <span className={styles.filterCount}>({countForFilter(filter.id)})</span>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        <div className={styles.trajectoryGrid}>
          {visibleMilestones.map((milestone, index) => (
            <MilestoneCard
              key={milestone.id}
              milestone={milestone}
              className={`${styles.milestoneSlot} ${SLOT_CLASS_BY_INDEX[index % SLOT_CLASS_BY_INDEX.length]}`}
              isExpanded={Boolean(expandedIds[milestone.id])}
              onToggleNotes={toggleNotes}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
