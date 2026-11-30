import type { ReactNode } from 'react';
import { Badge, type BadgeVariant } from './Badge';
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
