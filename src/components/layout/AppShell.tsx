// src/components/layout/AppShell.tsx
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
