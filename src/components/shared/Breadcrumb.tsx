'use client';

import { useCallback, useEffect, useState } from 'react';
import styles from './Breadcrumb.module.css';

export function Breadcrumb() {
  const [visible, setVisible] = useState(false);
  const [currentSection, setCurrentSection] = useState('about');

  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    setVisible(y > 700);

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-crumb]'),
    );
    const offset = y + 140;
    let current = sections[0];
    for (const section of sections) {
      if (section.offsetTop <= offset) {
        current = section;
      }
    }
    if (current) {
      const crumb = current.dataset.crumb;
      if (crumb) {
        setCurrentSection(crumb);
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <div
      className={`${styles.crumb} ${visible ? styles.crumbVisible : ''}`}
    >
      <span className={styles.prompt}>~/</span>
      <span className={styles.seg}>{currentSection}</span>
      <span className={styles.caret} />
      <a
        className={styles.pdf}
        href="/resume.pdf"
        download="Surya-Shakti-Resume.pdf"
        title="Download resume (PDF)"
      >
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 1v6M2.5 4.5L5 7l2.5-2.5M1 9h8"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className={styles.pdfLabel}>resume.pdf</span>
      </a>
    </div>
  );
}
