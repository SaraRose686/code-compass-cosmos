// src/components/layout/Footer.tsx
import { PRIMARY_NAV_ITEMS, type RouteId } from '../../types/navigation';
import styles from './Footer.module.css';

export interface FooterProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
}

export function Footer({ activeRoute, onNavigate }: FooterProps) {
  const current = PRIMARY_NAV_ITEMS.find((item) => item.id === activeRoute);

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
          <button
            type="button"
            className={styles.devLink}
            onClick={() => onNavigate('style-guide')}
            title="Open Design System Sandbox"
          >
            Tokens
          </button>
        </div>
      </div>
    </footer>
  );
}
