/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Semantic <footer> telemetry strip displaying course attribution,
 *               live active-sector status, external links, and the Style Guide
 *               sandbox trigger.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { Link, useLocation } from 'react-router-dom';

import type { ExternalBeacon, NavItem } from '../../types';

import contactData from '../../data/contact.json';
import navigationData from '../../data/navigation.json';
import { Sep } from '../ui/Sep';

import styles from './Footer.module.css';

const navItems = navigationData as NavItem[];
const beacons = (contactData as { beacons: ExternalBeacon[] }).beacons;

const githubUrl =
  beacons.find((b) => b.code.startsWith('GH'))?.url ?? 'https://github.com/SaraRose686';
const linkedinUrl =
  beacons.find((b) => b.code.startsWith('LI'))?.url ?? 'https://www.linkedin.com/in/saraorion/';

export function Footer() {
  const { pathname } = useLocation();
  const current = navItems.find((item) => item.path === pathname);
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.credit}>
          &copy; 2026
          <Sep />
          Code
          <Sep>/</Sep>
          Compass
          <Sep>/</Sep>
          Cosmos
          <Sep />
          BU MET CS601 Portfolio
        </p>

        <p className={styles.telemetry} aria-live="polite">
          SECTOR // {current ? `${current.code} ${current.label.toUpperCase()}` : 'SANDBOX'}
        </p>

        <div className={styles.links}>
          <a href={githubUrl} target="_blank" rel="noreferrer" className={styles.extLink}>
            GitHub
          </a>
          <Sep />
          <a href={linkedinUrl} target="_blank" rel="noreferrer" className={styles.extLink}>
            LinkedIn
          </a>
          <Sep />
          <Link to="/style-guide" className={styles.devLink} title="Open Design System Sandbox">
            Design System
          </Link>
        </div>
      </div>
    </footer>
  );
}
