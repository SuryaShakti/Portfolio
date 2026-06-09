'use client';

import Link from 'next/link';
import styles from './ChromeBar.module.css';

interface ChromeBarProps {
  currentPage: number;
  total: number;
  labels: string[];
  folios: string[];
  onNavigate: (index: number) => void;
  visible: boolean;
}

export function ChromeBar({ currentPage, total, labels, folios, onNavigate, visible }: ChromeBarProps) {
  const folioLabel = folios[currentPage] ?? '';

  return (
    <>
      <header className={`${styles.chrome} ${styles.top} ${visible ? styles.on : ''}`}>
        <Link href="/loader?to=terminal" className={styles.brand}>
          <span className={styles.mark}>§</span>
          <span>SURYA SHAKTI</span>
          <span className={styles.iss}>Portfolio · Apr 2026</span>
        </Link>

        <nav className={styles.nav}>
          {labels.map((label, i) => (
            <button
              key={i}
              type="button"
              className={`${styles.navBtn} ${i === currentPage ? styles.navOn : ''}`}
              onClick={() => onNavigate(i)}
            >
              {label}
            </button>
          ))}
        </nav>

        <Link href="/loader?to=terminal" className={styles.exit} title="return to terminal">
          <span>exit to terminal</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M3 11L11 3M11 3H5M11 3V9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </header>

      <footer className={`${styles.chrome} ${styles.bot} ${visible ? styles.on : ''}`}>
        <div className={styles.folio}>
          <span className={styles.folioNum}>{String(currentPage + 1).padStart(2, '0')}</span>
          <span className={styles.folioSep}> / {String(total).padStart(2, '0')}</span>
          {folioLabel && <> &nbsp;·&nbsp; <em>{folioLabel}</em></>}
        </div>
        <div className={styles.hint}>
          <span><kbd>←</kbd><kbd>→</kbd> turn page</span>
          <span><kbd>scroll</kbd> drift</span>
          <span><kbd>esc</kbd> exit</span>
        </div>
        <div className={styles.progress}>
          <div className={styles.progressBar} style={{ width: `${((currentPage + 1) / total) * 100}%` }} />
        </div>
      </footer>
    </>
  );
}
