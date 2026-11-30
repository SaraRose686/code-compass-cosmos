/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Core view rendering the off-center mission bio pod and staggered
 *               sector navigation cards across a 13-column prime CSS Grid.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { HeroContent, RouteId, SectorNode } from '../types';

import { Badge, Button, Card } from '../components/ui';
import homeData from '../data/home.json';

import styles from './Home.module.css';

export interface HomeProps {
  onNavigate: (route: RouteId) => void;
}

const hero = homeData.hero as HeroContent;
const sectorNodes = homeData.sectors as SectorNode[];

const SLOT_CLASS_MAP: Record<SectorNode['id'], string> = {
  code: styles.nodeCode,
  compass: styles.nodeCompass,
  cosmos: styles.nodeCosmos,
  constellations: styles.nodeConstellations,
  contact: styles.nodeComms,
};

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className={styles.stage}>
      {/* Primary Off-Center Focal Bio Pod */}
      <section className={styles.heroSlot} aria-labelledby="core-hero-title">
        <Card as="div" tone="starlight" className={styles.heroCard}>
          <div className={styles.heroTop}>
            <div className={styles.avatarFrame} aria-hidden="true">
              <svg
                role="img"
                aria-label="Stylized orbital compass emblem representing the developer profile"
                width="80"
                height="80"
                viewBox="0 0 80 80"
                fill="none"
                className={styles.avatarGraphic}
              >
                <circle cx="40" cy="40" r="39" fill="#090a14" />
                <circle
                  cx="40"
                  cy="40"
                  r="33"
                  stroke="url(#emblemGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <circle cx="40" cy="40" r="21" stroke="rgba(248, 250, 252, 0.2)" strokeWidth="1" />
                <polygon
                  points="40,10 45,35 70,40 45,45 40,70 35,45 10,40 35,35"
                  fill="url(#emblemGrad)"
                />
                <circle cx="40" cy="40" r="4" fill="#090a14" />
                <defs>
                  <linearGradient
                    id="emblemGrad"
                    x1="10"
                    y1="10"
                    x2="70"
                    y2="70"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#2dd4bf" />
                    <stop offset="0.5" stopColor="#60a5fa" />
                    <stop offset="1" stopColor="#be9ef2" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className={styles.heroBadges}>
              <Badge variant="starlight">{hero.eyebrow}</Badge>
              <Badge variant="neutral">{hero.courseBadge}</Badge>
            </div>
          </div>

          <h1 id="core-hero-title" className={styles.heroTitle}>
            {hero.title}
          </h1>

          <p className={styles.heroBio}>{hero.bio}</p>

          <dl className={styles.telemetryStrip}>
            {hero.telemetry.map((item) => (
              <div key={item.label} className={styles.telemetryItem}>
                <dt className={styles.telemetryLabel}>{item.label}</dt>
                <dd className={styles.telemetryValue}>{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.heroActions}>
            <Button
              variant="primary"
              tone="aurora"
              onClick={() => onNavigate(hero.primaryCta.target)}
            >
              {hero.primaryCta.label} →
            </Button>
            <Button
              variant="secondary"
              tone="celestial"
              onClick={() => onNavigate(hero.secondaryCta.target)}
            >
              {hero.secondaryCta.label}
            </Button>
          </div>
        </Card>
      </section>

      {/* Staggered Satellite Sector Cards */}
      {sectorNodes.map((node) => (
        <section
          key={node.id}
          className={SLOT_CLASS_MAP[node.id]}
          aria-labelledby={`sector-${node.id}-title`}
        >
          <Card
            as="div"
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

            <h2 id={`sector-${node.id}-title`} className={styles.nodeTitle}>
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
