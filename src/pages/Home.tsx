// src/pages/Home.tsx
import { Badge, Button, Card, type CardDrift, type Tone } from '../components/ui';
import type { RouteId } from '../types/navigation';
import styles from './Home.module.css';

export interface HomeProps {
  onNavigate: (route: RouteId) => void;
}

interface SectorNode {
  id: Exclude<RouteId, 'home' | 'style-guide'>;
  sector: string;
  title: string;
  tagline: string;
  description: string;
  cta: string;
  tone: Tone;
  drift: CardDrift;
  floatPhase: 0 | 1 | 2;
  slotClass: string;
}

const SECTOR_NODES: SectorNode[] = [
  {
    id: 'code',
    sector: '02 // CODE',
    title: 'Code Journey',
    tagline: '2006 Tables → 2026 TypeScript',
    description:
      'Trace two decades of web architecture—comparing early HTML table layouts and FTP workflows against modern React, TypeScript, and CSS Grid systems.',
    cta: 'Inspect Trajectory',
    tone: 'aurora',
    drift: 'up',
    floatPhase: 0,
    slotClass: styles.nodeCode,
  },
  {
    id: 'compass',
    sector: '03 // COMPASS',
    title: 'Dark-Sky Compass',
    tagline: 'Geolocation & Bortle Finder',
    description:
      'Calculate real-time Haversine distance and bearing from your coordinates to certified International Dark Sky Parks around the globe.',
    cta: 'Find Dark Skies',
    tone: 'aurora',
    drift: 'up',
    floatPhase: 1,
    slotClass: styles.nodeCompass,
  },
  {
    id: 'cosmos',
    sector: '04 // COSMOS',
    title: 'Cosmos Vault',
    tagline: 'Live NASA APOD Telemetry',
    description:
      'Query NASA’s Astronomy Picture of the Day archive by date, explore deep-space imagery, and bookmark favorite observations to local browser storage.',
    cta: 'Open Vault',
    tone: 'nebula',
    drift: 'down',
    floatPhase: 2,
    slotClass: styles.nodeCosmos,
  },
  {
    id: 'constellations',
    sector: '05 // CONSTELLATIONS',
    title: 'Constellation Map',
    tagline: 'Interactive SVG Star Chart',
    description:
      'Navigate major northern and seasonal constellations on a keyboard-accessible HTML5 SVG star field with star-line illumination and astronomical lore.',
    cta: 'Chart Stars',
    tone: 'celestial',
    drift: 'none',
    floatPhase: 0,
    slotClass: styles.nodeConstellations,
  },
  {
    id: 'contact',
    sector: '06 // COMMS',
    title: 'Subspace Comms',
    tagline: 'Direct Uplink Console',
    description:
      'Transmit a message using a real-time validated, WCAG-compliant communications form with live signal verification.',
    cta: 'Open Channel',
    tone: 'starlight',
    drift: 'down',
    floatPhase: 1,
    slotClass: styles.nodeComms,
  },
];

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className={styles.stage}>
      {/* Primary Focal Pod: Off-center right (Cols 6–13 on desktop) */}
      <section className={styles.heroSlot} aria-labelledby="home-hero-title">
        <Card tone="starlight" floating floatPhase={0} className={styles.heroCard}>
          <div className={styles.heroTop}>
            <div className={styles.avatarFrame}>
              {/* Replace src with your headshot path when ready; explicit width/height satisfy rubric */}
              <svg
                role="img"
                aria-label="Stylized orbital compass emblem representing the developer profile"
                width="84"
                height="84"
                viewBox="0 0 84 84"
                className={styles.avatarGraphic}
              >
                <circle cx="42" cy="42" r="38" fill="#090a14" stroke="#fff3b0" strokeWidth="1.5" />
                <circle
                  cx="42"
                  cy="42"
                  r="26"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <polygon points="42,10 47,37 42,32 37,37" fill="#14b8a6" />
                <polygon points="42,74 47,47 42,52 37,47" fill="#be9ef2" />
                <polygon points="10,42 37,37 32,42 37,47" fill="#38bdf8" />
                <polygon points="74,42 47,37 52,42 47,47" fill="#fff3b0" />
                <circle cx="42" cy="42" r="4" fill="#f6f4e8" />
              </svg>
            </div>

            <div className={styles.heroBadges}>
              <Badge variant="starlight">01 // CORE</Badge>
              <Badge variant="neutral">BU MET CS601</Badge>
            </div>
          </div>

          <h1 id="home-hero-title" className={styles.heroTitle}>
            Charting Two Decades of Code, Compass &amp; Cosmos
          </h1>

          <p className={styles.heroBio}>
            Welcome to the Explorer&apos;s Hub—a personal engineering portfolio bridging twenty
            years of software evolution with amateur astronomy and dark-sky navigation. Built from
            the ground up with semantic HTML5, TypeScript, React, and pure CSS Modules.
          </p>

          <dl className={styles.telemetryStrip}>
            <div className={styles.telemetryItem}>
              <dt className={styles.telemetryLabel}>TIMELINE</dt>
              <dd className={styles.telemetryValue}>2006 — 2026</dd>
            </div>
            <div className={styles.telemetryItem}>
              <dt className={styles.telemetryLabel}>ARCHITECTURE</dt>
              <dd className={styles.telemetryValue}>React + TS + Pure CSS</dd>
            </div>
            <div className={styles.telemetryItem}>
              <dt className={styles.telemetryLabel}>ACTIVE SECTORS</dt>
              <dd className={styles.telemetryValue}>05 Modules Online</dd>
            </div>
          </dl>

          <div className={styles.heroActions}>
            <Button variant="primary" tone="aurora" onClick={() => onNavigate('code')}>
              Start at Code Journey →
            </Button>
            <Button variant="secondary" tone="nebula" onClick={() => onNavigate('cosmos')}>
              Explore NASA Vault
            </Button>
          </div>
        </Card>
      </section>

      {/* Orbital Destination Nodes */}
      {SECTOR_NODES.map((node) => (
        <section key={node.id} className={node.slotClass} aria-labelledby={`node-title-${node.id}`}>
          <Card
            tone={node.tone}
            drift={node.drift}
            floating
            floatPhase={node.floatPhase}
            interactive
            className={styles.nodeCard}
          >
            <div className={styles.nodeHeader}>
              <Badge variant={node.tone}>{node.sector}</Badge>
              <span className={styles.nodeTagline}>{node.tagline}</span>
            </div>

            <h2 id={`node-title-${node.id}`} className={styles.nodeTitle}>
              {node.title}
            </h2>

            <p className={styles.nodeDesc}>{node.description}</p>

            <div className={styles.nodeFooter}>
              <Button
                variant="secondary"
                tone={node.tone}
                size="sm"
                onClick={() => onNavigate(node.id)}
              >
                {node.cta} →
              </Button>
            </div>
          </Card>
        </section>
      ))}
    </div>
  );
}
