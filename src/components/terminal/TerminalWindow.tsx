'use client';

import { type ReactNode, useCallback, useEffect, useRef } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import styles from './TerminalWindow.module.css';

type TabId = 'zsh' | 'readme' | 'resume';

interface TerminalWindowProps {
  zshPanel: ReactNode;
  readmePanel: ReactNode;
  resumePanel: ReactNode;
}

const ZSH_ICON = (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M1 1l4 4-4 4M5 8h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const FILE_ICON = (
  <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden="true">
    <path d="M1.5 1h5l2.5 2.5V11H1.5z" stroke="currentColor" strokeWidth="1" />
    <path d="M6.5 1v2.5H9" stroke="currentColor" strokeWidth="1" />
  </svg>
);

const RESUME_ICON = (
  <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden="true">
    <path d="M1.5 1h5l2.5 2.5V11H1.5z" stroke="currentColor" strokeWidth="1" />
    <path d="M6.5 1v2.5H9" stroke="currentColor" strokeWidth="1" />
    <path d="M3 6h4M3 8h4" stroke="currentColor" strokeWidth="1" />
  </svg>
);

export function TerminalWindow({ zshPanel, readmePanel, resumePanel }: TerminalWindowProps) {
  const [activeTab, setActiveTab] = useLocalStorage<TabId>('term.tab', 'zsh');
  const tabsRef = useRef<HTMLDivElement>(null);
  const userInteractedRef = useRef(false);

  const handleTabClick = useCallback(
    (tab: TabId) => {
      setActiveTab(tab);
    },
    [setActiveTab],
  );

  useEffect(() => {
    const tabsEl = tabsRef.current;
    if (!tabsEl) return;

    const markInteracted = () => { userInteractedRef.current = true; };
    tabsEl.addEventListener('scroll', markInteracted, { passive: true, once: true });
    tabsEl.addEventListener('touchstart', markInteracted, { passive: true, once: true });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyRevealed = localStorage.getItem('maker.revealed') === '1';
    const isNarrow = window.innerWidth < 820;

    if (isNarrow && !alreadyRevealed && !prefersReduced) {
      const timer = setTimeout(() => {
        if (userInteractedRef.current) return;

        const magicTab = tabsEl.querySelector(`.${styles.tabMagic}`) as HTMLElement | null;
        if (!magicTab) return;

        tabsEl.scrollTo({ left: magicTab.offsetLeft - 20, behavior: 'smooth' });

        setTimeout(() => {
          if (!userInteractedRef.current) {
            tabsEl.scrollTo({ left: 0, behavior: 'smooth' });
          }
          try { localStorage.setItem('maker.revealed', '1'); } catch { /* */ }
        }, 1500);
      }, 2000);

      return () => {
        clearTimeout(timer);
        tabsEl.removeEventListener('scroll', markInteracted);
        tabsEl.removeEventListener('touchstart', markInteracted);
      };
    }

    return () => {
      tabsEl.removeEventListener('scroll', markInteracted);
      tabsEl.removeEventListener('touchstart', markInteracted);
    };
  }, []);

  const tabClass = (tab: TabId) =>
    `${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`;

  return (
    <section className={styles.screen}>
      <div className={styles.window}>
        <div className={styles.chrome}>
          <div className={styles.dots}>
            <span className={`${styles.dot} ${styles.dotR}`} />
            <span className={`${styles.dot} ${styles.dotY}`} />
            <span className={`${styles.dot} ${styles.dotG}`} />
          </div>

          <div className={styles.tabs} ref={tabsRef}>
            <div
              className={tabClass('zsh')}
              onClick={() => handleTabClick('zsh')}
              role="tab"
              aria-selected={activeTab === 'zsh'}
            >
              {ZSH_ICON}
              zsh — surya@portfolio
              <span className={styles.tabClose}>×</span>
            </div>

            <div
              className={tabClass('readme')}
              onClick={() => handleTabClick('readme')}
              role="tab"
              aria-selected={activeTab === 'readme'}
            >
              {FILE_ICON}
              README.md
            </div>

            <div
              className={tabClass('resume')}
              onClick={() => handleTabClick('resume')}
              role="tab"
              aria-selected={activeTab === 'resume'}
            >
              {RESUME_ICON}
              resume
            </div>

            <a
              className={`${styles.tab} ${styles.tabMagic}`}
              href="/loader?to=magazine"
            >
              <span className={styles.tabMagicStar}>✦</span>
              <span className={styles.tabMagicLabel}>the&nbsp;maker.mag</span>
              <span className={styles.tabMagicBadge}>NEW</span>
            </a>
          </div>

          <div className={styles.path}>~/work/surya/portfolio · main</div>
        </div>

        <div className={styles.body}>
          <div className={styles.scanline} />

          <div
            className={`${styles.panel} ${activeTab === 'zsh' ? styles.panelActive : ''}`}
            data-panel="zsh"
          >
            {zshPanel}
          </div>

          <div
            className={`${styles.panel} ${styles.panelStacked} ${activeTab === 'readme' ? styles.panelActive : ''}`}
            data-panel="readme"
          >
            {readmePanel}
          </div>

          <div
            className={`${styles.panel} ${styles.panelStacked} ${activeTab === 'resume' ? styles.panelActive : ''}`}
            data-panel="resume"
          >
            {resumePanel}
          </div>
        </div>
      </div>
    </section>
  );
}
