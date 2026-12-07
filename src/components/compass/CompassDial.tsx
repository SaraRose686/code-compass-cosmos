/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Interactive SVG azimuthal compass dial displaying bearing needle,
 *               great-circle distance, and lunar illumination telemetry for the
 *               currently locked dark-sky sanctuary.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type {
  BearingTelemetry,
  DarkSkySanctuary,
  LunarTelemetry,
  ObserverLocation,
} from '../../types';

import { formatCoordinatePair } from '../../utils/geoMath';
import { Badge, Card } from '../ui';

import styles from './CompassDial.module.css';

export interface CompassDialProps {
  observer: ObserverLocation;
  target: DarkSkySanctuary;
  telemetry: BearingTelemetry;
  lunar: LunarTelemetry;
  className?: string;
}

const TICK_ANGLES = Array.from({ length: 36 }, (_, idx) => idx * 10);

export function CompassDial({
  observer,
  target,
  telemetry,
  lunar,
  className = '',
}: CompassDialProps) {
  return (
    <aside className={className} aria-labelledby="compass-dial-heading">
      <Card as="div" tone="aurora" drift="up" className={styles.dialCard}>
        <div className={styles.headerRow}>
          <Badge variant="aurora">AZIMUTH LOCK // {target.sectorCode}</Badge>
          <span className={styles.bortleTag}>BORTLE CLASS {target.bortleClass}</span>
        </div>

        <h2 id="compass-dial-heading" className={styles.targetTitle}>
          {target.name}
        </h2>
        <p className={styles.targetRegion}>
          {target.region} &bull; {target.elevationFt.toLocaleString()} ft
        </p>

        {/* SVG Azimuthal Compass Rose */}
        <div className={styles.svgStage}>
          <svg
            viewBox="0 0 240 240"
            className={styles.compassSvg}
            role="img"
            aria-label={`Compass bearing ${telemetry.bearingDegrees} degrees ${telemetry.cardinalDirection} toward ${target.name}, ${telemetry.distanceMiles} miles away.`}
          >
            {/* Outer Orbital Rings */}
            <circle cx="120" cy="120" r="108" className={styles.outerRing} />
            <circle cx="120" cy="120" r="88" className={styles.innerRing} />
            <circle cx="120" cy="120" r="46" className={styles.crosshairRing} />

            {/* Crosshairs */}
            <line x1="120" y1="16" x2="120" y2="224" className={styles.axisLine} />
            <line x1="16" y1="120" x2="224" y2="120" className={styles.axisLine} />

            {/* 10-degree Degree Ticks */}
            {TICK_ANGLES.map((angle) => {
              const isMajor = angle % 90 === 0;
              const isMedium = angle % 30 === 0;
              const y2 = isMajor ? 24 : isMedium ? 22 : 18;
              return (
                <line
                  key={angle}
                  x1="120"
                  y1="12"
                  x2="120"
                  y2={y2}
                  transform={`rotate(${angle} 120 120)`}
                  className={isMajor ? styles.tickMajor : styles.tickMinor}
                />
              );
            })}

            {/* Cardinal Labels */}
            <text x="120" y="38" textAnchor="middle" className={styles.cardinalNorth}>
              N
            </text>
            <text x="204" y="124" textAnchor="middle" className={styles.cardinalLabel}>
              E
            </text>
            <text x="120" y="210" textAnchor="middle" className={styles.cardinalLabel}>
              S
            </text>
            <text x="36" y="124" textAnchor="middle" className={styles.cardinalLabel}>
              W
            </text>

            {/* Rotating Bearing Vector Needle */}
            <g
              className={styles.needleGroup}
              style={{ transform: `rotate(${telemetry.bearingDegrees}deg)` }}
            >
              {/* North/Target Pointer */}
              <polygon points="120,30 113,120 127,120" className={styles.needleNorth} />
              {/* Reciprocal Tail */}
              <polygon points="120,202 115,120 125,120" className={styles.needleSouth} />
            </g>

            {/* Center Hub */}
            <circle cx="120" cy="120" r="9" className={styles.hubOuter} />
            <circle cx="120" cy="120" r="4" className={styles.hubInner} />
          </svg>
        </div>

        {/* Live Telemetry Readout Grid */}
        <dl className={styles.metricsGrid} aria-live="polite">
          <div className={styles.metricBox}>
            <dt className={styles.metricLabel}>BEARING</dt>
            <dd className={styles.metricValue}>
              {telemetry.bearingDegrees}&deg; {telemetry.cardinalDirection}
            </dd>
          </div>
          <div className={styles.metricBox}>
            <dt className={styles.metricLabel}>DISTANCE</dt>
            <dd className={styles.metricValue}>
              {telemetry.distanceMiles.toLocaleString()} mi
              <span className={styles.metricSub}>
                {' '}
                ({telemetry.distanceKm.toLocaleString()} km)
              </span>
            </dd>
          </div>
          <div className={styles.metricBox}>
            <dt className={styles.metricLabel}>ORIGIN</dt>
            <dd className={styles.metricValueSmall}>{observer.label}</dd>
            <dd className={styles.metricSub}>{formatCoordinatePair(observer)}</dd>
          </div>
          <div className={styles.metricBox}>
            <dt className={styles.metricLabel}>LUNAR PHASE</dt>
            <dd className={styles.metricValueSmall}>
              {lunar.phaseName} ({lunar.illuminationPercent}%)
            </dd>
            <dd className={styles.metricSub}>{lunar.stargazingVerdict}</dd>
          </div>
        </dl>
      </Card>
    </aside>
  );
}
