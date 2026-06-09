'use client';

import { useEffect, useCallback, useRef, useState } from 'react';
import { TerminalWindow } from '@/components/terminal/TerminalWindow';
import { ZshPanel } from '@/components/terminal/panels/ZshPanel';
import { ReadmePanel } from '@/components/terminal/panels/ReadmePanel';
import { ResumePanel } from '@/components/terminal/panels/ResumePanel';
import { StatusBar } from '@/components/terminal/StatusBar';
import { AboutSection } from '@/components/terminal/sections/AboutSection';
import { WorkSection } from '@/components/terminal/sections/WorkSection';
import { ExperienceSection } from '@/components/terminal/sections/ExperienceSection';
import { ContactSection } from '@/components/terminal/sections/ContactSection';
import { FooterBar } from '@/components/terminal/sections/FooterBar';
import { MagazineCTA } from '@/components/shared/MagazineCTA';
import { Breadcrumb } from '@/components/shared/Breadcrumb';
import { useKonamiCode } from '@/hooks/useKonamiCode';
import styles from './page.module.css';

export default function TerminalPage() {
  const [magicActive, setMagicActive] = useState(false);
  const [magicHint, setMagicHint] = useState(false);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const handleMagicTrigger = useCallback(() => {
    setMagicActive(true);
    setTimeout(() => {
      window.location.href = '/loader?to=magazine';
    }, 1000);
  }, []);

  const handlePartialMatch = useCallback(() => {
    setMagicHint(true);
    if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    hintTimerRef.current = setTimeout(() => setMagicHint(false), 2200);
  }, []);

  useKonamiCode('npm run magic', handleMagicTrigger, handlePartialMatch);

  useEffect(() => {
    const go: Record<string, string> = {
      w: '#work',
      e: '#experience',
      c: '#contact',
      a: '#about',
      h: '#boot',
      m: '#magazine-cta',
    };

    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
      const dest = go[e.key.toLowerCase()];
      if (dest) {
        document.querySelector(dest)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    window.addEventListener('keydown', handleKey);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' },
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('keydown', handleKey);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <Breadcrumb />

      <main className={styles.root}>
        <div id="boot">
          <TerminalWindow
            zshPanel={<ZshPanel />}
            readmePanel={<ReadmePanel />}
            resumePanel={<ResumePanel />}
          />
          <StatusBar />
        </div>

        <AboutSection />
        <WorkSection />
        <ExperienceSection />
        <ContactSection />

        <div id="magazine-cta">
          <MagazineCTA />
        </div>

        <FooterBar />
      </main>

      {magicActive && (
        <>
          <div className={styles.magicPortal} />
          <div className={styles.magicLabel}>magic.</div>
        </>
      )}

      {magicHint && (
        <div className={styles.magicHint}>
          <span className={styles.magicHintPrompt}>$</span> type{' '}
          <b className={styles.magicHintCmd}>npm run magic</b> ✦
        </div>
      )}
    </>
  );
}
