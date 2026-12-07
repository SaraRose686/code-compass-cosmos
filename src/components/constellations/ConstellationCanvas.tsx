/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Interactive SVG celestial star chart rendering constellations,
 *               magnitude-scaled stars, connecting asterisms, and keyboard-accessible
 *               constellation selection.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { KeyboardEvent } from 'react';

import type { ConstellationEntry, SeasonFilterId } from '../../types';

import { Badge, Card } from '../ui';

import styles from './ConstellationCanvas.module.css';

export interface ConstellationCanvasProps {
  constellations: ConstellationEntry[];
  selectedId: string;
  activeSeason: SeasonFilterId;
  showLines: boolean;
  onSelectConstellation: (id: string) => void;
  onToggleLines: () => void;
  className?: string;
}

const BACKGROUND_STARS = [
  { x: 38, y: 42, r: 1.1 },
  { x: 92, y: 158, r: 1.3 },
  { x: 215, y: 46, r: 1.0 },
  { x: 242, y: 156, r: 1.4 },
  { x: 230, y: 274, r: 1.1 },
  { x: 64, y: 355, r: 1.3 },
  { x: 256, y: 368, r: 1.0 },
  { x: 374, y: 132, r: 1.2 },
  { x: 366, y: 292, r: 1.4 },
  { x: 548, y: 64, r: 1.2 },
  { x: 556, y: 238, r: 1.1 },
  { x: 568, y: 320, r: 1.3 },
];

export function ConstellationCanvas({
  constellations,
  selectedId,
  activeSeason,
  showLines,
  onSelectConstellation,
  onToggleLines,
  className = '',
}: ConstellationCanvasProps) {
  const handleKeyDown = (event: KeyboardEvent<SVGGElement>, id: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectConstellation(id);
    }
  };

  return (
    <div className={className}>
      <Card as="div" tone="celestial" drift="down" className={styles.canvasCard}>
        <div className={styles.topBar}>
          <div className={styles.titleBlock}>
            <Badge variant="celestial">INTERACTIVE STAR CHART // NORTHERN HEMISPHERE</Badge>
            <span className={styles.hintText}>Click or focus any asterism to inspect</span>
          </div>

          <div className={styles.toggleRow} role="group" aria-label="Star chart overlay toggles">
            <button
              type="button"
              aria-pressed={showLines}
              onClick={onToggleLines}
              className={`${styles.togglePill} ${showLines ? styles.togglePillActive : ''}`.trim()}
            >
              Asterism Lines: {showLines ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        <div className={styles.svgViewport}>
          <svg
            viewBox="0 0 600 410"
            className={styles.starSvg}
            role="img"
            aria-label="Interactive celestial star chart showing Orion, Ursa Major, Cassiopeia, Cygnus, Lyra, and Scorpius."
          >
            <defs>
              <radialGradient id="milkyWayBand" cx="50%" cy="50%" r="65%">
                <stop offset="0%" stopColor="rgba(167, 139, 250, 0.14)" />
                <stop offset="55%" stopColor="rgba(56, 189, 248, 0.06)" />
                <stop offset="100%" stopColor="rgba(9, 10, 20, 0)" />
              </radialGradient>
            </defs>

            {/* Subtle Milky Way Glow & Celestial Coordinate Grid */}
            <ellipse
              cx="310"
              cy="205"
              rx="290"
              ry="135"
              transform="rotate(-24 310 205)"
              fill="url(#milkyWayBand)"
            />

            <circle cx="300" cy="205" r="185" className={styles.gridCircle} />
            <circle cx="300" cy="205" r="115" className={styles.gridCircle} />
            <line x1="20" y1="205" x2="580" y2="205" className={styles.gridAxis} />
            <line x1="300" y1="15" x2="300" y2="395" className={styles.gridAxis} />

            {/* Ambient Field Stars */}
            {BACKGROUND_STARS.map((star, idx) => (
              <circle key={idx} cx={star.x} cy={star.y} r={star.r} className={styles.ambientStar} />
            ))}

            {/* Interactive Constellations */}
            {constellations.map((constellation) => {
              const isSelected = constellation.id === selectedId;
              const matchesSeason = activeSeason === 'all' || constellation.season === activeSeason;

              const starMap = new Map(constellation.stars.map((s) => [s.id, s]));

              return (
                <g
                  key={constellation.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${constellation.name} (${constellation.seasonLabel})`}
                  onClick={() => onSelectConstellation(constellation.id)}
                  onKeyDown={(e) => handleKeyDown(e, constellation.id)}
                  className={`${styles.constellationGroup} ${
                    isSelected ? styles.selectedGroup : ''
                  } ${!matchesSeason ? styles.dimmedGroup : ''}`.trim()}
                >
                  {/* Invisible generous hit area for effortless clicking */}
                  <circle
                    cx={constellation.labelPosition.x}
                    cy={constellation.labelPosition.y + 38}
                    r="52"
                    fill="transparent"
                  />

                  {/* Connecting Asterism Lines */}
                  {showLines &&
                    constellation.lines.map(([fromId, toId]) => {
                      const from = starMap.get(fromId);
                      const to = starMap.get(toId);
                      if (!from || !to) return null;
                      return (
                        <line
                          key={`${fromId}-${toId}`}
                          x1={from.x}
                          y1={from.y}
                          x2={to.x}
                          y2={to.y}
                          className={isSelected ? styles.asterismLineActive : styles.asterismLine}
                        />
                      );
                    })}

                  {/* Individual Stars */}
                  {constellation.stars.map((star) => (
                    <g key={star.id}>
                      {isSelected && (
                        <circle
                          cx={star.x}
                          cy={star.y}
                          r={star.radius + 4}
                          className={styles.starHalo}
                        />
                      )}
                      <circle
                        cx={star.x}
                        cy={star.y}
                        r={star.radius}
                        className={
                          isSelected
                            ? styles.starActive
                            : star.isAlpha
                              ? styles.starAlpha
                              : styles.starNormal
                        }
                      />
                      {isSelected && star.isAlpha && (
                        <text
                          x={star.x + star.radius + 4}
                          y={star.y + 3}
                          className={styles.starNameText}
                        >
                          {star.name}
                        </text>
                      )}
                    </g>
                  ))}

                  {/* Constellation Title Label */}
                  <text
                    x={constellation.labelPosition.x}
                    y={constellation.labelPosition.y}
                    textAnchor="middle"
                    className={
                      isSelected ? styles.constellationLabelActive : styles.constellationLabel
                    }
                  >
                    {constellation.name.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </Card>
    </div>
  );
}
