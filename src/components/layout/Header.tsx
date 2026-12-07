/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Semantic <header> and responsive <nav> component featuring a
 *               keyboard skip-link, Escape-key drawer dismissal, and active
 *               sector indicators.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

import type { NavItem } from '../../types';

import navigationData from '../../data/navigation.json';

import styles from './Header.module.css';

const navItems = navigationData as NavItem[];

export function Header() {
  const [navOpen, setNavOpen] = useState(false);

  // Close the overlay drawer when pressing Escape
  useEffect(() => {
    if (!navOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNavOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navOpen]);

  const closeDrawer = () => setNavOpen(false);

  return (
    <header className={styles.header}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>

      <div className={styles.bar}>
        <Link
          to="/"
          className={styles.brand}
          onClick={closeDrawer}
          aria-label="code-compass-cosmos — Return to Launchpad"
        >
          <span className={styles.brandDot} aria-hidden="true" />
          <span className={styles.brandText}>
            CODE<span className={styles.brandSep}> // </span>COMPASS
            <span className={styles.brandSep}> // </span>COSMOS
          </span>
        </Link>

        <div className={styles.navCluster}>
          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={navOpen}
            aria-controls="primary-navigation"
            onClick={() => setNavOpen((prev) => !prev)}
          >
            <span className={styles.toggleCode} aria-hidden="true">
              {navOpen ? '✕' : '☰'}
            </span>
            <span>{navOpen ? 'CLOSE' : 'NAV // SYSTEM'}</span>
          </button>

          <nav
            id="primary-navigation"
            aria-label="Primary site navigation"
            className={`${styles.navDrawer} ${navOpen ? styles.navDrawerOpen : ''}`}
          >
            <ul className={styles.navList}>
              {navItems.map((item) => {
                return (
                  <li key={item.id} className={styles.navItem}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      data-tone={item.tone}
                      onClick={closeDrawer}
                      className={({ isActive }) =>
                        `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`.trim()
                      }
                    >
                      <span className={styles.navCode}>{item.code}</span>
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
