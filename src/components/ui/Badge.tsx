import type { ReactNode } from 'react';
import styles from './Badge.module.css';

export type Tone = 'aurora' | 'nebula' | 'celestial' | 'starlight';
export type BadgeVariant = Tone | 'neutral';

export interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]} ${className}`.trim()}>{children}</span>
  );
}
