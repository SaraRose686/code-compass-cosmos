/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Internal design system sandbox showcasing color tokens,
 *               typography pairings, button/badge variants, and accessible input
 *               states.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { useState } from 'react';

import { Badge, Button, Card, PageHeader } from '../components/ui';
import { Sep } from '../components/ui/Sep';
import { type Tone } from '../types';

import styles from './StyleGuide.module.css';

interface SwatchItem {
  name: string;
  variable: string;
  hex: string;
  tone?: Tone;
}

const SWATCHES: SwatchItem[] = [
  { name: 'Void Base', variable: '--bg-void', hex: '#090a14' },
  { name: 'Glass Surface', variable: '--bg-surface', hex: '#1a1d3a' },
  { name: 'Hover Surface', variable: '--bg-surface-hover', hex: '#252950' },
  { name: 'Primary Text', variable: '--text-primary', hex: '#f6f4e8' },
  { name: 'Secondary Text', variable: '--text-secondary', hex: '#b4c0dc' },
  { name: 'Aurora (Code)', variable: '--accent-aurora', hex: '#14b8a6', tone: 'aurora' },
  { name: 'Nebula (Cosmos)', variable: '--accent-nebula', hex: '#a67ee0', tone: 'nebula' },
  {
    name: 'Celestial (Compass)',
    variable: '--accent-celestial',
    hex: '#38bdf8',
    tone: 'celestial',
  },
  {
    name: 'Starlight Highlight',
    variable: '--accent-starlight',
    hex: '#fff3b0',
    tone: 'starlight',
  },
  { name: 'Status Error', variable: '--status-error', hex: '#f87171' },
];

