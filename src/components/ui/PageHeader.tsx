/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Semantic page header primitive rendering an eyebrow badge, H1 title,
 *               optional subtitle, and action slot.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { ReactNode } from 'react';

import type { BadgeVariant } from '../../types';

import { Badge } from './Badge';

import styles from './PageHeader.module.css';

export interface PageHeaderProps {
  eyebrow?: string;
  eyebrowVariant?: BadgeVariant;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export function PageHeader({
  eyebrow,
  eyebrowVariant = 'starlight',
  title,
  subtitle,
  actions,
}: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.copy}>
        {eyebrow && <Badge variant={eyebrowVariant}>{eyebrow}</Badge>}
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </header>
  );
}
