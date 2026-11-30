/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Persistent application shell wrapping every view with the
 *               starfield backdrop, sticky Header, semantic <main> landmark, and
 *               telemetry Footer.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { ReactNode } from 'react';

import type { RouteId } from '../../types/navigation';

import { StarfieldBackdrop } from '../ui';
import { Footer } from './Footer';
import { Header } from './Header';

import styles from './AppShell.module.css';

export interface AppShellProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  children: ReactNode;
}

export function AppShell({ activeRoute, onNavigate, children }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <StarfieldBackdrop />
      <Header activeRoute={activeRoute} onNavigate={onNavigate} />
      <main id="main-content" className={styles.main}>
        {children}
      </main>
      <Footer activeRoute={activeRoute} onNavigate={onNavigate} />
    </div>
  );
}