export default function StyleGuide() {
  const [floatEnabled, setFloatEnabled] = useState(true);
  const [starred, setStarred] = useState(true);

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow="SYS // ATMOSPHERIC VOID"
        eyebrowVariant="starlight"
        title="code-compass-cosmos Design System"
        subtitle="Live spatial sandbox featuring twinkling nebula starfields, Exo 2 typography, decoupled button tones, and zero-gravity floating glass modules."
        actions={
          <>
            <Button
              variant="secondary"
              tone="nebula"
              onClick={() => setFloatEnabled((prev) => !prev)}
            >
              {floatEnabled ? 'Pause Zero-G Float' : 'Resume Zero-G Float'}
            </Button>
            <Button
              variant="primary"
              tone="aurora"
              aria-pressed={starred}
              onClick={() => setStarred((prev) => !prev)}
            >
              {starred ? '★ Starfield Active' : '☆ Star System'}
            </Button>
          </>
        }
      />

      {/* Section 1: Palette & Outer Glows */}
      <section className={styles.section} aria-labelledby="sg-palette">
        <div className={styles.sectionMeta}>
          <h2 id="sg-palette" className={styles.sectionTitle}>
            01. Surface, Text &amp; Jewel Glow Tokens
          </h2>
          <span className={styles.sectorTag}>
            SEC
            <Sep />
            TOKENS-01
          </span>
        </div>

        <div className={styles.swatchGrid}>
          {SWATCHES.map((item) => (
            <Card key={item.variable} tone={item.tone ?? 'none'} className={styles.swatchCard}>
              <div
                className={styles.swatchBlock}
                style={{ backgroundColor: `var(${item.variable})` }}
                aria-hidden="true"
              />
              <div className={styles.swatchMeta}>
                <span className={styles.swatchName}>{item.name}</span>
                <code className={styles.swatchToken}>{item.variable}</code>
                <code className={styles.swatchToken}>{item.hex}</code>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Section 2: Typography & Decoupled Controls */}
      <section className={styles.section} aria-labelledby="sg-controls">
        <div className={styles.sectionMeta}>
          <h2 id="sg-controls" className={styles.sectionTitle}>
            02. Typography Pairing &amp; Decoupled Controls
          </h2>
          <span className={styles.sectorTag}>
            SEC
            <Sep />
            CONTROLS-02
          </span>
        </div>

        <div className={styles.specimenLayout}>
          <Card tone="nebula" floating={floatEnabled}>
            <div className={styles.typeStack}>
              <Badge variant="nebula">Exo 2 // 600 // 0.01em</Badge>
              <h3 className={styles.displaySample}>
                Charting 20 Years of Web Architecture &amp; Deep-Sky Telemetry
              </h3>
              <p className={styles.bodySample}>
                Body copy uses <strong>Plus Jakarta Sans</strong> for effortless reading across NASA
                APOD descriptions and project retrospectives, paired with crisp tabular metadata
                below.
              </p>
              <p className={styles.monoSample}>
                38.5891° N, 121.3027° W // BORTLE CLASS 3 // ALT +42.8°
              </p>
            </div>
          </Card>

          <Card tone="aurora">
            <div className={styles.buttonMatrix}>
              <div className={styles.buttonRow}>
                <Button variant="primary" tone="aurora">
                  Primary Aurora
                </Button>
                <Button variant="primary" tone="nebula">
                  Primary Nebula
                </Button>
              </div>

              <div className={styles.buttonRow}>
                <Button variant="secondary" tone="celestial">
                  Secondary Celestial
                </Button>
                <Button variant="secondary" tone="starlight">
                  Secondary Starlight
                </Button>
                <Button variant="ghost">Ghost</Button>
              </div>

              <div className={styles.badgeRow}>
                <Badge variant="aurora">TypeScript</Badge>
                <Badge variant="nebula">NASA APOD</Badge>
                <Badge variant="celestial">Geolocation</Badge>
                <Badge variant="starlight">★ Favorite</Badge>
                <Badge variant="neutral">2006–2026</Badge>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Section 3: Staggered 3-Pillar Zero-G Layout Idea */}
      <section className={styles.section} aria-labelledby="sg-pillars">
        <div className={styles.sectionMeta}>
          <h2 id="sg-pillars" className={styles.sectionTitle}>
            03. Staggered Zero-G Grid (Home.tsx Layout Concept)
          </h2>
          <span className={styles.sectorTag}>
            SEC
            <Sep />
            ORBIT-03
          </span>
        </div>

        <div className={styles.staggeredGrid}>
          <Card tone="aurora" drift="up" floating={floatEnabled} floatPhase={0} interactive>
            <div className={styles.cardHeader}>
              <Badge variant="aurora">01 // Code</Badge>
              <span className={styles.cardCoord}>
                MOD
                <Sep />
                01
              </span>
            </div>
            <h3 className={styles.cardTitle}>Code Journey</h3>
            <p className={styles.cardText}>
              Drifts slightly upward (`drift=&quot;up&quot;`). Ideal for comparing 2006 table
              layouts against modern React + TypeScript systems.
            </p>
            <Button variant="secondary" tone="aurora" size="sm">
              Explore Timeline →
            </Button>
          </Card>

          <Card tone="nebula" drift="down" floating={floatEnabled} floatPhase={1} interactive>
            <div className={styles.cardHeader}>
              <Badge variant="nebula">02 // Cosmos</Badge>
              <span className={styles.cardCoord}>
                MOD
                <Sep />
                02
              </span>
            </div>
            <h3 className={styles.cardTitle}>Cosmos Vault &amp; Stars</h3>
            <p className={styles.cardText}>
              Offset downward (`drift=&quot;down&quot;`) with desynchronized phase 1 motion so cards
              never bob in unison.
            </p>
            <Button variant="secondary" tone="nebula" size="sm">
              Launch Vault →
            </Button>
          </Card>

          <Card tone="celestial" drift="none" floating={floatEnabled} floatPhase={2} interactive>
            <div className={styles.cardHeader}>
              <Badge variant="celestial">03 // Compass</Badge>
              <span className={styles.cardCoord}>
                MOD
                <Sep />
                03
              </span>
            </div>
            <h3 className={styles.cardTitle}>Dark-Sky Compass Log</h3>
            <p className={styles.cardText}>
              Neutral baseline (`drift=&quot;none&quot;`) on phase 2 float cycle for geolocation
              distance cards and stargazing logs.
            </p>
            <Button variant="secondary" tone="celestial" size="sm">
              Calculate Distance →
            </Button>
          </Card>
        </div>
      </section>

      {/* Section 4: Asymmetric Split Layout Idea */}
      <section className={styles.section} aria-labelledby="sg-split">
        <div className={styles.sectionMeta}>
          <h2 id="sg-split" className={styles.sectionTitle}>
            04. Asymmetric Split Layout (APOD / Contact Concept)
          </h2>
          <span className={styles.sectorTag}>
            SEC
            <Sep />
            TELEMETRY-04
          </span>
        </div>

        <div className={styles.asymmetricGrid}>
          <Card tone="starlight" floating={floatEnabled} floatPhase={3}>
            <div className={styles.cardHeader}>
              <Badge variant="starlight">Featured Observation</Badge>
              <span className={styles.cardCoord}>1.35fr Primary Column</span>
            </div>
            <h3 className={styles.cardTitle}>Asymmetric 60 / 40 Content Split</h3>
            <p className={styles.cardText}>
              Using a `1.35fr / 0.85fr` CSS Grid split breaks the symmetry of equal columns—great
              for pairing a large NASA APOD image or `canvas` game on the left with controls,
              metadata, or saved favorites on the right.
            </p>
            <div className={styles.buttonRow}>
              <Button variant="primary" tone="starlight" size="sm">
                ★ Save to Vault
              </Button>
              <Button variant="ghost" size="sm">
                Random Date
              </Button>
            </div>
          </Card>

          <Card tone="celestial" drift="down">
            <div className={styles.cardHeader}>
              <Badge variant="celestial">Validation Check</Badge>
              <span className={styles.cardCoord}>0.85fr Sidebar</span>
            </div>
            <h3 className={styles.cardTitle}>Accessible Input States</h3>
            <div className={styles.formStack}>
              <div className={styles.field}>
                <label htmlFor="sg-email" className={styles.label}>
                  Observer Email
                </label>
                <input
                  id="sg-email"
                  type="email"
                  className={styles.input}
                  defaultValue="astro@cosmos.edu"
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="sg-msg" className={styles.label}>
                  Transmission (Error Demo)
                </label>
                <input
                  id="sg-msg"
                  type="text"
                  className={`${styles.input} ${styles.inputError}`}
                  aria-invalid="true"
                  aria-describedby="sg-msg-err"
                  defaultValue=""
                />
                <span id="sg-msg-err" role="alert" className={styles.errorText}>
                  Please enter a message before transmitting.
                </span>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
