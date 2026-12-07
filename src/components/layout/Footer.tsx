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

import type { NavItem } from '../../types';

import navigationData from '../../data/navigation.json';

import styles from './Footer.module.css';

const navItems = navigationData as NavItem[];

export function Footer() {
  const { pathname } = useLocation();
  const current = navItems.find((item) => item.path === pathname);
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.credit}>
          &copy; {new Date().getFullYear()} Code / Compass / Cosmos &bull; BU MET CS601 Portfolio
        </p>

        <p className={styles.telemetry} aria-live="polite">
          SECTOR // {current ? `${current.code} ${current.label.toUpperCase()}` : 'SANDBOX'}
        </p>

        <div className={styles.links}>
          <a href="https://github.com" target="_blank" rel="noreferrer" className={styles.extLink}>
            GitHub
          </a>
          <span aria-hidden="true" className={styles.sep}>
            /
          </span>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className={styles.extLink}
          >
            LinkedIn
          </a>
          <span aria-hidden="true" className={styles.sep}>
            /
          </span>
          <Link to="/style-guide" className={styles.devLink} title="Open Design System Sandbox">
            Tokens
          </Link>
        </div>
      </div>
    </footer>
  );
}
